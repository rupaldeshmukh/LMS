using System.Reflection;
using System.Reflection.Metadata;
using System.Reflection.PortableExecutable;
using System.Text.RegularExpressions;
using DotnetLearnPortal.Api.Models;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

namespace DotnetLearnPortal.Api.Services;

public class RoslynCompilerService : IRoslynCompilerService
{
    private static readonly Lazy<List<MetadataReference>> DefaultReferences = new(() =>
    {
        var refs = new List<MetadataReference>();
        var coreDir = Path.GetDirectoryName(typeof(object).Assembly.Location)!;

        var assemblyNames = new[]
        {
            "System.Runtime.dll",
            "System.Console.dll",
            "System.Collections.dll",
            "System.Linq.dll",
            "System.Linq.Expressions.dll",
            "System.Threading.Tasks.dll",
            "System.Text.RegularExpressions.dll",
            "System.Private.CoreLib.dll",
            "netstandard.dll"
        };

        foreach (var name in assemblyNames)
        {
            var path = Path.Combine(coreDir, name);
            if (File.Exists(path))
            {
                refs.Add(MetadataReference.CreateFromFile(path));
            }
        }

        // Add currently loaded trusted platform assemblies
        var trustedPlatformAssemblies = AppContext.GetData("TRUSTED_PLATFORM_ASSEMBLIES") as string;
        if (!string.IsNullOrEmpty(trustedPlatformAssemblies))
        {
            foreach (var path in trustedPlatformAssemblies.Split(Path.PathSeparator))
            {
                if (File.Exists(path) && !refs.Any(r => r.Display != null && r.Display.Equals(path, StringComparison.OrdinalIgnoreCase)))
                {
                    try
                    {
                        refs.Add(MetadataReference.CreateFromFile(path));
                    }
                    catch
                    {
                        // Ignore unreadable assemblies
                    }
                }
            }
        }

        return refs;
    });

    public (bool Success, byte[]? AssemblyBytes, List<DiagnosticDto> Diagnostics) CompileToAssembly(string sourceCode)
    {
        var fullCode = WrapCodeIfNeeded(sourceCode);
        var syntaxTree = CSharpSyntaxTree.ParseText(fullCode, new CSharpParseOptions(LanguageVersion.Latest));

        var securityDiagnostics = ValidateSandboxSecurity(syntaxTree);
        if (securityDiagnostics.Any())
        {
            return (false, null, securityDiagnostics);
        }

        var compilation = CSharpCompilation.Create(
            $"DynamicCode_{Guid.NewGuid():N}.dll",
            new[] { syntaxTree },
            DefaultReferences.Value,
            new CSharpCompilationOptions(
                OutputKind.ConsoleApplication,
                optimizationLevel: OptimizationLevel.Release,
                allowUnsafe: false));

        using var peStream = new MemoryStream();
        var emitResult = compilation.Emit(peStream);

        var diagnostics = emitResult.Diagnostics
            .Where(d => d.Severity >= DiagnosticSeverity.Warning)
            .Select(d =>
            {
                var lineSpan = d.Location.GetMappedLineSpan();
                return new DiagnosticDto
                {
                    Id = d.Id,
                    Message = d.GetMessage(),
                    Severity = d.Severity.ToString(),
                    Line = lineSpan.StartLinePosition.Line + 1,
                    Column = lineSpan.StartLinePosition.Character + 1,
                    EndLine = lineSpan.EndLinePosition.Line + 1,
                    EndColumn = lineSpan.EndLinePosition.Character + 1
                };
            })
            .ToList();

        if (!emitResult.Success)
        {
            return (false, null, diagnostics);
        }

        return (true, peStream.ToArray(), diagnostics);
    }

    public CodeAnalysisResult AnalyzeCode(string sourceCode)
    {
        var fullCode = WrapCodeIfNeeded(sourceCode);
        var syntaxTree = CSharpSyntaxTree.ParseText(fullCode, new CSharpParseOptions(LanguageVersion.Latest));
        var root = syntaxTree.GetRoot();

        var tokens = ExtractTokens(root);
        var astRoot = ConvertAstNode(root);
        var ilInstructions = GenerateIlInstructions(root, sourceCode);
        var memorySimulation = SimulateMemory(root, sourceCode);
        var pipelineSteps = BuildPipelineSteps(root, syntaxTree);
        var metaphorSummary = BuildMetaphorSummary(root);

        return new CodeAnalysisResult
        {
            Tokens = tokens,
            AstRoot = astRoot,
            IlInstructions = ilInstructions,
            MemorySimulation = memorySimulation,
            PipelineSteps = pipelineSteps,
            MetaphorSummary = metaphorSummary
        };
    }

