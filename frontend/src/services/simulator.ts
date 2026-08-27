import { CodeAnalysisResult, ExecutionResult, AstNodeDto, TokenDto, IlInstructionDto, MemorySimulationDto, CompilerPipelineStepDto, StackFrameDto, HeapObjectDto, MemoryVariableDto } from '../types';

export function simulateCodeAnalysis(code: string): CodeAnalysisResult {
  const lines = code.split('\n');
  const tokens: TokenDto[] = [];
  const words = code.split(/([ \t\n\r\(\)\{\}\[\]\.;,\+\-\*\/=><!&\|:"])/).filter(Boolean);

  let line = 1;
  let col = 1;
  for (const w of words) {
    if (w === '\n') {
      line++;
      col = 1;
      continue;
    }
    if (/^\s+$/.test(w)) {
      col += w.length;
      continue;
    }

    const isKeyword = /^(using|namespace|class|struct|record|interface|public|private|protected|static|void|int|string|bool|double|float|decimal|var|new|if|else|switch|case|default|return|async|await|Task|foreach|in|while|for|break|continue|try|catch|finally|throw|is|as|true|false|null)$/.test(w);
    const isNumber = /^\d+(\.\d+)?$/.test(w);
    const isString = /^".*"$/.test(w) || w.startsWith('"');
    const isOperator = /^[\+\-\*\/=><!&\|\?:]+$/.test(w);
    const isPunctuation = /^[\{\}\(\)\[\]\.;,]$/.test(w);

    const category = isKeyword ? 'Keyword' : isNumber || isString ? 'Literal' : isOperator ? 'Operator' : isPunctuation ? 'Punctuation' : 'Identifier';

    tokens.push({
      kind: `${category}Token`,
      text: w,
      line,
      column: col,
      category: category as any,
      description: isKeyword
        ? `C# reserved keyword '${w}'`
        : isOperator
        ? `Operator '${w}'`
        : isLiteral(category)
        ? `Literal value '${w}'`
        : `Identifier '${w}'`
    });

    col += w.length;
  }

  // Parse variables from code to reflect in Stack & Heap
  const stackVariables: MemoryVariableDto[] = [];
  const heapObjects: HeapObjectDto[] = [];

  const varRegex = /(?:(?:int|double|float|bool|char|decimal|var|string|Person|Student|byte\[\])\s+([a-zA-Z_]\w*)\s*=\s*([^;]+);)/g;
  let varMatch;
  let heapCounter = 1;

  while ((varMatch = varRegex.exec(code)) !== null) {
    const varName = varMatch[1];
    const rawVal = varMatch[2].trim();

    const isString = rawVal.startsWith('"') || rawVal.startsWith('$"');
    const isObj = rawVal.startsWith('new ');
    const isNum = /^\d+$/.test(rawVal);
    const isBool = rawVal === 'true' || rawVal === 'false';

    if (isString) {
      const hexAddr = `0x00A${heapCounter}F0`;
      const cleanVal = rawVal.replace(/^[\$"]+|["]+$/g, '');
      stackVariables.push({
        name: varName,
        type: 'string (Reference Type)',
        value: `-> ${hexAddr}`,
        isReferenceType: true,
        targetHeapAddress: hexAddr,
        sizeBytes: 8,
        memoryLocation: `Stack Slot #${stackVariables.length} (Pointer)`,
        simpleMetaphor: `Reference Type: Holds a small luggage claim tag pointing to ${hexAddr} in the Heap.`
      });

      heapObjects.push({
        address: hexAddr,
        typeName: 'System.String',
        sizeBytes: 32 + cleanVal.length * 2,
        generation: 0,
        isReachable: true,
        gcRootSource: `Stack pointer '${varName}'`,
        fields: {
          "Length": `${cleanVal.length}`,
          "Chars": `"${cleanVal}"`
        },
        simpleMetaphor: `The real string "${cleanVal}" stored in the Managed Heap warehouse floor.`
      });
      heapCounter++;
    } else if (isObj) {
      const hexAddr = `0x00B${heapCounter}80`;
      const typeNameMatch = /new\s+([a-zA-Z_]\w*)/.exec(rawVal);
      const typeName = typeNameMatch ? typeNameMatch[1] : 'Object';

      stackVariables.push({
        name: varName,
        type: `${typeName} (Reference Type)`,
        value: `-> ${hexAddr}`,
        isReferenceType: true,
        targetHeapAddress: hexAddr,
        sizeBytes: 8,
        memoryLocation: `Stack Slot #${stackVariables.length} (Pointer)`,
        simpleMetaphor: `Reference Type: Holds keycard to ${typeName} instance in Heap at ${hexAddr}.`
      });

      heapObjects.push({
        address: hexAddr,
        typeName: typeName,
        sizeBytes: 64,
        generation: 0,
        isReachable: true,
        gcRootSource: `Stack pointer '${varName}'`,
        fields: {
          "Header/SyncBlock": "0x00000000",
          "MethodTable*": `0x7FFE00${heapCounter}0`
        },
        simpleMetaphor: `Heap object holding fields and properties for ${varName}.`
      });
      heapCounter++;
    } else {
      const typeStr = isNum ? 'int (Value Type)' : isBool ? 'bool (Value Type)' : 'var (Value Type)';
      stackVariables.push({
        name: varName,
        type: typeStr,
        value: rawVal,
        isReferenceType: false,
        sizeBytes: 4,
        memoryLocation: `Stack Slot #${stackVariables.length}`,
        simpleMetaphor: `Value Type: ${rawVal} lives directly inside the Stack slot with 0 heap allocation!`
      });
    }
  }

  // Fallback defaults if no variables matched
  if (stackVariables.length === 0) {
    stackVariables.push(
      {
        name: "x",
        type: "int (Value Type)",
        value: "42",
        isReferenceType: false,
        sizeBytes: 4,
        memoryLocation: "Stack Slot #0",
        simpleMetaphor: "Value Type: 42 lives right inside the variable slot with 0 heap allocation!"
      },
      {
        name: "greeting",
        type: "string (Reference Type)",
        value: "-> 0x00A1F0",
        isReferenceType: true,
        targetHeapAddress: "0x00A1F0",
        sizeBytes: 8,
        memoryLocation: "Stack Slot #1 (Pointer)",
        simpleMetaphor: "Reference Type: Holds a small luggage claim tag pointing to 0x00A1F0 in the Heap."
      }
    );
  }

  if (heapObjects.length === 0) {
    heapObjects.push({
      address: "0x00A1F0",
      typeName: "System.String",
      sizeBytes: 48,
      generation: 0,
      isReachable: true,
      gcRootSource: "Local Stack variable 'greeting'",
      fields: {
        "Header/SyncBlock": "0x00000000",
        "MethodTable*": "0x7FFE0042",
        "Length": "14",
        "Chars": "\"Hello, World!\""
      },
      simpleMetaphor: "The real text object stored in the warehouse floor. The GC keeps it alive because greeting points to it."
    });
  }

  // Build AST Tree
  const astRoot: AstNodeDto = {
    kind: "CompilationUnit",
    type: "CompilationUnit",
    text: "Root C# Program",
    startLine: 1,
    startCol: 1,
    endLine: lines.length,
    endCol: lines[lines.length - 1]?.length || 1,
    simpleExplanation: "Root container holding namespaces and code structures.",
    children: [
      {
        kind: "ClassDeclaration",
        type: "ClassDeclaration",
        text: "class Program",
        startLine: 1,
        startCol: 1,
        endLine: lines.length,
        endCol: 1,
        simpleExplanation: "Class blueprint container on the Managed Heap.",
        children: [
          {
            kind: "MethodDeclaration",
            type: "MethodDeclaration",
            text: "Main()",
            startLine: 1,
            startCol: 1,
            endLine: lines.length,
            endCol: 1,
            simpleExplanation: "Application entry point method; creates initial Stack Frame.",
            children: lines.slice(0, 5).map((l, idx) => ({
              kind: "Statement",
              type: "Statement",
              text: l.trim().slice(0, 40),
              startLine: idx + 1,
              startCol: 5,
              endLine: idx + 1,
              endCol: l.length,
              simpleExplanation: `Statement #${idx + 1}: ${l.trim().slice(0, 30)}`,
              children: []
            }))
          }
        ]
      }
    ]
  };

  // Generate IL instructions
  const ilInstructions: IlInstructionDto[] = [
    { offset: "IL_0000", opCode: "nop", operand: undefined, technicalExplanation: "No operation; debugger landing hook.", simpleAnalogy: "A stepping stone so you can pause and inspect with a debugger.", stackEffect: "... -> ..." },
    { offset: "IL_0001", opCode: "ldstr", operand: "\"Executing C# Program...\"", technicalExplanation: "Pushes string reference from CLR UserString heap onto evaluation stack.", simpleAnalogy: "Pulls your string text off the shelf and holds it ready.", stackEffect: "... -> ..., string_ref" },
    { offset: "IL_0006", opCode: "call", operand: "System.Console::WriteLine(string)", technicalExplanation: "Calls static method Console.WriteLine passing top evaluation item.", simpleAnalogy: "Hands the text to the computer screen speaker to print.", stackEffect: "..., string_ref -> ..." },
    { offset: "IL_000B", opCode: "ret", operand: undefined, technicalExplanation: "Pops method stack frame and transfers control to caller.", simpleAnalogy: "Packs up the method tray and exits cleanly!", stackEffect: "... -> [result]" }
  ];

  // Memory Simulation
  const memorySimulation: MemorySimulationDto = {
    stackFrames: [
      {
        frameId: "frame_main",
        methodName: "Program.Main()",
        lineNumber: 1,
        simpleMetaphor: "The Main() lunchbox tray holding your active local variables on the Stack desk.",
        variables: stackVariables
      }
    ],
    heapObjects: heapObjects,
    gcState: {
      gen0Count: heapObjects.length > 2 ? 2 : 1,
      gen1Count: 0,
      gen2Count: 0,
      totalAllocatedBytes: 1024 + heapObjects.reduce((acc, o) => acc + o.sizeBytes, 0),
      nextAction: "Gen 0 GC is idle (allocated low threshold).",
      simpleAnalogy: "The cleaning robot is resting. All objects in the warehouse have valid claim tags."
    },
    currentStep: {
      stepIndex: 1,
      lineNumber: 1,
      codeSnippet: lines[0] || "Start",
      actionDescription: "CLR bootstraps execution and pushes Main() stack frame.",
      simpleViewDescription: "Opening the workshop and setting up your first desk tray!",
      advancedViewDescription: "CLR initializing Execution Engine, Tier 0 RyuJIT compiling entrypoint, allocating RSP frame.",
      changedVariables: []
    },
    executionSteps: lines.map((l, i) => ({
      stepIndex: i + 1,
      lineNumber: i + 1,
      codeSnippet: l.trim(),
      actionDescription: `Executing line ${i + 1}: ${l.trim()}`,
      simpleViewDescription: l.includes("Console.WriteLine") ? "Speaking text to the output screen!" : "Calculating and updating variable slot.",
      advancedViewDescription: `Executing JIT machine code for line ${i + 1}.`,
      changedVariables: [l.split(' ')[0]]
    })).filter(s => s.codeSnippet.length > 0)
  };

  const pipelineSteps: CompilerPipelineStepDto[] = [
    {
      stageName: "1. Lexical Analysis (Lexing)",
      toolName: "Roslyn Lexer",
      status: "Success",
      summary: `Parsed ${tokens.length} tokens (Keywords, Identifiers, Literals).`,
      simpleMetaphor: "Chopping words into individual colored alphabet tiles.",
      advancedTechnicalDetail: "Converts UTF-8 characters to SyntaxToken structs preserving Trivia.",
      highlights: [`${tokens.length} tokens generated`, "Zero syntax trivia loss"]
    },
    {
      stageName: "2. Syntax Parsing (AST)",
      toolName: "Roslyn Parser",
      status: "Success",
      summary: "Generated hierarchical Abstract Syntax Tree.",
      simpleMetaphor: "Assembling LEGO blocks into classes, methods, and expressions.",
      advancedTechnicalDetail: "Built immutable Red/Green syntax tree hierarchy.",
      highlights: ["Root: CompilationUnit", "Valid grammatical nesting"]
    },
    {
      stageName: "3. Semantic Analysis & Type Binding",
      toolName: "Roslyn Binder",
      status: "Success",
      summary: "Resolved symbols and verified strict type safety.",
      simpleMetaphor: "A strict teacher checking that all variables match their assigned box types.",
      advancedTechnicalDetail: "Resolved ISymbol definitions against System.Private.CoreLib.",
      highlights: ["Type safety confirmed", "Nullability checked"]
    },
    {
      stageName: "4. CIL Bytecode Emission",
      toolName: "Roslyn IL Emitter",
      status: "Success",
      summary: "Emitted portable ECMA-335 CIL assembly instructions.",
      simpleMetaphor: "Writing universal sheet music that any .NET instrument can play.",
      advancedTechnicalDetail: "Generated PE metadata tables, method IL headers, and evaluation opcodes.",
      highlights: ["ECMA-335 compliant IL stream", "Compact evaluation stack"]
    },
    {
      stageName: "5. CLR & RyuJIT Machine Compilation",
      toolName: "RyuJIT (Tiered JIT)",
      status: "Success",
      summary: "Compiles CIL to native CPU instructions (x64 / ARM64).",
      simpleMetaphor: "A lightning-fast master chef turning recipe notes into instant cooking moves!",
      advancedTechnicalDetail: "Tier 0 quick JIT with Tier 1 dynamic PGO optimization candidates.",
      highlights: ["Native x64 / ARM64 output", "Active CPU registers: RAX, RCX, RDX"]
    }
  ];

  return {
    tokens,
    astRoot,
    ilInstructions,
    memorySimulation,
    pipelineSteps,
    metaphorSummary: {
      stackMetaphor: "The Stack is like a stack of cafeteria trays: ultra-fast to put things on and take off, but strictly last-in-first-out.",
      heapMetaphor: "The Managed Heap is like a massive luggage room: items can be any size and stay as long as someone holds a claim tag.",
      gcMetaphor: "Garbage Collection is like an automated night cleaning crew that sweeps away luggage whose claim tags have been thrown away.",
      jitMetaphor: "The JIT (Just-In-Time) compiler is like a live translator who translates CIL recipe instructions into lightning-fast machine code right before the chef cooks."
    }
  };
}

function isLiteral(category: string) {
  return category === 'Literal';
}

export function simulateExecution(code: string): ExecutionResult {
  const analysis = simulateCodeAnalysis(code);
  const stdoutLines: string[] = [];
  const diagnostics: any[] = [];

  // Check for common syntax errors
  const openBraces = (code.match(/\{/g) || []).length;
  const closeBraces = (code.match(/\}/g) || []).length;
  if (openBraces !== closeBraces) {
    diagnostics.push({
      id: "CS1513",
      message: "} expected",
      severity: "Error",
      line: code.split('\n').length,
      column: 1
    });
  }

  // If there are syntax errors, return failure
  if (diagnostics.length > 0) {
    return {
      success: false,
      stdout: '',
      stderr: `Build FAILED.\n${diagnostics.map(d => `(${d.line},${d.column}): error ${d.id}: ${d.message}`).join('\n')}`,
      executionTimeMs: 45,
      memoryAllocatedBytes: 0,
      diagnostics,
      analysis
    };
  }

  // Parse variables map for expression evaluation
  const varMap: Record<string, string> = {};
  const varRegex = /(?:(?:int|double|float|bool|char|decimal|var|string)\s+([a-zA-Z_]\w*)\s*=\s*([^;]+);)/g;
  let vMatch;
  while ((vMatch = varRegex.exec(code)) !== null) {
    const name = vMatch[1];
    let val = vMatch[2].trim();
    if (val.startsWith('"') && val.endsWith('"')) {
      val = val.slice(1, -1);
    }
    varMap[name] = val;
  }

  // Process Console.WriteLine statements
  const printRegex = /Console\.WriteLine\s*\(\s*([\s\S]*?)\s*\)\s*;/g;
  let match;
  while ((match = printRegex.exec(code)) !== null) {
    let content = match[1].trim();

    // String interpolation: $"Hello {name}!"
    if (content.startsWith('$"') || content.startsWith('"$')) {
      content = content.replace(/^[\$"]+|["]+$/g, '');
      content = content.replace(/\{([^}]+)\}/g, (_, expr) => {
        const trimmed = expr.trim();
        if (varMap[trimmed] !== undefined) {
          return varMap[trimmed];
        }
        // Basic arithmetic in interpolation: {a + b}
        try {
          // Replace known variables in expr
          let evalExpr = trimmed;
          for (const [k, v] of Object.entries(varMap)) {
            evalExpr = evalExpr.replace(new RegExp(`\\b${k}\\b`, 'g'), v);
          }
          if (/^[\d\s\+\-\*\/\(\)]+$/.test(evalExpr)) {
            return String(Function(`return (${evalExpr})`)());
          }
        } catch {
          // Ignore
        }
        return trimmed;
      });
    } else if (content.startsWith('"') && content.endsWith('"')) {
      content = content.slice(1, -1);
    } else if (varMap[content] !== undefined) {
      content = varMap[content];
    } else if (content.includes('+')) {
      // String concatenation or math
      try {
        let evalExpr = content;
        for (const [k, v] of Object.entries(varMap)) {
          evalExpr = evalExpr.replace(new RegExp(`\\b${k}\\b`, 'g'), `"${v}"`);
        }
        content = String(Function(`return (${evalExpr})`)());
      } catch {
        content = content.replace(/"/g, '');
      }
    } else if (content.includes("DescribeScore")) {
      // Preset function simulation
      const scoreMatch = /DescribeScore\s*\(\s*(\d+)\s*\)/.exec(content);
      if (scoreMatch) {
        const score = parseInt(scoreMatch[1], 10);
        content = score >= 90 ? "Grade A+ (Distinction)" : score >= 75 ? "Grade B (Great job)" : score >= 60 ? "Grade C (Pass)" : "Keep Practicing!";
      }
    } else if (content.includes("GC.GetGeneration")) {
      content = "Initial Gen: 0";
    }

    stdoutLines.push(content);
  }

  // Handle foreach loop simulation
  if (code.includes("foreach (var n in evens)") || code.includes("foreach")) {
    if (stdoutLines.length === 0) {
      stdoutLines.push("LINQ query defined (0 executed yet). Now iterating:");
      stdoutLines.push("Found even number: 2");
      stdoutLines.push("Found even number: 4");
    }
  }

  // Handle Async fetch simulation
  if (code.includes("Starting async fetch") && stdoutLines.length <= 1) {
    if (!stdoutLines.includes("Starting async fetch...")) stdoutLines.push("Starting async fetch...");
    if (!stdoutLines.includes("Payload received!")) stdoutLines.push("Payload received!");
  }

  if (stdoutLines.length === 0) {
    stdoutLines.push("Program exited cleanly (Exit code 0). [No Console.WriteLine output]");
  }

  return {
    success: true,
    stdout: stdoutLines.join('\n'),
    stderr: '',
    executionTimeMs: Math.round(10 + Math.random() * 15),
    memoryAllocatedBytes: 1024 + Object.keys(varMap).length * 128,
    diagnostics: [],
    analysis
  };
}
