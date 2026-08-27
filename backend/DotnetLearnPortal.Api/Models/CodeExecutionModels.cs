namespace DotnetLearnPortal.Api.Models;

public class ExecuteCodeRequest
{
    public string Code { get; set; } = string.Empty;
    public string LanguageVersion { get; set; } = "Latest";
}

public class DiagnosticDto
{
    public string Id { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string Severity { get; set; } = "Error"; // Info, Warning, Error
    public int Line { get; set; }
    public int Column { get; set; }
    public int EndLine { get; set; }
    public int EndColumn { get; set; }
}

public class ExecutionResult
{
    public bool Success { get; set; }
    public string Stdout { get; set; } = string.Empty;
    public string Stderr { get; set; } = string.Empty;
    public double ExecutionTimeMs { get; set; }
    public long MemoryAllocatedBytes { get; set; }
    public List<DiagnosticDto> Diagnostics { get; set; } = new();
    public CodeAnalysisResult? Analysis { get; set; }
}

public class CodeAnalysisResult
{
    public List<TokenDto> Tokens { get; set; } = new();
    public AstNodeDto? AstRoot { get; set; }
    public List<IlInstructionDto> IlInstructions { get; set; } = new();
    public MemorySimulationDto MemorySimulation { get; set; } = new();
    public List<CompilerPipelineStepDto> PipelineSteps { get; set; } = new();
    public MetaphorSummaryDto MetaphorSummary { get; set; } = new();
}

public class TokenDto
{
    public string Kind { get; set; } = string.Empty;
    public string Text { get; set; } = string.Empty;
    public int Line { get; set; }
    public int Column { get; set; }
    public string Category { get; set; } = "Keyword"; // Keyword, Identifier, Literal, Punctuation, Operator
    public string Description { get; set; } = string.Empty;
}

public class AstNodeDto
{
    public string Kind { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public string Text { get; set; } = string.Empty;
    public int StartLine { get; set; }
    public int StartCol { get; set; }
    public int EndLine { get; set; }
    public int EndCol { get; set; }
    public string SimpleExplanation { get; set; } = string.Empty;
    public List<AstNodeDto> Children { get; set; } = new();
}

public class IlInstructionDto
{
    public string Offset { get; set; } = "IL_0000";
    public string OpCode { get; set; } = string.Empty;
    public string? Operand { get; set; }
    public string TechnicalExplanation { get; set; } = string.Empty;
    public string SimpleAnalogy { get; set; } = string.Empty;
    public string StackEffect { get; set; } = string.Empty; // e.g., "... -> ..., value"
}

public class MemorySimulationDto
{
    public List<StackFrameDto> StackFrames { get; set; } = new();
    public List<HeapObjectDto> HeapObjects { get; set; } = new();
    public GcSimulationDto GcState { get; set; } = new();
    public ExecutionFlowStepDto CurrentStep { get; set; } = new();
    public List<ExecutionFlowStepDto> ExecutionSteps { get; set; } = new();
}

public class StackFrameDto
{
    public string FrameId { get; set; } = "frame_0";
    public string MethodName { get; set; } = "Program.Main";
    public int LineNumber { get; set; }
    public List<MemoryVariableDto> Variables { get; set; } = new();
    public string SimpleMetaphor { get; set; } = "A neat stack of trays holding your local variables";
}

public class MemoryVariableDto
{
    public string Name { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
    public bool IsReferenceType { get; set; }
    public string? TargetHeapAddress { get; set; }
    public int SizeBytes { get; set; }
    public string MemoryLocation { get; set; } = "Stack";
    public string SimpleMetaphor { get; set; } = string.Empty;
}

public class HeapObjectDto
{
    public string Address { get; set; } = "0x00A1F0";
    public string TypeName { get; set; } = string.Empty;
    public int SizeBytes { get; set; }
    public int Generation { get; set; } = 0; // Gen 0, Gen 1, Gen 2, LOH
    public bool IsReachable { get; set; } = true;
    public string GcRootSource { get; set; } = "Stack Reference";
    public Dictionary<string, string> Fields { get; set; } = new();
    public string SimpleMetaphor { get; set; } = "A labeled package stored in the shared warehouse";
}

public class GcSimulationDto
{
    public int Gen0Count { get; set; }
    public int Gen1Count { get; set; }
    public int Gen2Count { get; set; }
    public long TotalAllocatedBytes { get; set; }
    public string NextAction { get; set; } = "Gen 0 collection will occur if threshold (256 KB) is exceeded";
    public string SimpleAnalogy { get; set; } = "The cleaning robot checks if any packages in the warehouse have lost their key tags";
}

public class ExecutionFlowStepDto
{
    public int StepIndex { get; set; }
    public int LineNumber { get; set; }
    public string CodeSnippet { get; set; } = string.Empty;
    public string ActionDescription { get; set; } = string.Empty;
    public string SimpleViewDescription { get; set; } = string.Empty;
    public string AdvancedViewDescription { get; set; } = string.Empty;
    public List<string> ChangedVariables { get; set; } = new();
}

public class CompilerPipelineStepDto
{
    public string StageName { get; set; } = string.Empty; // Lexing, Parsing, Roslyn Semantic Analysis, CIL Generation, JIT Compilation
    public string ToolName { get; set; } = string.Empty; // Lexer, Roslyn Parser, Roslyn Binder, IL Emitter, RyuJIT
    public string Status { get; set; } = "Success"; // Success, Warning, Error
    public string Summary { get; set; } = string.Empty;
    public string SimpleMetaphor { get; set; } = string.Empty;
    public string AdvancedTechnicalDetail { get; set; } = string.Empty;
    public List<string> Highlights { get; set; } = new();
}

public class MetaphorSummaryDto
{
    public string StackMetaphor { get; set; } = "The Stack is like a stack of cafeteria trays: ultra-fast to put things on and take off, but strictly last-in-first-out.";
    public string HeapMetaphor { get; set; } = "The Managed Heap is like a massive luggage room: items can be any size and stay as long as someone holds a claim tag.";
    public string GcMetaphor { get; set; } = "Garbage Collection is like an automated night cleaning crew that sweeps away luggage whose claim tags have been thrown away.";
    public string JitMetaphor { get; set; } = "The JIT (Just-In-Time) compiler is like a live translator who translates CIL recipe instructions into lightning-fast machine code right before the chef cooks.";
}