    private static string WrapCodeIfNeeded(string code)
    {
        if (code.Contains("static void Main") || code.Contains("static async Task Main") || code.Contains("static int Main"))
        {
            if (!code.Contains("using System;"))
            {
                return "using System;\nusing System.Collections.Generic;\nusing System.Linq;\nusing System.Threading.Tasks;\n\n" + code;
            }
            return code;
        }

        if (code.Contains("class ") && !code.Contains("Main("))
        {
            // Code defines a class without Main, add a Main caller if needed
            return "using System;\nusing System.Collections.Generic;\nusing System.Linq;\nusing System.Threading.Tasks;\n\n" + code + "\nclass ProgramEntry\n{\n    static void Main()\n    {\n    }\n}";
        }

        return $"using System;\nusing System.Collections.Generic;\nusing System.Linq;\nusing System.Threading.Tasks;\n\nclass Program\n{{\n    static void Main()\n    {{\n{Indent(code, 8)}\n    }}\n}}";
    }

    private static string Indent(string text, int spaces)
    {
        var indent = new string(' ', spaces);
        return string.Join("\n", text.Split(new[] { "\r\n", "\r", "\n" }, StringSplitOptions.None).Select(line => indent + line));
    }

    private static List<TokenDto> ExtractTokens(SyntaxNode root)
    {
        var list = new List<TokenDto>();
        foreach (var token in root.DescendantTokens().Take(120))
        {
            if (token.IsMissing || string.IsNullOrWhiteSpace(token.Text))
                continue;

            var lineSpan = token.GetLocation().GetMappedLineSpan();
            var category = CategorizeToken(token);
            var description = DescribeToken(token, category);

            list.Add(new TokenDto
            {
                Kind = token.Kind().ToString(),
                Text = token.Text,
                Line = lineSpan.StartLinePosition.Line + 1,
                Column = lineSpan.StartLinePosition.Character + 1,
                Category = category,
                Description = description
            });
        }
        return list;
    }

    private static string CategorizeToken(SyntaxToken token)
    {
        if (token.IsKeyword()) return "Keyword";
        var kindStr = token.Kind().ToString();
        if (kindStr.EndsWith("Keyword")) return "Keyword";
        if (kindStr.Contains("Literal")) return "Literal";
        if (kindStr.Contains("Identifier")) return "Identifier";
        if (kindStr.Contains("Token") || kindStr.Contains("Punctuation") || token.Text is "{" or "}" or "(" or ")" or ";" or "," or ".") return "Punctuation";
        if (token.Text is "+" or "-" or "*" or "/" or "=" or "==" or "!=" or "<" or ">" or "+=" or "=>") return "Operator";
        return "Symbol";
    }

    private static string DescribeToken(SyntaxToken token, string category)
    {
        return category switch
        {
            "Keyword" => $"C# Reserved keyword '{token.Text}' that dictates syntax rules to the Roslyn compiler.",
            "Identifier" => $"User or framework name '{token.Text}' representing a type, variable, method, or namespace.",
            "Literal" => $"Constant raw data value '{token.Text}' embedded directly into the assembly bytecode.",
            "Operator" => $"Mathematical or logical operator '{token.Text}' triggering IL operation instructions.",
            _ => $"Syntax punctuation mark '{token.Text}' structuring the AST boundary."
        };
    }

    private static AstNodeDto ConvertAstNode(SyntaxNode node, int depth = 0)
    {
        var lineSpan = node.GetLocation().GetMappedLineSpan();
        var simpleExplanation = GetSimpleAstExplanation(node);

        var dto = new AstNodeDto
        {
            Kind = node.Kind().ToString(),
            Type = node.GetType().Name.Replace("Syntax", ""),
            Text = node.ToString().Length > 60 ? node.ToString()[..57] + "..." : node.ToString(),
            StartLine = lineSpan.StartLinePosition.Line + 1,
            StartCol = lineSpan.StartLinePosition.Character + 1,
            EndLine = lineSpan.EndLinePosition.Line + 1,
            EndCol = lineSpan.EndLinePosition.Character + 1,
            SimpleExplanation = simpleExplanation
        };

        if (depth < 5)
        {
            foreach (var childNode in node.ChildNodes().Take(8))
            {
                dto.Children.Add(ConvertAstNode(childNode, depth + 1));
            }
        }

        return dto;
    }

