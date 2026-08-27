using DotnetLearnPortal.Api.Models;

namespace DotnetLearnPortal.Api.Services;

public interface IRoslynCompilerService
{
    CodeAnalysisResult AnalyzeCode(string sourceCode);
    (bool Success, byte[]? AssemblyBytes, List<DiagnosticDto> Diagnostics) CompileToAssembly(string sourceCode);
}
