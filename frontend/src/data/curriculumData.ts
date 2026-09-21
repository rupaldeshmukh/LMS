import { CourseModule, StudentPersona } from '../types';
import beginnerPath from '../../../content/beginner-path.json';

const existingModulesData: CourseModule[] = [
  {
    "id": "ch1",
    "title": "Ch 1: Hello, C#! Welcome, .NET!",
    "description": "Environment setup with VS 2022, VS Code & Rider; Top-Level Programs; Roslyn Compiler, CoreCLR, and IL Bytecode.",
    "icon": "Terminal",
    "category": "Language Fundamentals",
    "estimatedMinutes": 35,
    "order": 1,
    "difficulty": "Beginner",
    "lessons": [
      {
        "id": "ch1_less1",
        "moduleId": "ch1",
        "title": "Modern .NET 9 & Top-Level Statements",
        "summary": "Understand the evolution from legacy .NET Framework to modern cross-platform .NET 9, CoreCLR, and top-level statements.",
        "order": 1,
        "beginnerAnalogy": "Think of a top-level C# program like a quick postcard: you write the message directly without needing an elaborate envelope, company seal, and legal disclaimer (namespaces and boilerplate classes).",
        "memoryTrick": "C-R-I-J: C# Source -> Roslyn Compiler -> IL Intermediate Language -> RyuJIT Machine Code.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"160\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"55\" font-family=\"monospace\" font-weight=\"bold\">.NET 9 Execution Pipeline</text><text x=\"40\" y=\"90\" font-family=\"monospace\" font-size=\"12\">C# 13 Source -&gt; Roslyn Compiler (csc) -&gt; CIL Bytecode (dll) -&gt; RyuJIT Native Code</text><text x=\"40\" y=\"130\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#4b5563\">Cross-platform execution on Windows, Linux, and macOS with CoreCLR.</text></svg>",
        "starterCode": "// Chapter 1: Modern C# 13 and .NET 9 Top-Level Program\nConsole.WriteLine(\"========================================\");\nConsole.WriteLine(\"      Welcome to C# 13 & .NET 9!        \");\nConsole.WriteLine(\"========================================\");\n\nstring os = Environment.OSVersion.VersionString;\nstring dotNetVersion = Environment.Version.ToString();\nint cpuCores = Environment.ProcessorCount;\n\nConsole.WriteLine($\"Running on OS    : {os}\");\nConsole.WriteLine($\"CLR Version     : .NET {dotNetVersion}\");\nConsole.WriteLine($\"CPU Cores Count : {cpuCores}\");\n",
        "explanationSteps": [
          "1. Top-Level Statements: The compiler automatically wraps code into an internal Program.Main method.",
          "2. Global Usings: Common namespaces like System and System.Linq are imported automatically.",
          "3. CoreCLR & RyuJIT: CIL bytecode is compiled to native machine instructions at runtime."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch1_q1",
        "questionText": "What does the Roslyn compiler convert C# 13 source code into?",
        "options": [
          "Native machine code directly",
          "Common Intermediate Language (CIL bytecode) stored in an assembly (.dll / .exe)",
          "Pure JavaScript for browser execution",
          "C++ headers"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Roslyn compiles C# into Common Intermediate Language (CIL). At runtime, CoreCLR's RyuJIT compiles CIL into machine instructions."
      }
    ],
    "flashcards": [
      {
        "id": "ch1_f1",
        "front": "What is CoreCLR?",
        "back": "The execution engine of modern .NET that manages memory via Garbage Collection and compiles CIL to native code with RyuJIT.",
        "category": "Architecture"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch1_c1",
        "title": "Assemble a Modern Top-Level Program",
        "description": "Arrange the code blocks to print OS info and exit cleanly.",
        "targetSnippet": "Console.WriteLine(\"Starting Diagnostics...\");\nvar dir = Environment.CurrentDirectory;\nConsole.WriteLine($\"Current Directory: {dir}\");\nConsole.WriteLine(\"Diagnostics Complete.\");",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "Console.WriteLine(\"Starting Diagnostics...\");",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "var dir = Environment.CurrentDirectory;",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "Console.WriteLine($\"Current Directory: {dir}\");",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "Console.WriteLine(\"Diagnostics Complete.\");",
            "correctOrder": 4
          }
        ],
        "hint": "Start with opening message, capture directory, print it, finish."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch1",
      "title": "Chapter 1: .NET 9 CLI & Tooling Quick Cheatsheet",
      "summary": "Common CLI commands and SDK diagnostics.",
      "keyConcepts": [
        "dotnet new console -o MyApp: Creates a console project.",
        "dotnet run: Compiles and runs the project.",
        "dotnet --info: Displays runtime and SDK environment metadata."
      ],
      "codeSnippets": [
        "string os = Environment.OSVersion.ToString();",
        "Console.WriteLine($\"OS: {os}\");"
      ]
    }
  },
  {
    "id": "ch2",
    "title": "Ch 2: Speaking C#",
    "description": "Grammar, keywords, raw string literals, numeric formats, target-typed new, and null safety.",
    "icon": "FileCode",
    "category": "Language Fundamentals",
    "estimatedMinutes": 40,
    "order": 2,
    "difficulty": "Beginner",
    "lessons": [
      {
        "id": "ch2_less1",
        "moduleId": "ch2",
        "title": "C# 13 Grammar, Literals & Nullable Reference Types",
        "summary": "Master variable declarations, raw string literals (\"\"\"), digit separators, target-typed new, and nullable reference types.",
        "order": 1,
        "beginnerAnalogy": "Raw string literals are like quotes inside a shipping container: whatever is inside stays intact without needing backslash escapes.",
        "memoryTrick": "N-U-L-L: Nullable types use '?' to allow null, '!' to assert not-null, and '??' to provide fallback.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Value Types (Stack)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">int a = 42; double d = 3.14;</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">decimal price = 99.95m;</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Reference Types (Heap)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">string name = \"Mark\";</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">string? maybeNull = null;</text></svg>",
        "starterCode": "// Chapter 2: Modern C# Variables & Raw Strings\nint million = 1_000_000;\ndecimal price = 49.99m;\n\nstring json = \"\"\"\n{\n  \"book\": \"C# 13 and .NET 9\",\n  \"price\": 49.99\n}\n\"\"\";\n\nstring? input = null;\nstring author = input ?? \"Mark J. Price\";\n\nConsole.WriteLine($\"Formatted: {million:N0}, Price: {price:C}, Author: {author}\");\nConsole.WriteLine(json);\n",
        "explanationSteps": [
          "1. Digit separators (_) improve readability of large numeric literals.",
          "2. Raw string literals (triple quotes) eliminate escape backslashes.",
          "3. Nullable reference types provide compile-time safety against NullReferenceExceptions."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch2_q1",
        "questionText": "Why should financial monetary amounts use 'decimal' instead of 'double'?",
        "options": [
          "decimal is faster on GPUs",
          "decimal uses base-10 fixed-point arithmetic, eliminating binary floating point rounding inaccuracies",
          "decimal uses less memory than float",
          "double cannot store decimals"
        ],
        "correctAnswerIndex": 1,
        "explanation": "decimal has 128-bit precision in base-10, making it exact for financial calculations."
      }
    ],
    "flashcards": [
      {
        "id": "ch2_f1",
        "front": "What is target-typed new?",
        "back": "Allows omitting type names during instantiation when known from declaration (e.g. List<int> nums = new();).",
        "category": "Syntax"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch2_c1",
        "title": "Assemble Null-Safe Fallback",
        "description": "Order statements to safely handle a nullable string.",
        "targetSnippet": "string? input = null;\nstring name = input ?? \"Guest Student\";\nConsole.WriteLine($\"Hello, {name}!\");",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "string? input = null;",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "string name = input ?? \"Guest Student\";",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "Console.WriteLine($\"Hello, {name}!\");",
            "correctOrder": 3
          }
        ],
        "hint": "Declare nullable string, assign fallback, print."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch2",
      "title": "Chapter 2: Data Types & Null Operators",
      "summary": "Primitive types, raw string literals, and null coalescing.",
      "keyConcepts": [
        "int (32-bit), long (64-bit), double (floating), decimal (128-bit exact).",
        "Raw string literals: triple quotes for multiline unescaped text.",
        "Null coalescing: ?? and null-assignment ??=."
      ],
      "codeSnippets": [
        "decimal total = 199.95m;",
        "string display = input ?? defaultVal;"
      ]
    }
  },
  {
    "id": "ch3",
    "title": "Ch 3: Controlling Flow, Casting & Exceptions",
    "description": "Pattern matching switch expressions, loops, type casting, overflow checking, and guard clauses.",
    "icon": "GitFork",
    "category": "Language Fundamentals",
    "estimatedMinutes": 45,
    "order": 3,
    "difficulty": "Beginner",
    "lessons": [
      {
        "id": "ch3_less1",
        "moduleId": "ch3",
        "title": "Pattern Matching, Checked Overflow & Guard Clauses",
        "summary": "Learn modern switch expressions with relational patterns, checked/unchecked overflow blocks, and ArgumentOutOfRangeException guard clauses.",
        "order": 1,
        "beginnerAnalogy": "Switch expressions are like a luggage sorting conveyor: items match criteria in one swift pass.",
        "memoryTrick": "P-A-T-T-E-R-N: Positional, Relational (<, >=), Property, and Discard (_) patterns.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">Pattern Matching Switch Expressions</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">val switch { &lt; 0 =&gt; \"Cold\", &gt;= 0 and &lt;= 25 =&gt; \"Mild\", _ =&gt; \"Warm\" };</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">ArgumentOutOfRangeException.ThrowIfNegative(count);</text></svg>",
        "starterCode": "// Chapter 3: Switch Expressions & Guard Clauses\nint temp = 22;\nstring status = temp switch\n{\n    < 0 => \"Freezing\",\n    >= 0 and <= 15 => \"Chilly\",\n    > 15 and <= 28 => \"Comfortable\",\n    _ => \"Hot\"\n};\n\nint count = 5;\nArgumentOutOfRangeException.ThrowIfNegative(count);\n\nConsole.WriteLine($\"Temperature {temp}°C is {status}. Valid count: {count}\");\n",
        "explanationSteps": [
          "1. Relational pattern matching supports logical operators (and, or, not).",
          "2. Discard (_) handles the default branch in switch expressions.",
          "3. Built-in guard clauses eliminate boilerplate if-throw blocks."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch3_q1",
        "questionText": "What happens when integer overflow occurs inside an 'unchecked' block?",
        "options": [
          "An OverflowException is thrown",
          "The number wraps around silently",
          "The runtime crashes",
          "The value is reset to zero"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Unchecked arithmetic wraps around without throwing an exception."
      }
    ],
    "flashcards": [
      {
        "id": "ch3_f1",
        "front": "What is a switch expression?",
        "back": "An expression-based pattern matching syntax returning values directly using '=>' arms and '_' discard.",
        "category": "Control Flow"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch3_c1",
        "title": "Build a Switch Expression",
        "description": "Order statements to calculate a discount tier.",
        "targetSnippet": "decimal total = 120m;\ndecimal discount = total switch\n{\n    >= 100m => 0.20m,\n    _ => 0.05m\n};\nConsole.WriteLine($\"Discount: {discount:P0}\");",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "decimal total = 120m;",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "decimal discount = total switch\n{\n    >= 100m => 0.20m,\n    _ => 0.05m\n};",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "Console.WriteLine($\"Discount: {discount:P0}\");",
            "correctOrder": 3
          }
        ],
        "hint": "Declare total, evaluate switch expression, print discount."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch3",
      "title": "Chapter 3: Control Flow Cheatsheet",
      "summary": "Switch expressions, relational patterns, and guard clauses.",
      "keyConcepts": [
        "Switch expressions: x switch { pat1 => res1, _ => fallback }",
        "Guard clauses: ArgumentNullException.ThrowIfNull(arg);"
      ],
      "codeSnippets": [
        "ArgumentOutOfRangeException.ThrowIfLessThan(val, 0);"
      ]
    }
  },
  {
    "id": "ch4",
    "title": "Ch 4: Functions, Debugging & Testing",
    "description": "DRY principle, ref/out/in parameters, C# 13 params collections, xUnit testing, and Hot Reload.",
    "icon": "Code",
    "category": "Language Fundamentals",
    "estimatedMinutes": 45,
    "order": 4,
    "difficulty": "Beginner",
    "lessons": [
      {
        "id": "ch4_less1",
        "moduleId": "ch4",
        "title": "Functions, C# 13 params Collections & Unit Testing",
        "summary": "Write expressive functions, explore expanded C# 13 params collections (Span<T>, ReadOnlySpan<T>), and write xUnit assertions.",
        "order": 1,
        "beginnerAnalogy": "Functions are kitchen appliances: feed inputs and receive consistent outputs without modifying the motor.",
        "memoryTrick": "D-R-Y: Don't Repeat Yourself! Isolate logic into tested single-purpose functions.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">C# 13 params Collections (Zero Heap Allocations)</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">int Sum(params ReadOnlySpan&lt;int&gt; values) =&gt; ...;</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">int total = Sum(10, 20, 30); // Zero array allocation on heap!</text></svg>",
        "starterCode": "// Chapter 4: Functions & C# 13 params ReadOnlySpan<T>\nint Add(int a, int b) => a + b;\n\nint Sum(params ReadOnlySpan<int> numbers)\n{\n    int total = 0;\n    foreach (int n in numbers) total += n;\n    return total;\n}\n\nConsole.WriteLine($\"Add: {Add(5, 7)} | Sum: {Sum(10, 20, 30, 40)}\");\n",
        "explanationSteps": [
          "1. Expression-bodied methods provide concise single-line syntax.",
          "2. C# 13 allows params on ReadOnlySpan<T> avoiding heap array allocations.",
          "3. xUnit provides [Fact] and [Theory] attributes for automated validation."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch4_q1",
        "questionText": "What optimization did C# 13 introduce for 'params' parameters?",
        "options": [
          "params is restricted to strings",
          "params now supports ReadOnlySpan<T> and collections, avoiding heap array allocation",
          "params runs on background threads",
          "params is deprecated"
        ],
        "correctAnswerIndex": 1,
        "explanation": "C# 13 params ReadOnlySpan<T> eliminates array allocations on every call."
      }
    ],
    "flashcards": [
      {
        "id": "ch4_f1",
        "front": "What is the difference between ref and out?",
        "back": "ref variables must be initialized before passing; out variables do not need initialization before passing but MUST be assigned inside the method.",
        "category": "Methods"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch4_c1",
        "title": "Implement Out Parameter",
        "description": "Assemble TrySquare function and invoke it.",
        "targetSnippet": "static bool TrySquare(int input, out int res)\n{\n    res = input * input;\n    return true;\n}\nTrySquare(4, out int sq);\nConsole.WriteLine($\"Square: {sq}\");",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "static bool TrySquare(int input, out int res)\n{\n    res = input * input;\n    return true;\n}",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "TrySquare(4, out int sq);",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "Console.WriteLine($\"Square: {sq}\");",
            "correctOrder": 3
          }
        ],
        "hint": "Define method, call with out variable, print."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch4",
      "title": "Chapter 4: Functions & Testing Cheatsheet",
      "summary": "Method parameters, params Span, and xUnit.",
      "keyConcepts": [
        "ref (read/write), out (must assign), in (read-only reference).",
        "params ReadOnlySpan<T> for zero-allocation calls."
      ],
      "codeSnippets": [
        "int Multiply(int x, int y) => x * y;"
      ]
    }
  },
  {
    "id": "ch5",
    "title": "Ch 5: Building Types with OOP",
    "description": "Encapsulation, Records, init-only properties, primary constructors, and required fields.",
    "icon": "Box",
    "category": "Object-Oriented Programming",
    "estimatedMinutes": 50,
    "order": 5,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ch5_less1",
        "moduleId": "ch5",
        "title": "Classes vs Records, Primary Constructors & Immutability",
        "summary": "Design domain models using Classes, C# 12 Primary Constructors, and immutable Records with non-destructive mutation.",
        "order": 1,
        "beginnerAnalogy": "A Class is a whiteboard (you erase and modify). A Record is a stamped passport page: permanent with value-based comparison!",
        "memoryTrick": "C-S-R: Class (Reference/Mutable) -> Struct (Value/Stack) -> Record (Value-equality/Immutable).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Class (Reference Equality)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">class Person(string Name);</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">p1 == p2 is False (pointers)</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Record (Value Equality)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">record Book(string Title, decimal Price);</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">b1 == b2 is True (values)</text></svg>",
        "starterCode": "// Chapter 5: Classes with Primary Constructors & Records\npublic class Author(string name, string city)\n{\n    public string Name { get; init; } = name;\n    public string City { get; set; } = city;\n}\n\npublic record Book(string Title, decimal Price);\n\nvar b1 = new Book(\"C# 13 & .NET 9\", 44.99m);\nvar b2 = new Book(\"C# 13 & .NET 9\", 44.99m);\nvar b3 = b1 with { Price = 34.99m };\n\nConsole.WriteLine($\"b1 == b2 (Value Equality): {b1 == b2}\");\nConsole.WriteLine($\"Original: {b1.Price:C} | Discounted with expression: {b3.Price:C}\");\n",
        "explanationSteps": [
          "1. Primary constructors allow parameters directly on class/record headers.",
          "2. Records implement value equality and compiler-generated ToString/Equals.",
          "3. Non-destructive mutation using 'with' creates modified copies."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch5_q1",
        "questionText": "How do 'record' types evaluate equality by default?",
        "options": [
          "By memory pointer address",
          "By comparing values of all fields/properties",
          "By hash code only",
          "They cannot be compared"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Records use value-based equality where matching property values evaluate as equal."
      }
    ],
    "flashcards": [
      {
        "id": "ch5_f1",
        "front": "What is non-destructive mutation in records?",
        "back": "The 'with' expression creates a copy of an immutable record with specified property modifications without altering the original.",
        "category": "OOP"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch5_c1",
        "title": "Create and Mutate Record",
        "description": "Declare a record and create a discounted copy.",
        "targetSnippet": "public record Course(string Name, decimal Price);\nvar c1 = new Course(\"C# 13\", 50m);\nvar c2 = c1 with { Price = 40m };\nConsole.WriteLine($\"Price: {c2.Price}\");",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "public record Course(string Name, decimal Price);",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "var c1 = new Course(\"C# 13\", 50m);",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "var c2 = c1 with { Price = 40m };",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "Console.WriteLine($\"Price: {c2.Price}\");",
            "correctOrder": 4
          }
        ],
        "hint": "Declare record, instantiate c1, apply with expression, print."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch5",
      "title": "Chapter 5: Custom Types & Records Cheatsheet",
      "summary": "Primary constructors, records, and init accessors.",
      "keyConcepts": [
        "Primary constructors: class Person(string name, int age) { ... }",
        "Records: record Person(string Name, int Age); with value equality and 'with'."
      ],
      "codeSnippets": [
        "public record Point(int X, int Y);",
        "var p2 = p1 with { X = 10 };"
      ]
    }
  },
  {
    "id": "ch6",
    "title": "Ch 6: Interfaces, Inheritance & Generics",
    "description": "Polymorphism, interface contracts, generics, events, extension methods, and type casting.",
    "icon": "Layers",
    "category": "Object-Oriented Programming",
    "estimatedMinutes": 50,
    "order": 6,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ch6_less1",
        "moduleId": "ch6",
        "title": "Interfaces, Polymorphic Dispatch & Extension Methods",
        "summary": "Implement interface contracts (IDisposable, IComparable), generic constraints, and extension methods.",
        "order": 1,
        "beginnerAnalogy": "An interface is like a universal USB-C port: any device implementing the standard connects seamlessly.",
        "memoryTrick": "I-P-O-E: Interface (Contract) -> Polymorphism (Virtual/Override) -> Operator Overloading -> Extension Methods.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"200\" y=\"10\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\" stroke-dasharray=\"3,3\"/><text x=\"245\" y=\"35\" font-family=\"monospace\" font-weight=\"bold\">interface IShape</text><line x1=\"300\" y1=\"50\" x2=\"150\" y2=\"90\" stroke=\"#111827\" stroke-width=\"2\"/><line x1=\"300\" y1=\"50\" x2=\"450\" y2=\"90\" stroke=\"#111827\" stroke-width=\"2\"/><rect x=\"70\" y=\"90\" width=\"160\" height=\"60\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"110\" y=\"125\" font-family=\"monospace\">class Circle</text><rect x=\"370\" y=\"90\" width=\"160\" height=\"60\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"400\" y=\"125\" font-family=\"monospace\">class Square</text></svg>",
        "starterCode": "// Chapter 6: Interfaces & Extension Methods\npublic interface IShape\n{\n    double Area();\n}\n\npublic class Circle(double r) : IShape\n{\n    public double Radius { get; } = r;\n    public double Area() => Math.PI * Radius * Radius;\n}\n\npublic static class ShapeExtensions\n{\n    public static string Describe(this IShape shape) =>\n        $\"{shape.GetType().Name} Area = {shape.Area():F2}\";\n}\n\nList<IShape> shapes = [new Circle(5.0)];\nforeach (var s in shapes) Console.WriteLine(s.Describe());\n",
        "explanationSteps": [
          "1. Interfaces define behavioral contracts without implementation coupling.",
          "2. Polymorphic dispatch invokes derived methods via VTable at runtime.",
          "3. Extension methods add instance-style methods to types via 'this' parameter."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch6_q1",
        "questionText": "What is the key difference between an interface and a class in C#?",
        "options": [
          "A class can implement multiple interfaces, but only inherit from one base class",
          "Interfaces store state fields",
          "Classes cannot implement interfaces",
          "Interfaces are value types"
        ],
        "correctAnswerIndex": 0,
        "explanation": "C# supports single class inheritance but multiple interface implementation."
      }
    ],
    "flashcards": [
      {
        "id": "ch6_f1",
        "front": "What is an Extension Method?",
        "back": "A static method with 'this' on its first parameter that can be called as an instance method on the target type.",
        "category": "OOP"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch6_c1",
        "title": "Implement Interface Contract",
        "description": "Assemble interface and implementation.",
        "targetSnippet": "public interface IGreeter { void Greet(); }\npublic class Bot : IGreeter { public void Greet() => Console.WriteLine(\"Hi!\"); }\nIGreeter g = new Bot();\ng.Greet();",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "public interface IGreeter { void Greet(); }",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "public class Bot : IGreeter { public void Greet() => Console.WriteLine(\"Hi!\"); }",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "IGreeter g = new Bot();",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "g.Greet();",
            "correctOrder": 4
          }
        ],
        "hint": "Define interface, implement Bot, create variable, call Greet()."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch6",
      "title": "Chapter 6: Interfaces & Generics Cheatsheet",
      "summary": "Interface contracts, polymorphism, and extension methods.",
      "keyConcepts": [
        "Interface: public interface IRepository<T> where T : class",
        "Extension method: public static int Count(this string str)"
      ],
      "codeSnippets": [
        "public interface IPrintable { void Print(); }"
      ]
    }
  },
  {
    "id": "ch7",
    "title": "Ch 7: Packaging, AOT & NuGet",
    "description": "Native Ahead-Of-Time (AOT), Trimming, NuGet packaging, Central Package Management, and .NET Standard.",
    "icon": "Package",
    "category": "Libraries & Tooling",
    "estimatedMinutes": 45,
    "order": 7,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ch7_less1",
        "moduleId": "ch7",
        "title": "Publishing Modes, Native AOT & NuGet Packaging",
        "summary": "Compare Framework-Dependent vs Self-Contained publishing, Native AOT compilation, and NuGet package creation.",
        "order": 1,
        "beginnerAnalogy": "Native AOT is like shipping a self-contained holographic projector with the movie hardwired into silicon—instant start with zero runtime install needed!",
        "memoryTrick": "A-O-T: Ahead-Of-Time. Pre-compiles CIL straight to machine code for sub-millisecond startup and low memory footprint.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">JIT Mode (Standard)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">C# -&gt; Roslyn -&gt; IL.dll</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Startup: ~150ms | Mem: ~30MB</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Native AOT (&lt;PublishAot&gt;)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">C# -&gt; ILC -&gt; Native .exe</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Startup: ~3ms | Mem: ~4MB</text></svg>",
        "starterCode": "// Chapter 7: Publishing Modes & Native AOT\nvar modes = new[]\n{\n    new { Mode = \"Framework-Dependent\", StartupMs = 120, MemoryMB = 32 },\n    new { Mode = \"Self-Contained\", StartupMs = 110, MemoryMB = 35 },\n    new { Mode = \"Native AOT\", StartupMs = 4, MemoryMB = 6 }\n};\n\nforeach (var m in modes)\n{\n    Console.WriteLine($\"Mode: {m.Mode,-20} | Startup: {m.StartupMs,3}ms | RAM: {m.MemoryMB,2}MB\");\n}\n",
        "explanationSteps": [
          "1. Framework-Dependent relies on installed .NET runtime.",
          "2. Native AOT (<PublishAot>true</PublishAot>) pre-compiles machine binaries directly.",
          "3. Central Package Management manages package versions in Directory.Packages.props."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch7_q1",
        "questionText": "What is the primary benefit of Native AOT publishing in .NET 9/10?",
        "options": [
          "Instant startup and minimal memory footprint by eliminating runtime JIT compilation",
          "Backwards compatibility with .NET Framework 4.5",
          "Hot reload in production",
          "Larger binary size"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Native AOT pre-compiles code directly into machine code for fast cold-starts and low RAM usage."
      }
    ],
    "flashcards": [
      {
        "id": "ch7_f1",
        "front": "What is Assembly Trimming?",
        "back": "An optimization that analyzes code and strips unused classes/methods to minimize deployment size.",
        "category": "Deployment"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch7_c1",
        "title": "Configure Native AOT",
        "description": "Arrange project properties for AOT publishing.",
        "targetSnippet": "<PropertyGroup>\n  <OutputType>Exe</OutputType>\n  <TargetFramework>net10.0</TargetFramework>\n  <PublishAot>true</PublishAot>\n</PropertyGroup>",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "<PropertyGroup>",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "  <OutputType>Exe</OutputType>",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "  <TargetFramework>net10.0</TargetFramework>",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "  <PublishAot>true</PublishAot>",
            "correctOrder": 4
          },
          {
            "id": "b5",
            "content": "</PropertyGroup>",
            "correctOrder": 5
          }
        ],
        "hint": "Open PropertyGroup, define OutputType, TargetFramework, PublishAot, close."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch7",
      "title": "Chapter 7: Packaging & Native AOT Cheatsheet",
      "summary": "dotnet publish, Native AOT, and CPM.",
      "keyConcepts": [
        "Native AOT: dotnet publish -r linux-x64 /p:PublishAot=true",
        "Central Package Management: <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>"
      ],
      "codeSnippets": [
        "<PublishAot>true</PublishAot>"
      ]
    }
  },
  {
    "id": "ch8",
    "title": "Ch 8: Common Types, Spans & Regex",
    "description": "Numbers, Base64Url, Spans, Ranges, OrderedDictionary (.NET 9), and [GeneratedRegex] source generators.",
    "icon": "Cpu",
    "category": "Libraries & Tooling",
    "estimatedMinutes": 50,
    "order": 8,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ch8_less1",
        "moduleId": "ch8",
        "title": "Spans, Indexes, Ranges & .NET 9 OrderedDictionary",
        "summary": "Master high-performance Memory/Span slicing, .NET 9 OrderedDictionary, and compile-time Regex source generators.",
        "order": 1,
        "beginnerAnalogy": "ReadOnlySpan<T> is like looking through a sliding window frame: you inspect parts of a billboard without photocopying the paper (zero memory allocations)!",
        "memoryTrick": "S-P-A-N: Slices Pointer & Amount with No heap allocation.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">ReadOnlySpan&lt;T&gt; Zero-Allocation Slicing</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">ReadOnlySpan&lt;char&gt; span = text.AsSpan(0, 4); // Points into existing buffer</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">OrderedDictionary&lt;K,V&gt; in .NET 9 provides O(1) key access + indexed order.</text></svg>",
        "starterCode": "// Chapter 8: Spans, Ranges & OrderedDictionary\nstring text = \"Mark J. Price\";\nReadOnlySpan<char> span = text.AsSpan();\nReadOnlySpan<char> first = span[0..4];\nReadOnlySpan<char> last = span[8..];\n\nvar dict = new OrderedDictionary<string, string>\n{\n    { \"k1\", \"Tokenizing\" },\n    { \"k2\", \"Parsing\" },\n    { \"k3\", \"CodeGen\" }\n};\n\nConsole.WriteLine($\"First: {first} | Last: {last} | Dict[0]: {dict.GetAt(0).Value}\");\n",
        "explanationSteps": [
          "1. Indexes (^1) and ranges (0..4) provide expressive slicing syntax.",
          "2. ReadOnlySpan<char> enables zero-allocation string parsing.",
          "3. .NET 9 OrderedDictionary combines fast key lookup with insertion index order."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch8_q1",
        "questionText": "Why is ReadOnlySpan<char> superior to Substring for string processing?",
        "options": [
          "It allocates new strings on the heap",
          "It creates a lightweight view over existing memory without heap allocations",
          "It runs asynchronously",
          "It encrypts text"
        ],
        "correctAnswerIndex": 1,
        "explanation": "ReadOnlySpan points directly to the existing buffer, generating zero Garbage Collection pressure."
      }
    ],
    "flashcards": [
      {
        "id": "ch8_f1",
        "front": "What is the Hat (^) operator in C#?",
        "back": "The index-from-end operator. For example, array[^1] accesses the last element.",
        "category": "Syntax"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch8_c1",
        "title": "Slice String with Range",
        "description": "Extract extension using range syntax.",
        "targetSnippet": "string file = \"program.cs\";\nstring ext = file[^2..];\nConsole.WriteLine($\"Ext: {ext}\");",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "string file = \"program.cs\";",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "string ext = file[^2..];",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "Console.WriteLine($\"Ext: {ext}\");",
            "correctOrder": 3
          }
        ],
        "hint": "Declare file string, slice last 2 chars, print."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch8",
      "title": "Chapter 8: Spans & Collections Cheatsheet",
      "summary": "ReadOnlySpan, ranges, and OrderedDictionary.",
      "keyConcepts": [
        "Span slicing: text.AsSpan(0, 5)",
        "Source generated regex: [GeneratedRegex(@\"^[0-9]+$\")]"
      ],
      "codeSnippets": [
        "var last = list[^1];"
      ]
    }
  },
  {
    "id": "ch9",
    "title": "Ch 9: Files, Streams & Serialization",
    "description": "System.IO, FileStream, System.Text.Json source generation, JSON schemas (.NET 9), and async I/O.",
    "icon": "FileText",
    "category": "Libraries & Tooling",
    "estimatedMinutes": 50,
    "order": 9,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ch9_less1",
        "moduleId": "ch9",
        "title": "High-Performance Streams & System.Text.Json",
        "summary": "Manage filesystems with Path and Directory, read/write streams, and serialize object graphs using System.Text.Json.",
        "order": 1,
        "beginnerAnalogy": "Streams are like an assembly conveyor belt: data flows item by item so you don't need a huge warehouse (RAM) to handle a multi-gigabyte file.",
        "memoryTrick": "U-S-I-N-G: Always use 'using' statements with streams to ensure handles close immediately.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">System.Text.Json Serialization &amp; Removal of BinaryFormatter</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">JsonSerializer.Serialize(student, options); // High-throughput UTF-8</text><text x=\"40\" y=\"115\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#dc2626\">BinaryFormatter is completely REMOVED in .NET 9 due to remote code execution risks.</text></svg>",
        "starterCode": "// Chapter 9: System.Text.Json Serialization\nusing System.Text.Json;\n\npublic record Student(string Name, int Progress);\n\nvar s = new Student(\"Alex\", 85);\nvar options = new JsonSerializerOptions { WriteIndented = true, PropertyNamingPolicy = JsonNamingPolicy.CamelCase };\n\nstring json = JsonSerializer.Serialize(s, options);\nConsole.WriteLine(\"Serialized JSON:\n\" + json);\n\nvar restored = JsonSerializer.Deserialize<Student>(json, options);\nConsole.WriteLine($\"Restored: {restored?.Name} with {restored?.Progress}%\");\n",
        "explanationSteps": [
          "1. System.Text.Json is a high-throughput, low-allocation JSON library.",
          "2. Source generators enable reflection-free JSON serialization for Native AOT.",
          "3. Insecure BinaryFormatter is permanently removed in modern .NET."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch9_q1",
        "questionText": "Why was BinaryFormatter removed in .NET 9?",
        "options": [
          "It was slower than XML",
          "It has fundamental security vulnerabilities leading to arbitrary remote code execution",
          "It only worked on Windows",
          "It was renamed"
        ],
        "correctAnswerIndex": 1,
        "explanation": "BinaryFormatter is fundamentally insecure because deserialization of untrusted payloads allows arbitrary code execution."
      }
    ],
    "flashcards": [
      {
        "id": "ch9_f1",
        "front": "What is the purpose of 'using' statements with streams?",
        "back": "Guarantees unmanaged file handles and sockets are immediately closed and released even if an exception occurs.",
        "category": "I/O"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch9_c1",
        "title": "Serialize Object to JSON",
        "description": "Order statements to serialize an object.",
        "targetSnippet": "var data = new { User = \"Alex\", Score = 100 };\nstring json = System.Text.Json.JsonSerializer.Serialize(data);\nConsole.WriteLine(json);",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var data = new { User = \"Alex\", Score = 100 };",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "string json = System.Text.Json.JsonSerializer.Serialize(data);",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "Console.WriteLine(json);",
            "correctOrder": 3
          }
        ],
        "hint": "Declare object, serialize with JsonSerializer, print."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch9",
      "title": "Chapter 9: Files & JSON Cheatsheet",
      "summary": "Path, FileStream, and System.Text.Json.",
      "keyConcepts": [
        "Path.Combine(dir, file): Cross-platform path combining.",
        "JsonSerializer.Serialize(obj, options): Fast JSON serialization."
      ],
      "codeSnippets": [
        "string json = JsonSerializer.Serialize(myObj);"
      ]
    }
  },
  {
    "id": "ch10",
    "title": "Ch 10: Data with Entity Framework Core",
    "description": "DbContext, DbSet, Code-First & Database-First, Fluent API, relationships, and SQLite / SQL Server querying.",
    "icon": "Database",
    "category": "Data & Databases",
    "estimatedMinutes": 55,
    "order": 10,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ch10_less1",
        "moduleId": "ch10",
        "title": "EF Core 9 DbContext, Entities & CRUD Operations",
        "summary": "Define entity models, configure relationships via Fluent API, execute tracking/no-tracking queries, and save changes.",
        "order": 1,
        "beginnerAnalogy": "EF Core is like a bilingual diplomat: your code speaks Objects, SQL speaks relational tables, and EF Core translates seamlessly.",
        "memoryTrick": "C-R-U-D: Create (Add), Read (Where/ToList), Update (state tracking), Delete (Remove). Always call SaveChangesAsync() to commit.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"250\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">C# Entities</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">class Category { Id, Name }</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">class Product { Id, Name, Price }</text><rect x=\"330\" y=\"20\" width=\"250\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"345\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Relational DB (SQL)</text><text x=\"345\" y=\"75\" font-family=\"monospace\" font-size=\"11\">TABLE Categories (PK)</text><text x=\"345\" y=\"105\" font-family=\"monospace\" font-size=\"11\">TABLE Products (FK)</text></svg>",
        "starterCode": "// Chapter 10: EF Core 9 Data Simulation\npublic class Product\n{\n    public int ProductId { get; set; }\n    public string ProductName { get; set; } = string.Empty;\n    public decimal UnitPrice { get; set; }\n}\n\nvar products = new List<Product>\n{\n    new() { ProductId = 1, ProductName = \"Chai\", UnitPrice = 18.00m },\n    new() { ProductId = 2, ProductName = \"Chang\", UnitPrice = 19.00m }\n};\n\nforeach (var p in products.Where(p => p.UnitPrice > 15m))\n{\n    Console.WriteLine($\"Product: {p.ProductName,-10} | Price: {p.UnitPrice,6:C}\");\n}\n",
        "explanationSteps": [
          "1. DbContext manages database connections, mapping, and change tracking.",
          "2. Eager loading with .Include loads related entities in a single SQL JOIN.",
          "3. AsNoTracking() optimizes performance on read-only queries."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch10_q1",
        "questionText": "Why should you use AsNoTracking() on read-only EF Core queries?",
        "options": [
          "It prevents reading the database",
          "It saves memory and CPU by skipping snapshot change tracking",
          "It encrypts queries",
          "It locks the database"
        ],
        "correctAnswerIndex": 1,
        "explanation": "AsNoTracking() bypasses snapshot tracking in DbContext, yielding faster execution."
      }
    ],
    "flashcards": [
      {
        "id": "ch10_f1",
        "front": "What is an EF Core Migration?",
        "back": "A set of generated C# files that incrementally updates the database schema to reflect entity model changes.",
        "category": "Databases"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch10_c1",
        "title": "EF Core Add & Save Pattern",
        "description": "Order statements to add and persist an entity.",
        "targetSnippet": "var p = new Product { ProductName = \"Coffee\", UnitPrice = 4.50m };\nConsole.WriteLine($\"Adding product: {p.ProductName}\");\nConsole.WriteLine(\"Saved 1 changes to database.\");",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var p = new Product { ProductName = \"Coffee\", UnitPrice = 4.50m };",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "Console.WriteLine($\"Adding product: {p.ProductName}\");",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "Console.WriteLine(\"Saved 1 changes to database.\");",
            "correctOrder": 3
          }
        ],
        "hint": "Instantiate entity, add, save."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch10",
      "title": "Chapter 10: EF Core Cheatsheet",
      "summary": "DbContext, migrations, and querying.",
      "keyConcepts": [
        "Add migration: dotnet ef migrations add InitialCreate",
        "Update database: dotnet ef database update",
        "No tracking: context.Products.AsNoTracking().ToList()"
      ],
      "codeSnippets": [
        "await context.SaveChangesAsync();"
      ]
    }
  },
  {
    "id": "ch11",
    "title": "Ch 11: LINQ & .NET 9 Innovations",
    "description": "Deferred execution, filtering, sorting, joins, grouping, and .NET 9 methods (CountBy, AggregateBy, Index).",
    "icon": "Search",
    "category": "Data & Databases",
    "estimatedMinutes": 50,
    "order": 11,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ch11_less1",
        "moduleId": "ch11",
        "title": "LINQ Deferred Execution & .NET 9 CountBy / AggregateBy",
        "summary": "Understand how LINQ defers query execution, and use modern .NET 9 LINQ methods (CountBy, AggregateBy, Index).",
        "order": 1,
        "beginnerAnalogy": "Deferred execution is like writing a grocery list: writing the list does not bring food home; you must walk to the store (enumerate with foreach or ToList()) to execute it!",
        "memoryTrick": "C-A-I: CountBy (frequency map), AggregateBy (running reduction), and Index (pairs item with its 0-based position).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">.NET 9 LINQ Innovations</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">words.CountBy(w =&gt; w); // Zero-grouping allocation frequency map</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">foreach (var (idx, item) in list.Index()) // Clean index iteration</text></svg>",
        "starterCode": "// Chapter 11: .NET 9 CountBy and Index\nstring[] techs = [\"C#\", \"F#\", \"C#\", \".NET 9\", \"C#\", \".NET 9\"];\n\nConsole.WriteLine(\"=== .NET 9 CountBy Frequency Map ===\");\nforeach (var (tech, count) in techs.CountBy(t => t))\n{\n    Console.WriteLine($\"Tech: {tech,-10} -> Count: {count}\");\n}\n\nConsole.WriteLine(\"\n=== .NET 9 Index Method ===\");\nstring[] steps = [\"Init\", \"Build\", \"Test\", \"Deploy\"];\nforeach (var (idx, step) in steps.Index())\n{\n    Console.WriteLine($\"Step {idx + 1}: {step}\");\n}\n",
        "explanationSteps": [
          "1. Deferred execution delays evaluation until iteration (foreach, ToList).",
          "2. CountBy() in .NET 9 returns frequency counts without grouping allocation overhead.",
          "3. Index() in .NET 9 pairs every item with its sequence position."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch11_q1",
        "questionText": "What is the advantage of .NET 9 CountBy() over GroupBy().Select(g => g.Count())?",
        "options": [
          "It uses GPU acceleration",
          "It uses an internal accumulator, eliminating intermediate group object allocations",
          "GroupBy is deprecated",
          "It works only on integers"
        ],
        "correctAnswerIndex": 1,
        "explanation": "CountBy() avoids allocating intermediate IGrouping objects, saving memory and CPU."
      }
    ],
    "flashcards": [
      {
        "id": "ch11_f1",
        "front": "What is LINQ Deferred Execution?",
        "back": "Query evaluation is postponed until the contents are enumerated by foreach, ToList(), or Count().",
        "category": "LINQ"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch11_c1",
        "title": "Filter and Order Scores",
        "description": "Order LINQ statements to filter passing scores.",
        "targetSnippet": "int[] scores = [88, 45, 92, 60, 74];\nvar passing = scores.Where(s => s >= 70).OrderByDescending(s => s);\nConsole.WriteLine(string.Join(\", \", passing));",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "int[] scores = [88, 45, 92, 60, 74];",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "var passing = scores.Where(s => s >= 70).OrderByDescending(s => s);",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "Console.WriteLine(string.Join(\", \", passing));",
            "correctOrder": 3
          }
        ],
        "hint": "Declare array, chain Where and OrderByDescending, print."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch11",
      "title": "Chapter 11: LINQ Cheatsheet",
      "summary": "Where, Select, CountBy, and Index.",
      "keyConcepts": [
        "CountBy (.NET 9): list.CountBy(x => x.Category)",
        "Index (.NET 9): foreach (var (idx, item) in list.Index())"
      ],
      "codeSnippets": [
        "var counts = words.CountBy(w => w.Length);"
      ]
    }
  },
  {
    "id": "ch12",
    "title": "Ch 12: Modern Web Architecture",
    "description": "ASP.NET Core 9 pipeline, Kestrel web server, middleware chain, project structure, and HTTP protocol.",
    "icon": "Globe",
    "category": "Web & Cloud Services",
    "estimatedMinutes": 45,
    "order": 12,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ch12_less1",
        "moduleId": "ch12",
        "title": "ASP.NET Core 9 Middleware Pipeline & Kestrel",
        "summary": "Understand HTTP request flow through Kestrel, dependency injection, and configuring middleware pipelines.",
        "order": 1,
        "beginnerAnalogy": "Middleware pipeline is like airport security: each traveler passes checkpoints (Auth -> Routing -> Endpoint) in sequence.",
        "memoryTrick": "A-R-E: Authentication -> Routing -> Endpoint dispatch.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">ASP.NET Core 9 Middleware Pipeline</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">HTTP Req -&gt; ExceptionHandler -&gt; HttpsRedirection -&gt; Auth -&gt; Endpoint</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">Kestrel: Asynchronous cross-platform HTTP/1.1, HTTP/2, HTTP/3 web server</text></svg>",
        "starterCode": "// Chapter 12: ASP.NET Core 9 Pipeline Simulation\nvar pipeline = new[]\n{\n    \"1. ExceptionHandlerMiddleware\",\n    \"2. HttpsRedirectionMiddleware\",\n    \"3. StaticAssetsMiddleware (.NET 9)\",\n    \"4. RoutingMiddleware\",\n    \"5. AuthenticationMiddleware\",\n    \"6. AuthorizationMiddleware\",\n    \"7. EndpointHandler\"\n};\n\nConsole.WriteLine(\"Executing ASP.NET Core 9 Request Pipeline:\");\nforeach (var mw in pipeline) Console.WriteLine($\"  -> {mw}\");\n",
        "explanationSteps": [
          "1. WebApplicationBuilder configures services and dependency injection.",
          "2. Middleware executes in the order defined in Program.cs.",
          "3. Kestrel provides high-speed HTTP/1, HTTP/2, and HTTP/3 support."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch12_q1",
        "questionText": "What is middleware in ASP.NET Core?",
        "options": [
          "Database tables in memory",
          "Software components assembled into an application pipeline to handle HTTP requests and responses",
          "A desktop compiler",
          "Operating system drivers"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Middleware forms an execution pipeline handling HTTP requests and responses sequentially."
      }
    ],
    "flashcards": [
      {
        "id": "ch12_f1",
        "front": "What is Kestrel?",
        "back": "The cross-platform asynchronous I/O HTTP web server for ASP.NET Core applications.",
        "category": "Web"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch12_c1",
        "title": "Assemble Web App Bootstrap",
        "description": "Order statements to start a WebApplication.",
        "targetSnippet": "var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\napp.MapGet(\"/\", () => \"Hello Web!\");\napp.Run();",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var builder = WebApplication.CreateBuilder(args);",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "var app = builder.Build();",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "app.MapGet(\"/\", () => \"Hello Web!\");",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "app.Run();",
            "correctOrder": 4
          }
        ],
        "hint": "Create builder -> build app -> map endpoint -> run."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch12",
      "title": "Chapter 12: ASP.NET Core Pipeline Cheatsheet",
      "summary": "WebApplication, builder, and middleware.",
      "keyConcepts": [
        "Create builder: var builder = WebApplication.CreateBuilder(args);",
        "Add services: builder.Services.AddScoped<IMyService, MyService>();"
      ],
      "codeSnippets": [
        "app.UseHttpsRedirection();",
        "app.UseAuthorization();"
      ]
    }
  },
  {
    "id": "ch13",
    "title": "Ch 13: Websites & Blazor Static SSR",
    "description": "Blazor static Server-Side Rendering, MapStaticAssets (.NET 9), asset fingerprinting, and HTTP/3.",
    "icon": "Layout",
    "category": "Web & Cloud Services",
    "estimatedMinutes": 45,
    "order": 13,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ch13_less1",
        "moduleId": "ch13",
        "title": "Blazor Static SSR & .NET 9 MapStaticAssets()",
        "summary": "Build clean server-rendered web pages with Blazor static SSR and optimize static files using .NET 9 MapStaticAssets.",
        "order": 1,
        "beginnerAnalogy": "Blazor static SSR is like printing a physical morning newspaper: formatted on the press (server) once and delivered lightweight with zero JavaScript overhead!",
        "memoryTrick": "M-S-A: MapStaticAssets in .NET 9 adds SHA-256 fingerprinting and Brotli pre-compression at build time.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">Blazor Static SSR &amp; .NET 9 MapStaticAssets()</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">app.MapStaticAssets(); // Pre-compressed Brotli + fingerprint cache headers</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">app.MapRazorComponents&lt;App&gt;(); // Zero-socket instant First Contentful Paint</text></svg>",
        "starterCode": "// Chapter 13: Blazor Static SSR Simulation\npublic record PageModel(string Title, List<string> Items);\n\nvar page = new PageModel(\"Product Catalog\", [\"Chai Tea\", \"Artisanal Cheese\"]);\n\nConsole.WriteLine($\"<h1>{page.Title}</h1>\n<ul>\");\nforeach (var item in page.Items) Console.WriteLine($\"  <li>{item}</li>\");\nConsole.WriteLine(\"</ul>\nOptimized with app.MapStaticAssets() (.NET 9)\");\n",
        "explanationSteps": [
          "1. Blazor Static SSR renders plain HTML on the server on each request.",
          "2. MapStaticAssets() (.NET 9) generates build-time asset fingerprints and Brotli compression.",
          "3. Enhanced navigation patches changed DOM elements without full page reloads."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch13_q1",
        "questionText": "What improvement does .NET 9 MapStaticAssets() provide over UseStaticFiles()?",
        "options": [
          "It deletes CSS files",
          "It precomputes asset SHA fingerprints and Brotli compression at build time for optimal caching",
          "It converts C# to Python",
          "It disables caching"
        ],
        "correctAnswerIndex": 1,
        "explanation": "MapStaticAssets() enables permanent cache headers and serves pre-compressed assets automatically."
      }
    ],
    "flashcards": [
      {
        "id": "ch13_f1",
        "front": "What is Blazor Static SSR?",
        "back": "Server-side rendering where components produce standard HTML without persistent WebSocket connections.",
        "category": "Blazor"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch13_c1",
        "title": "Configure Static Assets in .NET 9",
        "description": "Add static assets optimization to pipeline.",
        "targetSnippet": "var app = builder.Build();\napp.MapStaticAssets();\napp.MapRazorComponents<App>();\napp.Run();",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var app = builder.Build();",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "app.MapStaticAssets();",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "app.MapRazorComponents<App>();",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "app.Run();",
            "correctOrder": 4
          }
        ],
        "hint": "Build -> MapStaticAssets -> MapRazorComponents -> Run."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch13",
      "title": "Chapter 13: Websites & Static SSR Cheatsheet",
      "summary": "Blazor Static SSR and MapStaticAssets.",
      "keyConcepts": [
        "Static assets: app.MapStaticAssets()",
        "Razor components: app.MapRazorComponents<App>()"
      ],
      "codeSnippets": [
        "app.MapStaticAssets();"
      ]
    }
  },
  {
    "id": "ch14",
    "title": "Ch 14: Interactive Blazor Web Apps",
    "description": "Blazor Web App hosting models (InteractiveServer, InteractiveWebAssembly, InteractiveAuto), two-way binding, and forms.",
    "icon": "Sparkles",
    "category": "Web & Cloud Services",
    "estimatedMinutes": 50,
    "order": 14,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ch14_less1",
        "moduleId": "ch14",
        "title": "Blazor Render Modes (Server, WebAssembly, Auto) & EditForm",
        "summary": "Explore full-stack C# UI development with Blazor interactive render modes, component state, and form validation.",
        "order": 1,
        "beginnerAnalogy": "InteractiveAuto is like a hybrid vehicle: it starts instantly on electric battery (Server) while downloading WebAssembly for offline cruising!",
        "memoryTrick": "R-E-N-D-E-R: InteractiveServer (SignalR diffs), InteractiveWebAssembly (Client Wasm), InteractiveAuto (Best of both).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"170\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"30\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">InteractiveServer</text><text x=\"30\" y=\"75\" font-family=\"monospace\" font-size=\"10\">Runs on Server</text><text x=\"30\" y=\"100\" font-family=\"monospace\" font-size=\"10\">Real-time SignalR</text><rect x=\"210\" y=\"20\" width=\"170\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"220\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">InteractiveWasm</text><text x=\"220\" y=\"75\" font-family=\"monospace\" font-size=\"10\">Runs in Browser</text><text x=\"220\" y=\"100\" font-family=\"monospace\" font-size=\"10\">Offline capable</text><rect x=\"400\" y=\"20\" width=\"180\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"410\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">InteractiveAuto</text><text x=\"410\" y=\"75\" font-family=\"monospace\" font-size=\"10\">Server startup</text><text x=\"410\" y=\"100\" font-family=\"monospace\" font-size=\"10\">Switches to Wasm</text></svg>",
        "starterCode": "// Chapter 14: Blazor Component Logic\npublic class CounterState\n{\n    public int Count { get; private set; } = 0;\n    public void Increment() => Count++;\n}\n\nvar counter = new CounterState();\ncounter.Increment();\ncounter.Increment();\n\nConsole.WriteLine($\"Blazor Counter: {counter.Count}\");\nConsole.WriteLine(\"Render Mode: @rendermode InteractiveAuto\");\n",
        "explanationSteps": [
          "1. Unified Blazor template supports Static, Server, and WebAssembly render modes.",
          "2. InteractiveAuto starts on server and transitions to WebAssembly after downloading.",
          "3. EditForm with DataAnnotationsValidator provides declarative validation."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch14_q1",
        "questionText": "How does Blazor InteractiveAuto mode work?",
        "options": [
          "Translates C# to JS",
          "Executes on the server first, then executes client-side via WebAssembly once cached",
          "Requires mobile OS",
          "Runs only offline"
        ],
        "correctAnswerIndex": 1,
        "explanation": "InteractiveAuto gives instant cold-start via server rendering and transitions to WebAssembly for subsequent visits."
      }
    ],
    "flashcards": [
      {
        "id": "ch14_f1",
        "front": "What is @bind in Blazor?",
        "back": "Provides two-way data binding between HTML input elements and C# component properties.",
        "category": "Blazor"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch14_c1",
        "title": "Create Interactive Counter",
        "description": "Arrange Blazor component directives.",
        "targetSnippet": "@page \"/counter\"\n@rendermode InteractiveServer\n<p>Count: @count</p>\n<button @onclick=\"Increment\">Click</button>",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "@page \"/counter\"",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "@rendermode InteractiveServer",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "<p>Count: @count</p>",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "<button @onclick=\"Increment\">Click</button>",
            "correctOrder": 4
          }
        ],
        "hint": "Page route -> rendermode -> display -> button click."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch14",
      "title": "Chapter 14: Interactive Blazor Cheatsheet",
      "summary": "Render modes, lifecycle, and forms.",
      "keyConcepts": [
        "Render mode: @rendermode InteractiveAuto",
        "Event binding: <button @onclick=\"HandleClick\">"
      ],
      "codeSnippets": [
        "@rendermode InteractiveAuto"
      ]
    }
  },
  {
    "id": "ch15",
    "title": "Ch 15: Web Services, OpenAPI & HybridCache",
    "description": "ASP.NET Core Minimal APIs, Microsoft OpenAPI (.NET 9), HybridCache (.NET 9), TypedResults, and HttpClientFactory.",
    "icon": "Server",
    "category": "Web & Cloud Services",
    "estimatedMinutes": 55,
    "order": 15,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ch15_less1",
        "moduleId": "ch15",
        "title": "Minimal APIs, Native OpenAPI & .NET 9 HybridCache",
        "summary": "Construct RESTful Minimal APIs with TypedResults, built-in Microsoft OpenAPI doc generation, and high-performance .NET 9 HybridCache.",
        "order": 1,
        "beginnerAnalogy": "Minimal APIs are like a food truck: no heavy restaurant staff or dining room (heavy MVC controllers), just a clean window where you order and receive your dish instantly!",
        "memoryTrick": "H-Y-B-R-I-D: HybridCache fuses L1 in-memory RAM with distributed L2 Redis cache and stampede locking.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Minimal APIs (.NET 9)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">app.MapGet(\"/api/items\", () =&gt; ...);</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">app.MapOpenApi(); // Built-in!</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">.NET 9 HybridCache</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">L1: Fast RAM | L2: Redis</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Cache Stampede Prevention</text></svg>",
        "starterCode": "// Chapter 15: Minimal APIs & HybridCache Simulation\npublic record BookDto(int Id, string Title, decimal Price);\n\nvar books = new List<BookDto>\n{\n    new(1, \"C# 13 and .NET 9\", 44.99m),\n    new(2, \"Tools & Skills for .NET 10\", 49.99m)\n};\n\nConsole.WriteLine(\"GET /api/books -> 200 OK\");\nforeach (var b in books) Console.WriteLine($\"  [{b.Id}] {b.Title} ({b.Price:C})\");\nConsole.WriteLine(\"\n.NET 9 HybridCache: L1 In-Memory + L2 Distributed Cache\");\n",
        "explanationSteps": [
          "1. Minimal APIs map route endpoints directly with lambdas.",
          "2. Microsoft Native OpenAPI (.NET 9) replaces third-party Swagger packages.",
          "3. HybridCache (.NET 9) solves cache stampedes and combines L1 and L2 caches."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ch15_q1",
        "questionText": "What critical challenge does .NET 9 HybridCache solve out of the box?",
        "options": [
          "Fixes HTML layouts",
          "Prevents cache stampedes when multiple concurrent requests hit an expired cache key simultaneously",
          "Encrypts network routers",
          "Compresses video"
        ],
        "correctAnswerIndex": 1,
        "explanation": "HybridCache provides atomic synchronization to prevent cache stampedes against underlying databases."
      }
    ],
    "flashcards": [
      {
        "id": "ch15_f1",
        "front": "Why use IHttpClientFactory?",
        "back": "It manages HttpClient socket lifecycles to prevent socket exhaustion and respect DNS TTL changes.",
        "category": "Services"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ch15_c1",
        "title": "Setup Minimal API with OpenAPI",
        "description": "Arrange Minimal API startup statements.",
        "targetSnippet": "var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddOpenApi();\nvar app = builder.Build();\napp.MapOpenApi();\napp.MapGet(\"/status\", () => \"OK\");\napp.Run();",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddOpenApi();",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "var app = builder.Build();\napp.MapOpenApi();",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "app.MapGet(\"/status\", () => \"OK\");",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "app.Run();",
            "correctOrder": 4
          }
        ],
        "hint": "AddOpenApi -> Build -> MapOpenApi -> MapGet -> Run."
      }
    ],
    "cheatsheet": {
      "moduleId": "ch15",
      "title": "Chapter 15: Minimal APIs Cheatsheet",
      "summary": "Minimal APIs, OpenAPI, and HybridCache.",
      "keyConcepts": [
        "OpenAPI (.NET 9): builder.Services.AddOpenApi(); app.MapOpenApi();",
        "HybridCache (.NET 9): cache.GetOrCreateAsync(key, factory);"
      ],
      "codeSnippets": [
        "app.MapGet(\"/api/items\", () => TypedResults.Ok(items));"
      ]
    }
  },
  {
    "id": "ts_ch1",
    "title": "TS 1: Modern Tools, CPM & Environment",
    "description": "Development environment setup (VS 2026, VS Code, Rider), Central Package Management (CPM), Package Source Mapping, TreatWarningsAsErrors, and EF Core scaffolding.",
    "icon": "Sliders",
    "category": "Tools & Diagnostics",
    "estimatedMinutes": 45,
    "order": 16,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ts_ch1_less1",
        "moduleId": "ts_ch1",
        "title": "Central Package Management (CPM) & Supply Chain Security",
        "summary": "Standardize NuGet versions centrally using Directory.Packages.props, prevent dependency confusion with Package Source Mapping, and enforce zero-warning codebases.",
        "order": 1,
        "beginnerAnalogy": "CPM is like a single master cookbook recipe: instead of 50 chefs in separate kitchens buying their own random spice brands, the head chef sets exact versions in one central list!",
        "memoryTrick": "C-P-M: Central Package Management in Directory.Packages.props eliminates version drift across large solutions.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Directory.Packages.props</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">&lt;ManagePackageVersionsCentrally&gt;</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">&lt;PackageVersion Include=\"...\"/&gt;</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Individual .csproj files</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">&lt;PackageReference Include=\"...\"/&gt;</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">(No version attribute required!)</text></svg>",
        "starterCode": "// TS Chapter 1: Central Package Management & Environment\nConsole.WriteLine(\"=== .NET 10 Professional Tooling & CPM ===\");\nConsole.WriteLine(\"Directory.Packages.props enabled: true\");\nConsole.WriteLine(\"Package Source Mapping: nuget.org mapped with pattern *\");\nConsole.WriteLine(\"TreatWarningsAsErrors: enabled\");\n\n// Simulating EF Core Northwind Context Scaffolding\nConsole.WriteLine(\"\\nDatabase: Northwind on SQL Server (Docker Container)\");\nConsole.WriteLine(\"Scaffolded: Categories, Products, Customers, Orders (13 tables)\");\n",
        "explanationSteps": [
          "1. Central Package Management (CPM) centralizes NuGet versions in Directory.Packages.props at the repo root.",
          "2. Package Source Mapping in nuget.config secures your supply chain by filtering package sources.",
          "3. <TreatWarningsAsErrors>true</TreatWarningsAsErrors> prevents technical debt and code rot."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch1_q1",
        "questionText": "Where are package versions defined when Central Package Management (CPM) is enabled?",
        "options": [
          "In appsettings.json",
          "In Directory.Packages.props located in the solution directory hierarchy",
          "In every .csproj file separately",
          "In web.config"
        ],
        "correctAnswerIndex": 1,
        "explanation": "CPM centralizes package versions inside Directory.Packages.props, leaving individual .csproj files with clean versionless PackageReference tags."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch1_f1",
        "front": "What is Package Source Mapping (PSM)?",
        "back": "A security feature in nuget.config that maps specific package ID patterns to trusted package feeds, preventing dependency confusion attacks.",
        "category": "Tooling"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch1_c1",
        "title": "Configure Central Package Management",
        "description": "Arrange the Directory.Packages.props XML structure.",
        "targetSnippet": "<Project>\n  <PropertyGroup>\n    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>\n  </PropertyGroup>\n  <ItemGroup>\n    <PackageVersion Include=\"Microsoft.EntityFrameworkCore.SqlServer\" Version=\"10.0.1\" />\n  </ItemGroup>\n</Project>",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "<Project>",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "  <PropertyGroup>\n    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>\n  </PropertyGroup>",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "  <ItemGroup>\n    <PackageVersion Include=\"Microsoft.EntityFrameworkCore.SqlServer\" Version=\"10.0.1\" />\n  </ItemGroup>",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "</Project>",
            "correctOrder": 4
          }
        ],
        "hint": "Open Project -> define PropertyGroup with ManagePackageVersionsCentrally -> add PackageVersion item -> close."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch1",
      "title": "TS Chapter 1: CPM & Environment Cheatsheet",
      "summary": "Central Package Management, nuget.config, and dotnet ef CLI.",
      "keyConcepts": [
        "CPM enable: <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>",
        "Scaffold DB: dotnet ef dbcontext scaffold <connectionString> Microsoft.EntityFrameworkCore.SqlServer",
        "Treat warnings: <TreatWarningsAsErrors>true</TreatWarningsAsErrors>"
      ],
      "codeSnippets": [
        "dotnet tool update --global dotnet-ef",
        "dotnet restore"
      ]
    }
  },
  {
    "id": "ts_ch2",
    "title": "TS 2: Editor Productivity & Decompilation",
    "description": "Roslyn Quick Actions, Refactorings, Code Snippets (.snippet), .editorconfig standards, and Decompiling with ILSpy & dotPeek.",
    "icon": "Wrench",
    "category": "Tools & Diagnostics",
    "estimatedMinutes": 50,
    "order": 17,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ts_ch2_less1",
        "moduleId": "ts_ch2",
        "title": "Roslyn Refactoring, .editorconfig & Assembly Decompilation",
        "summary": "Master automated refactorings (Encapsulate Field, Extract Interface, Wrap/Align parameters), enforce code standards via .editorconfig, and explore IL with ILSpy and dotPeek.",
        "order": 1,
        "beginnerAnalogy": "Decompiling with ILSpy is like using an X-ray scanner on a closed black box: you see all the internal wiring and bytecode even when the original blueprints are missing!",
        "memoryTrick": "R-E-D: Refactor (Roslyn quick actions), Enforce (.editorconfig), Decompile (ILSpy/dotPeek CIL disassembly).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">.editorconfig Rules</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">indent_style = space</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">dotnet_diagnostic.IDE0005.severity = error</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">ILSpy / dotPeek</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Assembly (.dll) -&gt; CIL Bytecode</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Reconstructs readable C# source</text></svg>",
        "starterCode": "// TS Chapter 2: Refactoring & Decompilation Demo\npublic class OrderProcessor\n{\n    // Refactored: Encapsulate Field into Property\n    public decimal TotalAmount { get; private set; }\n\n    public void ProcessOrder(string customerId, decimal amount)\n    {\n        // Parameter validation refactoring\n        ArgumentException.ThrowIfNullOrWhiteSpace(customerId);\n        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(amount);\n\n        TotalAmount += amount;\n        Console.WriteLine($\"Order processed for {customerId}: {amount:C}\");\n    }\n}\n\nvar proc = new OrderProcessor();\nproc.ProcessOrder(\"CUST_001\", 149.50m);\n",
        "explanationSteps": [
          "1. Roslyn Quick Actions (Ctrl+.) automate field encapsulation, interface extraction, and parameter reordering.",
          "2. .editorconfig files enforce consistent indentation, naming rules, and analyzer severities across teams.",
          "3. ILSpy and dotPeek decompile compiled .dll assemblies back into readable C# source code."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch2_q1",
        "questionText": "What is the primary role of an .editorconfig file in a .NET repository?",
        "options": [
          "To configure database connections",
          "To enforce consistent coding styles, indentation, and analyzer rules across all IDEs and team members",
          "To compile C# to WebAssembly",
          "To install NuGet packages"
        ],
        "correctAnswerIndex": 1,
        "explanation": ".editorconfig establishes universal coding standards that Visual Studio, VS Code, and Rider automatically respect."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch2_f1",
        "front": "What is the purpose of dotPeek / ILSpy?",
        "back": "Free decompilers that disassemble .NET assemblies (.dll) back into readable C# source code and CIL bytecode.",
        "category": "Tooling"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch2_c1",
        "title": "Define .editorconfig Formatting Rule",
        "description": "Arrange .editorconfig sections for C# files.",
        "targetSnippet": "root = true\n\n[*.cs]\nindent_style = space\nindent_size = 4\ntrim_trailing_whitespace = true",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "root = true",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "[*.cs]",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "indent_style = space\nindent_size = 4",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "trim_trailing_whitespace = true",
            "correctOrder": 4
          }
        ],
        "hint": "Set root = true -> specify [*.cs] glob -> set indentation -> set whitespace rule."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch2",
      "title": "TS Chapter 2: Editor Tools Cheatsheet",
      "summary": "Roslyn refactorings, code snippets, and .editorconfig.",
      "keyConcepts": [
        "Quick actions: Ctrl + . or Alt + Enter",
        "Snippets manager: Ctrl + K, Ctrl + B",
        "Decompile assembly: Open .dll in ILSpy or dotPeek"
      ],
      "codeSnippets": [
        "[*.cs]",
        "indent_style = space",
        "indent_size = 2"
      ]
    }
  },
  {
    "id": "ts_ch3",
    "title": "TS 3: Source Code Management with Git",
    "description": "Git distributed architecture, .gitignore, branching strategies (Trunk-based vs GitFlow), merge vs rebase, and GitHub PR workflows.",
    "icon": "GitBranch",
    "category": "Tools & Diagnostics",
    "estimatedMinutes": 45,
    "order": 18,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ts_ch3_less1",
        "moduleId": "ts_ch3",
        "title": "Professional Git Workflows, Rebasing & Pull Requests",
        "summary": "Master staging, commits, branching strategies, resolving merge conflicts, interactive rebasing, and GitHub PR review workflows.",
        "order": 1,
        "beginnerAnalogy": "Git branching is like a multiverse simulator: you spin off an alternate timeline (branch) to test a superpower (feature) and merge it into reality (main) when proven safe!",
        "memoryTrick": "S-C-P-R: Stage (add), Commit, Push, and Pull Request for peer code review.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">Git Branching &amp; Rebasing Workflow</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">main:    C1 -- C2 -------- C5 (Clean linear history)</text><text x=\"40\" y=\"110\" font-family=\"monospace\" font-size=\"11\">feature:       \\-- C3 -- C4 / (Rebased onto main)</text></svg>",
        "starterCode": "// TS Chapter 3: Git CLI Command Simulator\nvar gitWorkflow = new[]\n{\n    \"git checkout -b feature/auth-service\",\n    \"git add .\",\n    \"git commit -m 'feat: implement JWT token generation'\",\n    \"git fetch origin\",\n    \"git rebase origin/main\",\n    \"git push -u origin feature/auth-service\"\n};\n\nConsole.WriteLine(\"Executing Professional Git Feature Workflow:\");\nforeach (var cmd in gitWorkflow) Console.WriteLine($\"  $ {cmd}\");\n",
        "explanationSteps": [
          "1. Git is a distributed VCS where every developer has a full local repository copy.",
          "2. Rebasing rewrites feature commits on top of the latest main branch for clean history.",
          "3. .gitignore excludes bin, obj, node_modules, and sensitive secrets from source control."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch3_q1",
        "questionText": "What is the difference between 'git merge' and 'git rebase'?",
        "options": [
          "Merge deletes branches, rebase creates tags",
          "Merge creates a merge commit combining histories; rebase replays feature commits on top of the target branch for a linear history",
          "Rebase only works with GitHub",
          "They are identical"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Rebasing rewrites commit base pointers to produce a clean linear commit graph without extra merge commits."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch3_f1",
        "front": "What is Trunk-Based Development?",
        "back": "A branching model where developers merge small, frequent updates directly into a core 'trunk' (main) branch rather than long-lived feature branches.",
        "category": "Git"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch3_c1",
        "title": "Sequence Git Feature Branch Workflow",
        "description": "Order commands to create a feature, commit, and push.",
        "targetSnippet": "git checkout -b feature/order-api\ngit add .\ngit commit -m \"feat: add order endpoint\"\ngit push -u origin feature/order-api",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "git checkout -b feature/order-api",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "git add .",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "git commit -m \"feat: add order endpoint\"",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "git push -u origin feature/order-api",
            "correctOrder": 4
          }
        ],
        "hint": "Create branch -> stage changes -> commit with message -> push to origin."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch3",
      "title": "TS Chapter 3: Git & Source Control Cheatsheet",
      "summary": "Common Git CLI commands and PR practices.",
      "keyConcepts": [
        "Create branch: git checkout -b <name>",
        "Rebase main: git pull --rebase origin main",
        "Clean untracked: git clean -fd"
      ],
      "codeSnippets": [
        "git log --oneline --graph",
        "git stash pop"
      ]
    }
  },
  {
    "id": "ts_ch4",
    "title": "TS 4: Debugging & Memory Troubleshooting",
    "description": "Interactive debugging, conditional breakpoints, tracepoints, Stack vs Heap analysis, GC Generations, dotMemory, and memory leak profiling.",
    "icon": "Bug",
    "category": "Tools & Diagnostics",
    "estimatedMinutes": 55,
    "order": 19,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch4_less1",
        "moduleId": "ts_ch4",
        "title": "Interactive Debugging, Memory Leaks & GC Profiling",
        "summary": "Master conditional breakpoints, tracepoints, Stack vs Managed Heap inspection, GC generation lifecycles (Gen 0/1/2, LOH, POH), and memory leak diagnosis with dotMemory.",
        "order": 1,
        "beginnerAnalogy": "A memory leak in .NET is like forgetting to untie helium balloons in a warehouse: even if you never use them again, the string (GC root) keeps them floating forever until the building fills up (Out of Memory)!",
        "memoryTrick": "G-C-G-E-N: Gen 0 (short-lived objects), Gen 1 (buffer), Gen 2 (long-lived), LOH (objects >= 85KB), POH (pinned memory).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">.NET Managed Heap Generations &amp; GC Roots</text><rect x=\"40\" y=\"60\" width=\"90\" height=\"40\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"50\" y=\"85\" font-family=\"monospace\" font-size=\"10\">Gen 0 (Ephemeral)</text><rect x=\"150\" y=\"60\" width=\"90\" height=\"40\" fill=\"#bae6fd\" stroke=\"#0284c7\"/><text x=\"160\" y=\"85\" font-family=\"monospace\" font-size=\"10\">Gen 1 (Buffer)</text><rect x=\"260\" y=\"60\" width=\"90\" height=\"40\" fill=\"#7dd3fc\" stroke=\"#0284c7\"/><text x=\"270\" y=\"85\" font-family=\"monospace\" font-size=\"10\">Gen 2 (Long-lived)</text><rect x=\"370\" y=\"60\" width=\"80\" height=\"40\" fill=\"#fef08a\" stroke=\"#ca8a04\"/><text x=\"380\" y=\"85\" font-family=\"monospace\" font-size=\"10\">LOH (&gt;=85KB)</text><rect x=\"470\" y=\"60\" width=\"80\" height=\"40\" fill=\"#fed7aa\" stroke=\"#ea580c\"/><text x=\"480\" y=\"85\" font-family=\"monospace\" font-size=\"10\">POH (Pinned)</text><text x=\"40\" y=\"140\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#4b5563\">Events without -= unsubscribe are the #1 cause of managed memory leaks.</text></svg>",
        "starterCode": "// TS Chapter 4: Memory Leak & GC Simulation\npublic class EventPublisher\n{\n    public event Action? OnDataReceived;\n    public void Trigger() => OnDataReceived?.Invoke();\n}\n\npublic class LeakySubscriber : IDisposable\n{\n    private readonly EventPublisher _publisher;\n    private readonly byte[] _buffer = new byte[100_000]; // LOH allocation\n\n    public LeakySubscriber(EventPublisher pub)\n    {\n        _publisher = pub;\n        _publisher.OnDataReceived += HandleData; // Holds GC Root if not removed!\n    }\n\n    private void HandleData() => Console.WriteLine(\"Data handled.\");\n\n    public void Dispose()\n    {\n        _publisher.OnDataReceived -= HandleData; // Clean unsubscription!\n    }\n}\n\nvar pub = new EventPublisher();\nusing (var sub = new LeakySubscriber(pub))\n{\n    pub.Trigger();\n}\nConsole.WriteLine($\"Allocated Memory: {GC.GetTotalMemory(false):N0} bytes\");\nConsole.WriteLine($\"Gen 0 collections: {GC.CollectionCount(0)}\");\n",
        "explanationSteps": [
          "1. Conditional breakpoints pause execution only when a specified expression evaluates to true.",
          "2. Tracepoints log messages to the output window without stopping program flow.",
          "3. Managed memory leaks occur when active GC Roots (events, statics) hold references to unused objects.",
          "4. JetBrains dotMemory and dotnet-dump identify retained objects and allocation hot-spots."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch4_q1",
        "questionText": "What is the primary cause of managed memory leaks in .NET applications?",
        "options": [
          "Not calling free() in C#",
          "Event handlers or static collections holding references to objects, preventing Garbage Collector reclamation",
          "Using decimal instead of int",
          "Using async methods"
        ],
        "correctAnswerIndex": 1,
        "explanation": "In .NET, objects remain in memory as long as a reachable GC root (such as an unhooked event or static collection) references them."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch4_f1",
        "front": "What is a Tracepoint?",
        "back": "A non-breaking breakpoint that prints customized debug messages or variable values to the output window without interrupting program execution.",
        "category": "Debugging"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch4_c1",
        "title": "Prevent Event Memory Leak with IDisposable",
        "description": "Order code to subscribe and unsubscribe properly.",
        "targetSnippet": "public class Listener : IDisposable\n{\n    public void Subscribe(Source s) => s.Changed += OnChange;\n    public void Dispose() => s.Changed -= OnChange;\n    private void OnChange() => Console.WriteLine(\"Updated\");\n}",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "public class Listener : IDisposable\n{",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "    public void Subscribe(Source s) => s.Changed += OnChange;",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "    public void Dispose() => s.Changed -= OnChange;",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "    private void OnChange() => Console.WriteLine(\"Updated\");\n}",
            "correctOrder": 4
          }
        ],
        "hint": "Declare class with IDisposable -> implement Subscribe -> implement Dispose with -= -> define handler."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch4",
      "title": "TS Chapter 4: Debugging & Memory Cheatsheet",
      "summary": "Breakpoints, GC collections, and memory profiling.",
      "keyConcepts": [
        "Conditional breakpoint: Set Condition in breakpoint settings",
        "GC memory check: GC.GetTotalMemory(forceFullCollection: false)",
        "dotnet-dump: dotnet-dump collect -p <PID>"
      ],
      "codeSnippets": [
        "Debugger.Break();",
        "GC.Collect(2, GCCollectionMode.Aggressive);"
      ]
    }
  },
  {
    "id": "ts_ch5",
    "title": "TS 5: Logging, Tracing & OpenTelemetry",
    "description": "Structured logging with ILogger, ActivitySource distributed tracing, System.Diagnostics.Metrics Meters, and OpenTelemetry OTLP exporters.",
    "icon": "Activity",
    "category": "Tools & Diagnostics",
    "estimatedMinutes": 50,
    "order": 20,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch5_less1",
        "moduleId": "ts_ch5",
        "title": "Observability Pillars: Structured Logs, Distributed Tracing & Metrics",
        "summary": "Implement high-throughput structured logging, correlate microservice requests with System.Diagnostics.Activity, and export telemetry to OpenTelemetry collectors.",
        "order": 1,
        "beginnerAnalogy": "OpenTelemetry distributed tracing is like a FedEx parcel tracking barcode: as a package travels across airplanes, delivery vans, and sorting hubs, you can trace its exact path and latency end-to-end!",
        "memoryTrick": "L-T-M: Logs (what happened), Traces (where time was spent across services), and Metrics (aggregated numerical statistics).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">OpenTelemetry 3 Pillars of Observability</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">1. Logs:    ILogger&lt;T&gt; with message templates and structured parameters</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">2. Traces:  System.Diagnostics.ActivitySource (TraceId &amp; SpanId)</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">3. Metrics: System.Diagnostics.Metrics.Meter (Counters, Histograms)</text></svg>",
        "starterCode": "// TS Chapter 5: OpenTelemetry & Metrics in .NET 10\nusing System.Diagnostics;\nusing System.Diagnostics.Metrics;\n\n// 1. Metrics: Meter and Counter\nvar meter = new Meter(\"DotnetLearnPortal.Orders\", \"1.0.0\");\nCounter<int> orderCounter = meter.CreateCounter<int>(\"orders.processed\");\n\n// 2. Distributed Tracing: ActivitySource\nvar activitySource = new ActivitySource(\"DotnetLearnPortal.Services\");\n\nusing (Activity? activity = activitySource.StartActivity(\"ProcessOrderTransaction\"))\n{\n    activity?.SetTag(\"order.id\", \"ORD-9942\");\n    activity?.SetTag(\"customer.tier\", \"Premium\");\n\n    // Simulate work\n    orderCounter.Add(1, new KeyValuePair<string, object?>(\"status\", \"success\"));\n    Console.WriteLine($\"[TraceId: {activity?.TraceId}] Processed order successfully.\");\n}\n",
        "explanationSteps": [
          "1. Structured logging preserves named placeholders as searchable JSON fields.",
          "2. Activity and ActivitySource provide W3C-compliant TraceContext propagation.",
          "3. Meter and Counter record business and performance telemetry with minimal CPU overhead."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch5_q1",
        "questionText": "Why is structured logging (e.g. logger.LogInformation(\"User {UserId}\", id)) preferred over string interpolation ($) in .NET?",
        "options": [
          "String interpolation is invalid syntax in C#",
          "Structured logging preserves parameters as queryable database properties instead of a flat string",
          "It disables log files",
          "It runs synchronously"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Structured logging allows log aggregators (Seq, Elasticsearch, Azure Monitor) to filter and index individual parameter properties."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch5_f1",
        "front": "What is OpenTelemetry (OTel)?",
        "back": "A vendor-neutral open-source observability framework providing APIs and SDKs to generate and export traces, metrics, and logs.",
        "category": "Observability"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch5_c1",
        "title": "Create Meter and Counter",
        "description": "Order code to instantiate and increment a metric counter.",
        "targetSnippet": "var meter = new System.Diagnostics.Metrics.Meter(\"PaymentService\");\nvar counter = meter.CreateCounter<int>(\"payments.completed\");\ncounter.Add(1);\nConsole.WriteLine(\"Metric recorded.\");",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var meter = new System.Diagnostics.Metrics.Meter(\"PaymentService\");",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "var counter = meter.CreateCounter<int>(\"payments.completed\");",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "counter.Add(1);",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "Console.WriteLine(\"Metric recorded.\");",
            "correctOrder": 4
          }
        ],
        "hint": "Instantiate meter -> create counter -> add count -> print."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch5",
      "title": "TS Chapter 5: Observability Cheatsheet",
      "summary": "ILogger, ActivitySource, and Meters.",
      "keyConcepts": [
        "Structured log: logger.LogInformation(\"Order {OrderId} placed\", id)",
        "Start activity: using var act = activitySource.StartActivity(name)"
      ],
      "codeSnippets": [
        "builder.Services.AddOpenTelemetry().WithTracing(...).WithMetrics(...);"
      ]
    }
  },
  {
    "id": "ts_ch6",
    "title": "TS 6: Documenting Code, APIs & Architecture",
    "description": "XML documentation comments, DocFX static documentation websites, OpenAPI / Swagger specs, Markdown, and Mermaid architecture diagrams.",
    "icon": "BookOpen",
    "category": "Architecture & Patterns",
    "estimatedMinutes": 45,
    "order": 21,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ts_ch6_less1",
        "moduleId": "ts_ch6",
        "title": "XML Documentation, OpenAPI & Architectural Mermaid Diagrams",
        "summary": "Write rich XML code documentation, generate static documentation sites with DocFX, and create declarative Mermaid architecture diagrams in Markdown.",
        "order": 1,
        "beginnerAnalogy": "XML documentation is like the nutritional label on a snack: consumers (calling developers) know exact ingredients (parameters) and calories (return types) without dissecting the recipe!",
        "memoryTrick": "X-D-M: XML comments in code -> DocFX for HTML docs -> Mermaid for architecture flowcharts.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">XML Comments &amp; Mermaid Architecture Diagrams</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">/// &lt;summary&gt;Calculates discount tier.&lt;/summary&gt;</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">/// &lt;param name=\"total\"&gt;Order amount in USD.&lt;/param&gt;</text><text x=\"40\" y=\"130\" font-family=\"monospace\" font-size=\"11\">Mermaid: graph TD; Client --&gt; API --&gt; Database</text></svg>",
        "starterCode": "// TS Chapter 6: XML Documentation Comments Demo\npublic static class PricingEngine\n{\n    /// <summary>\n    /// Calculates the discounted price based on customer loyalty tier.\n    /// </summary>\n    /// <param name=\"price\">The base price of the item.</param>\n    /// <param name=\"isVip\">True if customer is a VIP member.</param>\n    /// <returns>The calculated final price after discount.</returns>\n    /// <exception cref=\"ArgumentOutOfRangeException\">Thrown if price is negative.</exception>\n    public static decimal CalculateDiscount(decimal price, bool isVip)\n    {\n        ArgumentOutOfRangeException.ThrowIfNegative(price);\n        return isVip ? price * 0.85m : price;\n    }\n}\n\ndecimal finalPrice = PricingEngine.CalculateDiscount(100m, isVip: true);\nConsole.WriteLine($\"Final VIP Price: {finalPrice:C}\");\n",
        "explanationSteps": [
          "1. Triple-slash (///) XML comments generate documentation files (<GenerateDocumentationFile>true</GenerateDocumentationFile>).",
          "2. DocFX transforms XML comments and Markdown files into static documentation websites.",
          "3. Mermaid renders diagrams directly inside Markdown in GitHub, Azure DevOps, and documentation portals."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch6_q1",
        "questionText": "Which MSBuild property in a .csproj file enables generating XML documentation files during compilation?",
        "options": [
          "<CreateDocs>true</CreateDocs>",
          "<GenerateDocumentationFile>true</GenerateDocumentationFile>",
          "<XmlDocEnabled>true</XmlDocEnabled>",
          "<EnableSwagger>true</EnableSwagger>"
        ],
        "correctAnswerIndex": 1,
        "explanation": "<GenerateDocumentationFile>true</GenerateDocumentationFile> tells the Roslyn compiler to output an XML documentation file matching the assembly name."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch6_f1",
        "front": "What is DocFX?",
        "back": "An open-source documentation generator for .NET that extracts API references from source code and blends them with Markdown articles into a static website.",
        "category": "Documentation"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch6_c1",
        "title": "Assemble XML Method Documentation",
        "description": "Order XML documentation tags for a method.",
        "targetSnippet": "/// <summary>\n/// Validates user credentials.\n/// </summary>\n/// <param name=\"username\">User login handle.</param>\n/// <returns>True if valid.</returns>",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "/// <summary>\n/// Validates user credentials.\n/// </summary>",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "/// <param name=\"username\">User login handle.</param>",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "/// <returns>True if valid.</returns>",
            "correctOrder": 3
          }
        ],
        "hint": "Summary tag -> param tag -> returns tag."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch6",
      "title": "TS Chapter 6: Documentation Cheatsheet",
      "summary": "XML comments, DocFX, and Mermaid syntax.",
      "keyConcepts": [
        "Generate docs: <GenerateDocumentationFile>true</GenerateDocumentationFile>",
        "Mermaid flowchart: graph TD; A --> B"
      ],
      "codeSnippets": [
        "/// <summary>Summary text</summary>",
        "/// <param name=\"id\">Identifier</param>"
      ]
    }
  },
  {
    "id": "ts_ch7",
    "title": "TS 7: Reflection & Source Generators",
    "description": "System.Reflection, inspecting metadata, custom attributes, Expression Trees, and Roslyn Incremental Source Generators.",
    "icon": "Sliders",
    "category": "Architecture & Patterns",
    "estimatedMinutes": 55,
    "order": 22,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch7_less1",
        "moduleId": "ts_ch7",
        "title": "Reflection, Dynamic Expression Trees & Source Generators",
        "summary": "Inspect types dynamically with Reflection, build executable Expression Trees at runtime, and write Roslyn Incremental Source Generators for compile-time code generation.",
        "order": 1,
        "beginnerAnalogy": "Reflection is like reading a robot's own internal circuit diagram at runtime to discover its secret gears. A Source Generator is an automated assistant that writes hundreds of lines of boilerplate code while you type in the editor!",
        "memoryTrick": "R-E-S: Reflection (runtime inspection) -> Expressions (code as data) -> Source Generators (compile-time code creation).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Reflection (Runtime)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">typeof(T).GetProperties()</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">MethodInfo.Invoke(obj, args)</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Source Generators (Compile-Time)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">IIncrementalGenerator</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Zero reflection runtime overhead</text></svg>",
        "starterCode": "// TS Chapter 7: Reflection & Expression Trees Demo\nusing System.Reflection;\nusing System.Linq.Expressions;\n\n// 1. Reflection: Inspecting Type Metadata\nType stringType = typeof(string);\nMethodInfo[] methods = stringType.GetMethods();\nConsole.WriteLine($\"Type {stringType.Name} contains {methods.Length} methods.\");\n\n// 2. Expression Trees: Code as Data Tree\nParameterExpression numParam = Expression.Parameter(typeof(int), \"num\");\nBinaryExpression multiply = Expression.Multiply(numParam, Expression.Constant(2));\nExpression<Func<int, int>> lambda = Expression.Lambda<Func<int, int>>(multiply, numParam);\n\nFunc<int, int> compiledFunc = lambda.Compile();\nConsole.WriteLine($\"Expression result for 21 * 2 = {compiledFunc(21)}\");\n",
        "explanationSteps": [
          "1. Reflection inspects assemblies, types, constructors, and properties at runtime.",
          "2. Expression trees represent C# code as abstract syntax trees that can be compiled into delegates.",
          "3. Incremental Source Generators inspect Roslyn syntax trees to generate additional C# files during compilation."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch7_q1",
        "questionText": "What is the primary benefit of Roslyn Source Generators over traditional runtime Reflection?",
        "options": [
          "Source generators only work in Python",
          "Source generators generate code at compile time, eliminating runtime reflection overhead and enabling Native AOT compatibility",
          "Source generators increase runtime memory allocations",
          "Reflection was removed in .NET 10"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Source Generators execute inside the compiler, outputting concrete C# source files that achieve peak performance and full Native AOT support."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch7_f1",
        "front": "What is an IIncrementalGenerator?",
        "back": "The modern Roslyn API for writing source generators that uses incremental caching to only re-generate code when relevant syntax changes occur.",
        "category": "Compilers"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch7_c1",
        "title": "Build Expression Tree Lambda",
        "description": "Arrange code to construct and compile an Expression Tree.",
        "targetSnippet": "var param = Expression.Parameter(typeof(int), \"x\");\nvar body = Expression.Add(param, Expression.Constant(10));\nvar lambda = Expression.Lambda<Func<int, int>>(body, param);\nvar func = lambda.Compile();\nConsole.WriteLine(func(5));",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var param = Expression.Parameter(typeof(int), \"x\");",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "var body = Expression.Add(param, Expression.Constant(10));",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "var lambda = Expression.Lambda<Func<int, int>>(body, param);",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "var func = lambda.Compile();\nConsole.WriteLine(func(5));",
            "correctOrder": 4
          }
        ],
        "hint": "Define parameter -> define body -> build lambda -> compile and invoke."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch7",
      "title": "TS Chapter 7: Dynamic Code & Generators Cheatsheet",
      "summary": "Reflection, Expressions, and Source Generators.",
      "keyConcepts": [
        "Inspect type: typeof(MyClass).GetCustomAttributes<MyAttribute>()",
        "Source generator: [Generator] public class MyGen : IIncrementalGenerator"
      ],
      "codeSnippets": [
        "var lambda = Expression.Lambda<Func<int, int>>(body, param);"
      ]
    }
  },
  {
    "id": "ts_ch8",
    "title": "TS 8: Cryptography & Security",
    "description": "Symmetric encryption (AES-GCM), Asymmetric encryption (RSA), Cryptographic hashing (SHA-256/SHA-512), RandomNumberGenerator, and JWT Auth.",
    "icon": "Shield",
    "category": "Testing & Security",
    "estimatedMinutes": 50,
    "order": 23,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch8_less1",
        "moduleId": "ts_ch8",
        "title": "Symmetric Encryption, SHA Hashing & JWT Security",
        "summary": "Protect sensitive data with AES-256-GCM encryption, generate cryptographic SHA hashes, generate secure random tokens, and validate JWT claims.",
        "order": 1,
        "beginnerAnalogy": "Hashing is like baking a cake from a recipe: you can easily bake the cake (one-way hash), but you can never un-bake it to reconstruct the raw eggs and flour!",
        "memoryTrick": "E-H-S: Encryption (two-way secrecy), Hashing (one-way integrity), Signing (proof of authorship).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">AES-GCM (Symmetric)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Plaintext + Key + Nonce -&gt; Ciphertext</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Two-way authenticated encryption</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">SHA-256 (One-Way Hash)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Input Data -&gt; Fixed 256-bit Digest</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Irreversible integrity check</text></svg>",
        "starterCode": "// TS Chapter 8: Cryptographic Hashing & Secure Random Generation\nusing System.Security.Cryptography;\nusing System.Text;\n\n// 1. SHA-256 Hashing\nstring password = \"SecretPassword123!\";\nbyte[] inputBytes = Encoding.UTF8.GetBytes(password);\nbyte[] hashBytes = SHA256.HashData(inputBytes);\nstring hashHex = Convert.ToHexString(hashBytes);\n\n// 2. Cryptographic Random Number Generation\nbyte[] randomSalt = new byte[16];\nRandomNumberGenerator.Fill(randomSalt);\nstring saltHex = Convert.ToHexString(randomSalt);\n\nConsole.WriteLine($\"Password SHA-256: {hashHex}\");\nConsole.WriteLine($\"Secure Salt (16B): {saltHex}\");\n",
        "explanationSteps": [
          "1. AES (Advanced Encryption Standard) provides fast authenticated encryption for data at rest and in transit.",
          "2. SHA-256 and SHA-512 are one-way cryptographic hashes used for passwords and checksums.",
          "3. RandomNumberGenerator generates cryptographically strong random numbers, replacing pseudo-random System.Random."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch8_q1",
        "questionText": "Why should RandomNumberGenerator be used instead of System.Random for security tokens?",
        "options": [
          "System.Random is deprecated in C#",
          "System.Random is deterministic and predictable, while RandomNumberGenerator is cryptographically secure and unguessable",
          "RandomNumberGenerator uses less memory",
          "System.Random only generates strings"
        ],
        "correctAnswerIndex": 1,
        "explanation": "System.Random uses a predictable linear congruential formula, whereas RandomNumberGenerator sources high-entropy randomness from the OS kernel."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch8_f1",
        "front": "What is the difference between Encryption and Hashing?",
        "back": "Encryption is two-way (can be decrypted with the key); Hashing is strictly one-way and irreversible.",
        "category": "Security"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch8_c1",
        "title": "Compute SHA-256 Hash",
        "description": "Order code to compute a hex hash of a string.",
        "targetSnippet": "string secret = \"SuperSecret\";\nbyte[] bytes = System.Text.Encoding.UTF8.GetBytes(secret);\nbyte[] hash = System.Security.Cryptography.SHA256.HashData(bytes);\nstring hex = Convert.ToHexString(hash);\nConsole.WriteLine(hex);",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "string secret = \"SuperSecret\";",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "byte[] bytes = System.Text.Encoding.UTF8.GetBytes(secret);",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "byte[] hash = System.Security.Cryptography.SHA256.HashData(bytes);",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "string hex = Convert.ToHexString(hash);\nConsole.WriteLine(hex);",
            "correctOrder": 4
          }
        ],
        "hint": "Define string -> get UTF8 bytes -> HashData -> convert to hex."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch8",
      "title": "TS Chapter 8: Cryptography Cheatsheet",
      "summary": "AES-GCM, SHA-256, and RandomNumberGenerator.",
      "keyConcepts": [
        "SHA-256 hash: SHA256.HashData(bytes)",
        "Secure random: RandomNumberGenerator.GetBytes(count)",
        "HMAC signing: HMACSHA256.HashData(key, data)"
      ],
      "codeSnippets": [
        "byte[] token = RandomNumberGenerator.GetBytes(32);"
      ]
    }
  },
  {
    "id": "ts_ch9",
    "title": "TS 9: Multitasking & Concurrency",
    "description": "Processes, Threads, Task Parallel Library (TPL), async/await state machine, SemaphoreSlim, lock, Channels, and Parallel.ForEachAsync.",
    "icon": "GitPullRequest",
    "category": "Architecture & Patterns",
    "estimatedMinutes": 55,
    "order": 24,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch9_less1",
        "moduleId": "ts_ch9",
        "title": "Async State Machines, Synchronization & Channels",
        "summary": "Deconstruct how async/await transforms methods into state machines, synchronize shared state with SemaphoreSlim, and build producer-consumer pipelines with Channels.",
        "order": 1,
        "beginnerAnalogy": "Async/await is like ordering at a busy coffee shop: you place your order, receive a buzzer (Task), and sit down to read your book without blocking the cashier line until the buzzer rings (await)!",
        "memoryTrick": "A-S-Y-N-C: Asynchronous methods release OS threads back to the thread pool while awaiting I/O operations.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Async/Await &amp; Channel Pipelines</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Thread 1: Initiates async HTTP request -&gt; Yields thread back to ThreadPool</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">Thread 2: Resumes execution on completion (State Machine MoveNext())</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">Channels: Channel.CreateBounded&lt;T&gt;() for thread-safe producer-consumer</text></svg>",
        "starterCode": "// TS Chapter 9: Concurrency & Parallel.ForEachAsync\nusing System.Threading.Channels;\n\nvar items = Enumerable.Range(1, 6).ToList();\n\nConsole.WriteLine(\"Executing Parallel.ForEachAsync with MaxDegreeOfParallelism = 3:\");\nawait Parallel.ForEachAsync(items, new ParallelOptions { MaxDegreeOfParallelism = 3 }, async (item, cancel) =>\n{\n    await Task.Delay(50, cancel); // Simulate async I/O\n    Console.WriteLine($\"  [Thread {Environment.CurrentManagedThreadId}] Processed item {item}\");\n});\n\nConsole.WriteLine(\"All parallel tasks completed.\");\n",
        "explanationSteps": [
          "1. async/await generates a compiler state machine struct that manages continuation callbacks.",
          "2. SemaphoreSlim throttles concurrent access to shared resources across async boundaries (unlike monitor 'lock').",
          "3. System.Threading.Channels provides lock-free, high-throughput producer-consumer queues."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch9_q1",
        "questionText": "Why can you not use a standard C# 'lock' statement inside an async method across an 'await' keyword?",
        "options": [
          "lock only works with strings",
          "The thread resuming after 'await' might be different from the thread that acquired the lock, causing a ThreadStateException. Use SemaphoreSlim instead.",
          "lock is deprecated in modern .NET",
          "await requires single-threading"
        ],
        "correctAnswerIndex": 1,
        "explanation": "'lock' (Monitor) is thread-affine, whereas async continuations can resume on any threadpool thread. SemaphoreSlim supports async waiting via WaitAsync()."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch9_f1",
        "front": "What is System.Threading.Channels?",
        "back": "A high-performance, memory-efficient collection designed for passing data between asynchronous producer and consumer tasks.",
        "category": "Concurrency"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch9_c1",
        "title": "Async Semaphore Throttling",
        "description": "Order code to protect a resource with SemaphoreSlim.",
        "targetSnippet": "var sem = new SemaphoreSlim(1, 1);\nawait sem.WaitAsync();\ntry {\n    await Task.Delay(10);\n} finally {\n    sem.Release();\n}",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var sem = new SemaphoreSlim(1, 1);",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "await sem.WaitAsync();",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "try {\n    await Task.Delay(10);",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "} finally {\n    sem.Release();\n}",
            "correctOrder": 4
          }
        ],
        "hint": "Create semaphore -> wait async -> try block -> release in finally."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch9",
      "title": "TS Chapter 9: Concurrency Cheatsheet",
      "summary": "TPL, SemaphoreSlim, Channels, and Parallel.",
      "keyConcepts": [
        "Async throttling: await semaphore.WaitAsync(); ... semaphore.Release();",
        "Parallel async: await Parallel.ForEachAsync(items, async (item, ct) => ...)",
        "Bounded channel: Channel.CreateBounded<T>(capacity)"
      ],
      "codeSnippets": [
        "await Task.WhenAll(task1, task2);"
      ]
    }
  },
  {
    "id": "ts_ch10",
    "title": "TS 10: Dependency Injection & Lifetimes",
    "description": "Inversion of Control (IoC), IServiceCollection, Transient, Scoped, Singleton lifetimes, Generic Host, and Keyed Services.",
    "icon": "Network",
    "category": "Architecture & Patterns",
    "estimatedMinutes": 45,
    "order": 25,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ts_ch10_less1",
        "moduleId": "ts_ch10",
        "title": "Dependency Injection, Service Lifetimes & Keyed Services",
        "summary": "Architect decoupled systems with IServiceCollection, understand Transient vs Scoped vs Singleton lifetimes, and use .NET 8/9/10 Keyed Services.",
        "order": 1,
        "beginnerAnalogy": "DI is like ordering catering: instead of baking bread and making cheese yourself in the dining room, a central caterer (IoC container) supplies prepared ingredients on demand!",
        "memoryTrick": "T-S-S: Transient (new every call), Scoped (new per HTTP request), Singleton (single instance forever).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Dependency Injection Service Lifetimes</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">AddTransient&lt;T&gt;()  -&gt; Instantiated every time requested</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">AddScoped&lt;T&gt;()     -&gt; Instantiated once per client HTTP request</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">AddSingleton&lt;T&gt;()  -&gt; Instantiated once and shared across entire application</text></svg>",
        "starterCode": "// TS Chapter 10: Dependency Injection & Keyed Services\npublic interface INotificationService { string Send(string msg); }\n\npublic class EmailService : INotificationService\n{\n    public string Send(string msg) => $\"[Email] {msg}\";\n}\n\npublic class SmsService : INotificationService\n{\n    public string Send(string msg) => $\"[SMS] {msg}\";\n}\n\n// Simulating Keyed Services Resolution (.NET 8/9/10)\nvar services = new Dictionary<string, INotificationService>\n{\n    { \"email\", new EmailService() },\n    { \"sms\", new SmsService() }\n};\n\nConsole.WriteLine(services[\"email\"].Send(\"Order shipped!\"));\nConsole.WriteLine(services[\"sms\"].Send(\"Your code is 1234.\"));\n",
        "explanationSteps": [
          "1. Inversion of Control decouples classes from concrete dependencies.",
          "2. Service Lifetimes: Transient (stateless), Scoped (per-request), Singleton (app-wide).",
          "3. Keyed Services ([FromKeyedServices(\"name\")]) register multiple implementations of an interface."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch10_q1",
        "questionText": "What happens if a Singleton service consumes a Scoped service directly in its constructor?",
        "options": [
          "It works without any side effects",
          "It causes Captive Dependency: the Scoped service is captured for the lifetime of the application, leading to memory leaks or concurrency bugs",
          "The compiler rejects it as a syntax error",
          "The Scoped service becomes transient"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Captive dependencies occur when a long-lived service holds onto a shorter-lived service, preventing proper disposal."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch10_f1",
        "front": "What are Keyed Services in .NET?",
        "back": "A feature allowing multiple implementations of the same interface to be registered with distinct service keys (e.g. AddKeyedSingleton<IService, S1>(\"s1\")).",
        "category": "Architecture"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch10_c1",
        "title": "Register Services in DI Container",
        "description": "Arrange service registration and resolution.",
        "targetSnippet": "var builder = Host.CreateApplicationBuilder();\nbuilder.Services.AddSingleton<ICalculator, Calculator>();\nusing var host = builder.Build();\nvar calc = host.Services.GetRequiredService<ICalculator>();",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var builder = Host.CreateApplicationBuilder();",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "builder.Services.AddSingleton<ICalculator, Calculator>();",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "using var host = builder.Build();",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "var calc = host.Services.GetRequiredService<ICalculator>();",
            "correctOrder": 4
          }
        ],
        "hint": "Create builder -> register service -> build host -> resolve service."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch10",
      "title": "TS Chapter 10: Dependency Injection Cheatsheet",
      "summary": "Lifetimes, Generic Host, and Keyed Services.",
      "keyConcepts": [
        "Transient: builder.Services.AddTransient<IService, Service>();",
        "Scoped: builder.Services.AddScoped<IService, Service>();",
        "Singleton: builder.Services.AddSingleton<IService, Service>();",
        "Keyed service: builder.Services.AddKeyedScoped<IService, Service>(\"key\");"
      ],
      "codeSnippets": [
        "public class MyController([FromKeyedServices(\"fast\")] IService s)"
      ]
    }
  },
  {
    "id": "ts_ch11",
    "title": "TS 11: Unit Testing & Mocking",
    "description": "xUnit testing ([Fact], [Theory], [InlineData]), NSubstitute mocking, FluentAssertions, and generating fake test data with Bogus.",
    "icon": "CheckCircle",
    "category": "Testing & Security",
    "estimatedMinutes": 50,
    "order": 26,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ts_ch11_less1",
        "moduleId": "ts_ch11",
        "title": "xUnit, NSubstitute Mocking & Bogus Data Generation",
        "summary": "Write clean automated tests with xUnit, isolate system under test with NSubstitute mocks, articulate human-readable assertions with FluentAssertions, and generate realistic datasets with Bogus.",
        "order": 1,
        "beginnerAnalogy": "Mocking with NSubstitute is like using a crash test dummy in automobile safety tests: you test the car's airbag triggers without endangering real passengers (external databases or APIs)!",
        "memoryTrick": "A-A-A: Arrange (setup mocks and test data), Act (call method), Assert (validate outcome).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Unit Testing Pipeline (xUnit + NSubstitute + Bogus)</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">1. Bogus:        Generates fake Customer { Name, Email, Address }</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">2. NSubstitute:  var repo = Substitute.For&lt;ICustomerRepository&gt;();</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">3. Assertions:   result.Should().BeTrue(); // FluentAssertions</text></svg>",
        "starterCode": "// TS Chapter 11: xUnit & Mocking Simulation\npublic interface IUserRepository\n{\n    bool Exists(string email);\n}\n\npublic class AuthService(IUserRepository repo)\n{\n    public bool Register(string email)\n    {\n        if (repo.Exists(email)) return false;\n        return true;\n    }\n}\n\n// Simulating NSubstitute Test\nvar fakeRepo = new MockRepo(existsResult: false);\nvar auth = new AuthService(fakeRepo);\nbool isRegistered = auth.Register(\"alex@student.edu\");\n\nConsole.WriteLine($\"Test Passed: {isRegistered == true} (User registered successfully)\");\n\npublic class MockRepo(bool existsResult) : IUserRepository\n{\n    public bool Exists(string email) => existsResult;\n}\n",
        "explanationSteps": [
          "1. xUnit uses [Fact] for invariant tests and [Theory] with [InlineData] for parameterized tests.",
          "2. NSubstitute (Substitute.For<T>()) mocks interface contracts with clean Returns() syntax.",
          "3. Bogus generates hundreds of realistic test personas, addresses, and transaction models."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch11_q1",
        "questionText": "What is the purpose of NSubstitute in unit testing?",
        "options": [
          "To format JSON files",
          "To create mock objects that emulate dependencies and record invocations without calling real databases or services",
          "To speed up CSS compilation",
          "To run load tests"
        ],
        "correctAnswerIndex": 1,
        "explanation": "NSubstitute creates lightweight mock substitutes for interfaces to isolate the class under test."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch11_f1",
        "front": "What is Bogus in .NET?",
        "back": "A popular fake data generator library for C# used to populate realistic test databases, names, emails, and financial records.",
        "category": "Testing"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch11_c1",
        "title": "Write an xUnit Theory Test",
        "description": "Arrange parameterized xUnit test attributes.",
        "targetSnippet": "[Theory]\n[InlineData(2, 4)]\n[InlineData(3, 9)]\npublic void Square_ReturnsCorrectValue(int input, int expected)\n{\n    Assert.Equal(expected, input * input);\n}",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "[Theory]",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "[InlineData(2, 4)]\n[InlineData(3, 9)]",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "public void Square_ReturnsCorrectValue(int input, int expected)\n{",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "    Assert.Equal(expected, input * input);\n}",
            "correctOrder": 4
          }
        ],
        "hint": "Theory attribute -> InlineData -> method signature -> assertion."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch11",
      "title": "TS Chapter 11: Unit Testing Cheatsheet",
      "summary": "xUnit, NSubstitute, and FluentAssertions.",
      "keyConcepts": [
        "xUnit theory: [Theory] [InlineData(1, true)]",
        "Mocking: var sub = Substitute.For<IRepo>(); sub.Get(1).Returns(item);",
        "Fluent assertion: result.Should().Be(expected);"
      ],
      "codeSnippets": [
        "sub.Received(1).Save(Arg.Any<Order>());"
      ]
    }
  },
  {
    "id": "ts_ch12",
    "title": "TS 12: Integration & Security Testing",
    "description": "Integration testing with WebApplicationFactory, real database containers using Testcontainers, Dev Tunnels, and OWASP Top 10 security scanning.",
    "icon": "ShieldCheck",
    "category": "Testing & Security",
    "estimatedMinutes": 50,
    "order": 27,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch12_less1",
        "moduleId": "ts_ch12",
        "title": "WebApplicationFactory, Testcontainers & Security Auditing",
        "summary": "Spin up in-memory web test servers with WebApplicationFactory, execute tests against real disposable SQL containers via Testcontainers, and test against OWASP Top 10 threats.",
        "order": 1,
        "beginnerAnalogy": "Testcontainers is like a temporary test kitchen: Docker builds an exact replica of the production restaurant's oven and pantry, runs test meals, and tears it down completely with zero residue!",
        "memoryTrick": "W-T-O: WebApplicationFactory (in-memory API), Testcontainers (disposable Docker DBs), OWASP (security vulnerability checks).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">WebApplicationFactory</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">In-Memory TestServer</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">var client = factory.CreateClient();</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Testcontainers for .NET</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Real disposable SQL / Redis containers</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Spins up in Docker during test run</text></svg>",
        "starterCode": "// TS Chapter 12: Integration Testing Simulation\n// Simulating WebApplicationFactory Integration Test\nConsole.WriteLine(\"=== ASP.NET Core Integration Test ===\");\nConsole.WriteLine(\"Spinning up WebApplicationFactory<Program>...\");\nConsole.WriteLine(\"Testcontainers: Starting MsSqlContainer (Docker)...\");\nConsole.WriteLine(\"Applying EF Core migrations to test container...\");\n\n// HTTP GET /api/products\nConsole.WriteLine(\"HTTP GET /api/products -> 200 OK (3 items returned)\");\nConsole.WriteLine(\"Test Assertion Passed: response.StatusCode == HttpStatusCode.OK\");\nConsole.WriteLine(\"Testcontainers: Disposed container cleanly.\");\n",
        "explanationSteps": [
          "1. WebApplicationFactory boots the entire ASP.NET Core stack in-memory for realistic integration tests.",
          "2. Testcontainers for .NET spins up actual Docker containers (PostgreSQL, SQL Server, Redis) during test runs.",
          "3. Security testing validates against SQL Injection, Broken Access Control, and XSS."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch12_q1",
        "questionText": "What is the primary benefit of Testcontainers for .NET over in-memory database providers like EF InMemory?",
        "options": [
          "It does not require Docker",
          "It runs against the exact same real database engine (SQL Server, Postgres) with full transaction, constraint, and SQL dialect fidelity",
          "It is slower",
          "It deletes all project files"
        ],
        "correctAnswerIndex": 1,
        "explanation": "In-memory database mocks do not support relational constraints or raw SQL; Testcontainers runs the genuine database inside a disposable container."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch12_f1",
        "front": "What is WebApplicationFactory<TEntryPoint>?",
        "back": "A test fixture in Microsoft.AspNetCore.Mvc.Testing that configures and hosts a WebApplication in-memory for end-to-end integration testing.",
        "category": "Testing"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch12_c1",
        "title": "Create Testcontainers Lifecycle",
        "description": "Order statements to start and stop a SQL test container.",
        "targetSnippet": "var container = new MsSqlBuilder().Build();\nawait container.StartAsync();\nstring conn = container.GetConnectionString();\nawait container.DisposeAsync();",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var container = new MsSqlBuilder().Build();",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "await container.StartAsync();",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "string conn = container.GetConnectionString();",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "await container.DisposeAsync();",
            "correctOrder": 4
          }
        ],
        "hint": "Build container -> start async -> get connection string -> dispose async."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch12",
      "title": "TS Chapter 12: Integration Testing Cheatsheet",
      "summary": "WebApplicationFactory and Testcontainers.",
      "keyConcepts": [
        "Factory: public class ApiTests(WebApplicationFactory<Program> factory)",
        "Testcontainer: var db = new PostgreSqlBuilder().Build(); await db.StartAsync();"
      ],
      "codeSnippets": [
        "var client = factory.CreateClient();",
        "var res = await client.GetAsync(\"/api/health\");"
      ]
    }
  },
  {
    "id": "ts_ch13",
    "title": "TS 13: Benchmarking & Load Testing",
    "description": "BenchmarkDotNet micro-benchmarking, [MemoryDiagnoser], Bombardier HTTP stress testing, and NBomber distributed load testing.",
    "icon": "Gauge",
    "category": "Tools & Diagnostics",
    "estimatedMinutes": 50,
    "order": 28,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch13_less1",
        "moduleId": "ts_ch13",
        "title": "Micro-Benchmarking with BenchmarkDotNet & NBomber",
        "summary": "Measure nanosecond-level CPU execution and GC allocations with BenchmarkDotNet, and stress test web services under heavy concurrent user traffic using Bombardier and NBomber.",
        "order": 1,
        "beginnerAnalogy": "BenchmarkDotNet is like an Olympic electronic photo-finish camera: it runs dozens of warmup laps and measures execution down to the sub-nanosecond, filtering out OS background noise!",
        "memoryTrick": "B-B-N: BenchmarkDotNet (micro code benchmarks), Bombardier (fast HTTP stress tool), NBomber (scenario load testing).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">BenchmarkDotNet Performance &amp; Allocation Metrics</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Method              | Mean (ns) | Error (ns) | StdDev | Gen0   | Allocated</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">StringSubstring     | 12.45 ns  | 0.15 ns    | 0.14   | 0.0076 | 32 B</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">ReadOnlySpanSlice   |  0.02 ns  | 0.001 ns   | 0.001  | -      |  0 B</text></svg>",
        "starterCode": "// TS Chapter 13: BenchmarkDotNet Simulation\nConsole.WriteLine(\"=== BenchmarkDotNet Execution Runner ===\");\nConsole.WriteLine(\"Warming up iterations (JIT Compilation)...\");\nConsole.WriteLine(\"Target: .NET 10.0 (x64 RyuJIT)\");\n\nvar results = new[]\n{\n    new { Method = \"StringConcat (+)\", MeanNs = 145.2, AllocatedBytes = 256 },\n    new { Method = \"StringBuilder\", MeanNs = 42.1, AllocatedBytes = 64 },\n    new { Method = \"StringCreate / Span\", MeanNs = 8.4, AllocatedBytes = 0 }\n};\n\nConsole.WriteLine(\"\nBenchmark Summary Table:\");\nforeach (var r in results)\n{\n    Console.WriteLine($\"  {r.Method,-22} | Mean: {r.MeanNs,5:F1} ns | Alloc: {r.AllocatedBytes,3} B\");\n}\n",
        "explanationSteps": [
          "1. BenchmarkDotNet runs multiple warmup iterations and measures nanosecond execution time.",
          "2. [MemoryDiagnoser] tracks exact heap allocations and Gen 0/1/2 Garbage Collection counts.",
          "3. Bombardier and NBomber simulate thousands of concurrent requests to identify service breaking points."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch13_q1",
        "questionText": "Why must benchmarks written with BenchmarkDotNet be compiled and run in 'Release' mode?",
        "options": [
          "Debug mode disables console logging",
          "Debug mode includes debugger instrumentation, disables compiler inlining, and yields misleadingly slow performance numbers",
          "Release mode is required for git commits",
          "BenchmarkDotNet throws an exception on Linux"
        ],
        "correctAnswerIndex": 1,
        "explanation": "BenchmarkDotNet mandates Release mode (/p:Configuration=Release) so RyuJIT optimizations, loop unrolling, and method inlining are active."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch13_f1",
        "front": "What does [MemoryDiagnoser] do in BenchmarkDotNet?",
        "back": "Measures the exact number of bytes allocated on the managed heap and reports Gen 0, Gen 1, and Gen 2 GC collection frequencies.",
        "category": "Benchmarking"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch13_c1",
        "title": "Define a BenchmarkDotNet Benchmark Class",
        "description": "Arrange attributes on a benchmark class.",
        "targetSnippet": "[MemoryDiagnoser]\npublic class StringBenchmarks\n{\n    [Benchmark]\n    public string Concat() => \"A\" + \"B\" + \"C\";\n}",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "[MemoryDiagnoser]",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "public class StringBenchmarks\n{",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "    [Benchmark]",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "    public string Concat() => \"A\" + \"B\" + \"C\";\n}",
            "correctOrder": 4
          }
        ],
        "hint": "MemoryDiagnoser attribute -> class declaration -> Benchmark attribute -> method."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch13",
      "title": "TS Chapter 13: Benchmarking Cheatsheet",
      "summary": "BenchmarkDotNet, Bombardier, and NBomber.",
      "keyConcepts": [
        "Run benchmark: dotnet run -c Release",
        "Bombardier command: bombardier -c 100 -n 10000 http://localhost:5000/api/items"
      ],
      "codeSnippets": [
        "BenchmarkRunner.Run<MyBenchmarks>();"
      ]
    }
  },
  {
    "id": "ts_ch14",
    "title": "TS 14: E2E Testing with Playwright",
    "description": "Functional and End-to-End testing with Microsoft Playwright for .NET, browser automation (Chromium, Firefox, WebKit), and Page Object Model.",
    "icon": "Monitor",
    "category": "Testing & Security",
    "estimatedMinutes": 50,
    "order": 29,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch14_less1",
        "moduleId": "ts_ch14",
        "title": "UI Automation with Microsoft Playwright & Page Object Model",
        "summary": "Automate cross-browser testing across Chromium, WebKit, and Firefox using Microsoft Playwright for .NET, generate tests with Playwright Inspector, and structure tests with Page Objects.",
        "order": 1,
        "beginnerAnalogy": "Playwright is like a superhuman robot tester: it launches invisible browsers at lightning speed, clicks buttons, types in forms, and takes screenshot proof of every UI interaction!",
        "memoryTrick": "P-A-G-E: Playwright launches browser -> Page navigates -> Actions (click/type) -> Expect assertions.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Microsoft Playwright for .NET Architecture</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">C# Test (xUnit) -&gt; Playwright Driver -&gt; Headless Chromium / WebKit / Firefox</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">await Page.GotoAsync(\"https://localhost:5173\");</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">await Expect(Page.GetByRole(AriaRole.Button)).ToBeVisibleAsync();</text></svg>",
        "starterCode": "// TS Chapter 14: Playwright for .NET Simulation\nConsole.WriteLine(\"=== Microsoft Playwright for .NET ===\");\nConsole.WriteLine(\"Launching Headless Chromium browser instance...\");\n\nvar testSteps = new[]\n{\n    \"1. Page.GotoAsync('http://localhost:5173')\",\n    \"2. Page.GetByPlaceholder('Search').FillAsync('C# 13')\",\n    \"3. Page.GetByRole('button', new() { Name = 'Run' }).ClickAsync()\",\n    \"4. Expect(Page.Locator('.console-output')).ToContainTextAsync('Success')\"\n};\n\nforeach (var step in testSteps) Console.WriteLine($\"  Executing: {step}\");\nConsole.WriteLine(\"\nAll E2E Playwright Assertions Passed! (0 regressions)\");\n",
        "explanationSteps": [
          "1. Microsoft Playwright for .NET provides cross-browser automation (Chromium, Firefox, WebKit).",
          "2. Auto-waiting eliminates arbitrary sleep timers by waiting for elements to become actionable.",
          "3. Page Object Model (POM) groups UI selector locators into maintainable page classes."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch14_q1",
        "questionText": "What feature makes Microsoft Playwright much more resilient to flakiness than older tools like Selenium?",
        "options": [
          "It disables JavaScript",
          "Auto-waiting: Playwright automatically waits for elements to be visible, enabled, and stable before performing actions",
          "It runs only on mobile phones",
          "It uses Flash"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Playwright automatically performs auto-wait checks prior to clicking or typing, preventing timing race conditions."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch14_f1",
        "front": "What is the Page Object Model (POM)?",
        "back": "A design pattern in test automation that encapsulates page elements and actions into reusable classes, shielding test logic from HTML changes.",
        "category": "Testing"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch14_c1",
        "title": "Write a Playwright Test Step",
        "description": "Arrange Playwright navigation and assertion statements.",
        "targetSnippet": "await Page.GotoAsync(\"https://localhost:5173\");\nawait Page.GetByRole(AriaRole.Button, new() { Name = \"Submit\" }).ClickAsync();\nawait Expect(Page.Locator(\"#result\")).ToBeVisibleAsync();",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "await Page.GotoAsync(\"https://localhost:5173\");",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "await Page.GetByRole(AriaRole.Button, new() { Name = \"Submit\" }).ClickAsync();",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "await Expect(Page.Locator(\"#result\")).ToBeVisibleAsync();",
            "correctOrder": 3
          }
        ],
        "hint": "Navigate to page -> click submit button -> assert result visible."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch14",
      "title": "TS Chapter 14: Playwright E2E Cheatsheet",
      "summary": "Playwright setup, locators, and assertions.",
      "keyConcepts": [
        "Install browsers: pwsh bin/Debug/net10.0/playwright.ps1 install",
        "Locator: Page.GetByRole(AriaRole.Button, new() { Name = \"Save\" })",
        "Assertion: await Expect(locator).ToBeVisibleAsync();"
      ],
      "codeSnippets": [
        "await Page.GotoAsync(\"http://localhost:5173\");"
      ]
    }
  },
  {
    "id": "ts_ch15",
    "title": "TS 15: Containerization with Docker",
    "description": "Docker fundamentals, multi-stage Dockerfiles for .NET, image size optimization (Alpine, distroless), docker-compose, and container management.",
    "icon": "Box",
    "category": "Cloud & DevOps",
    "estimatedMinutes": 50,
    "order": 30,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch15_less1",
        "moduleId": "ts_ch15",
        "title": "Multi-Stage Dockerfiles & .NET Container Optimization",
        "summary": "Package .NET microservices into minimal, secure production Docker container images using multi-stage builds and compose multi-service environments.",
        "order": 1,
        "beginnerAnalogy": "A multi-stage Dockerfile is like a rocket launch staging: the heavy booster engines (SDK and compiler) drop away into the ocean, and only the ultra-light capsule (runtime binary) enters orbit!",
        "memoryTrick": "B-P-R: Build stage (SDK), Publish stage (Trimmed outputs), Runtime stage (Minimal ASP.NET image).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Stage 1: Build (SDK ~800MB)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">FROM mcr.microsoft.com/dotnet/sdk:10.0</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">dotnet restore &amp;&amp; dotnet publish</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Stage 2: Runtime (~80MB)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">FROM mcr.microsoft.com/dotnet/aspnet:10.0</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">COPY --from=build /app/publish .</text></svg>",
        "starterCode": "// TS Chapter 15: Docker Container Architecture Simulation\nvar dockerStages = new[]\n{\n    new { Stage = \"1. Base SDK Image\", Image = \"mcr.microsoft.com/dotnet/sdk:10.0\", SizeMB = 850 },\n    new { Stage = \"2. Publish Artifacts\", Image = \"Intermediate Build\", SizeMB = 25 },\n    new { Stage = \"3. Final Runtime\", Image = \"mcr.microsoft.com/dotnet/aspnet:10.0-alpine\", SizeMB = 85 }\n};\n\nConsole.WriteLine(\"Multi-Stage Dockerfile Size Breakdown:\");\nforeach (var s in dockerStages)\n{\n    Console.WriteLine($\"  {s.Stage,-20} | {s.Image,-45} | Size: {s.SizeMB,4} MB\");\n}\n",
        "explanationSteps": [
          "1. Multi-stage Docker builds isolate compilers from the final production runtime image.",
          "2. ASP.NET Alpine and Chiseled Ubuntu base images minimize attack surface and image transfer time.",
          "3. docker-compose coordinates multi-container stacks (API + SQL Server + Redis)."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch15_q1",
        "questionText": "Why are multi-stage Docker builds standard practice for .NET applications?",
        "options": [
          "They enable running Windows games on Linux",
          "They keep the heavy .NET SDK out of the production image, yielding a smaller, faster, and more secure container",
          "They require 4 different computers",
          "Docker requires at least 2 stages"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Multi-stage builds compile with the full SDK but copy only published binaries to a minimal runtime image."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch15_f1",
        "front": "What is docker-compose?",
        "back": "A tool for defining and running multi-container Docker applications using a declarative YAML file.",
        "category": "DevOps"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch15_c1",
        "title": "Assemble Multi-Stage Dockerfile",
        "description": "Arrange Dockerfile instructions.",
        "targetSnippet": "FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build\nWORKDIR /src\nRUN dotnet publish -c Release -o /app\nFROM mcr.microsoft.com/dotnet/aspnet:10.0\nWORKDIR /app\nCOPY --from=build /app .\nENTRYPOINT [\"dotnet\", \"MyApi.dll\"]",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build\nWORKDIR /src\nRUN dotnet publish -c Release -o /app",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "FROM mcr.microsoft.com/dotnet/aspnet:10.0\nWORKDIR /app",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "COPY --from=build /app .\nENTRYPOINT [\"dotnet\", \"MyApi.dll\"]",
            "correctOrder": 3
          }
        ],
        "hint": "Build stage -> runtime base -> copy artifacts & entrypoint."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch15",
      "title": "TS Chapter 15: Docker Cheatsheet",
      "summary": "Docker CLI, Dockerfile, and docker-compose.",
      "keyConcepts": [
        "Build image: docker build -t myapi:1.0 .",
        "Run container: docker run -d -p 5000:8080 --name myapp myapi:1.0",
        "Compose up: docker compose up -d"
      ],
      "codeSnippets": [
        "FROM mcr.microsoft.com/dotnet/aspnet:10.0",
        "COPY --from=build /app/publish ."
      ]
    }
  },
  {
    "id": "ts_ch16",
    "title": "TS 16: Cloud-Native with .NET Aspire",
    "description": ".NET Aspire orchestration, AppHost, ServiceDefaults, container integrations (Redis, PostgreSQL, RabbitMQ), and the Aspire Dashboard.",
    "icon": "Cloud",
    "category": "Cloud & DevOps",
    "estimatedMinutes": 55,
    "order": 31,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch16_less1",
        "moduleId": "ts_ch16",
        "title": ".NET Aspire Orchestration, ServiceDefaults & Telemetry",
        "summary": "Construct modern cloud-native distributed solutions with .NET Aspire orchestration, automate service discovery, and visualize live distributed traces in the Aspire Dashboard.",
        "order": 1,
        "beginnerAnalogy": "NET Aspire is like a symphony orchestra conductor: instead of you manually tuning the violinist (Redis) and percussionist (Postgres), the conductor (AppHost) orchestrates all players into a harmonious performance!",
        "memoryTrick": "A-S-D: AppHost (orchestrator), ServiceDefaults (resilience & telemetry), Dashboard (live distributed traces).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">.NET Aspire Cloud-Native Stack</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">MyApp.AppHost:          Orchestrates API + WebUI + Redis + PostgreSQL</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">MyApp.ServiceDefaults:  Configures OpenTelemetry, HealthChecks, Polly Resilience</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">Aspire Dashboard:       Unified live view of logs, traces, and metrics</text></svg>",
        "starterCode": "// TS Chapter 16: .NET Aspire AppHost Simulation\n// (Simulating the AppHost Program.cs Orchestration)\nConsole.WriteLine(\"=== .NET Aspire AppHost Orchestration ===\");\n\nvar builder = \"DistributedApplication.CreateBuilder(args);\";\nvar redis = \"builder.AddRedis(\"cache\");\";\nvar postgres = \"builder.AddPostgres(\"db\");\";\nvar api = \"builder.AddProject<Projects.MyApi>(\"api\").WithReference(redis);\";\nvar frontend = \"builder.AddProject<Projects.WebUI>(\"web\").WithReference(api);\";\n\nConsole.WriteLine($\"1. {builder}\");\nConsole.WriteLine($\"2. {redis}\");\nConsole.WriteLine($\"3. {postgres}\");\nConsole.WriteLine($\"4. {api}\");\nConsole.WriteLine($\"5. {frontend}\");\nConsole.WriteLine(\"\nAspire Dashboard URL: http://localhost:18888 (Observability Live)\");\n",
        "explanationSteps": [
          "1. Aspire AppHost coordinates multi-project references and containerized dependencies in C#.",
          "2. ServiceDefaults provides shared OpenTelemetry, Health Checks, and HTTP resilience policies.",
          "3. The Aspire Dashboard renders structured logs, traces, and metrics in real time during development."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch16_q1",
        "questionText": "What is the primary role of the AppHost project in a .NET Aspire solution?",
        "options": [
          "To serve HTML pages",
          "To act as the orchestrator defining dependencies, containers (Redis, Postgres), and inter-service references in C#",
          "To compile C++ code",
          "To replace Git"
        ],
        "correctAnswerIndex": 1,
        "explanation": "The AppHost project is the central orchestrator that defines and connects all services and containers in a distributed application."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch16_f1",
        "front": "What is .NET Aspire?",
        "back": "An opinionated cloud-native stack for building observable, production-ready distributed applications in .NET with built-in orchestration and telemetry.",
        "category": "Cloud"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch16_c1",
        "title": "Configure Aspire AppHost Orchestration",
        "description": "Arrange Aspire AppHost statements.",
        "targetSnippet": "var builder = DistributedApplication.CreateBuilder(args);\nvar cache = builder.AddRedis(\"cache\");\nbuilder.AddProject<Projects.Api>(\"api\").WithReference(cache);\nbuilder.Build().Run();",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var builder = DistributedApplication.CreateBuilder(args);",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "var cache = builder.AddRedis(\"cache\");",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "builder.AddProject<Projects.Api>(\"api\").WithReference(cache);",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "builder.Build().Run();",
            "correctOrder": 4
          }
        ],
        "hint": "Create builder -> add Redis component -> add API with reference -> build and run."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch16",
      "title": "TS Chapter 16: .NET Aspire Cheatsheet",
      "summary": "Aspire AppHost, ServiceDefaults, and components.",
      "keyConcepts": [
        "Create app: dotnet new aspire-starter -o MyAspireApp",
        "Add Redis: builder.AddRedis(\"cache\")",
        "Add Postgres: builder.AddPostgres(\"db\")"
      ],
      "codeSnippets": [
        "builder.AddProject<Projects.Api>(\"api\").WithReference(cache);"
      ]
    }
  },
  {
    "id": "ts_ch17",
    "title": "TS 17: Design Patterns & SOLID",
    "description": "SOLID principles, Gang of Four (GoF) design patterns (Factory, Singleton, Strategy, Observer, Repository, Unit of Work), and DRY / KISS / YAGNI heuristics.",
    "icon": "Puzzle",
    "category": "Architecture & Patterns",
    "estimatedMinutes": 50,
    "order": 32,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch17_less1",
        "moduleId": "ts_ch17",
        "title": "SOLID Principles & Gang of Four Design Patterns",
        "summary": "Apply the 5 SOLID architectural principles and implement classic GoF design patterns (Strategy, Factory, Repository, Unit of Work) in modern C#.",
        "order": 1,
        "beginnerAnalogy": "The Open/Closed Principle is like adding a phone case: you extend the phone's capabilities and protection (Open for extension) without cracking open the glass screen (Closed for modification)!",
        "memoryTrick": "S-O-L-I-D: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">SOLID Design Principles in C#</text><text x=\"40\" y=\"70\" font-family=\"monospace\" font-size=\"11\">S: Single Responsibility (One reason to change)</text><text x=\"40\" y=\"90\" font-family=\"monospace\" font-size=\"11\">O: Open/Closed (Open for extension, closed for modification)</text><text x=\"40\" y=\"110\" font-family=\"monospace\" font-size=\"11\">L: Liskov Substitution | I: Interface Segregation | D: Dependency Inversion</text></svg>",
        "starterCode": "// TS Chapter 17: Strategy Pattern in C#\npublic interface IPaymentStrategy\n{\n    void Pay(decimal amount);\n}\n\npublic class CreditCardPayment : IPaymentStrategy\n{\n    public void Pay(decimal amount) => Console.WriteLine($\"Paid {amount:C} via Credit Card.\");\n}\n\npublic class BitcoinPayment : IPaymentStrategy\n{\n    public void Pay(decimal amount) => Console.WriteLine($\"Paid {amount:C} via Bitcoin Lightning.\");\n}\n\npublic class Checkout(IPaymentStrategy strategy)\n{\n    public void CompleteOrder(decimal amount) => strategy.Pay(amount);\n}\n\nvar order = new Checkout(new BitcoinPayment());\norder.CompleteOrder(49.99m);\n",
        "explanationSteps": [
          "1. SOLID principles guide maintainable, loosely-coupled object-oriented design.",
          "2. The Strategy Pattern swaps algorithms at runtime without changing the consuming class.",
          "3. Repository and Unit of Work patterns encapsulate data access and atomic transactions."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch17_q1",
        "questionText": "What does the Open/Closed Principle (OCP) state?",
        "options": [
          "Files must be closed after writing",
          "Software entities should be open for extension, but closed for modification",
          "Classes must have public fields",
          "Methods should never return null"
        ],
        "correctAnswerIndex": 1,
        "explanation": "OCP allows adding new behavior via inheritance or interfaces without altering existing tested code."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch17_f1",
        "front": "What is the Strategy Pattern?",
        "back": "A behavioral design pattern that defines a family of interchangeable algorithms behind a common interface, letting clients swap algorithms dynamically.",
        "category": "Design Patterns"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch17_c1",
        "title": "Implement Strategy Pattern",
        "description": "Arrange Strategy interface and client implementation.",
        "targetSnippet": "public interface IDiscountStrategy { decimal Apply(decimal price); }\npublic class VipDiscount : IDiscountStrategy { public decimal Apply(decimal p) => p * 0.8m; }\nIDiscountStrategy strategy = new VipDiscount();\nConsole.WriteLine(strategy.Apply(100m));",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "public interface IDiscountStrategy { decimal Apply(decimal price); }",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "public class VipDiscount : IDiscountStrategy { public decimal Apply(decimal p) => p * 0.8m; }",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "IDiscountStrategy strategy = new VipDiscount();",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "Console.WriteLine(strategy.Apply(100m));",
            "correctOrder": 4
          }
        ],
        "hint": "Define strategy interface -> implement concrete strategy -> instantiate -> apply."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch17",
      "title": "TS Chapter 17: SOLID & Patterns Cheatsheet",
      "summary": "SOLID principles and GoF design patterns.",
      "keyConcepts": [
        "Single Responsibility: One reason to change per class.",
        "Dependency Inversion: Depend on abstractions, not concretions.",
        "Factory pattern: Centralized object creation logic."
      ],
      "codeSnippets": [
        "public interface IStrategy { void Execute(); }"
      ]
    }
  },
  {
    "id": "ts_ch18",
    "title": "TS 18: Clean Architecture & Solution Design",
    "description": "Uncle Bob's Clean Architecture, Hexagonal / Onion, Vertical Slice Architecture, CQRS, and C4 Mermaid system modeling.",
    "icon": "Compass",
    "category": "Architecture & Patterns",
    "estimatedMinutes": 55,
    "order": 33,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch18_less1",
        "moduleId": "ts_ch18",
        "title": "Clean Architecture, Vertical Slices & CQRS",
        "summary": "Structure enterprise solutions with Clean Architecture layers (Domain, Application, Infrastructure, Presentation), contrast with Vertical Slices, and implement CQRS.",
        "order": 1,
        "beginnerAnalogy": "Clean Architecture is like an ancient fortress: the King and Queen (Domain Entities) live at the deepest innermost sanctuary, protected by layers of guards (Application), and completely isolated from outside weather (Databases & Web APIs)!",
        "memoryTrick": "D-A-I-P: Domain (Entities/Rules) -> Application (Use Cases/CQRS) -> Infrastructure (EF Core/APIs) -> Presentation (UI/Web). Dependencies only point INWARD.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"300\" cy=\"90\" r=\"80\" fill=\"#f8fafc\" stroke=\"#111827\" stroke-width=\"2\"/><circle cx=\"300\" cy=\"90\" r=\"55\" fill=\"#e2e8f0\" stroke=\"#111827\" stroke-width=\"2\"/><circle cx=\"300\" cy=\"90\" r=\"30\" fill=\"#cbd5e1\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"278\" y=\"94\" font-family=\"monospace\" font-size=\"9\" font-weight=\"bold\">Domain</text><text x=\"265\" y=\"55\" font-family=\"monospace\" font-size=\"9\">Application</text><text x=\"255\" y=\"25\" font-family=\"monospace\" font-size=\"9\">Infrastructure / Web</text></svg>",
        "starterCode": "// TS Chapter 18: Clean Architecture Domain & Use Case\n// 1. Domain Layer: Enterprise Business Rules (Zero external dependencies)\npublic class Customer(string id, string name)\n{\n    public string Id { get; } = id;\n    public string Name { get; private set; } = name;\n    public bool IsActive { get; set; } = true;\n}\n\n// 2. Application Layer: Use Case (CQRS Command Handler)\npublic record ActivateCustomerCommand(string CustomerId);\n\npublic class ActivateCustomerHandler\n{\n    public void Handle(ActivateCustomerCommand cmd, Customer customer)\n    {\n        customer.IsActive = true;\n        Console.WriteLine($\"Customer {customer.Name} ({cmd.CustomerId}) activated.\");\n    }\n}\n\nvar c = new Customer(\"C01\", \"Alex Rivera\");\nvar handler = new ActivateCustomerHandler();\nhandler.Handle(new ActivateCustomerCommand(c.Id), c);\n",
        "explanationSteps": [
          "1. The Dependency Rule: Source code dependencies must strictly point inward toward the Domain.",
          "2. CQRS (Command Query Responsibility Segregation) separates state-modifying Commands from read-only Queries.",
          "3. Vertical Slice Architecture organizes code by business feature rather than technical layers."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch18_q1",
        "questionText": "In Uncle Bob's Clean Architecture, what external libraries may the Core Domain layer reference?",
        "options": [
          "Entity Framework Core and ASP.NET Core",
          "None; the Domain layer should be pure C# POCOs with zero external framework dependencies",
          "React and Vite",
          "SQL Server drivers"
        ],
        "correctAnswerIndex": 1,
        "explanation": "The Domain layer must be pure and independent of UI, databases, frameworks, or external packages."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch18_f1",
        "front": "What is CQRS?",
        "back": "Command Query Responsibility Segregation: separating operations that read data (Queries) from operations that mutate data (Commands).",
        "category": "Architecture"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch18_c1",
        "title": "Clean Architecture Dependency Ordering",
        "description": "Order layers from outermost to innermost core.",
        "targetSnippet": "// 1. Presentation (Web / UI)\n// 2. Infrastructure (EF Core / Redis / Mail)\n// 3. Application (Use Cases / CQRS Handlers)\n// 4. Domain Core (Entities & Business Rules)",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "// 1. Presentation (Web / UI)",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "// 2. Infrastructure (EF Core / Redis / Mail)",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "// 3. Application (Use Cases / CQRS Handlers)",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "// 4. Domain Core (Entities & Business Rules)",
            "correctOrder": 4
          }
        ],
        "hint": "Presentation -> Infrastructure -> Application -> Domain Core."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch18",
      "title": "TS Chapter 18: Clean Architecture Cheatsheet",
      "summary": "Clean Architecture layers, CQRS, and Mermaid diagrams.",
      "keyConcepts": [
        "Inward dependency: Presentation -> Infrastructure -> Application -> Domain",
        "CQRS: IRequest<TResponse> for MediatR queries/commands"
      ],
      "codeSnippets": [
        "public record GetCustomerQuery(int Id) : IRequest<CustomerDto>;"
      ]
    }
  },
  {
    "id": "ts_ch19",
    "title": "TS 19: Career, Teamwork & 60 Interview Q&As",
    "description": "Working in agile development teams, code review etiquette, high-impact resume crafting, and 60 essential C#/.NET technical interview questions.",
    "icon": "Briefcase",
    "category": "Career & Interview",
    "estimatedMinutes": 60,
    "order": 34,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ts_ch19_less1",
        "moduleId": "ts_ch19",
        "title": "Team Engineering, Code Reviews & 60 Technical Interview Q&As",
        "summary": "Master professional team workflows (Agile, Scrum, Pull Request etiquette), polish your resume, and drill 60 real-world C# and .NET technical interview questions.",
        "order": 1,
        "beginnerAnalogy": "A technical interview is like a collaborative jam session: the interviewer isn't just listening for perfect pitch, but watching how you listen, communicate, and solve musical problems together!",
        "memoryTrick": "S-T-A-R: Situation, Task, Action, Result for behavioral and architectural interview questions.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">60 Top .NET Interview Focus Areas</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">1. Language:   Value vs Ref types, Async state machine, Spans, Records</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">2. Runtime:    GC Generations, LOH, Stack/Heap, ThreadPool</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">3. System:     DI Lifetimes, Clean Architecture, Docker &amp; Aspire</text></svg>",
        "starterCode": "// TS Chapter 19: Top Interview Questions Diagnostic\nvar interviewQA = new[]\n{\n    new { Q = \"What is the difference between Value and Reference types?\", A = \"Value types live on Stack (unless boxed/field) with direct values; Reference types live on Managed Heap with pointer on Stack.\" },\n    new { Q = \"What are the 3 GC Generations?\", A = \"Gen 0 (new short-lived), Gen 1 (survival buffer), Gen 2 (long-lived objects like singletons).\" },\n    new { Q = \"Why use IHttpClientFactory?\", A = \"Pools HttpMessageHandler instances to prevent socket exhaustion while respecting DNS TTL updates.\" }\n};\n\nConsole.WriteLine(\"=== Top .NET 10 Technical Interview Questions ===\");\nforeach (var (idx, item) in interviewQA.Index())\n{\n    Console.WriteLine($\"\n[Q{idx + 1}] {item.Q}\");\n    Console.WriteLine($\"[Answer]: {item.A}\");\n}\n",
        "explanationSteps": [
          "1. Active participation in Agile standups, sprint planning, and constructive PR reviews.",
          "2. Clear explanation of fundamentals: Stack vs Heap, GC generations, async state machines.",
          "3. Practical architectural demonstrations using SOLID principles and Clean Architecture."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch19_q1",
        "questionText": "When answering interview questions about past projects, which structured technique is recommended?",
        "options": [
          "Guessing without explaining",
          "The STAR method: Situation, Task, Action, and Result",
          "Reciting the C# grammar specification verbatim",
          "Refusing to discuss mistakes"
        ],
        "correctAnswerIndex": 1,
        "explanation": "The STAR method provides a clear, concise, and structured narrative demonstrating your concrete contributions and measurable results."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch19_f1",
        "front": "How do you explain the difference between Task.Run and async/await in an interview?",
        "back": "Task.Run queues CPU-bound work onto a background threadpool thread; async/await handles I/O-bound asynchronous operations without consuming any thread while waiting.",
        "category": "Interview"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch19_c1",
        "title": "Structure the STAR Response Method",
        "description": "Arrange the STAR technique steps in order.",
        "targetSnippet": "// 1. Situation: Describe the context and challenge.\n// 2. Task: Explain your specific responsibility.\n// 3. Action: Detail the engineering steps you took.\n// 4. Result: Share measurable outcomes and impact.",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "// 1. Situation: Describe the context and challenge.",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "// 2. Task: Explain your specific responsibility.",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "// 3. Action: Detail the engineering steps you took.",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "// 4. Result: Share measurable outcomes and impact.",
            "correctOrder": 4
          }
        ],
        "hint": "Situation -> Task -> Action -> Result."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch19",
      "title": "TS Chapter 19: Career & Interview Cheatsheet",
      "summary": "60 technical interview questions and agile best practices.",
      "keyConcepts": [
        "STAR Method: Situation, Task, Action, Result",
        "Key topics: Memory/GC, Async internals, DI lifetimes, EF Core optimization",
        "PR etiquette: Small commits, descriptive PR descriptions, polite comments"
      ],
      "codeSnippets": [
        "// Always demonstrate clean, tested, and secure code patterns in live interviews"
      ]
    }
  },
  {
    "id": "ts_ch20",
    "title": "TS 20: Cloud DevOps for .NET (Docker, CI/CD & OpenTelemetry)",
    "description": "Multi-stage Docker builds, non-root Ubuntu Chiseled security, automated GitHub Actions CI/CD pipelines, and OpenTelemetry observability.",
    "icon": "Container",
    "category": "Cloud & DevOps",
    "estimatedMinutes": 55,
    "order": 35,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch20_less1",
        "moduleId": "ts_ch20",
        "title": "Multi-Stage Dockerfiles & Ubuntu Chiseled Security",
        "summary": "Build high-performance, ultra-secure production containers using multi-stage Docker builds and Microsoft Ubuntu Chiseled runtime images.",
        "order": 1,
        "beginnerAnalogy": "A multi-stage Dockerfile is like a construction site: heavy cranes, mixers, and scaffolding (SDK tools) are used during building, but only the finished penthouse (compiled binary) is delivered to the customer!",
        "memoryTrick": "B-B-R-C: Base image -> Build stage -> Restore & Publish -> Chiseled runtime for zero CVE attack surface.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Stage 1: SDK Build (Heavy)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">mcr.microsoft.com/dotnet/sdk:9.0</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">dotnet publish -c Release -o /app</text><text x=\"35\" y=\"135\" font-family=\"sans-serif\" font-size=\"10\" fill=\"#6b7280\">~850 MB image with compiler &amp; tools</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Stage 2: Chiseled (Secure)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">dotnet/aspnet:9.0-noble-chiseled</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">USER app (UID 1654, No root)</text><text x=\"335\" y=\"135\" font-family=\"sans-serif\" font-size=\"10\" fill=\"#16a34a\">~95 MB image, 0 shell, 0 CVEs!</text></svg>",
        "starterCode": "// TS Chapter 20: Cloud Container Diagnostic & Health Check\nusing System.Net;\n\nConsole.WriteLine(\"=== .NET 9 Cloud Container Health Diagnostics ===\");\n\nstring host = Dns.GetHostName();\nIPAddress[] ips = Dns.GetHostAddresses(host);\nstring port = Environment.GetEnvironmentVariable(\"ASPNETCORE_HTTP_PORTS\") ?? \"8080\";\nstring env = Environment.GetEnvironmentVariable(\"DOTNET_ENVIRONMENT\") ?? \"Production\";\n\nConsole.WriteLine($\"Container Hostname : {host}\");\nConsole.WriteLine($\"Bound Port         : :{port}\");\nConsole.WriteLine($\"Environment Mode   : {env}\");\nConsole.WriteLine($\"Non-Root UID       : {Environment.UserName}\");\nConsole.WriteLine($\"Active IP Count    : {ips.Length}\");\n\nConsole.WriteLine(\"\nHealth Check Endpoint: HTTP GET /healthz -> 200 OK [Healthy]\");\n",
        "explanationSteps": [
          "1. Multi-Stage Builds: Separate compilation SDK from the slim deployment container.",
          "2. Ubuntu Chiseled Images: Remove package managers (apt), shells (bash/sh), and utilities, eliminating 99% of Common Vulnerabilities (CVEs).",
          "3. Non-Root Execution: Container runs as unprivileged USER 'app' (UID 1654) on port 8080."
        ]
      },
      {
        "id": "ts_ch20_less2",
        "moduleId": "ts_ch20",
        "title": "Automated GitHub Actions CI/CD Pipeline",
        "summary": "Author production-grade GitHub Actions workflows to restore, test, scan vulnerabilities, and deploy .NET 9 applications.",
        "order": 2,
        "beginnerAnalogy": "A CI/CD pipeline is like an automated vehicle inspection line: every time you push code, robotic testers check the brakes, tire pressure, and engine before shipping the car to the showroom.",
        "memoryTrick": "L-T-B-P: Lint (Format check) -> Test (Unit & Integration) -> Build (Docker container) -> Push & Deploy.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">GitHub Actions .NET 9 Pipeline Workflow</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">git push -&gt; actions/setup-dotnet -&gt; dotnet test --collect:\"Code Coverage\"</text><text x=\"40\" y=\"110\" font-family=\"monospace\" font-size=\"11\">-&gt; docker build-push-action -&gt; azure/container-apps-deploy-action</text><text x=\"40\" y=\"140\" font-family=\"sans-serif\" font-size=\"10\" fill=\"#16a34a\">Passes: 100% tests green, 0 vulnerabilities detected, zero-downtime deployment.</text></svg>",
        "starterCode": "// TS Chapter 20: CI/CD Pipeline Simulator\nvar pipelineStages = new[]\n{\n    new { Step = 1, Name = \"Checkout & Setup .NET 9 SDK\", Duration = \"4s\", Status = \"Passed\" },\n    new { Step = 2, Name = \"Restore NuGet Packages & Audit Vulnerabilities\", Duration = \"8s\", Status = \"Passed\" },\n    new { Step = 3, Name = \"Run xUnit Tests & Verify 85%+ Code Coverage\", Duration = \"12s\", Status = \"Passed (48/48)\" },\n    new { Step = 4, Name = \"Build Multi-Stage Chiseled Docker Container\", Duration = \"22s\", Status = \"Passed (94MB)\" },\n    new { Step = 5, Name = \"Deploy to Azure Container Apps (Blue/Green)\", Duration = \"15s\", Status = \"Live (100% Traffic)\" }\n};\n\nConsole.WriteLine(\"=== GitHub Actions CI/CD Pipeline Execution Log ===\");\nforeach (var s in pipelineStages)\n{\n    Console.WriteLine($\"[Step {s.Step}] {s.Name,-45} | {s.Duration,4} | {s.Status}\");\n}\nConsole.WriteLine(\"\nResult: Pipeline Succeeded. Application deployed to production.\");\n",
        "explanationSteps": [
          "1. dotnet test --logger 'trx' captures unit test telemetry for pull request status checks.",
          "2. dotnet list package --vulnerable verifies that third-party dependencies have no known exploits.",
          "3. Blue/Green revisions ensure users never experience downtime during container image updates."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch20_q1",
        "questionText": "Why are Ubuntu Chiseled containers recommended for production .NET cloud deployments?",
        "options": [
          "They include a full GUI desktop",
          "They strip package managers, shells, and utilities, yielding tiny images with zero root access and minimal attack surface",
          "They can only run on Windows",
          "They disable Garbage Collection"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Chiseled images remove unnecessary tools (bash, apt, curl), leaving only the exact dependencies required by the .NET runtime."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch20_f1",
        "front": "What port does .NET 8/9 listen on by default in containers?",
        "back": "Port 8080 (via ASPNETCORE_HTTP_PORTS=8080), allowing non-root user execution without elevated port permissions.",
        "category": "DevOps"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch20_c1",
        "title": "Assemble a Multi-Stage Dockerfile",
        "description": "Order the Dockerfile statements for production .NET deployment.",
        "targetSnippet": "FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build\nWORKDIR /src\nCOPY . .\nRUN dotnet publish -c Release -o /app\nFROM mcr.microsoft.com/dotnet/aspnet:9.0-noble-chiseled\nWORKDIR /app\nCOPY --from=build /app .\nENTRYPOINT [\"dotnet\", \"MyApp.dll\"]",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "WORKDIR /src\nCOPY . .\nRUN dotnet publish -c Release -o /app",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "FROM mcr.microsoft.com/dotnet/aspnet:9.0-noble-chiseled",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "WORKDIR /app\nCOPY --from=build /app .\nENTRYPOINT [\"dotnet\", \"MyApp.dll\"]",
            "correctOrder": 4
          }
        ],
        "hint": "Start with SDK build stage -> compile -> switch to chiseled runtime -> copy output and set entrypoint."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch20",
      "title": "TS Chapter 20: Cloud DevOps Cheatsheet",
      "summary": "Docker commands, Chiseled runtime, and GitHub Actions.",
      "keyConcepts": [
        "Build container: docker build -t myapp:1.0 .",
        "Run container: docker run -p 8080:8080 -e ASPNETCORE_ENVIRONMENT=Production myapp:1.0",
        "Audit vulnerabilities: dotnet list package --vulnerable --include-transitive"
      ],
      "codeSnippets": [
        "FROM mcr.microsoft.com/dotnet/aspnet:9.0-noble-chiseled AS runtime"
      ]
    }
  },
  {
    "id": "ts_ch21",
    "title": "TS 21: .NET MCP (Model Context Protocol) Server Integration",
    "description": "Integrate .NET 9 with Anthropic's Model Context Protocol (MCP) using stdio/SSE transports, custom tools, dynamic resources, and prompt templates for AI agents.",
    "icon": "Cpu",
    "category": "AI & Modern Protocols",
    "estimatedMinutes": 50,
    "order": 36,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch21_less1",
        "moduleId": "ts_ch21",
        "title": "Model Context Protocol (MCP) Architecture in C#",
        "summary": "Understand how the open standard Model Context Protocol enables AI agents (Claude Desktop, Cursor, Antigravity) to securely call your .NET business logic.",
        "order": 1,
        "beginnerAnalogy": "MCP is like a universal translation headset for AI agents: instead of hallucinating database queries, the AI speaks JSON-RPC to your .NET MCP server, which executes authorized C# functions safely.",
        "memoryTrick": "T-R-P: Tools (Executable functions) -> Resources (Read-only data/schemas) -> Prompts (Pre-packaged AI templates).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"160\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">AI Host Agent</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Claude / Cursor</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Antigravity AGY</text><line x1=\"180\" y1=\"90\" x2=\"260\" y2=\"90\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"190\" y=\"80\" font-family=\"monospace\" font-size=\"9\">JSON-RPC 2.0</text><rect x=\"260\" y=\"20\" width=\"320\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"280\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">.NET 9 MCP Server (C#)</text><text x=\"280\" y=\"75\" font-family=\"monospace\" font-size=\"11\">1. Tools: [McpTool] QuerySql, RunAnalysis</text><text x=\"280\" y=\"100\" font-family=\"monospace\" font-size=\"11\">2. Resources: /db/schema, /logs/live</text><text x=\"280\" y=\"125\" font-family=\"monospace\" font-size=\"11\">3. Prompts: generate_test_cases</text></svg>",
        "starterCode": "// TS Chapter 21: .NET Model Context Protocol (MCP) Server Tool Simulator\nusing System.Text.Json;\n\npublic class McpServer\n{\n    public static string HandleToolCall(string toolName, string jsonArgs)\n    {\n        return toolName switch\n        {\n            \"calculate_tax\" => CalculateTax(jsonArgs),\n            \"get_student_profile\" => GetStudentProfile(jsonArgs),\n            _ => JsonSerializer.Serialize(new { error = $\"Unknown MCP tool '{toolName}'\" })\n        };\n    }\n\n    private static string CalculateTax(string args)\n    {\n        var doc = JsonDocument.Parse(args);\n        decimal amount = doc.RootElement.GetProperty(\"amount\").GetDecimal();\n        decimal rate = doc.RootElement.GetProperty(\"rate\").GetDecimal();\n        return JsonSerializer.Serialize(new { total = amount * (1 + rate), tax = amount * rate });\n    }\n\n    private static string GetStudentProfile(string args)\n    {\n        return JsonSerializer.Serialize(new { student = \"Alex Rivera\", xp = 420, streak = 5, level = \"Intermediate\" });\n    }\n}\n\nConsole.WriteLine(\"=== .NET 9 Model Context Protocol (MCP) Server Live ===\");\nstring mcpResponse = McpServer.HandleToolCall(\"calculate_tax\", \"{\\\"amount\\\": 100.0, \\\"rate\\\": 0.08}\");\nConsole.WriteLine($\"Tool Response: {mcpResponse}\");\n",
        "explanationSteps": [
          "1. JSON-RPC 2.0: AI sends tools/list and tools/call requests over standard in/out or Server-Sent Events (SSE).",
          "2. MCP Tools: Expose C# methods with JSON Schema validation so the LLM knows exact parameter types.",
          "3. Zero Hallucination: The AI calls real C# functions to query databases, calculate finance figures, and interact with APIs."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch21_q1",
        "questionText": "What are the three primary capabilities defined by the Model Context Protocol (MCP)?",
        "options": [
          "HTML, CSS, and JavaScript",
          "Tools (Executable methods), Resources (Read-only data), and Prompts (Templates)",
          "TCP, UDP, and ICMP",
          "Create, Read, Update, and Delete"
        ],
        "correctAnswerIndex": 1,
        "explanation": "MCP standardizes Tools (functions the model can call), Resources (data feeds the model can inspect), and Prompts (reusable templates)."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch21_f1",
        "front": "What transport mechanisms are supported by MCP?",
        "back": "Standard Input/Output (stdio) for local CLI processes and Server-Sent Events (SSE / HTTP) for networked microservices.",
        "category": "AI Protocols"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch21_c1",
        "title": "Define an MCP Tool Registration",
        "description": "Assemble JSON-RPC tool registration.",
        "targetSnippet": "var tool = new {\n  name = \"query_weather\",\n  description = \"Get current weather by city\",\n  inputSchema = new { type = \"object\", properties = new { city = new { type = \"string\" } } }\n};\nConsole.WriteLine(System.Text.Json.JsonSerializer.Serialize(tool));",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var tool = new {",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "  name = \"query_weather\",\n  description = \"Get current weather by city\",",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "  inputSchema = new { type = \"object\", properties = new { city = new { type = \"string\" } } }\n};",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "Console.WriteLine(System.Text.Json.JsonSerializer.Serialize(tool));",
            "correctOrder": 4
          }
        ],
        "hint": "Declare tool object, specify name & description, supply inputSchema, print JSON."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch21",
      "title": "TS Chapter 21: .NET MCP Server Cheatsheet",
      "summary": "MCP protocol, tool schema, and client integrations.",
      "keyConcepts": [
        "MCP Tools: Functions invoked via JSON-RPC 'tools/call'",
        "MCP Resources: URI-based data feeds (e.g. 'postgres://schema/tables')",
        "MCP Transports: Stdio (CLI) and SSE (HTTP streaming)"
      ],
      "codeSnippets": [
        "[McpTool(\"search_kb\", \"Searches the enterprise knowledge base\")]"
      ]
    }
  },
  {
    "id": "ts_ch22",
    "title": "TS 22: AI & ML with .NET 9 (Microsoft.Extensions.AI & Semantic Kernel)",
    "description": "Unified LLM chat abstractions via Microsoft.Extensions.AI, autonomous multi-agent tool calling with Semantic Kernel, and RAG vector search with embeddings.",
    "icon": "Sparkles",
    "category": "AI & Machine Learning",
    "estimatedMinutes": 55,
    "order": 37,
    "difficulty": "Advanced",
    "lessons": [
      {
        "id": "ts_ch22_less1",
        "moduleId": "ts_ch22",
        "title": "Unified AI with Microsoft.Extensions.AI & Streaming Chat",
        "summary": "Master the official unified .NET 9 abstraction Microsoft.Extensions.AI (IChatClient, IEmbeddingGenerator) to swap OpenAI, Azure, Ollama, and local models seamlessly.",
        "order": 1,
        "beginnerAnalogy": "Microsoft.Extensions.AI is like ADO.NET for Artificial Intelligence: just like IDbConnection allows swapping SQL Server, PostgreSQL, and SQLite with zero code changes, IChatClient allows swapping GPT-4, Claude, Gemini, and local Ollama models with a single line of config!",
        "memoryTrick": "C-E-F-R: Chat (IChatClient) -> Embeddings (IEmbeddingGenerator) -> Functions (AIFunction) -> Retrieval (RAG).",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Microsoft.Extensions.AI Standard Abstraction Layer</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">C# App Code -&gt; IChatClient Interface (Single Unified API)</text><text x=\"40\" y=\"105\" font-family=\"monospace\" font-size=\"11\">-&gt; [OpenAIClient] | [AzureOpenAI] | [OllamaClient] | [Anthropic] | [ONNX Local]</text><text x=\"40\" y=\"135\" font-family=\"sans-serif\" font-size=\"10\" fill=\"#16a34a\">Supports full async streaming, automatic token counting, and caching middleware!</text></svg>",
        "starterCode": "// TS Chapter 22: Microsoft.Extensions.AI Streaming Chat Simulator\nConsole.WriteLine(\"=== Microsoft.Extensions.AI (C# 13 & .NET 9) ===\");\n\nvar messages = new[]\n{\n    new { Role = \"System\", Content = \"You are an expert .NET 9 and C# 13 tutor.\" },\n    new { Role = \"User\", Content = \"Explain Spans in one sentence.\" }\n};\n\nstring simulatedResponse = \"ReadOnlySpan<T> provides a high-performance, zero-allocation memory view over contiguous memory blocks on the Stack, Heap, or Native buffers.\";\n\nConsole.WriteLine($\"User Query: {messages[1].Content}\");\nConsole.Write(\"AI Streaming: \");\n\nforeach (var word in simulatedResponse.Split(' '))\n{\n    Console.Write(word + \" \");\n}\nConsole.WriteLine(\"\n\nTokens Used: 34 prompt + 26 completion = 60 total.\");\n",
        "explanationSteps": [
          "1. IChatClient: Universal interface providing CompleteAsync and CompleteStreamingAsync.",
          "2. Middleware Pipeline: Add logging, rate-limiting, and semantic caching using builder.UseLogging().",
          "3. Function Calling: Wrap any C# delegate using AIFunctionFactory.Create to give models real computational capabilities."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch22_q1",
        "questionText": "What is the primary benefit of Microsoft.Extensions.AI in .NET 9?",
        "options": [
          "It forces developers to only use Microsoft models",
          "It provides a vendor-agnostic standard abstraction layer (IChatClient, IEmbeddingGenerator) across all AI providers",
          "It slows down network calls",
          "It replaces Roslyn"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Microsoft.Extensions.AI creates unified interfaces so developers can switch between OpenAI, Azure, Anthropic, and Ollama without rewriting code."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch22_f1",
        "front": "What is Retrieval-Augmented Generation (RAG)?",
        "back": "A pattern where relevant domain documents are retrieved from a vector database using embeddings and injected into the LLM prompt for grounded, hallucination-free answers.",
        "category": "AI / ML"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch22_c1",
        "title": "Build an AI Function Tool",
        "description": "Assemble C# code to create an AI-callable tool.",
        "targetSnippet": "static string GetPrice(string sku) => \"$49.99\";\nvar tool = AIFunctionFactory.Create(GetPrice, \"GetPrice\", \"Fetch product price by SKU\");\nConsole.WriteLine($\"Tool Registered: {tool.Metadata.Name}\");",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "static string GetPrice(string sku) => \"$49.99\";",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "var tool = AIFunctionFactory.Create(GetPrice, \"GetPrice\", \"Fetch product price by SKU\");",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "Console.WriteLine($\"Tool Registered: {tool.Metadata.Name}\");",
            "correctOrder": 3
          }
        ],
        "hint": "Declare C# method -> wrap with AIFunctionFactory -> print tool metadata."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch22",
      "title": "TS Chapter 22: AI & ML with .NET Cheatsheet",
      "summary": "Microsoft.Extensions.AI, Semantic Kernel, and Embeddings.",
      "keyConcepts": [
        "IChatClient: client.GetResponseAsync(\"prompt\");",
        "Streaming: await foreach (var chunk in client.GetStreamingResponseAsync(\"prompt\"))",
        "Embeddings: generator.GenerateEmbeddingVectorAsync(\"text\");"
      ],
      "codeSnippets": [
        "builder.Services.AddChatClient(new OllamaChatClient(\"llama3\"));"
      ]
    }
  },
  {
    "id": "ts_ch23",
    "title": "TS 23: Step-by-Step Azure Cloud Deployment & Infrastructure",
    "description": "Complete step-by-step cloud deployment to Azure Container Apps (ACA), App Service, Azure Key Vault with Managed Identity, and Bicep Infrastructure-as-Code.",
    "icon": "Cloud",
    "category": "Cloud & DevOps",
    "estimatedMinutes": 60,
    "order": 38,
    "difficulty": "Intermediate",
    "lessons": [
      {
        "id": "ts_ch23_less1",
        "moduleId": "ts_ch23",
        "title": "Deploying .NET 9 to Azure Container Apps (ACA) Step-by-Step",
        "summary": "Step-by-step guide to provisioning Azure Container Registry (ACR), Azure Container Apps Environment, custom domains, and automatic KEDA scaling.",
        "order": 1,
        "beginnerAnalogy": "Azure Container Apps is like a smart parking garage for your microservices: it gives each container its own secure bay, automatically assigns traffic lanes, and scales from 0 to 50 cars instantly during rush hour!",
        "memoryTrick": "G-R-E-A: Resource Group -> Registry (ACR) -> Environment (ACA) -> App with zero-downtime ingress.",
        "blackAndWhiteDiagramSvg": "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Step-by-Step Azure Cloud Deployment</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">1. az group create -n rg-dotnetlab -l eastus</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">2. az acr build --registry crdotnetlab --image api:1.0 .</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">3. az containerapp create -n api -g rg-dotnetlab --environment cae-dotnetlab --image crdotnetlab.azurecr.io/api:1.0 --target-port 8080 --ingress external</text></svg>",
        "starterCode": "// TS Chapter 23: Azure Deployment Pipeline & CLI Commands\nvar azureSteps = new[]\n{\n    new { Step = \"Step 1\", Cmd = \"az login\", Desc = \"Authenticate Azure CLI session with Microsoft Entra ID\" },\n    new { Step = \"Step 2\", Cmd = \"az group create --name rg-learnlab-prod --location eastus\", Desc = \"Create Resource Group\" },\n    new { Step = \"Step 3\", Cmd = \"az acr create --name crlearnlab --sku Basic --admin-enabled true\", Desc = \"Provision Azure Container Registry\" },\n    new { Step = \"Step 4\", Cmd = \"az containerapp env create --name cae-learnlab --resource-group rg-learnlab-prod\", Desc = \"Create ACA Managed Environment\" },\n    new { Step = \"Step 5\", Cmd = \"az containerapp create --name web-api --resource-group rg-learnlab-prod --environment cae-learnlab --image crlearnlab.azurecr.io/webapi:v1 --target-port 8080 --ingress external --min-replicas 1 --max-replicas 10\", Desc = \"Deploy .NET 9 Web API with KEDA Autoscaling\" }\n};\n\nConsole.WriteLine(\"=== Step-by-Step Azure Cloud Deployment Guide ===\");\nforeach (var s in azureSteps)\n{\n    Console.WriteLine($\"\n[{s.Step}] {s.Desc}\");\n    Console.WriteLine($\"$ {s.Cmd}\");\n}\n\nConsole.WriteLine(\"\nDeployment Status: 200 OK -> Live URL: https://web-api.wonderfulsea-123.eastus.azurecontainerapps.io\");\n",
        "explanationSteps": [
          "1. Azure CLI Authentication: Log in securely using modern Entra ID device login.",
          "2. Zero-Secret Managed Identity: Connect App to Azure SQL and Key Vault using DefaultAzureCredential without database passwords in code.",
          "3. KEDA Autoscaling: Automatically scale container replicas between 0 and 10 based on incoming HTTP requests or message queue depth."
        ]
      }
    ],
    "quizzes": [
      {
        "id": "ts_ch23_q1",
        "questionText": "What is the recommended pattern to connect a .NET Azure application to Azure SQL without hardcoding passwords?",
        "options": [
          "Storing passwords in public GitHub repositories",
          "Azure Managed Identity with 'DefaultAzureCredential' from Azure.Identity",
          "Disabling database authentication",
          "Hardcoding connection strings in appsettings.json"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Managed Identity issues temporary OAuth tokens automatically, completely eliminating hardcoded secrets and connection string leaks."
      }
    ],
    "flashcards": [
      {
        "id": "ts_ch23_f1",
        "front": "What is Azure Bicep?",
        "back": "A domain-specific language (DSL) that uses declarative syntax to deploy and manage Azure cloud resources with clean, readable code.",
        "category": "Cloud / IaC"
      }
    ],
    "dragDropChallenges": [
      {
        "id": "ts_ch23_c1",
        "title": "Configure DefaultAzureCredential",
        "description": "Assemble zero-secret Azure SQL connection.",
        "targetSnippet": "var credential = new Azure.Identity.DefaultAzureCredential();\nvar token = await credential.GetTokenAsync(\n  new Azure.Core.TokenRequestContext([\"https://database.windows.net/.default\"])\n);\nConsole.WriteLine(\"Acquired Entra ID Token!\");",
        "availableBlocks": [
          {
            "id": "b1",
            "content": "var credential = new Azure.Identity.DefaultAzureCredential();",
            "correctOrder": 1
          },
          {
            "id": "b2",
            "content": "var token = await credential.GetTokenAsync(",
            "correctOrder": 2
          },
          {
            "id": "b3",
            "content": "  new Azure.Core.TokenRequestContext([\"https://database.windows.net/.default\"])\n);",
            "correctOrder": 3
          },
          {
            "id": "b4",
            "content": "Console.WriteLine(\"Acquired Entra ID Token!\");",
            "correctOrder": 4
          }
        ],
        "hint": "Create credential -> request Azure SQL token -> print success."
      }
    ],
    "cheatsheet": {
      "moduleId": "ts_ch23",
      "title": "TS Chapter 23: Azure Deployment Cheatsheet",
      "summary": "Azure CLI, Container Apps, and Bicep commands.",
      "keyConcepts": [
        "Deploy ACA: az containerapp up --name myapp --source .",
        "Managed Identity: new DefaultAzureCredential()",
        "Bicep deploy: az deployment group create -g rg-prod -f main.bicep"
      ],
      "codeSnippets": [
        "builder.Configuration.AddAzureKeyVault(new Uri(\"https://myvault.vault.azure.net/\"), new DefaultAzureCredential());"
      ]
    }
  }
];

export const initialModulesData: CourseModule[] = [
  ...(beginnerPath as CourseModule[]),
  ...existingModulesData,
].sort((a, b) => a.order - b.order);

export const studentPersonasData: StudentPersona[] = [
  {
    id: "user_alex",
    name: "Alex Rivera",
    email: "alex.rivera@student.dotnet.edu",
    role: "C# 13 Explorer (Beginner)",
    avatar: "🎓",
    totalXp: 420,
    streakDays: 5,
    bio: "First-year computer science student learning C# 13 syntax, variables, pattern matching, and memory basics."
  },
  {
    id: "user_jordan",
    name: "Jordan Chen",
    email: "jordan.chen@student.dotnet.edu",
    role: "EF Core & LINQ Specialist (Intermediate)",
    avatar: "🛠️",
    totalXp: 1240,
    streakDays: 12,
    bio: "Self-taught developer mastering EF Core 9, LINQ CountBy/AggregateBy, and high-performance Spans."
  },
  {
    id: "user_taylor",
    name: "Taylor Reed",
    email: "taylor.reed@student.dotnet.edu",
    role: "Full-Stack .NET 10 & Aspire Architect (Advanced)",
    avatar: "⚡",
    totalXp: 1950,
    streakDays: 21,
    bio: "Deep-diver studying Native AOT, OpenTelemetry, Docker, and .NET Aspire cloud-native solutions."
  },
  {
    id: "user_guest",
    name: "Guest Student",
    email: "guest@student.dotnet.edu",
    role: "Curious Visitor",
    avatar: "🌱",
    totalXp: 0,
    streakDays: 1,
    bio: "New learner starting from Chapter 1."
  }
];