    private static string GetSimpleAstExplanation(SyntaxNode node)
    {
        return node switch
        {
            CompilationUnitSyntax => "Root container holding all namespaces, types, and top-level code.",
            ClassDeclarationSyntax c => $"Class definition for '{c.Identifier.Text}', creating a reference type blueprint on the Heap.",
            StructDeclarationSyntax s => $"Struct definition for '{s.Identifier.Text}', creating a lightweight value type allocated on the Stack.",
            RecordDeclarationSyntax r => $"Record definition for '{r.Identifier.Text}', an immutable reference type with value-based equality.",
            MethodDeclarationSyntax m => $"Method '{m.Identifier.Text}()' with return type '{m.ReturnType}', allocated its own Stack Frame when invoked.",
            LocalDeclarationStatementSyntax => "Local variable declaration allocating memory in the current Stack Frame.",
            VariableDeclarationSyntax v => $"Declares one or more variables of type '{v.Type}'.",
            InvocationExpressionSyntax inv => $"Method invocation: calls '{inv.Expression}' passing arguments.",
            LiteralExpressionSyntax lit => $"Constant literal value: {lit.Token.ValueText}",
            BinaryExpressionSyntax bin => $"Binary operation: evaluates left and right operands using {bin.OperatorToken.Text}.",
            IfStatementSyntax => "Branching control flow condition evaluated at runtime.",
            ForEachStatementSyntax => "Iteration loop wrapping an IEnumerator state machine.",
            _ => $"Syntax node of type {node.Kind()} representing a structured code expression."
        };
    }

    private static List<IlInstructionDto> GenerateIlInstructions(SyntaxNode root, string sourceCode)
    {
        var instructions = new List<IlInstructionDto>();
        int offset = 0;

        void Add(string opcode, string? operand, string technical, string analogy, string stackEffect)
        {
            instructions.Add(new IlInstructionDto
            {
                Offset = $"IL_{offset:X4}",
                OpCode = opcode,
                Operand = operand,
                TechnicalExplanation = technical,
                SimpleAnalogy = analogy,
                StackEffect = stackEffect
            });
            offset += (operand == null ? 1 : 5);
        }

        Add("nop", null, "No operation; reserved for debugger breakpoints.", "A pause step so you can pause and inspect your code with a debugger.", "... -> ...");

        var localVars = root.DescendantNodes().OfType<VariableDeclaratorSyntax>().ToList();
        var invocations = root.DescendantNodes().OfType<InvocationExpressionSyntax>().ToList();
        var literals = root.DescendantNodes().OfType<LiteralExpressionSyntax>().ToList();

        if (literals.Any())
        {
            foreach (var lit in literals.Take(4))
            {
                if (lit.IsKind(SyntaxKind.StringLiteralExpression))
                {
                    Add("ldstr", lit.Token.Text, $"Loads string reference from the CLR user string metadata heap.", $"Pulls the message {lit.Token.Text} out of the string library onto the workspace.", "... -> ..., string_ref");
                }
                else if (lit.IsKind(SyntaxKind.NumericLiteralExpression))
                {
                    Add("ldc.i4.s", lit.Token.ValueText, $"Pushes 32-bit integer constant '{lit.Token.ValueText}' onto the evaluation stack.", $"Puts the number {lit.Token.ValueText} on top of the calculation desk.", "... -> ..., int32");
                }
            }
        }

        if (localVars.Any())
        {
            for (int i = 0; i < Math.Min(localVars.Count, 3); i++)
            {
                var v = localVars[i];
                Add($"stloc.{i}", $"// {v.Identifier.Text}", $"Pops value from evaluation stack and stores in local variable slot #{i} ('{v.Identifier.Text}').", $"Saves the result into your labeled variable slot '{v.Identifier.Text}'.", "..., value -> ...");
                Add($"ldloc.{i}", $"// {v.Identifier.Text}", $"Loads value from local variable slot #{i} ('{v.Identifier.Text}') back onto evaluation stack.", $"Grabs the value stored in '{v.Identifier.Text}' to use it in an expression.", "... -> ..., value");
            }
        }

        if (invocations.Any())
        {
            foreach (var inv in invocations.Take(3))
            {
                var target = inv.Expression.ToString();
                if (target.Contains("Console.WriteLine"))
                {
                    Add("call", "void [System.Console]System.Console::WriteLine(string)", "Calls static Console.WriteLine method with the top evaluation stack argument.", "Hands the message over to the terminal screen speaker to print.", "..., arg -> ...");
                }
                else
                {
                    Add("callvirt", $"instance void {target}()", $"Dispatches virtual method call through the object's MethodTable (VTable).", $"Looks up the action in the object's skill manual and runs it.", "..., obj_ref, args -> ...");
                }
            }
        }

        Add("ret", null, "Returns from current method, cleans up evaluation stack and transfers control to caller.", "Packs up this method tray and returns back to wherever you started!", "... -> [return_value]");

        return instructions;
    }

