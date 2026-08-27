using System.Diagnostics;
using System.Reflection;
using System.Runtime.Loader;
using DotnetLearnPortal.Api.Models;

namespace DotnetLearnPortal.Api.Services;

public class CodeExecutionService : ICodeExecutionService
{
    private readonly IRoslynCompilerService _compilerService;
    private static readonly SemaphoreSlim _executionLock = new(4, 4);

    public CodeExecutionService(IRoslynCompilerService compilerService)
    {
        _compilerService = compilerService;
    }

    public async Task<ExecutionResult> ExecuteAsync(string sourceCode, CancellationToken cancellationToken = default)
    {
        var analysis = _compilerService.AnalyzeCode(sourceCode);
        var (compiled, assemblyBytes, diagnostics) = _compilerService.CompileToAssembly(sourceCode);

        if (!compiled || assemblyBytes == null)
        {
            return new ExecutionResult
            {
                Success = false,
                Stdout = string.Empty,
                Stderr = "Compilation failed. Please resolve the compiler diagnostics above.",
                ExecutionTimeMs = 0,
                MemoryAllocatedBytes = 0,
                Diagnostics = diagnostics,
                Analysis = analysis
            };
        }

        await _executionLock.WaitAsync(cancellationToken);
        try
        {
            var sw = Stopwatch.StartNew();
            long initialMem = GC.GetTotalAllocatedBytes(precise: false);

            var (stdout, stderr, success) = await Task.Run(() => RunAssemblyInIsolation(assemblyBytes), cancellationToken)
                .WaitAsync(TimeSpan.FromSeconds(4), cancellationToken);

            sw.Stop();
            long allocatedBytes = Math.Max(0, GC.GetTotalAllocatedBytes(precise: false) - initialMem);

            return new ExecutionResult
            {
                Success = success,
                Stdout = stdout,
                Stderr = stderr,
                ExecutionTimeMs = Math.Round(sw.Elapsed.TotalMilliseconds, 2),
                MemoryAllocatedBytes = allocatedBytes,
                Diagnostics = diagnostics,
                Analysis = analysis
            };
        }
        catch (TimeoutException)
        {
            return new ExecutionResult
            {
                Success = false,
                Stdout = string.Empty,
                Stderr = "Execution timed out (maximum 4.0 seconds exceeded). Check for infinite loops (while/for/recursion).",
                ExecutionTimeMs = 4000,
                MemoryAllocatedBytes = 0,
                Diagnostics = diagnostics,
                Analysis = analysis
            };
        }
        catch (Exception ex)
        {
            return new ExecutionResult
            {
                Success = false,
                Stdout = string.Empty,
                Stderr = $"Runtime exception: {ex.Message}",
                ExecutionTimeMs = 0,
                MemoryAllocatedBytes = 0,
                Diagnostics = diagnostics,
                Analysis = analysis
            };
        }
        finally
        {
            _executionLock.Release();
        }
    }

    private static (string Stdout, string Stderr, bool Success) RunAssemblyInIsolation(byte[] assemblyBytes)
    {
        var originalOut = Console.Out;
        var originalError = Console.Error;

        using var outWriter = new StringWriter();
        using var errWriter = new StringWriter();

        var alc = new AssemblyLoadContext($"Execution_{Guid.NewGuid():N}", isCollectible: true);

        try
        {
            Console.SetOut(outWriter);
            Console.SetError(errWriter);

            using var stream = new MemoryStream(assemblyBytes);
            var assembly = alc.LoadFromStream(stream);

            var entryPoint = assembly.EntryPoint;
            if (entryPoint == null)
            {
                return (string.Empty, "Entry point (Main method) not found in compiled assembly.", false);
            }

            var parameters = entryPoint.GetParameters().Length == 0 ? null : new object?[] { Array.Empty<string>() };
            entryPoint.Invoke(null, parameters);

            return (outWriter.ToString(), errWriter.ToString(), true);
        }
        catch (TargetInvocationException tie)
        {
            var inner = tie.InnerException ?? tie;
            return (outWriter.ToString(), $"Unhandled Runtime Exception: {inner.GetType().Name}: {inner.Message}\n{inner.StackTrace}", false);
        }
        catch (Exception ex)
        {
            return (outWriter.ToString(), $"Execution Error: {ex.Message}", false);
        }
        finally
        {
            Console.SetOut(originalOut);
            Console.SetError(originalError);
            alc.Unload();
        }
    }
}