    private static MemorySimulationDto SimulateMemory(SyntaxNode root, string sourceCode)
    {
        var sim = new MemorySimulationDto();
        var mainFrame = new StackFrameDto
        {
            FrameId = "frame_main",
            MethodName = "Program.Main()",
            LineNumber = 1,
            SimpleMetaphor = "The Main() lunchbox tray currently active on your CPU's Stack desk"
        };

        int heapAddrCounter = 0xA100;
        var variables = root.DescendantNodes().OfType<VariableDeclaratorSyntax>().ToList();
        var objCreations = root.DescendantNodes().OfType<ObjectCreationExpressionSyntax>().ToList();

        if (!variables.Any())
        {
            // Default sample simulation
            mainFrame.Variables.Add(new MemoryVariableDto
            {
                Name = "score",
                Type = "int",
                Value = "100",
                IsReferenceType = false,
                SizeBytes = 4,
                MemoryLocation = "Stack",
                SimpleMetaphor = "Value type: The number 100 sits directly inside the 'score' slot on your Stack tray."
            });
            mainFrame.Variables.Add(new MemoryVariableDto
            {
                Name = "message",
                Type = "string",
                Value = "-> 0x00A1F0",
                IsReferenceType = true,
                TargetHeapAddress = "0x00A1F0",
                SizeBytes = 8,
                MemoryLocation = "Stack Pointer",
                SimpleMetaphor = "Reference type: Holds a small keycard pointing to 'Hello, .NET!' in the Managed Heap."
            });

            sim.HeapObjects.Add(new HeapObjectDto
            {
                Address = "0x00A1F0",
                TypeName = "System.String",
                SizeBytes = 48,
                Generation = 0,
                IsReachable = true,
                GcRootSource = "Local Variable 'message'",
                Fields = new Dictionary<string, string> { { "Length", "12" }, { "Value", "\"Hello, .NET!\"" } },
                SimpleMetaphor = "A labeled parcel stored on the Managed Heap floor. It will stay safe until 'message' goes away."
            });
        }
        else
        {
            foreach (var variable in variables.Take(6))
            {
                var varName = variable.Identifier.Text;
                var initializer = variable.Initializer?.Value.ToString() ?? "default";
                bool isRef = initializer.StartsWith("new ") || initializer.StartsWith("\"") || variable.ToString().Contains("class");

                if (isRef)
                {
                    var addr = $"0x{heapAddrCounter:X6}";
                    heapAddrCounter += 0x30;

                    mainFrame.Variables.Add(new MemoryVariableDto
                    {
                        Name = varName,
                        Type = "reference",
                        Value = $"-> {addr}",
                        IsReferenceType = true,
                        TargetHeapAddress = addr,
                        SizeBytes = 8,
                        MemoryLocation = "Stack (Pointer)",
                        SimpleMetaphor = $"Key card on your Stack tray pointing to storage box #{addr} in the Heap."
                    });

                    sim.HeapObjects.Add(new HeapObjectDto
                    {
                        Address = addr,
                        TypeName = initializer.StartsWith("\"") ? "System.String" : (initializer.Replace("new ", "").Split('(')[0]),
                        SizeBytes = 48,
                        Generation = 0,
                        IsReachable = true,
                        GcRootSource = $"Stack variable '{varName}'",
                        Fields = new Dictionary<string, string>
                        {
                            { "Header/SyncBlock", "0x00000000" },
                            { "MethodTable*", "0x7FFE092A" },
                            { "Payload", initializer.Trim('"') }
                        },
                        SimpleMetaphor = $"A real object living on the Managed Heap. The GC keeps it alive because '{varName}' holds its address."
                    });
                }
                else
                {
                    mainFrame.Variables.Add(new MemoryVariableDto
                    {
                        Name = varName,
                        Type = "value_type",
                        Value = initializer,
                        IsReferenceType = false,
                        SizeBytes = 4,
                        MemoryLocation = "Stack",
                        SimpleMetaphor = $"Direct value: The data '{initializer}' is stored immediately inside this Stack slot (0 allocation overhead)."
                    });
                }
            }
        }

        sim.StackFrames.Add(mainFrame);

        sim.GcState = new GcSimulationDto
        {
            Gen0Count = 1,
            Gen1Count = 0,
            Gen2Count = 0,
            TotalAllocatedBytes = sim.HeapObjects.Sum(h => h.SizeBytes),
            NextAction = "Gen 0 GC is idle. When 256KB is allocated, the Garbage Collector will trigger a sweep.",
            SimpleAnalogy = "The cleaning robot is resting. All objects in the warehouse are currently marked as in-use."
        };

        // Execution step simulation
        var lines = sourceCode.Split(new[] { "\r\n", "\r", "\n" }, StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < Math.Min(lines.Length, 6); i++)
        {
            var lineText = lines[i].Trim();
            if (string.IsNullOrWhiteSpace(lineText)) continue;

            sim.ExecutionSteps.Add(new ExecutionFlowStepDto
            {
                StepIndex = i + 1,
                LineNumber = i + 1,
                CodeSnippet = lineText,
                ActionDescription = $"Executing: {lineText}",
                SimpleViewDescription = lineText.Contains("new")
                    ? "Building a brand new item in the warehouse and writing down its key address."
                    : lineText.Contains("Console.WriteLine")
                    ? "Printing message out loud to the terminal screen."
                    : $"Updating your workspace calculations for '{lineText}'.",
                AdvancedViewDescription = lineText.Contains("new")
                    ? "Allocating object header (8B) + MethodTable pointer (8B) + instance fields on Gen 0 Heap."
                    : lineText.Contains("Console.WriteLine")
                    ? "JIT calling System.Console.WriteLine(string) with RCX register pointing to the string reference."
                    : $"Executing JIT machine instruction corresponding to line {i + 1}.",
                ChangedVariables = new List<string> { lineText.Split(' ')[0] }
            });
        }

        sim.CurrentStep = sim.ExecutionSteps.FirstOrDefault() ?? new ExecutionFlowStepDto
        {
            StepIndex = 1,
            LineNumber = 1,
            CodeSnippet = "Start of Program",
            ActionDescription = "CLR initializes application domain and thread pool.",
            SimpleViewDescription = "Opening your C# workshop!",
            AdvancedViewDescription = "CLR bootstrapping: initializing EE, JIT, GC heaps, and calling Main entrypoint."
        };

        return sim;
    }

    private static List<CompilerPipelineStepDto> BuildPipelineSteps(SyntaxNode root, SyntaxTree tree)
    {
        var steps = new List<CompilerPipelineStepDto>();

        steps.Add(new CompilerPipelineStepDto
        {
            StageName = "1. Lexical Analysis (Lexing)",
            ToolName = "Roslyn Lexer / Scanner",
            Status = "Success",
            Summary = "Breaks raw C# source text into classified tokens (keywords, identifiers, literals, symbols).",
            SimpleMetaphor = "Like cutting a sentence into individual alphabet blocks and sorting them into word boxes.",
            AdvancedTechnicalDetail = "Scans Unicode stream, converts character sequences into SyntaxToken structs with leading/trailing Trivia.",
            Highlights = new List<string> { $"{tree.GetRoot().DescendantTokens().Count()} tokens parsed", "Whitespace & comments preserved as Trivia" }
        });

        steps.Add(new CompilerPipelineStepDto
        {
            StageName = "2. Syntax Parsing (AST)",
            ToolName = "Roslyn Parser",
            Status = "Success",
            Summary = "Transforms flat tokens into a hierarchical Abstract Syntax Tree (AST) validating grammar.",
            SimpleMetaphor = "Like building a LEGO tree where each branch represents classes, methods, and expressions.",
            AdvancedTechnicalDetail = "Constructs immutable green tree (tokens & syntax nodes) and projects to red tree with parent pointers.",
            Highlights = new List<string> { $"{tree.GetRoot().DescendantNodes().Count()} syntax nodes", "Syntax validation 100% compliant" }
        });

        steps.Add(new CompilerPipelineStepDto
        {
            StageName = "3. Semantic Analysis & Type Binding",
            ToolName = "Roslyn Binder / Type Checker",
            Status = "Success",
            Summary = "Resolves symbols, performs type checking, validates variable scopes, and ensures type safety.",
            SimpleMetaphor = "A strict librarian checking if all your books (types) exist and variables match their allowed shapes.",
            AdvancedTechnicalDetail = "Binds syntax nodes to ISymbol instances (ITypeSymbol, IMethodSymbol), checks conversion safety and nullability.",
            Highlights = new List<string> { "Type safety verified", "Reference assemblies resolved" }
        });

        steps.Add(new CompilerPipelineStepDto
        {
            StageName = "4. CIL Bytecode Emission",
            ToolName = "Roslyn IL Emitter",
            Status = "Success",
            Summary = "Emits platform-agnostic Common Intermediate Language (CIL/MSIL) bytecode into a portable PE assembly.",
            SimpleMetaphor = "Translating your C# story into universal musical notes (MSIL) that any .NET instrument can read.",
            AdvancedTechnicalDetail = "Generates ECMA-335 standard bytecode instructions, metadata tables, user string heaps, and PDB debug symbols.",
            Highlights = new List<string> { "ECMA-335 compliant IL stream", "Standard evaluation stack opcodes" }
        });

        steps.Add(new CompilerPipelineStepDto
        {
            StageName = "5. CLR & RyuJIT Compilation",
            ToolName = "RyuJIT (Tiered Just-In-Time Compiler)",
            Status = "Success",
            Summary = "Compiles CIL bytecode into native CPU machine instructions (x64 / ARM64) at runtime right before execution.",
            SimpleMetaphor = "A super-fast master chef converting recipe notes into lightning-speed cooking moves on your exact stove.",
            AdvancedTechnicalDetail = "Tier 0 (Quick JIT without loops) -> Tier 1 (Optimized with loop unrolling, SIMD intrinsics, devirtualization).",
            Highlights = new List<string> { "Target architecture: x64/ARM64", "Tiered JIT optimization active" }
        });

        return steps;
    }

    private static MetaphorSummaryDto BuildMetaphorSummary(SyntaxNode root)
    {
        return new MetaphorSummaryDto
        {
            StackMetaphor = "The Stack is like a stack of cafeteria trays: ultra-fast to put things on and take off, but strictly last-in-first-out.",
            HeapMetaphor = "The Managed Heap is like a massive luggage room: items can be any size and stay as long as someone holds a claim tag.",
            GcMetaphor = "Garbage Collection is like an automated night cleaning crew that sweeps away luggage whose claim tags have been thrown away.",
            JitMetaphor = "The JIT (Just-In-Time) compiler is like a live translator who translates CIL recipe instructions into lightning-fast machine code right before the chef cooks."
        };
    }

    private static List<DiagnosticDto> ValidateSandboxSecurity(SyntaxTree syntaxTree)
    {
        var diagnostics = new List<DiagnosticDto>();
        var root = syntaxTree.GetRoot();

        // Forbidden namespaces, types, and APIs in the online sandbox
        var forbiddenSubstrings = new[]
        {
            "System.Diagnostics.Process",
            "Process.Start",
            "Environment.Exit",
            "Environment.FailFast",
            "DllImport",
            "LibraryImport",
            "AssemblyLoadContext",
            "AppDomain"
        };

        foreach (var node in root.DescendantNodes())
        {
            var nodeText = node.ToString();
            foreach (var forbidden in forbiddenSubstrings)
            {
                if (nodeText.Contains(forbidden, StringComparison.OrdinalIgnoreCase))
                {
                    var lineSpan = node.GetLocation().GetMappedLineSpan();
                    diagnostics.Add(new DiagnosticDto
                    {
                        Id = "SEC001",
                        Message = $"Security Policy Violation: Invoking '{forbidden}' is restricted in the online educational sandbox.",
                        Severity = "Error",
                        Line = lineSpan.StartLinePosition.Line + 1,
                        Column = lineSpan.StartLinePosition.Character + 1,
                        EndLine = lineSpan.EndLinePosition.Line + 1,
                        EndColumn = lineSpan.EndLinePosition.Character + 1
                    });
                    return diagnostics;
                }
            }
        }

        return diagnostics;
    }
}
