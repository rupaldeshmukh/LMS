using DotnetLearnPortal.Api.Models;
using System.Text.Json;

namespace DotnetLearnPortal.Api.Services;

public class CurriculumService : ICurriculumService
{
    private readonly List<CourseModule> _modules;

    public CurriculumService()
    {
        _modules = InitializeModules().OrderBy(m => m.Order).ToList();
    }

    public List<CourseModule> GetAllModules() => _modules;

    public CourseModule? GetModuleById(string id) =>
        _modules.FirstOrDefault(m => m.Id.Equals(id, StringComparison.OrdinalIgnoreCase));

    public Lesson? GetLessonById(string moduleId, string lessonId)
    {
        var module = GetModuleById(moduleId);
        return module?.Lessons.FirstOrDefault(l => l.Id.Equals(lessonId, StringComparison.OrdinalIgnoreCase));
    }

    public List<QuizQuestion> GetQuizzesByModule(string moduleId) =>
        GetModuleById(moduleId)?.Quizzes ?? new List<QuizQuestion>();

    public List<Flashcard> GetFlashcardsByModule(string moduleId) =>
        GetModuleById(moduleId)?.Flashcards ?? new List<Flashcard>();

    public List<DragDropChallenge> GetChallengesByModule(string moduleId) =>
        GetModuleById(moduleId)?.DragDropChallenges ?? new List<DragDropChallenge>();

    public PrintableCheatsheet? GetCheatsheetByModule(string moduleId) =>
        GetModuleById(moduleId)?.Cheatsheet;

    private static List<CourseModule> InitializeModules()
    {
        var modules = new List<CourseModule>();

        // Module: Ch 1: Hello, C#! Welcome, .NET!
        modules.Add(new CourseModule
        {
            Id = "ch1",
            Title = "Ch 1: Hello, C#! Welcome, .NET!",
            Description = "Environment setup with VS 2022, VS Code & Rider; Top-Level Programs; Roslyn Compiler, CoreCLR, and IL Bytecode.",
            Icon = "Terminal",
            Category = "Language Fundamentals",
            EstimatedMinutes = 35,
            Order = 1,
            Difficulty = "Beginner",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch1_less1",
                    ModuleId = "ch1",
                    Title = "Modern .NET 9 & Top-Level Statements",
                    Summary = "Understand the evolution from legacy .NET Framework to modern cross-platform .NET 9, CoreCLR, and top-level statements.",
                    Order = 1,
                    BeginnerAnalogy = "Think of a top-level C# program like a quick postcard: you write the message directly without needing an elaborate envelope, company seal, and legal disclaimer (namespaces and boilerplate classes).",
                    MemoryTrick = "C-R-I-J: C# Source -> Roslyn Compiler -> IL Intermediate Language -> RyuJIT Machine Code.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"160\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"55\" font-family=\"monospace\" font-weight=\"bold\">.NET 9 Execution Pipeline</text><text x=\"40\" y=\"90\" font-family=\"monospace\" font-size=\"12\">C# 13 Source -&gt; Roslyn Compiler (csc) -&gt; CIL Bytecode (dll) -&gt; RyuJIT Native Code</text><text x=\"40\" y=\"130\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#4b5563\">Cross-platform execution on Windows, Linux, and macOS with CoreCLR.</text></svg>",
                    StarterCode = "// Chapter 1: Modern C# 13 and .NET 9 Top-Level Program\nConsole.WriteLine(\"========================================\");\nConsole.WriteLine(\"      Welcome to C# 13 & .NET 9!        \");\nConsole.WriteLine(\"========================================\");\n\nstring os = Environment.OSVersion.VersionString;\nstring dotNetVersion = Environment.Version.ToString();\nint cpuCores = Environment.ProcessorCount;\n\nConsole.WriteLine($\"Running on OS    : {os}\");\nConsole.WriteLine($\"CLR Version     : .NET {dotNetVersion}\");\nConsole.WriteLine($\"CPU Cores Count : {cpuCores}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Top-Level Statements: The compiler automatically wraps code into an internal Program.Main method.",
                        "2. Global Usings: Common namespaces like System and System.Linq are imported automatically.",
                        "3. CoreCLR & RyuJIT: CIL bytecode is compiled to native machine instructions at runtime."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch1_q1",
                    QuestionText = "What does the Roslyn compiler convert C# 13 source code into?",
                    Options = new List<string> { "Native machine code directly", "Common Intermediate Language (CIL bytecode) stored in an assembly (.dll / .exe)", "Pure JavaScript for browser execution", "C++ headers" },
                    CorrectAnswerIndex = 1,
                    Explanation = "Roslyn compiles C# into Common Intermediate Language (CIL). At runtime, CoreCLR's RyuJIT compiles CIL into machine instructions."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch1_f1",
                    Front = "What is CoreCLR?",
                    Back = "The execution engine of modern .NET that manages memory via Garbage Collection and compiles CIL to native code with RyuJIT.",
                    Category = "Architecture"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch1_c1",
                    Title = "Assemble a Modern Top-Level Program",
                    Description = "Arrange the code blocks to print OS info and exit cleanly.",
                    TargetSnippet = "Console.WriteLine(\"Starting Diagnostics...\");\nvar dir = Environment.CurrentDirectory;\nConsole.WriteLine($\"Current Directory: {dir}\");\nConsole.WriteLine(\"Diagnostics Complete.\");",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "Console.WriteLine(\"Starting Diagnostics...\");", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "var dir = Environment.CurrentDirectory;", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "Console.WriteLine($\"Current Directory: {dir}\");", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "Console.WriteLine(\"Diagnostics Complete.\");", CorrectOrder = 4 }
                    },
                    Hint = "Start with opening message, capture directory, print it, finish."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch1",
                Title = "Chapter 1: .NET 9 CLI & Tooling Quick Cheatsheet",
                Summary = "Common CLI commands and SDK diagnostics.",
                KeyConcepts = new List<string>
                {
                    "dotnet new console -o MyApp: Creates a console project.",
                    "dotnet run: Compiles and runs the project.",
                    "dotnet --info: Displays runtime and SDK environment metadata."
                },
                CodeSnippets = new List<string>
                {
                    "string os = Environment.OSVersion.ToString();",
                    "Console.WriteLine($\"OS: {os}\");"
                }
            }
        });

        // Module: Ch 2: Speaking C#
        modules.Add(new CourseModule
        {
            Id = "ch2",
            Title = "Ch 2: Speaking C#",
            Description = "Grammar, keywords, raw string literals, numeric formats, target-typed new, and null safety.",
            Icon = "FileCode",
            Category = "Language Fundamentals",
            EstimatedMinutes = 40,
            Order = 2,
            Difficulty = "Beginner",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch2_less1",
                    ModuleId = "ch2",
                    Title = "C# 13 Grammar, Literals & Nullable Reference Types",
                    Summary = "Master variable declarations, raw string literals (\"\"\"), digit separators, target-typed new, and nullable reference types.",
                    Order = 1,
                    BeginnerAnalogy = "Raw string literals are like quotes inside a shipping container: whatever is inside stays intact without needing backslash escapes.",
                    MemoryTrick = "N-U-L-L: Nullable types use '?' to allow null, '!' to assert not-null, and '??' to provide fallback.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Value Types (Stack)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">int a = 42; double d = 3.14;</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">decimal price = 99.95m;</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Reference Types (Heap)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">string name = \"Mark\";</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">string? maybeNull = null;</text></svg>",
                    StarterCode = "// Chapter 2: Modern C# Variables & Raw Strings\nint million = 1_000_000;\ndecimal price = 49.99m;\n\nstring json = \"\"\"\n{\n  \"book\": \"C# 13 and .NET 9\",\n  \"price\": 49.99\n}\n\"\"\";\n\nstring? input = null;\nstring author = input ?? \"Mark J. Price\";\n\nConsole.WriteLine($\"Formatted: {million:N0}, Price: {price:C}, Author: {author}\");\nConsole.WriteLine(json);\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Digit separators (_) improve readability of large numeric literals.",
                        "2. Raw string literals (triple quotes) eliminate escape backslashes.",
                        "3. Nullable reference types provide compile-time safety against NullReferenceExceptions."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch2_q1",
                    QuestionText = "Why should financial monetary amounts use 'decimal' instead of 'double'?",
                    Options = new List<string> { "decimal is faster on GPUs", "decimal uses base-10 fixed-point arithmetic, eliminating binary floating point rounding inaccuracies", "decimal uses less memory than float", "double cannot store decimals" },
                    CorrectAnswerIndex = 1,
                    Explanation = "decimal has 128-bit precision in base-10, making it exact for financial calculations."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch2_f1",
                    Front = "What is target-typed new?",
                    Back = "Allows omitting type names during instantiation when known from declaration (e.g. List<int> nums = new();).",
                    Category = "Syntax"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch2_c1",
                    Title = "Assemble Null-Safe Fallback",
                    Description = "Order statements to safely handle a nullable string.",
                    TargetSnippet = "string? input = null;\nstring name = input ?? \"Guest Student\";\nConsole.WriteLine($\"Hello, {name}!\");",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "string? input = null;", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "string name = input ?? \"Guest Student\";", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "Console.WriteLine($\"Hello, {name}!\");", CorrectOrder = 3 }
                    },
                    Hint = "Declare nullable string, assign fallback, print."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch2",
                Title = "Chapter 2: Data Types & Null Operators",
                Summary = "Primitive types, raw string literals, and null coalescing.",
                KeyConcepts = new List<string>
                {
                    "int (32-bit), long (64-bit), double (floating), decimal (128-bit exact).",
                    "Raw string literals: triple quotes for multiline unescaped text.",
                    "Null coalescing: ?? and null-assignment ??=."
                },
                CodeSnippets = new List<string>
                {
                    "decimal total = 199.95m;",
                    "string display = input ?? defaultVal;"
                }
            }
        });

        // Module: Ch 3: Controlling Flow, Casting & Exceptions
        modules.Add(new CourseModule
        {
            Id = "ch3",
            Title = "Ch 3: Controlling Flow, Casting & Exceptions",
            Description = "Pattern matching switch expressions, loops, type casting, overflow checking, and guard clauses.",
            Icon = "GitFork",
            Category = "Language Fundamentals",
            EstimatedMinutes = 45,
            Order = 3,
            Difficulty = "Beginner",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch3_less1",
                    ModuleId = "ch3",
                    Title = "Pattern Matching, Checked Overflow & Guard Clauses",
                    Summary = "Learn modern switch expressions with relational patterns, checked/unchecked overflow blocks, and ArgumentOutOfRangeException guard clauses.",
                    Order = 1,
                    BeginnerAnalogy = "Switch expressions are like a luggage sorting conveyor: items match criteria in one swift pass.",
                    MemoryTrick = "P-A-T-T-E-R-N: Positional, Relational (<, >=), Property, and Discard (_) patterns.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">Pattern Matching Switch Expressions</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">val switch { &lt; 0 =&gt; \"Cold\", &gt;= 0 and &lt;= 25 =&gt; \"Mild\", _ =&gt; \"Warm\" };</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">ArgumentOutOfRangeException.ThrowIfNegative(count);</text></svg>",
                    StarterCode = "// Chapter 3: Switch Expressions & Guard Clauses\nint temp = 22;\nstring status = temp switch\n{\n    < 0 => \"Freezing\",\n    >= 0 and <= 15 => \"Chilly\",\n    > 15 and <= 28 => \"Comfortable\",\n    _ => \"Hot\"\n};\n\nint count = 5;\nArgumentOutOfRangeException.ThrowIfNegative(count);\n\nConsole.WriteLine($\"Temperature {temp}°C is {status}. Valid count: {count}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Relational pattern matching supports logical operators (and, or, not).",
                        "2. Discard (_) handles the default branch in switch expressions.",
                        "3. Built-in guard clauses eliminate boilerplate if-throw blocks."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch3_q1",
                    QuestionText = "What happens when integer overflow occurs inside an 'unchecked' block?",
                    Options = new List<string> { "An OverflowException is thrown", "The number wraps around silently", "The runtime crashes", "The value is reset to zero" },
                    CorrectAnswerIndex = 1,
                    Explanation = "Unchecked arithmetic wraps around without throwing an exception."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch3_f1",
                    Front = "What is a switch expression?",
                    Back = "An expression-based pattern matching syntax returning values directly using '=>' arms and '_' discard.",
                    Category = "Control Flow"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch3_c1",
                    Title = "Build a Switch Expression",
                    Description = "Order statements to calculate a discount tier.",
                    TargetSnippet = "decimal total = 120m;\ndecimal discount = total switch\n{\n    >= 100m => 0.20m,\n    _ => 0.05m\n};\nConsole.WriteLine($\"Discount: {discount:P0}\");",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "decimal total = 120m;", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "decimal discount = total switch\n{\n    >= 100m => 0.20m,\n    _ => 0.05m\n};", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "Console.WriteLine($\"Discount: {discount:P0}\");", CorrectOrder = 3 }
                    },
                    Hint = "Declare total, evaluate switch expression, print discount."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch3",
                Title = "Chapter 3: Control Flow Cheatsheet",
                Summary = "Switch expressions, relational patterns, and guard clauses.",
                KeyConcepts = new List<string>
                {
                    "Switch expressions: x switch { pat1 => res1, _ => fallback }",
                    "Guard clauses: ArgumentNullException.ThrowIfNull(arg);"
                },
                CodeSnippets = new List<string>
                {
                    "ArgumentOutOfRangeException.ThrowIfLessThan(val, 0);"
                }
            }
        });

        // Module: Ch 4: Functions, Debugging & Testing
        modules.Add(new CourseModule
        {
            Id = "ch4",
            Title = "Ch 4: Functions, Debugging & Testing",
            Description = "DRY principle, ref/out/in parameters, C# 13 params collections, xUnit testing, and Hot Reload.",
            Icon = "Code",
            Category = "Language Fundamentals",
            EstimatedMinutes = 45,
            Order = 4,
            Difficulty = "Beginner",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch4_less1",
                    ModuleId = "ch4",
                    Title = "Functions, C# 13 params Collections & Unit Testing",
                    Summary = "Write expressive functions, explore expanded C# 13 params collections (Span<T>, ReadOnlySpan<T>), and write xUnit assertions.",
                    Order = 1,
                    BeginnerAnalogy = "Functions are kitchen appliances: feed inputs and receive consistent outputs without modifying the motor.",
                    MemoryTrick = "D-R-Y: Don't Repeat Yourself! Isolate logic into tested single-purpose functions.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">C# 13 params Collections (Zero Heap Allocations)</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">int Sum(params ReadOnlySpan&lt;int&gt; values) =&gt; ...;</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">int total = Sum(10, 20, 30); // Zero array allocation on heap!</text></svg>",
                    StarterCode = "// Chapter 4: Functions & C# 13 params ReadOnlySpan<T>\nint Add(int a, int b) => a + b;\n\nint Sum(params ReadOnlySpan<int> numbers)\n{\n    int total = 0;\n    foreach (int n in numbers) total += n;\n    return total;\n}\n\nConsole.WriteLine($\"Add: {Add(5, 7)} | Sum: {Sum(10, 20, 30, 40)}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Expression-bodied methods provide concise single-line syntax.",
                        "2. C# 13 allows params on ReadOnlySpan<T> avoiding heap array allocations.",
                        "3. xUnit provides [Fact] and [Theory] attributes for automated validation."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch4_q1",
                    QuestionText = "What optimization did C# 13 introduce for 'params' parameters?",
                    Options = new List<string> { "params is restricted to strings", "params now supports ReadOnlySpan<T> and collections, avoiding heap array allocation", "params runs on background threads", "params is deprecated" },
                    CorrectAnswerIndex = 1,
                    Explanation = "C# 13 params ReadOnlySpan<T> eliminates array allocations on every call."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch4_f1",
                    Front = "What is the difference between ref and out?",
                    Back = "ref variables must be initialized before passing; out variables do not need initialization before passing but MUST be assigned inside the method.",
                    Category = "Methods"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch4_c1",
                    Title = "Implement Out Parameter",
                    Description = "Assemble TrySquare function and invoke it.",
                    TargetSnippet = "static bool TrySquare(int input, out int res)\n{\n    res = input * input;\n    return true;\n}\nTrySquare(4, out int sq);\nConsole.WriteLine($\"Square: {sq}\");",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "static bool TrySquare(int input, out int res)\n{\n    res = input * input;\n    return true;\n}", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "TrySquare(4, out int sq);", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "Console.WriteLine($\"Square: {sq}\");", CorrectOrder = 3 }
                    },
                    Hint = "Define method, call with out variable, print."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch4",
                Title = "Chapter 4: Functions & Testing Cheatsheet",
                Summary = "Method parameters, params Span, and xUnit.",
                KeyConcepts = new List<string>
                {
                    "ref (read/write), out (must assign), in (read-only reference).",
                    "params ReadOnlySpan<T> for zero-allocation calls."
                },
                CodeSnippets = new List<string>
                {
                    "int Multiply(int x, int y) => x * y;"
                }
            }
        });

        // Module: Ch 5: Building Types with OOP
        modules.Add(new CourseModule
        {
            Id = "ch5",
            Title = "Ch 5: Building Types with OOP",
            Description = "Encapsulation, Records, init-only properties, primary constructors, and required fields.",
            Icon = "Box",
            Category = "Object-Oriented Programming",
            EstimatedMinutes = 50,
            Order = 5,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch5_less1",
                    ModuleId = "ch5",
                    Title = "Classes vs Records, Primary Constructors & Immutability",
                    Summary = "Design domain models using Classes, C# 12 Primary Constructors, and immutable Records with non-destructive mutation.",
                    Order = 1,
                    BeginnerAnalogy = "A Class is a whiteboard (you erase and modify). A Record is a stamped passport page: permanent with value-based comparison!",
                    MemoryTrick = "C-S-R: Class (Reference/Mutable) -> Struct (Value/Stack) -> Record (Value-equality/Immutable).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Class (Reference Equality)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">class Person(string Name);</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">p1 == p2 is False (pointers)</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Record (Value Equality)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">record Book(string Title, decimal Price);</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">b1 == b2 is True (values)</text></svg>",
                    StarterCode = "// Chapter 5: Classes with Primary Constructors & Records\npublic class Author(string name, string city)\n{\n    public string Name { get; init; } = name;\n    public string City { get; set; } = city;\n}\n\npublic record Book(string Title, decimal Price);\n\nvar b1 = new Book(\"C# 13 & .NET 9\", 44.99m);\nvar b2 = new Book(\"C# 13 & .NET 9\", 44.99m);\nvar b3 = b1 with { Price = 34.99m };\n\nConsole.WriteLine($\"b1 == b2 (Value Equality): {b1 == b2}\");\nConsole.WriteLine($\"Original: {b1.Price:C} | Discounted with expression: {b3.Price:C}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Primary constructors allow parameters directly on class/record headers.",
                        "2. Records implement value equality and compiler-generated ToString/Equals.",
                        "3. Non-destructive mutation using 'with' creates modified copies."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch5_q1",
                    QuestionText = "How do 'record' types evaluate equality by default?",
                    Options = new List<string> { "By memory pointer address", "By comparing values of all fields/properties", "By hash code only", "They cannot be compared" },
                    CorrectAnswerIndex = 1,
                    Explanation = "Records use value-based equality where matching property values evaluate as equal."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch5_f1",
                    Front = "What is non-destructive mutation in records?",
                    Back = "The 'with' expression creates a copy of an immutable record with specified property modifications without altering the original.",
                    Category = "OOP"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch5_c1",
                    Title = "Create and Mutate Record",
                    Description = "Declare a record and create a discounted copy.",
                    TargetSnippet = "public record Course(string Name, decimal Price);\nvar c1 = new Course(\"C# 13\", 50m);\nvar c2 = c1 with { Price = 40m };\nConsole.WriteLine($\"Price: {c2.Price}\");",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "public record Course(string Name, decimal Price);", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "var c1 = new Course(\"C# 13\", 50m);", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "var c2 = c1 with { Price = 40m };", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "Console.WriteLine($\"Price: {c2.Price}\");", CorrectOrder = 4 }
                    },
                    Hint = "Declare record, instantiate c1, apply with expression, print."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch5",
                Title = "Chapter 5: Custom Types & Records Cheatsheet",
                Summary = "Primary constructors, records, and init accessors.",
                KeyConcepts = new List<string>
                {
                    "Primary constructors: class Person(string name, int age) { ... }",
                    "Records: record Person(string Name, int Age); with value equality and 'with'."
                },
                CodeSnippets = new List<string>
                {
                    "public record Point(int X, int Y);",
                    "var p2 = p1 with { X = 10 };"
                }
            }
        });

        // Module: Ch 6: Interfaces, Inheritance & Generics
        modules.Add(new CourseModule
        {
            Id = "ch6",
            Title = "Ch 6: Interfaces, Inheritance & Generics",
            Description = "Polymorphism, interface contracts, generics, events, extension methods, and type casting.",
            Icon = "Layers",
            Category = "Object-Oriented Programming",
            EstimatedMinutes = 50,
            Order = 6,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch6_less1",
                    ModuleId = "ch6",
                    Title = "Interfaces, Polymorphic Dispatch & Extension Methods",
                    Summary = "Implement interface contracts (IDisposable, IComparable), generic constraints, and extension methods.",
                    Order = 1,
                    BeginnerAnalogy = "An interface is like a universal USB-C port: any device implementing the standard connects seamlessly.",
                    MemoryTrick = "I-P-O-E: Interface (Contract) -> Polymorphism (Virtual/Override) -> Operator Overloading -> Extension Methods.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"200\" y=\"10\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\" stroke-dasharray=\"3,3\"/><text x=\"245\" y=\"35\" font-family=\"monospace\" font-weight=\"bold\">interface IShape</text><line x1=\"300\" y1=\"50\" x2=\"150\" y2=\"90\" stroke=\"#111827\" stroke-width=\"2\"/><line x1=\"300\" y1=\"50\" x2=\"450\" y2=\"90\" stroke=\"#111827\" stroke-width=\"2\"/><rect x=\"70\" y=\"90\" width=\"160\" height=\"60\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"110\" y=\"125\" font-family=\"monospace\">class Circle</text><rect x=\"370\" y=\"90\" width=\"160\" height=\"60\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"400\" y=\"125\" font-family=\"monospace\">class Square</text></svg>",
                    StarterCode = "// Chapter 6: Interfaces & Extension Methods\npublic interface IShape\n{\n    double Area();\n}\n\npublic class Circle(double r) : IShape\n{\n    public double Radius { get; } = r;\n    public double Area() => Math.PI * Radius * Radius;\n}\n\npublic static class ShapeExtensions\n{\n    public static string Describe(this IShape shape) =>\n        $\"{shape.GetType().Name} Area = {shape.Area():F2}\";\n}\n\nList<IShape> shapes = [new Circle(5.0)];\nforeach (var s in shapes) Console.WriteLine(s.Describe());\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Interfaces define behavioral contracts without implementation coupling.",
                        "2. Polymorphic dispatch invokes derived methods via VTable at runtime.",
                        "3. Extension methods add instance-style methods to types via 'this' parameter."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch6_q1",
                    QuestionText = "What is the key difference between an interface and a class in C#?",
                    Options = new List<string> { "A class can implement multiple interfaces, but only inherit from one base class", "Interfaces store state fields", "Classes cannot implement interfaces", "Interfaces are value types" },
                    CorrectAnswerIndex = 0,
                    Explanation = "C# supports single class inheritance but multiple interface implementation."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch6_f1",
                    Front = "What is an Extension Method?",
                    Back = "A static method with 'this' on its first parameter that can be called as an instance method on the target type.",
                    Category = "OOP"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch6_c1",
                    Title = "Implement Interface Contract",
                    Description = "Assemble interface and implementation.",
                    TargetSnippet = "public interface IGreeter { void Greet(); }\npublic class Bot : IGreeter { public void Greet() => Console.WriteLine(\"Hi!\"); }\nIGreeter g = new Bot();\ng.Greet();",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "public interface IGreeter { void Greet(); }", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "public class Bot : IGreeter { public void Greet() => Console.WriteLine(\"Hi!\"); }", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "IGreeter g = new Bot();", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "g.Greet();", CorrectOrder = 4 }
                    },
                    Hint = "Define interface, implement Bot, create variable, call Greet()."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch6",
                Title = "Chapter 6: Interfaces & Generics Cheatsheet",
                Summary = "Interface contracts, polymorphism, and extension methods.",
                KeyConcepts = new List<string>
                {
                    "Interface: public interface IRepository<T> where T : class",
                    "Extension method: public static int Count(this string str)"
                },
                CodeSnippets = new List<string>
                {
                    "public interface IPrintable { void Print(); }"
                }
            }
        });

        // Module: Ch 7: Packaging, AOT & NuGet
        modules.Add(new CourseModule
        {
            Id = "ch7",
            Title = "Ch 7: Packaging, AOT & NuGet",
            Description = "Native Ahead-Of-Time (AOT), Trimming, NuGet packaging, Central Package Management, and .NET Standard.",
            Icon = "Package",
            Category = "Libraries & Tooling",
            EstimatedMinutes = 45,
            Order = 7,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch7_less1",
                    ModuleId = "ch7",
                    Title = "Publishing Modes, Native AOT & NuGet Packaging",
                    Summary = "Compare Framework-Dependent vs Self-Contained publishing, Native AOT compilation, and NuGet package creation.",
                    Order = 1,
                    BeginnerAnalogy = "Native AOT is like shipping a self-contained holographic projector with the movie hardwired into silicon—instant start with zero runtime install needed!",
                    MemoryTrick = "A-O-T: Ahead-Of-Time. Pre-compiles CIL straight to machine code for sub-millisecond startup and low memory footprint.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">JIT Mode (Standard)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">C# -&gt; Roslyn -&gt; IL.dll</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Startup: ~150ms | Mem: ~30MB</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Native AOT (&lt;PublishAot&gt;)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">C# -&gt; ILC -&gt; Native .exe</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Startup: ~3ms | Mem: ~4MB</text></svg>",
                    StarterCode = "// Chapter 7: Publishing Modes & Native AOT\nvar modes = new[]\n{\n    new { Mode = \"Framework-Dependent\", StartupMs = 120, MemoryMB = 32 },\n    new { Mode = \"Self-Contained\", StartupMs = 110, MemoryMB = 35 },\n    new { Mode = \"Native AOT\", StartupMs = 4, MemoryMB = 6 }\n};\n\nforeach (var m in modes)\n{\n    Console.WriteLine($\"Mode: {m.Mode,-20} | Startup: {m.StartupMs,3}ms | RAM: {m.MemoryMB,2}MB\");\n}\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Framework-Dependent relies on installed .NET runtime.",
                        "2. Native AOT (<PublishAot>true</PublishAot>) pre-compiles machine binaries directly.",
                        "3. Central Package Management manages package versions in Directory.Packages.props."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch7_q1",
                    QuestionText = "What is the primary benefit of Native AOT publishing in .NET 9/10?",
                    Options = new List<string> { "Instant startup and minimal memory footprint by eliminating runtime JIT compilation", "Backwards compatibility with .NET Framework 4.5", "Hot reload in production", "Larger binary size" },
                    CorrectAnswerIndex = 0,
                    Explanation = "Native AOT pre-compiles code directly into machine code for fast cold-starts and low RAM usage."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch7_f1",
                    Front = "What is Assembly Trimming?",
                    Back = "An optimization that analyzes code and strips unused classes/methods to minimize deployment size.",
                    Category = "Deployment"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch7_c1",
                    Title = "Configure Native AOT",
                    Description = "Arrange project properties for AOT publishing.",
                    TargetSnippet = "<PropertyGroup>\n  <OutputType>Exe</OutputType>\n  <TargetFramework>net10.0</TargetFramework>\n  <PublishAot>true</PublishAot>\n</PropertyGroup>",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "<PropertyGroup>", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "  <OutputType>Exe</OutputType>", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "  <TargetFramework>net10.0</TargetFramework>", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "  <PublishAot>true</PublishAot>", CorrectOrder = 4 },
                        new CodeBlockItem { Id = "b5", Content = "</PropertyGroup>", CorrectOrder = 5 }
                    },
                    Hint = "Open PropertyGroup, define OutputType, TargetFramework, PublishAot, close."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch7",
                Title = "Chapter 7: Packaging & Native AOT Cheatsheet",
                Summary = "dotnet publish, Native AOT, and CPM.",
                KeyConcepts = new List<string>
                {
                    "Native AOT: dotnet publish -r linux-x64 /p:PublishAot=true",
                    "Central Package Management: <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>"
                },
                CodeSnippets = new List<string>
                {
                    "<PublishAot>true</PublishAot>"
                }
            }
        });

        // Module: Ch 8: Common Types, Spans & Regex
        modules.Add(new CourseModule
        {
            Id = "ch8",
            Title = "Ch 8: Common Types, Spans & Regex",
            Description = "Numbers, Base64Url, Spans, Ranges, OrderedDictionary (.NET 9), and [GeneratedRegex] source generators.",
            Icon = "Cpu",
            Category = "Libraries & Tooling",
            EstimatedMinutes = 50,
            Order = 8,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch8_less1",
                    ModuleId = "ch8",
                    Title = "Spans, Indexes, Ranges & .NET 9 OrderedDictionary",
                    Summary = "Master high-performance Memory/Span slicing, .NET 9 OrderedDictionary, and compile-time Regex source generators.",
                    Order = 1,
                    BeginnerAnalogy = "ReadOnlySpan<T> is like looking through a sliding window frame: you inspect parts of a billboard without photocopying the paper (zero memory allocations)!",
                    MemoryTrick = "S-P-A-N: Slices Pointer & Amount with No heap allocation.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">ReadOnlySpan&lt;T&gt; Zero-Allocation Slicing</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">ReadOnlySpan&lt;char&gt; span = text.AsSpan(0, 4); // Points into existing buffer</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">OrderedDictionary&lt;K,V&gt; in .NET 9 provides O(1) key access + indexed order.</text></svg>",
                    StarterCode = "// Chapter 8: Spans, Ranges & OrderedDictionary\nstring text = \"Mark J. Price\";\nReadOnlySpan<char> span = text.AsSpan();\nReadOnlySpan<char> first = span[0..4];\nReadOnlySpan<char> last = span[8..];\n\nvar dict = new OrderedDictionary<string, string>\n{\n    { \"k1\", \"Tokenizing\" },\n    { \"k2\", \"Parsing\" },\n    { \"k3\", \"CodeGen\" }\n};\n\nConsole.WriteLine($\"First: {first} | Last: {last} | Dict[0]: {dict.GetAt(0).Value}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Indexes (^1) and ranges (0..4) provide expressive slicing syntax.",
                        "2. ReadOnlySpan<char> enables zero-allocation string parsing.",
                        "3. .NET 9 OrderedDictionary combines fast key lookup with insertion index order."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch8_q1",
                    QuestionText = "Why is ReadOnlySpan<char> superior to Substring for string processing?",
                    Options = new List<string> { "It allocates new strings on the heap", "It creates a lightweight view over existing memory without heap allocations", "It runs asynchronously", "It encrypts text" },
                    CorrectAnswerIndex = 1,
                    Explanation = "ReadOnlySpan points directly to the existing buffer, generating zero Garbage Collection pressure."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch8_f1",
                    Front = "What is the Hat (^) operator in C#?",
                    Back = "The index-from-end operator. For example, array[^1] accesses the last element.",
                    Category = "Syntax"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch8_c1",
                    Title = "Slice String with Range",
                    Description = "Extract extension using range syntax.",
                    TargetSnippet = "string file = \"program.cs\";\nstring ext = file[^2..];\nConsole.WriteLine($\"Ext: {ext}\");",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "string file = \"program.cs\";", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "string ext = file[^2..];", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "Console.WriteLine($\"Ext: {ext}\");", CorrectOrder = 3 }
                    },
                    Hint = "Declare file string, slice last 2 chars, print."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch8",
                Title = "Chapter 8: Spans & Collections Cheatsheet",
                Summary = "ReadOnlySpan, ranges, and OrderedDictionary.",
                KeyConcepts = new List<string>
                {
                    "Span slicing: text.AsSpan(0, 5)",
                    "Source generated regex: [GeneratedRegex(@\"^[0-9]+$\")]"
                },
                CodeSnippets = new List<string>
                {
                    "var last = list[^1];"
                }
            }
        });

        // Module: Ch 9: Files, Streams & Serialization
        modules.Add(new CourseModule
        {
            Id = "ch9",
            Title = "Ch 9: Files, Streams & Serialization",
            Description = "System.IO, FileStream, System.Text.Json source generation, JSON schemas (.NET 9), and async I/O.",
            Icon = "FileText",
            Category = "Libraries & Tooling",
            EstimatedMinutes = 50,
            Order = 9,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch9_less1",
                    ModuleId = "ch9",
                    Title = "High-Performance Streams & System.Text.Json",
                    Summary = "Manage filesystems with Path and Directory, read/write streams, and serialize object graphs using System.Text.Json.",
                    Order = 1,
                    BeginnerAnalogy = "Streams are like an assembly conveyor belt: data flows item by item so you don't need a huge warehouse (RAM) to handle a multi-gigabyte file.",
                    MemoryTrick = "U-S-I-N-G: Always use 'using' statements with streams to ensure handles close immediately.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">System.Text.Json Serialization &amp; Removal of BinaryFormatter</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">JsonSerializer.Serialize(student, options); // High-throughput UTF-8</text><text x=\"40\" y=\"115\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#dc2626\">BinaryFormatter is completely REMOVED in .NET 9 due to remote code execution risks.</text></svg>",
                    StarterCode = "// Chapter 9: System.Text.Json Serialization\nusing System.Text.Json;\n\npublic record Student(string Name, int Progress);\n\nvar s = new Student(\"Alex\", 85);\nvar options = new JsonSerializerOptions { WriteIndented = true, PropertyNamingPolicy = JsonNamingPolicy.CamelCase };\n\nstring json = JsonSerializer.Serialize(s, options);\nConsole.WriteLine(\"Serialized JSON:\n\" + json);\n\nvar restored = JsonSerializer.Deserialize<Student>(json, options);\nConsole.WriteLine($\"Restored: {restored?.Name} with {restored?.Progress}%\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. System.Text.Json is a high-throughput, low-allocation JSON library.",
                        "2. Source generators enable reflection-free JSON serialization for Native AOT.",
                        "3. Insecure BinaryFormatter is permanently removed in modern .NET."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch9_q1",
                    QuestionText = "Why was BinaryFormatter removed in .NET 9?",
                    Options = new List<string> { "It was slower than XML", "It has fundamental security vulnerabilities leading to arbitrary remote code execution", "It only worked on Windows", "It was renamed" },
                    CorrectAnswerIndex = 1,
                    Explanation = "BinaryFormatter is fundamentally insecure because deserialization of untrusted payloads allows arbitrary code execution."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch9_f1",
                    Front = "What is the purpose of 'using' statements with streams?",
                    Back = "Guarantees unmanaged file handles and sockets are immediately closed and released even if an exception occurs.",
                    Category = "I/O"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch9_c1",
                    Title = "Serialize Object to JSON",
                    Description = "Order statements to serialize an object.",
                    TargetSnippet = "var data = new { User = \"Alex\", Score = 100 };\nstring json = System.Text.Json.JsonSerializer.Serialize(data);\nConsole.WriteLine(json);",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var data = new { User = \"Alex\", Score = 100 };", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "string json = System.Text.Json.JsonSerializer.Serialize(data);", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "Console.WriteLine(json);", CorrectOrder = 3 }
                    },
                    Hint = "Declare object, serialize with JsonSerializer, print."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch9",
                Title = "Chapter 9: Files & JSON Cheatsheet",
                Summary = "Path, FileStream, and System.Text.Json.",
                KeyConcepts = new List<string>
                {
                    "Path.Combine(dir, file): Cross-platform path combining.",
                    "JsonSerializer.Serialize(obj, options): Fast JSON serialization."
                },
                CodeSnippets = new List<string>
                {
                    "string json = JsonSerializer.Serialize(myObj);"
                }
            }
        });

        // Module: Ch 10: Data with Entity Framework Core
        modules.Add(new CourseModule
        {
            Id = "ch10",
            Title = "Ch 10: Data with Entity Framework Core",
            Description = "DbContext, DbSet, Code-First & Database-First, Fluent API, relationships, and SQLite / SQL Server querying.",
            Icon = "Database",
            Category = "Data & Databases",
            EstimatedMinutes = 55,
            Order = 10,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch10_less1",
                    ModuleId = "ch10",
                    Title = "EF Core 9 DbContext, Entities & CRUD Operations",
                    Summary = "Define entity models, configure relationships via Fluent API, execute tracking/no-tracking queries, and save changes.",
                    Order = 1,
                    BeginnerAnalogy = "EF Core is like a bilingual diplomat: your code speaks Objects, SQL speaks relational tables, and EF Core translates seamlessly.",
                    MemoryTrick = "C-R-U-D: Create (Add), Read (Where/ToList), Update (state tracking), Delete (Remove). Always call SaveChangesAsync() to commit.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"250\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">C# Entities</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">class Category { Id, Name }</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">class Product { Id, Name, Price }</text><rect x=\"330\" y=\"20\" width=\"250\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"345\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Relational DB (SQL)</text><text x=\"345\" y=\"75\" font-family=\"monospace\" font-size=\"11\">TABLE Categories (PK)</text><text x=\"345\" y=\"105\" font-family=\"monospace\" font-size=\"11\">TABLE Products (FK)</text></svg>",
                    StarterCode = "// Chapter 10: EF Core 9 Data Simulation\npublic class Product\n{\n    public int ProductId { get; set; }\n    public string ProductName { get; set; } = string.Empty;\n    public decimal UnitPrice { get; set; }\n}\n\nvar products = new List<Product>\n{\n    new() { ProductId = 1, ProductName = \"Chai\", UnitPrice = 18.00m },\n    new() { ProductId = 2, ProductName = \"Chang\", UnitPrice = 19.00m }\n};\n\nforeach (var p in products.Where(p => p.UnitPrice > 15m))\n{\n    Console.WriteLine($\"Product: {p.ProductName,-10} | Price: {p.UnitPrice,6:C}\");\n}\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. DbContext manages database connections, mapping, and change tracking.",
                        "2. Eager loading with .Include loads related entities in a single SQL JOIN.",
                        "3. AsNoTracking() optimizes performance on read-only queries."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch10_q1",
                    QuestionText = "Why should you use AsNoTracking() on read-only EF Core queries?",
                    Options = new List<string> { "It prevents reading the database", "It saves memory and CPU by skipping snapshot change tracking", "It encrypts queries", "It locks the database" },
                    CorrectAnswerIndex = 1,
                    Explanation = "AsNoTracking() bypasses snapshot tracking in DbContext, yielding faster execution."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch10_f1",
                    Front = "What is an EF Core Migration?",
                    Back = "A set of generated C# files that incrementally updates the database schema to reflect entity model changes.",
                    Category = "Databases"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch10_c1",
                    Title = "EF Core Add & Save Pattern",
                    Description = "Order statements to add and persist an entity.",
                    TargetSnippet = "var p = new Product { ProductName = \"Coffee\", UnitPrice = 4.50m };\nConsole.WriteLine($\"Adding product: {p.ProductName}\");\nConsole.WriteLine(\"Saved 1 changes to database.\");",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var p = new Product { ProductName = \"Coffee\", UnitPrice = 4.50m };", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "Console.WriteLine($\"Adding product: {p.ProductName}\");", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "Console.WriteLine(\"Saved 1 changes to database.\");", CorrectOrder = 3 }
                    },
                    Hint = "Instantiate entity, add, save."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch10",
                Title = "Chapter 10: EF Core Cheatsheet",
                Summary = "DbContext, migrations, and querying.",
                KeyConcepts = new List<string>
                {
                    "Add migration: dotnet ef migrations add InitialCreate",
                    "Update database: dotnet ef database update",
                    "No tracking: context.Products.AsNoTracking().ToList()"
                },
                CodeSnippets = new List<string>
                {
                    "await context.SaveChangesAsync();"
                }
            }
        });

        // Module: Ch 11: LINQ & .NET 9 Innovations
        modules.Add(new CourseModule
        {
            Id = "ch11",
            Title = "Ch 11: LINQ & .NET 9 Innovations",
            Description = "Deferred execution, filtering, sorting, joins, grouping, and .NET 9 methods (CountBy, AggregateBy, Index).",
            Icon = "Search",
            Category = "Data & Databases",
            EstimatedMinutes = 50,
            Order = 11,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch11_less1",
                    ModuleId = "ch11",
                    Title = "LINQ Deferred Execution & .NET 9 CountBy / AggregateBy",
                    Summary = "Understand how LINQ defers query execution, and use modern .NET 9 LINQ methods (CountBy, AggregateBy, Index).",
                    Order = 1,
                    BeginnerAnalogy = "Deferred execution is like writing a grocery list: writing the list does not bring food home; you must walk to the store (enumerate with foreach or ToList()) to execute it!",
                    MemoryTrick = "C-A-I: CountBy (frequency map), AggregateBy (running reduction), and Index (pairs item with its 0-based position).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">.NET 9 LINQ Innovations</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">words.CountBy(w =&gt; w); // Zero-grouping allocation frequency map</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">foreach (var (idx, item) in list.Index()) // Clean index iteration</text></svg>",
                    StarterCode = "// Chapter 11: .NET 9 CountBy and Index\nstring[] techs = [\"C#\", \"F#\", \"C#\", \".NET 9\", \"C#\", \".NET 9\"];\n\nConsole.WriteLine(\"=== .NET 9 CountBy Frequency Map ===\");\nforeach (var (tech, count) in techs.CountBy(t => t))\n{\n    Console.WriteLine($\"Tech: {tech,-10} -> Count: {count}\");\n}\n\nConsole.WriteLine(\"\n=== .NET 9 Index Method ===\");\nstring[] steps = [\"Init\", \"Build\", \"Test\", \"Deploy\"];\nforeach (var (idx, step) in steps.Index())\n{\n    Console.WriteLine($\"Step {idx + 1}: {step}\");\n}\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Deferred execution delays evaluation until iteration (foreach, ToList).",
                        "2. CountBy() in .NET 9 returns frequency counts without grouping allocation overhead.",
                        "3. Index() in .NET 9 pairs every item with its sequence position."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch11_q1",
                    QuestionText = "What is the advantage of .NET 9 CountBy() over GroupBy().Select(g => g.Count())?",
                    Options = new List<string> { "It uses GPU acceleration", "It uses an internal accumulator, eliminating intermediate group object allocations", "GroupBy is deprecated", "It works only on integers" },
                    CorrectAnswerIndex = 1,
                    Explanation = "CountBy() avoids allocating intermediate IGrouping objects, saving memory and CPU."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch11_f1",
                    Front = "What is LINQ Deferred Execution?",
                    Back = "Query evaluation is postponed until the contents are enumerated by foreach, ToList(), or Count().",
                    Category = "LINQ"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch11_c1",
                    Title = "Filter and Order Scores",
                    Description = "Order LINQ statements to filter passing scores.",
                    TargetSnippet = "int[] scores = [88, 45, 92, 60, 74];\nvar passing = scores.Where(s => s >= 70).OrderByDescending(s => s);\nConsole.WriteLine(string.Join(\", \", passing));",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "int[] scores = [88, 45, 92, 60, 74];", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "var passing = scores.Where(s => s >= 70).OrderByDescending(s => s);", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "Console.WriteLine(string.Join(\", \", passing));", CorrectOrder = 3 }
                    },
                    Hint = "Declare array, chain Where and OrderByDescending, print."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch11",
                Title = "Chapter 11: LINQ Cheatsheet",
                Summary = "Where, Select, CountBy, and Index.",
                KeyConcepts = new List<string>
                {
                    "CountBy (.NET 9): list.CountBy(x => x.Category)",
                    "Index (.NET 9): foreach (var (idx, item) in list.Index())"
                },
                CodeSnippets = new List<string>
                {
                    "var counts = words.CountBy(w => w.Length);"
                }
            }
        });

        // Module: Ch 12: Modern Web Architecture
        modules.Add(new CourseModule
        {
            Id = "ch12",
            Title = "Ch 12: Modern Web Architecture",
            Description = "ASP.NET Core 9 pipeline, Kestrel web server, middleware chain, project structure, and HTTP protocol.",
            Icon = "Globe",
            Category = "Web & Cloud Services",
            EstimatedMinutes = 45,
            Order = 12,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch12_less1",
                    ModuleId = "ch12",
                    Title = "ASP.NET Core 9 Middleware Pipeline & Kestrel",
                    Summary = "Understand HTTP request flow through Kestrel, dependency injection, and configuring middleware pipelines.",
                    Order = 1,
                    BeginnerAnalogy = "Middleware pipeline is like airport security: each traveler passes checkpoints (Auth -> Routing -> Endpoint) in sequence.",
                    MemoryTrick = "A-R-E: Authentication -> Routing -> Endpoint dispatch.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">ASP.NET Core 9 Middleware Pipeline</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">HTTP Req -&gt; ExceptionHandler -&gt; HttpsRedirection -&gt; Auth -&gt; Endpoint</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">Kestrel: Asynchronous cross-platform HTTP/1.1, HTTP/2, HTTP/3 web server</text></svg>",
                    StarterCode = "// Chapter 12: ASP.NET Core 9 Pipeline Simulation\nvar pipeline = new[]\n{\n    \"1. ExceptionHandlerMiddleware\",\n    \"2. HttpsRedirectionMiddleware\",\n    \"3. StaticAssetsMiddleware (.NET 9)\",\n    \"4. RoutingMiddleware\",\n    \"5. AuthenticationMiddleware\",\n    \"6. AuthorizationMiddleware\",\n    \"7. EndpointHandler\"\n};\n\nConsole.WriteLine(\"Executing ASP.NET Core 9 Request Pipeline:\");\nforeach (var mw in pipeline) Console.WriteLine($\"  -> {mw}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. WebApplicationBuilder configures services and dependency injection.",
                        "2. Middleware executes in the order defined in Program.cs.",
                        "3. Kestrel provides high-speed HTTP/1, HTTP/2, and HTTP/3 support."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch12_q1",
                    QuestionText = "What is middleware in ASP.NET Core?",
                    Options = new List<string> { "Database tables in memory", "Software components assembled into an application pipeline to handle HTTP requests and responses", "A desktop compiler", "Operating system drivers" },
                    CorrectAnswerIndex = 1,
                    Explanation = "Middleware forms an execution pipeline handling HTTP requests and responses sequentially."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch12_f1",
                    Front = "What is Kestrel?",
                    Back = "The cross-platform asynchronous I/O HTTP web server for ASP.NET Core applications.",
                    Category = "Web"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch12_c1",
                    Title = "Assemble Web App Bootstrap",
                    Description = "Order statements to start a WebApplication.",
                    TargetSnippet = "var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\napp.MapGet(\"/\", () => \"Hello Web!\");\napp.Run();",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var builder = WebApplication.CreateBuilder(args);", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "var app = builder.Build();", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "app.MapGet(\"/\", () => \"Hello Web!\");", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "app.Run();", CorrectOrder = 4 }
                    },
                    Hint = "Create builder -> build app -> map endpoint -> run."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch12",
                Title = "Chapter 12: ASP.NET Core Pipeline Cheatsheet",
                Summary = "WebApplication, builder, and middleware.",
                KeyConcepts = new List<string>
                {
                    "Create builder: var builder = WebApplication.CreateBuilder(args);",
                    "Add services: builder.Services.AddScoped<IMyService, MyService>();"
                },
                CodeSnippets = new List<string>
                {
                    "app.UseHttpsRedirection();",
                    "app.UseAuthorization();"
                }
            }
        });

        // Module: Ch 13: Websites & Blazor Static SSR
        modules.Add(new CourseModule
        {
            Id = "ch13",
            Title = "Ch 13: Websites & Blazor Static SSR",
            Description = "Blazor static Server-Side Rendering, MapStaticAssets (.NET 9), asset fingerprinting, and HTTP/3.",
            Icon = "Layout",
            Category = "Web & Cloud Services",
            EstimatedMinutes = 45,
            Order = 13,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch13_less1",
                    ModuleId = "ch13",
                    Title = "Blazor Static SSR & .NET 9 MapStaticAssets()",
                    Summary = "Build clean server-rendered web pages with Blazor static SSR and optimize static files using .NET 9 MapStaticAssets.",
                    Order = 1,
                    BeginnerAnalogy = "Blazor static SSR is like printing a physical morning newspaper: formatted on the press (server) once and delivered lightweight with zero JavaScript overhead!",
                    MemoryTrick = "M-S-A: MapStaticAssets in .NET 9 adds SHA-256 fingerprinting and Brotli pre-compression at build time.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">Blazor Static SSR &amp; .NET 9 MapStaticAssets()</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">app.MapStaticAssets(); // Pre-compressed Brotli + fingerprint cache headers</text><text x=\"40\" y=\"115\" font-family=\"monospace\" font-size=\"11\">app.MapRazorComponents&lt;App&gt;(); // Zero-socket instant First Contentful Paint</text></svg>",
                    StarterCode = "// Chapter 13: Blazor Static SSR Simulation\npublic record PageModel(string Title, List<string> Items);\n\nvar page = new PageModel(\"Product Catalog\", [\"Chai Tea\", \"Artisanal Cheese\"]);\n\nConsole.WriteLine($\"<h1>{page.Title}</h1>\n<ul>\");\nforeach (var item in page.Items) Console.WriteLine($\"  <li>{item}</li>\");\nConsole.WriteLine(\"</ul>\nOptimized with app.MapStaticAssets() (.NET 9)\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Blazor Static SSR renders plain HTML on the server on each request.",
                        "2. MapStaticAssets() (.NET 9) generates build-time asset fingerprints and Brotli compression.",
                        "3. Enhanced navigation patches changed DOM elements without full page reloads."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch13_q1",
                    QuestionText = "What improvement does .NET 9 MapStaticAssets() provide over UseStaticFiles()?",
                    Options = new List<string> { "It deletes CSS files", "It precomputes asset SHA fingerprints and Brotli compression at build time for optimal caching", "It converts C# to Python", "It disables caching" },
                    CorrectAnswerIndex = 1,
                    Explanation = "MapStaticAssets() enables permanent cache headers and serves pre-compressed assets automatically."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch13_f1",
                    Front = "What is Blazor Static SSR?",
                    Back = "Server-side rendering where components produce standard HTML without persistent WebSocket connections.",
                    Category = "Blazor"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch13_c1",
                    Title = "Configure Static Assets in .NET 9",
                    Description = "Add static assets optimization to pipeline.",
                    TargetSnippet = "var app = builder.Build();\napp.MapStaticAssets();\napp.MapRazorComponents<App>();\napp.Run();",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var app = builder.Build();", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "app.MapStaticAssets();", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "app.MapRazorComponents<App>();", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "app.Run();", CorrectOrder = 4 }
                    },
                    Hint = "Build -> MapStaticAssets -> MapRazorComponents -> Run."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch13",
                Title = "Chapter 13: Websites & Static SSR Cheatsheet",
                Summary = "Blazor Static SSR and MapStaticAssets.",
                KeyConcepts = new List<string>
                {
                    "Static assets: app.MapStaticAssets()",
                    "Razor components: app.MapRazorComponents<App>()"
                },
                CodeSnippets = new List<string>
                {
                    "app.MapStaticAssets();"
                }
            }
        });

        // Module: Ch 14: Interactive Blazor Web Apps
        modules.Add(new CourseModule
        {
            Id = "ch14",
            Title = "Ch 14: Interactive Blazor Web Apps",
            Description = "Blazor Web App hosting models (InteractiveServer, InteractiveWebAssembly, InteractiveAuto), two-way binding, and forms.",
            Icon = "Sparkles",
            Category = "Web & Cloud Services",
            EstimatedMinutes = 50,
            Order = 14,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch14_less1",
                    ModuleId = "ch14",
                    Title = "Blazor Render Modes (Server, WebAssembly, Auto) & EditForm",
                    Summary = "Explore full-stack C# UI development with Blazor interactive render modes, component state, and form validation.",
                    Order = 1,
                    BeginnerAnalogy = "InteractiveAuto is like a hybrid vehicle: it starts instantly on electric battery (Server) while downloading WebAssembly for offline cruising!",
                    MemoryTrick = "R-E-N-D-E-R: InteractiveServer (SignalR diffs), InteractiveWebAssembly (Client Wasm), InteractiveAuto (Best of both).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"170\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"30\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">InteractiveServer</text><text x=\"30\" y=\"75\" font-family=\"monospace\" font-size=\"10\">Runs on Server</text><text x=\"30\" y=\"100\" font-family=\"monospace\" font-size=\"10\">Real-time SignalR</text><rect x=\"210\" y=\"20\" width=\"170\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"220\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">InteractiveWasm</text><text x=\"220\" y=\"75\" font-family=\"monospace\" font-size=\"10\">Runs in Browser</text><text x=\"220\" y=\"100\" font-family=\"monospace\" font-size=\"10\">Offline capable</text><rect x=\"400\" y=\"20\" width=\"180\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"410\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">InteractiveAuto</text><text x=\"410\" y=\"75\" font-family=\"monospace\" font-size=\"10\">Server startup</text><text x=\"410\" y=\"100\" font-family=\"monospace\" font-size=\"10\">Switches to Wasm</text></svg>",
                    StarterCode = "// Chapter 14: Blazor Component Logic\npublic class CounterState\n{\n    public int Count { get; private set; } = 0;\n    public void Increment() => Count++;\n}\n\nvar counter = new CounterState();\ncounter.Increment();\ncounter.Increment();\n\nConsole.WriteLine($\"Blazor Counter: {counter.Count}\");\nConsole.WriteLine(\"Render Mode: @rendermode InteractiveAuto\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Unified Blazor template supports Static, Server, and WebAssembly render modes.",
                        "2. InteractiveAuto starts on server and transitions to WebAssembly after downloading.",
                        "3. EditForm with DataAnnotationsValidator provides declarative validation."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch14_q1",
                    QuestionText = "How does Blazor InteractiveAuto mode work?",
                    Options = new List<string> { "Translates C# to JS", "Executes on the server first, then executes client-side via WebAssembly once cached", "Requires mobile OS", "Runs only offline" },
                    CorrectAnswerIndex = 1,
                    Explanation = "InteractiveAuto gives instant cold-start via server rendering and transitions to WebAssembly for subsequent visits."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch14_f1",
                    Front = "What is @bind in Blazor?",
                    Back = "Provides two-way data binding between HTML input elements and C# component properties.",
                    Category = "Blazor"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch14_c1",
                    Title = "Create Interactive Counter",
                    Description = "Arrange Blazor component directives.",
                    TargetSnippet = "@page \"/counter\"\n@rendermode InteractiveServer\n<p>Count: @count</p>\n<button @onclick=\"Increment\">Click</button>",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "@page \"/counter\"", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "@rendermode InteractiveServer", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "<p>Count: @count</p>", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "<button @onclick=\"Increment\">Click</button>", CorrectOrder = 4 }
                    },
                    Hint = "Page route -> rendermode -> display -> button click."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch14",
                Title = "Chapter 14: Interactive Blazor Cheatsheet",
                Summary = "Render modes, lifecycle, and forms.",
                KeyConcepts = new List<string>
                {
                    "Render mode: @rendermode InteractiveAuto",
                    "Event binding: <button @onclick=\"HandleClick\">"
                },
                CodeSnippets = new List<string>
                {
                    "@rendermode InteractiveAuto"
                }
            }
        });

        // Module: Ch 15: Web Services, OpenAPI & HybridCache
        modules.Add(new CourseModule
        {
            Id = "ch15",
            Title = "Ch 15: Web Services, OpenAPI & HybridCache",
            Description = "ASP.NET Core Minimal APIs, Microsoft OpenAPI (.NET 9), HybridCache (.NET 9), TypedResults, and HttpClientFactory.",
            Icon = "Server",
            Category = "Web & Cloud Services",
            EstimatedMinutes = 55,
            Order = 15,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ch15_less1",
                    ModuleId = "ch15",
                    Title = "Minimal APIs, Native OpenAPI & .NET 9 HybridCache",
                    Summary = "Construct RESTful Minimal APIs with TypedResults, built-in Microsoft OpenAPI doc generation, and high-performance .NET 9 HybridCache.",
                    Order = 1,
                    BeginnerAnalogy = "Minimal APIs are like a food truck: no heavy restaurant staff or dining room (heavy MVC controllers), just a clean window where you order and receive your dish instantly!",
                    MemoryTrick = "H-Y-B-R-I-D: HybridCache fuses L1 in-memory RAM with distributed L2 Redis cache and stampede locking.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Minimal APIs (.NET 9)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">app.MapGet(\"/api/items\", () =&gt; ...);</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">app.MapOpenApi(); // Built-in!</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">.NET 9 HybridCache</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">L1: Fast RAM | L2: Redis</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Cache Stampede Prevention</text></svg>",
                    StarterCode = "// Chapter 15: Minimal APIs & HybridCache Simulation\npublic record BookDto(int Id, string Title, decimal Price);\n\nvar books = new List<BookDto>\n{\n    new(1, \"C# 13 and .NET 9\", 44.99m),\n    new(2, \"Tools & Skills for .NET 10\", 49.99m)\n};\n\nConsole.WriteLine(\"GET /api/books -> 200 OK\");\nforeach (var b in books) Console.WriteLine($\"  [{b.Id}] {b.Title} ({b.Price:C})\");\nConsole.WriteLine(\"\n.NET 9 HybridCache: L1 In-Memory + L2 Distributed Cache\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Minimal APIs map route endpoints directly with lambdas.",
                        "2. Microsoft Native OpenAPI (.NET 9) replaces third-party Swagger packages.",
                        "3. HybridCache (.NET 9) solves cache stampedes and combines L1 and L2 caches."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ch15_q1",
                    QuestionText = "What critical challenge does .NET 9 HybridCache solve out of the box?",
                    Options = new List<string> { "Fixes HTML layouts", "Prevents cache stampedes when multiple concurrent requests hit an expired cache key simultaneously", "Encrypts network routers", "Compresses video" },
                    CorrectAnswerIndex = 1,
                    Explanation = "HybridCache provides atomic synchronization to prevent cache stampedes against underlying databases."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ch15_f1",
                    Front = "Why use IHttpClientFactory?",
                    Back = "It manages HttpClient socket lifecycles to prevent socket exhaustion and respect DNS TTL changes.",
                    Category = "Services"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ch15_c1",
                    Title = "Setup Minimal API with OpenAPI",
                    Description = "Arrange Minimal API startup statements.",
                    TargetSnippet = "var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddOpenApi();\nvar app = builder.Build();\napp.MapOpenApi();\napp.MapGet(\"/status\", () => \"OK\");\napp.Run();",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddOpenApi();", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "var app = builder.Build();\napp.MapOpenApi();", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "app.MapGet(\"/status\", () => \"OK\");", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "app.Run();", CorrectOrder = 4 }
                    },
                    Hint = "AddOpenApi -> Build -> MapOpenApi -> MapGet -> Run."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ch15",
                Title = "Chapter 15: Minimal APIs Cheatsheet",
                Summary = "Minimal APIs, OpenAPI, and HybridCache.",
                KeyConcepts = new List<string>
                {
                    "OpenAPI (.NET 9): builder.Services.AddOpenApi(); app.MapOpenApi();",
                    "HybridCache (.NET 9): cache.GetOrCreateAsync(key, factory);"
                },
                CodeSnippets = new List<string>
                {
                    "app.MapGet(\"/api/items\", () => TypedResults.Ok(items));"
                }
            }
        });

        // Module: TS 1: Modern Tools, CPM & Environment
        modules.Add(new CourseModule
        {
            Id = "ts_ch1",
            Title = "TS 1: Modern Tools, CPM & Environment",
            Description = "Development environment setup (VS 2026, VS Code, Rider), Central Package Management (CPM), Package Source Mapping, TreatWarningsAsErrors, and EF Core scaffolding.",
            Icon = "Sliders",
            Category = "Tools & Diagnostics",
            EstimatedMinutes = 45,
            Order = 16,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch1_less1",
                    ModuleId = "ts_ch1",
                    Title = "Central Package Management (CPM) & Supply Chain Security",
                    Summary = "Standardize NuGet versions centrally using Directory.Packages.props, prevent dependency confusion with Package Source Mapping, and enforce zero-warning codebases.",
                    Order = 1,
                    BeginnerAnalogy = "CPM is like a single master cookbook recipe: instead of 50 chefs in separate kitchens buying their own random spice brands, the head chef sets exact versions in one central list!",
                    MemoryTrick = "C-P-M: Central Package Management in Directory.Packages.props eliminates version drift across large solutions.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Directory.Packages.props</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">&lt;ManagePackageVersionsCentrally&gt;</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">&lt;PackageVersion Include=\"...\"/&gt;</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Individual .csproj files</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">&lt;PackageReference Include=\"...\"/&gt;</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">(No version attribute required!)</text></svg>",
                    StarterCode = "// TS Chapter 1: Central Package Management & Environment\nConsole.WriteLine(\"=== .NET 10 Professional Tooling & CPM ===\");\nConsole.WriteLine(\"Directory.Packages.props enabled: true\");\nConsole.WriteLine(\"Package Source Mapping: nuget.org mapped with pattern *\");\nConsole.WriteLine(\"TreatWarningsAsErrors: enabled\");\n\n// Simulating EF Core Northwind Context Scaffolding\nConsole.WriteLine(\"\\nDatabase: Northwind on SQL Server (Docker Container)\");\nConsole.WriteLine(\"Scaffolded: Categories, Products, Customers, Orders (13 tables)\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Central Package Management (CPM) centralizes NuGet versions in Directory.Packages.props at the repo root.",
                        "2. Package Source Mapping in nuget.config secures your supply chain by filtering package sources.",
                        "3. <TreatWarningsAsErrors>true</TreatWarningsAsErrors> prevents technical debt and code rot."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch1_q1",
                    QuestionText = "Where are package versions defined when Central Package Management (CPM) is enabled?",
                    Options = new List<string> { "In appsettings.json", "In Directory.Packages.props located in the solution directory hierarchy", "In every .csproj file separately", "In web.config" },
                    CorrectAnswerIndex = 1,
                    Explanation = "CPM centralizes package versions inside Directory.Packages.props, leaving individual .csproj files with clean versionless PackageReference tags."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch1_f1",
                    Front = "What is Package Source Mapping (PSM)?",
                    Back = "A security feature in nuget.config that maps specific package ID patterns to trusted package feeds, preventing dependency confusion attacks.",
                    Category = "Tooling"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch1_c1",
                    Title = "Configure Central Package Management",
                    Description = "Arrange the Directory.Packages.props XML structure.",
                    TargetSnippet = "<Project>\n  <PropertyGroup>\n    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>\n  </PropertyGroup>\n  <ItemGroup>\n    <PackageVersion Include=\"Microsoft.EntityFrameworkCore.SqlServer\" Version=\"10.0.1\" />\n  </ItemGroup>\n</Project>",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "<Project>", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "  <PropertyGroup>\n    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>\n  </PropertyGroup>", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "  <ItemGroup>\n    <PackageVersion Include=\"Microsoft.EntityFrameworkCore.SqlServer\" Version=\"10.0.1\" />\n  </ItemGroup>", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "</Project>", CorrectOrder = 4 }
                    },
                    Hint = "Open Project -> define PropertyGroup with ManagePackageVersionsCentrally -> add PackageVersion item -> close."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch1",
                Title = "TS Chapter 1: CPM & Environment Cheatsheet",
                Summary = "Central Package Management, nuget.config, and dotnet ef CLI.",
                KeyConcepts = new List<string>
                {
                    "CPM enable: <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>",
                    "Scaffold DB: dotnet ef dbcontext scaffold <connectionString> Microsoft.EntityFrameworkCore.SqlServer",
                    "Treat warnings: <TreatWarningsAsErrors>true</TreatWarningsAsErrors>"
                },
                CodeSnippets = new List<string>
                {
                    "dotnet tool update --global dotnet-ef",
                    "dotnet restore"
                }
            }
        });

        // Module: TS 2: Editor Productivity & Decompilation
        modules.Add(new CourseModule
        {
            Id = "ts_ch2",
            Title = "TS 2: Editor Productivity & Decompilation",
            Description = "Roslyn Quick Actions, Refactorings, Code Snippets (.snippet), .editorconfig standards, and Decompiling with ILSpy & dotPeek.",
            Icon = "Wrench",
            Category = "Tools & Diagnostics",
            EstimatedMinutes = 50,
            Order = 17,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch2_less1",
                    ModuleId = "ts_ch2",
                    Title = "Roslyn Refactoring, .editorconfig & Assembly Decompilation",
                    Summary = "Master automated refactorings (Encapsulate Field, Extract Interface, Wrap/Align parameters), enforce code standards via .editorconfig, and explore IL with ILSpy and dotPeek.",
                    Order = 1,
                    BeginnerAnalogy = "Decompiling with ILSpy is like using an X-ray scanner on a closed black box: you see all the internal wiring and bytecode even when the original blueprints are missing!",
                    MemoryTrick = "R-E-D: Refactor (Roslyn quick actions), Enforce (.editorconfig), Decompile (ILSpy/dotPeek CIL disassembly).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">.editorconfig Rules</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">indent_style = space</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">dotnet_diagnostic.IDE0005.severity = error</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">ILSpy / dotPeek</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Assembly (.dll) -&gt; CIL Bytecode</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Reconstructs readable C# source</text></svg>",
                    StarterCode = "// TS Chapter 2: Refactoring & Decompilation Demo\npublic class OrderProcessor\n{\n    // Refactored: Encapsulate Field into Property\n    public decimal TotalAmount { get; private set; }\n\n    public void ProcessOrder(string customerId, decimal amount)\n    {\n        // Parameter validation refactoring\n        ArgumentException.ThrowIfNullOrWhiteSpace(customerId);\n        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(amount);\n\n        TotalAmount += amount;\n        Console.WriteLine($\"Order processed for {customerId}: {amount:C}\");\n    }\n}\n\nvar proc = new OrderProcessor();\nproc.ProcessOrder(\"CUST_001\", 149.50m);\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Roslyn Quick Actions (Ctrl+.) automate field encapsulation, interface extraction, and parameter reordering.",
                        "2. .editorconfig files enforce consistent indentation, naming rules, and analyzer severities across teams.",
                        "3. ILSpy and dotPeek decompile compiled .dll assemblies back into readable C# source code."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch2_q1",
                    QuestionText = "What is the primary role of an .editorconfig file in a .NET repository?",
                    Options = new List<string> { "To configure database connections", "To enforce consistent coding styles, indentation, and analyzer rules across all IDEs and team members", "To compile C# to WebAssembly", "To install NuGet packages" },
                    CorrectAnswerIndex = 1,
                    Explanation = ".editorconfig establishes universal coding standards that Visual Studio, VS Code, and Rider automatically respect."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch2_f1",
                    Front = "What is the purpose of dotPeek / ILSpy?",
                    Back = "Free decompilers that disassemble .NET assemblies (.dll) back into readable C# source code and CIL bytecode.",
                    Category = "Tooling"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch2_c1",
                    Title = "Define .editorconfig Formatting Rule",
                    Description = "Arrange .editorconfig sections for C# files.",
                    TargetSnippet = "root = true\n\n[*.cs]\nindent_style = space\nindent_size = 4\ntrim_trailing_whitespace = true",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "root = true", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "[*.cs]", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "indent_style = space\nindent_size = 4", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "trim_trailing_whitespace = true", CorrectOrder = 4 }
                    },
                    Hint = "Set root = true -> specify [*.cs] glob -> set indentation -> set whitespace rule."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch2",
                Title = "TS Chapter 2: Editor Tools Cheatsheet",
                Summary = "Roslyn refactorings, code snippets, and .editorconfig.",
                KeyConcepts = new List<string>
                {
                    "Quick actions: Ctrl + . or Alt + Enter",
                    "Snippets manager: Ctrl + K, Ctrl + B",
                    "Decompile assembly: Open .dll in ILSpy or dotPeek"
                },
                CodeSnippets = new List<string>
                {
                    "[*.cs]",
                    "indent_style = space",
                    "indent_size = 2"
                }
            }
        });

        // Module: TS 3: Source Code Management with Git
        modules.Add(new CourseModule
        {
            Id = "ts_ch3",
            Title = "TS 3: Source Code Management with Git",
            Description = "Git distributed architecture, .gitignore, branching strategies (Trunk-based vs GitFlow), merge vs rebase, and GitHub PR workflows.",
            Icon = "GitBranch",
            Category = "Tools & Diagnostics",
            EstimatedMinutes = 45,
            Order = 18,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch3_less1",
                    ModuleId = "ts_ch3",
                    Title = "Professional Git Workflows, Rebasing & Pull Requests",
                    Summary = "Master staging, commits, branching strategies, resolving merge conflicts, interactive rebasing, and GitHub PR review workflows.",
                    Order = 1,
                    BeginnerAnalogy = "Git branching is like a multiverse simulator: you spin off an alternate timeline (branch) to test a superpower (feature) and merge it into reality (main) when proven safe!",
                    MemoryTrick = "S-C-P-R: Stage (add), Commit, Push, and Pull Request for peer code review.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"50\" font-family=\"monospace\" font-weight=\"bold\">Git Branching &amp; Rebasing Workflow</text><text x=\"40\" y=\"80\" font-family=\"monospace\" font-size=\"11\">main:    C1 -- C2 -------- C5 (Clean linear history)</text><text x=\"40\" y=\"110\" font-family=\"monospace\" font-size=\"11\">feature:       \\-- C3 -- C4 / (Rebased onto main)</text></svg>",
                    StarterCode = "// TS Chapter 3: Git CLI Command Simulator\nvar gitWorkflow = new[]\n{\n    \"git checkout -b feature/auth-service\",\n    \"git add .\",\n    \"git commit -m 'feat: implement JWT token generation'\",\n    \"git fetch origin\",\n    \"git rebase origin/main\",\n    \"git push -u origin feature/auth-service\"\n};\n\nConsole.WriteLine(\"Executing Professional Git Feature Workflow:\");\nforeach (var cmd in gitWorkflow) Console.WriteLine($\"  $ {cmd}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Git is a distributed VCS where every developer has a full local repository copy.",
                        "2. Rebasing rewrites feature commits on top of the latest main branch for clean history.",
                        "3. .gitignore excludes bin, obj, node_modules, and sensitive secrets from source control."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch3_q1",
                    QuestionText = "What is the difference between 'git merge' and 'git rebase'?",
                    Options = new List<string> { "Merge deletes branches, rebase creates tags", "Merge creates a merge commit combining histories; rebase replays feature commits on top of the target branch for a linear history", "Rebase only works with GitHub", "They are identical" },
                    CorrectAnswerIndex = 1,
                    Explanation = "Rebasing rewrites commit base pointers to produce a clean linear commit graph without extra merge commits."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch3_f1",
                    Front = "What is Trunk-Based Development?",
                    Back = "A branching model where developers merge small, frequent updates directly into a core 'trunk' (main) branch rather than long-lived feature branches.",
                    Category = "Git"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch3_c1",
                    Title = "Sequence Git Feature Branch Workflow",
                    Description = "Order commands to create a feature, commit, and push.",
                    TargetSnippet = "git checkout -b feature/order-api\ngit add .\ngit commit -m \"feat: add order endpoint\"\ngit push -u origin feature/order-api",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "git checkout -b feature/order-api", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "git add .", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "git commit -m \"feat: add order endpoint\"", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "git push -u origin feature/order-api", CorrectOrder = 4 }
                    },
                    Hint = "Create branch -> stage changes -> commit with message -> push to origin."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch3",
                Title = "TS Chapter 3: Git & Source Control Cheatsheet",
                Summary = "Common Git CLI commands and PR practices.",
                KeyConcepts = new List<string>
                {
                    "Create branch: git checkout -b <name>",
                    "Rebase main: git pull --rebase origin main",
                    "Clean untracked: git clean -fd"
                },
                CodeSnippets = new List<string>
                {
                    "git log --oneline --graph",
                    "git stash pop"
                }
            }
        });

        // Module: TS 4: Debugging & Memory Troubleshooting
        modules.Add(new CourseModule
        {
            Id = "ts_ch4",
            Title = "TS 4: Debugging & Memory Troubleshooting",
            Description = "Interactive debugging, conditional breakpoints, tracepoints, Stack vs Heap analysis, GC Generations, dotMemory, and memory leak profiling.",
            Icon = "Bug",
            Category = "Tools & Diagnostics",
            EstimatedMinutes = 55,
            Order = 19,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch4_less1",
                    ModuleId = "ts_ch4",
                    Title = "Interactive Debugging, Memory Leaks & GC Profiling",
                    Summary = "Master conditional breakpoints, tracepoints, Stack vs Managed Heap inspection, GC generation lifecycles (Gen 0/1/2, LOH, POH), and memory leak diagnosis with dotMemory.",
                    Order = 1,
                    BeginnerAnalogy = "A memory leak in .NET is like forgetting to untie helium balloons in a warehouse: even if you never use them again, the string (GC root) keeps them floating forever until the building fills up (Out of Memory)!",
                    MemoryTrick = "G-C-G-E-N: Gen 0 (short-lived objects), Gen 1 (buffer), Gen 2 (long-lived), LOH (objects >= 85KB), POH (pinned memory).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">.NET Managed Heap Generations &amp; GC Roots</text><rect x=\"40\" y=\"60\" width=\"90\" height=\"40\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"50\" y=\"85\" font-family=\"monospace\" font-size=\"10\">Gen 0 (Ephemeral)</text><rect x=\"150\" y=\"60\" width=\"90\" height=\"40\" fill=\"#bae6fd\" stroke=\"#0284c7\"/><text x=\"160\" y=\"85\" font-family=\"monospace\" font-size=\"10\">Gen 1 (Buffer)</text><rect x=\"260\" y=\"60\" width=\"90\" height=\"40\" fill=\"#7dd3fc\" stroke=\"#0284c7\"/><text x=\"270\" y=\"85\" font-family=\"monospace\" font-size=\"10\">Gen 2 (Long-lived)</text><rect x=\"370\" y=\"60\" width=\"80\" height=\"40\" fill=\"#fef08a\" stroke=\"#ca8a04\"/><text x=\"380\" y=\"85\" font-family=\"monospace\" font-size=\"10\">LOH (&gt;=85KB)</text><rect x=\"470\" y=\"60\" width=\"80\" height=\"40\" fill=\"#fed7aa\" stroke=\"#ea580c\"/><text x=\"480\" y=\"85\" font-family=\"monospace\" font-size=\"10\">POH (Pinned)</text><text x=\"40\" y=\"140\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#4b5563\">Events without -= unsubscribe are the #1 cause of managed memory leaks.</text></svg>",
                    StarterCode = "// TS Chapter 4: Memory Leak & GC Simulation\npublic class EventPublisher\n{\n    public event Action? OnDataReceived;\n    public void Trigger() => OnDataReceived?.Invoke();\n}\n\npublic class LeakySubscriber : IDisposable\n{\n    private readonly EventPublisher _publisher;\n    private readonly byte[] _buffer = new byte[100_000]; // LOH allocation\n\n    public LeakySubscriber(EventPublisher pub)\n    {\n        _publisher = pub;\n        _publisher.OnDataReceived += HandleData; // Holds GC Root if not removed!\n    }\n\n    private void HandleData() => Console.WriteLine(\"Data handled.\");\n\n    public void Dispose()\n    {\n        _publisher.OnDataReceived -= HandleData; // Clean unsubscription!\n    }\n}\n\nvar pub = new EventPublisher();\nusing (var sub = new LeakySubscriber(pub))\n{\n    pub.Trigger();\n}\nConsole.WriteLine($\"Allocated Memory: {GC.GetTotalMemory(false):N0} bytes\");\nConsole.WriteLine($\"Gen 0 collections: {GC.CollectionCount(0)}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Conditional breakpoints pause execution only when a specified expression evaluates to true.",
                        "2. Tracepoints log messages to the output window without stopping program flow.",
                        "3. Managed memory leaks occur when active GC Roots (events, statics) hold references to unused objects.",
                        "4. JetBrains dotMemory and dotnet-dump identify retained objects and allocation hot-spots."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch4_q1",
                    QuestionText = "What is the primary cause of managed memory leaks in .NET applications?",
                    Options = new List<string> { "Not calling free() in C#", "Event handlers or static collections holding references to objects, preventing Garbage Collector reclamation", "Using decimal instead of int", "Using async methods" },
                    CorrectAnswerIndex = 1,
                    Explanation = "In .NET, objects remain in memory as long as a reachable GC root (such as an unhooked event or static collection) references them."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch4_f1",
                    Front = "What is a Tracepoint?",
                    Back = "A non-breaking breakpoint that prints customized debug messages or variable values to the output window without interrupting program execution.",
                    Category = "Debugging"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch4_c1",
                    Title = "Prevent Event Memory Leak with IDisposable",
                    Description = "Order code to subscribe and unsubscribe properly.",
                    TargetSnippet = "public class Listener : IDisposable\n{\n    public void Subscribe(Source s) => s.Changed += OnChange;\n    public void Dispose() => s.Changed -= OnChange;\n    private void OnChange() => Console.WriteLine(\"Updated\");\n}",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "public class Listener : IDisposable\n{", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "    public void Subscribe(Source s) => s.Changed += OnChange;", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "    public void Dispose() => s.Changed -= OnChange;", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "    private void OnChange() => Console.WriteLine(\"Updated\");\n}", CorrectOrder = 4 }
                    },
                    Hint = "Declare class with IDisposable -> implement Subscribe -> implement Dispose with -= -> define handler."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch4",
                Title = "TS Chapter 4: Debugging & Memory Cheatsheet",
                Summary = "Breakpoints, GC collections, and memory profiling.",
                KeyConcepts = new List<string>
                {
                    "Conditional breakpoint: Set Condition in breakpoint settings",
                    "GC memory check: GC.GetTotalMemory(forceFullCollection: false)",
                    "dotnet-dump: dotnet-dump collect -p <PID>"
                },
                CodeSnippets = new List<string>
                {
                    "Debugger.Break();",
                    "GC.Collect(2, GCCollectionMode.Aggressive);"
                }
            }
        });

        // Module: TS 5: Logging, Tracing & OpenTelemetry
        modules.Add(new CourseModule
        {
            Id = "ts_ch5",
            Title = "TS 5: Logging, Tracing & OpenTelemetry",
            Description = "Structured logging with ILogger, ActivitySource distributed tracing, System.Diagnostics.Metrics Meters, and OpenTelemetry OTLP exporters.",
            Icon = "Activity",
            Category = "Tools & Diagnostics",
            EstimatedMinutes = 50,
            Order = 20,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch5_less1",
                    ModuleId = "ts_ch5",
                    Title = "Observability Pillars: Structured Logs, Distributed Tracing & Metrics",
                    Summary = "Implement high-throughput structured logging, correlate microservice requests with System.Diagnostics.Activity, and export telemetry to OpenTelemetry collectors.",
                    Order = 1,
                    BeginnerAnalogy = "OpenTelemetry distributed tracing is like a FedEx parcel tracking barcode: as a package travels across airplanes, delivery vans, and sorting hubs, you can trace its exact path and latency end-to-end!",
                    MemoryTrick = "L-T-M: Logs (what happened), Traces (where time was spent across services), and Metrics (aggregated numerical statistics).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">OpenTelemetry 3 Pillars of Observability</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">1. Logs:    ILogger&lt;T&gt; with message templates and structured parameters</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">2. Traces:  System.Diagnostics.ActivitySource (TraceId &amp; SpanId)</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">3. Metrics: System.Diagnostics.Metrics.Meter (Counters, Histograms)</text></svg>",
                    StarterCode = "// TS Chapter 5: OpenTelemetry & Metrics in .NET 10\nusing System.Diagnostics;\nusing System.Diagnostics.Metrics;\n\n// 1. Metrics: Meter and Counter\nvar meter = new Meter(\"DotnetLearnPortal.Orders\", \"1.0.0\");\nCounter<int> orderCounter = meter.CreateCounter<int>(\"orders.processed\");\n\n// 2. Distributed Tracing: ActivitySource\nvar activitySource = new ActivitySource(\"DotnetLearnPortal.Services\");\n\nusing (Activity? activity = activitySource.StartActivity(\"ProcessOrderTransaction\"))\n{\n    activity?.SetTag(\"order.id\", \"ORD-9942\");\n    activity?.SetTag(\"customer.tier\", \"Premium\");\n\n    // Simulate work\n    orderCounter.Add(1, new KeyValuePair<string, object?>(\"status\", \"success\"));\n    Console.WriteLine($\"[TraceId: {activity?.TraceId}] Processed order successfully.\");\n}\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Structured logging preserves named placeholders as searchable JSON fields.",
                        "2. Activity and ActivitySource provide W3C-compliant TraceContext propagation.",
                        "3. Meter and Counter record business and performance telemetry with minimal CPU overhead."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch5_q1",
                    QuestionText = "Why is structured logging (e.g. logger.LogInformation(\"User {UserId}\", id)) preferred over string interpolation ($) in .NET?",
                    Options = new List<string> { "String interpolation is invalid syntax in C#", "Structured logging preserves parameters as queryable database properties instead of a flat string", "It disables log files", "It runs synchronously" },
                    CorrectAnswerIndex = 1,
                    Explanation = "Structured logging allows log aggregators (Seq, Elasticsearch, Azure Monitor) to filter and index individual parameter properties."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch5_f1",
                    Front = "What is OpenTelemetry (OTel)?",
                    Back = "A vendor-neutral open-source observability framework providing APIs and SDKs to generate and export traces, metrics, and logs.",
                    Category = "Observability"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch5_c1",
                    Title = "Create Meter and Counter",
                    Description = "Order code to instantiate and increment a metric counter.",
                    TargetSnippet = "var meter = new System.Diagnostics.Metrics.Meter(\"PaymentService\");\nvar counter = meter.CreateCounter<int>(\"payments.completed\");\ncounter.Add(1);\nConsole.WriteLine(\"Metric recorded.\");",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var meter = new System.Diagnostics.Metrics.Meter(\"PaymentService\");", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "var counter = meter.CreateCounter<int>(\"payments.completed\");", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "counter.Add(1);", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "Console.WriteLine(\"Metric recorded.\");", CorrectOrder = 4 }
                    },
                    Hint = "Instantiate meter -> create counter -> add count -> print."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch5",
                Title = "TS Chapter 5: Observability Cheatsheet",
                Summary = "ILogger, ActivitySource, and Meters.",
                KeyConcepts = new List<string>
                {
                    "Structured log: logger.LogInformation(\"Order {OrderId} placed\", id)",
                    "Start activity: using var act = activitySource.StartActivity(name)"
                },
                CodeSnippets = new List<string>
                {
                    "builder.Services.AddOpenTelemetry().WithTracing(...).WithMetrics(...);"
                }
            }
        });

        // Module: TS 6: Documenting Code, APIs & Architecture
        modules.Add(new CourseModule
        {
            Id = "ts_ch6",
            Title = "TS 6: Documenting Code, APIs & Architecture",
            Description = "XML documentation comments, DocFX static documentation websites, OpenAPI / Swagger specs, Markdown, and Mermaid architecture diagrams.",
            Icon = "BookOpen",
            Category = "Architecture & Patterns",
            EstimatedMinutes = 45,
            Order = 21,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch6_less1",
                    ModuleId = "ts_ch6",
                    Title = "XML Documentation, OpenAPI & Architectural Mermaid Diagrams",
                    Summary = "Write rich XML code documentation, generate static documentation sites with DocFX, and create declarative Mermaid architecture diagrams in Markdown.",
                    Order = 1,
                    BeginnerAnalogy = "XML documentation is like the nutritional label on a snack: consumers (calling developers) know exact ingredients (parameters) and calories (return types) without dissecting the recipe!",
                    MemoryTrick = "X-D-M: XML comments in code -> DocFX for HTML docs -> Mermaid for architecture flowcharts.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">XML Comments &amp; Mermaid Architecture Diagrams</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">/// &lt;summary&gt;Calculates discount tier.&lt;/summary&gt;</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">/// &lt;param name=\"total\"&gt;Order amount in USD.&lt;/param&gt;</text><text x=\"40\" y=\"130\" font-family=\"monospace\" font-size=\"11\">Mermaid: graph TD; Client --&gt; API --&gt; Database</text></svg>",
                    StarterCode = "// TS Chapter 6: XML Documentation Comments Demo\npublic static class PricingEngine\n{\n    /// <summary>\n    /// Calculates the discounted price based on customer loyalty tier.\n    /// </summary>\n    /// <param name=\"price\">The base price of the item.</param>\n    /// <param name=\"isVip\">True if customer is a VIP member.</param>\n    /// <returns>The calculated final price after discount.</returns>\n    /// <exception cref=\"ArgumentOutOfRangeException\">Thrown if price is negative.</exception>\n    public static decimal CalculateDiscount(decimal price, bool isVip)\n    {\n        ArgumentOutOfRangeException.ThrowIfNegative(price);\n        return isVip ? price * 0.85m : price;\n    }\n}\n\ndecimal finalPrice = PricingEngine.CalculateDiscount(100m, isVip: true);\nConsole.WriteLine($\"Final VIP Price: {finalPrice:C}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Triple-slash (///) XML comments generate documentation files (<GenerateDocumentationFile>true</GenerateDocumentationFile>).",
                        "2. DocFX transforms XML comments and Markdown files into static documentation websites.",
                        "3. Mermaid renders diagrams directly inside Markdown in GitHub, Azure DevOps, and documentation portals."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch6_q1",
                    QuestionText = "Which MSBuild property in a .csproj file enables generating XML documentation files during compilation?",
                    Options = new List<string> { "<CreateDocs>true</CreateDocs>", "<GenerateDocumentationFile>true</GenerateDocumentationFile>", "<XmlDocEnabled>true</XmlDocEnabled>", "<EnableSwagger>true</EnableSwagger>" },
                    CorrectAnswerIndex = 1,
                    Explanation = "<GenerateDocumentationFile>true</GenerateDocumentationFile> tells the Roslyn compiler to output an XML documentation file matching the assembly name."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch6_f1",
                    Front = "What is DocFX?",
                    Back = "An open-source documentation generator for .NET that extracts API references from source code and blends them with Markdown articles into a static website.",
                    Category = "Documentation"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch6_c1",
                    Title = "Assemble XML Method Documentation",
                    Description = "Order XML documentation tags for a method.",
                    TargetSnippet = "/// <summary>\n/// Validates user credentials.\n/// </summary>\n/// <param name=\"username\">User login handle.</param>\n/// <returns>True if valid.</returns>",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "/// <summary>\n/// Validates user credentials.\n/// </summary>", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "/// <param name=\"username\">User login handle.</param>", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "/// <returns>True if valid.</returns>", CorrectOrder = 3 }
                    },
                    Hint = "Summary tag -> param tag -> returns tag."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch6",
                Title = "TS Chapter 6: Documentation Cheatsheet",
                Summary = "XML comments, DocFX, and Mermaid syntax.",
                KeyConcepts = new List<string>
                {
                    "Generate docs: <GenerateDocumentationFile>true</GenerateDocumentationFile>",
                    "Mermaid flowchart: graph TD; A --> B"
                },
                CodeSnippets = new List<string>
                {
                    "/// <summary>Summary text</summary>",
                    "/// <param name=\"id\">Identifier</param>"
                }
            }
        });

        // Module: TS 7: Reflection & Source Generators
        modules.Add(new CourseModule
        {
            Id = "ts_ch7",
            Title = "TS 7: Reflection & Source Generators",
            Description = "System.Reflection, inspecting metadata, custom attributes, Expression Trees, and Roslyn Incremental Source Generators.",
            Icon = "Sliders",
            Category = "Architecture & Patterns",
            EstimatedMinutes = 55,
            Order = 22,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch7_less1",
                    ModuleId = "ts_ch7",
                    Title = "Reflection, Dynamic Expression Trees & Source Generators",
                    Summary = "Inspect types dynamically with Reflection, build executable Expression Trees at runtime, and write Roslyn Incremental Source Generators for compile-time code generation.",
                    Order = 1,
                    BeginnerAnalogy = "Reflection is like reading a robot's own internal circuit diagram at runtime to discover its secret gears. A Source Generator is an automated assistant that writes hundreds of lines of boilerplate code while you type in the editor!",
                    MemoryTrick = "R-E-S: Reflection (runtime inspection) -> Expressions (code as data) -> Source Generators (compile-time code creation).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Reflection (Runtime)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">typeof(T).GetProperties()</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">MethodInfo.Invoke(obj, args)</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Source Generators (Compile-Time)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">IIncrementalGenerator</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Zero reflection runtime overhead</text></svg>",
                    StarterCode = "// TS Chapter 7: Reflection & Expression Trees Demo\nusing System.Reflection;\nusing System.Linq.Expressions;\n\n// 1. Reflection: Inspecting Type Metadata\nType stringType = typeof(string);\nMethodInfo[] methods = stringType.GetMethods();\nConsole.WriteLine($\"Type {stringType.Name} contains {methods.Length} methods.\");\n\n// 2. Expression Trees: Code as Data Tree\nParameterExpression numParam = Expression.Parameter(typeof(int), \"num\");\nBinaryExpression multiply = Expression.Multiply(numParam, Expression.Constant(2));\nExpression<Func<int, int>> lambda = Expression.Lambda<Func<int, int>>(multiply, numParam);\n\nFunc<int, int> compiledFunc = lambda.Compile();\nConsole.WriteLine($\"Expression result for 21 * 2 = {compiledFunc(21)}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Reflection inspects assemblies, types, constructors, and properties at runtime.",
                        "2. Expression trees represent C# code as abstract syntax trees that can be compiled into delegates.",
                        "3. Incremental Source Generators inspect Roslyn syntax trees to generate additional C# files during compilation."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch7_q1",
                    QuestionText = "What is the primary benefit of Roslyn Source Generators over traditional runtime Reflection?",
                    Options = new List<string> { "Source generators only work in Python", "Source generators generate code at compile time, eliminating runtime reflection overhead and enabling Native AOT compatibility", "Source generators increase runtime memory allocations", "Reflection was removed in .NET 10" },
                    CorrectAnswerIndex = 1,
                    Explanation = "Source Generators execute inside the compiler, outputting concrete C# source files that achieve peak performance and full Native AOT support."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch7_f1",
                    Front = "What is an IIncrementalGenerator?",
                    Back = "The modern Roslyn API for writing source generators that uses incremental caching to only re-generate code when relevant syntax changes occur.",
                    Category = "Compilers"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch7_c1",
                    Title = "Build Expression Tree Lambda",
                    Description = "Arrange code to construct and compile an Expression Tree.",
                    TargetSnippet = "var param = Expression.Parameter(typeof(int), \"x\");\nvar body = Expression.Add(param, Expression.Constant(10));\nvar lambda = Expression.Lambda<Func<int, int>>(body, param);\nvar func = lambda.Compile();\nConsole.WriteLine(func(5));",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var param = Expression.Parameter(typeof(int), \"x\");", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "var body = Expression.Add(param, Expression.Constant(10));", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "var lambda = Expression.Lambda<Func<int, int>>(body, param);", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "var func = lambda.Compile();\nConsole.WriteLine(func(5));", CorrectOrder = 4 }
                    },
                    Hint = "Define parameter -> define body -> build lambda -> compile and invoke."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch7",
                Title = "TS Chapter 7: Dynamic Code & Generators Cheatsheet",
                Summary = "Reflection, Expressions, and Source Generators.",
                KeyConcepts = new List<string>
                {
                    "Inspect type: typeof(MyClass).GetCustomAttributes<MyAttribute>()",
                    "Source generator: [Generator] public class MyGen : IIncrementalGenerator"
                },
                CodeSnippets = new List<string>
                {
                    "var lambda = Expression.Lambda<Func<int, int>>(body, param);"
                }
            }
        });

        // Module: TS 8: Cryptography & Security
        modules.Add(new CourseModule
        {
            Id = "ts_ch8",
            Title = "TS 8: Cryptography & Security",
            Description = "Symmetric encryption (AES-GCM), Asymmetric encryption (RSA), Cryptographic hashing (SHA-256/SHA-512), RandomNumberGenerator, and JWT Auth.",
            Icon = "Shield",
            Category = "Testing & Security",
            EstimatedMinutes = 50,
            Order = 23,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch8_less1",
                    ModuleId = "ts_ch8",
                    Title = "Symmetric Encryption, SHA Hashing & JWT Security",
                    Summary = "Protect sensitive data with AES-256-GCM encryption, generate cryptographic SHA hashes, generate secure random tokens, and validate JWT claims.",
                    Order = 1,
                    BeginnerAnalogy = "Hashing is like baking a cake from a recipe: you can easily bake the cake (one-way hash), but you can never un-bake it to reconstruct the raw eggs and flour!",
                    MemoryTrick = "E-H-S: Encryption (two-way secrecy), Hashing (one-way integrity), Signing (proof of authorship).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">AES-GCM (Symmetric)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Plaintext + Key + Nonce -&gt; Ciphertext</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Two-way authenticated encryption</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">SHA-256 (One-Way Hash)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Input Data -&gt; Fixed 256-bit Digest</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Irreversible integrity check</text></svg>",
                    StarterCode = "// TS Chapter 8: Cryptographic Hashing & Secure Random Generation\nusing System.Security.Cryptography;\nusing System.Text;\n\n// 1. SHA-256 Hashing\nstring password = \"SecretPassword123!\";\nbyte[] inputBytes = Encoding.UTF8.GetBytes(password);\nbyte[] hashBytes = SHA256.HashData(inputBytes);\nstring hashHex = Convert.ToHexString(hashBytes);\n\n// 2. Cryptographic Random Number Generation\nbyte[] randomSalt = new byte[16];\nRandomNumberGenerator.Fill(randomSalt);\nstring saltHex = Convert.ToHexString(randomSalt);\n\nConsole.WriteLine($\"Password SHA-256: {hashHex}\");\nConsole.WriteLine($\"Secure Salt (16B): {saltHex}\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. AES (Advanced Encryption Standard) provides fast authenticated encryption for data at rest and in transit.",
                        "2. SHA-256 and SHA-512 are one-way cryptographic hashes used for passwords and checksums.",
                        "3. RandomNumberGenerator generates cryptographically strong random numbers, replacing pseudo-random System.Random."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch8_q1",
                    QuestionText = "Why should RandomNumberGenerator be used instead of System.Random for security tokens?",
                    Options = new List<string> { "System.Random is deprecated in C#", "System.Random is deterministic and predictable, while RandomNumberGenerator is cryptographically secure and unguessable", "RandomNumberGenerator uses less memory", "System.Random only generates strings" },
                    CorrectAnswerIndex = 1,
                    Explanation = "System.Random uses a predictable linear congruential formula, whereas RandomNumberGenerator sources high-entropy randomness from the OS kernel."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch8_f1",
                    Front = "What is the difference between Encryption and Hashing?",
                    Back = "Encryption is two-way (can be decrypted with the key); Hashing is strictly one-way and irreversible.",
                    Category = "Security"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch8_c1",
                    Title = "Compute SHA-256 Hash",
                    Description = "Order code to compute a hex hash of a string.",
                    TargetSnippet = "string secret = \"SuperSecret\";\nbyte[] bytes = System.Text.Encoding.UTF8.GetBytes(secret);\nbyte[] hash = System.Security.Cryptography.SHA256.HashData(bytes);\nstring hex = Convert.ToHexString(hash);\nConsole.WriteLine(hex);",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "string secret = \"SuperSecret\";", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "byte[] bytes = System.Text.Encoding.UTF8.GetBytes(secret);", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "byte[] hash = System.Security.Cryptography.SHA256.HashData(bytes);", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "string hex = Convert.ToHexString(hash);\nConsole.WriteLine(hex);", CorrectOrder = 4 }
                    },
                    Hint = "Define string -> get UTF8 bytes -> HashData -> convert to hex."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch8",
                Title = "TS Chapter 8: Cryptography Cheatsheet",
                Summary = "AES-GCM, SHA-256, and RandomNumberGenerator.",
                KeyConcepts = new List<string>
                {
                    "SHA-256 hash: SHA256.HashData(bytes)",
                    "Secure random: RandomNumberGenerator.GetBytes(count)",
                    "HMAC signing: HMACSHA256.HashData(key, data)"
                },
                CodeSnippets = new List<string>
                {
                    "byte[] token = RandomNumberGenerator.GetBytes(32);"
                }
            }
        });

        // Module: TS 9: Multitasking & Concurrency
        modules.Add(new CourseModule
        {
            Id = "ts_ch9",
            Title = "TS 9: Multitasking & Concurrency",
            Description = "Processes, Threads, Task Parallel Library (TPL), async/await state machine, SemaphoreSlim, lock, Channels, and Parallel.ForEachAsync.",
            Icon = "GitPullRequest",
            Category = "Architecture & Patterns",
            EstimatedMinutes = 55,
            Order = 24,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch9_less1",
                    ModuleId = "ts_ch9",
                    Title = "Async State Machines, Synchronization & Channels",
                    Summary = "Deconstruct how async/await transforms methods into state machines, synchronize shared state with SemaphoreSlim, and build producer-consumer pipelines with Channels.",
                    Order = 1,
                    BeginnerAnalogy = "Async/await is like ordering at a busy coffee shop: you place your order, receive a buzzer (Task), and sit down to read your book without blocking the cashier line until the buzzer rings (await)!",
                    MemoryTrick = "A-S-Y-N-C: Asynchronous methods release OS threads back to the thread pool while awaiting I/O operations.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Async/Await &amp; Channel Pipelines</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Thread 1: Initiates async HTTP request -&gt; Yields thread back to ThreadPool</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">Thread 2: Resumes execution on completion (State Machine MoveNext())</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">Channels: Channel.CreateBounded&lt;T&gt;() for thread-safe producer-consumer</text></svg>",
                    StarterCode = "// TS Chapter 9: Concurrency & Parallel.ForEachAsync\nusing System.Threading.Channels;\n\nvar items = Enumerable.Range(1, 6).ToList();\n\nConsole.WriteLine(\"Executing Parallel.ForEachAsync with MaxDegreeOfParallelism = 3:\");\nawait Parallel.ForEachAsync(items, new ParallelOptions { MaxDegreeOfParallelism = 3 }, async (item, cancel) =>\n{\n    await Task.Delay(50, cancel); // Simulate async I/O\n    Console.WriteLine($\"  [Thread {Environment.CurrentManagedThreadId}] Processed item {item}\");\n});\n\nConsole.WriteLine(\"All parallel tasks completed.\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. async/await generates a compiler state machine struct that manages continuation callbacks.",
                        "2. SemaphoreSlim throttles concurrent access to shared resources across async boundaries (unlike monitor 'lock').",
                        "3. System.Threading.Channels provides lock-free, high-throughput producer-consumer queues."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch9_q1",
                    QuestionText = "Why can you not use a standard C# 'lock' statement inside an async method across an 'await' keyword?",
                    Options = new List<string> { "lock only works with strings", "The thread resuming after 'await' might be different from the thread that acquired the lock, causing a ThreadStateException. Use SemaphoreSlim instead.", "lock is deprecated in modern .NET", "await requires single-threading" },
                    CorrectAnswerIndex = 1,
                    Explanation = "'lock' (Monitor) is thread-affine, whereas async continuations can resume on any threadpool thread. SemaphoreSlim supports async waiting via WaitAsync()."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch9_f1",
                    Front = "What is System.Threading.Channels?",
                    Back = "A high-performance, memory-efficient collection designed for passing data between asynchronous producer and consumer tasks.",
                    Category = "Concurrency"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch9_c1",
                    Title = "Async Semaphore Throttling",
                    Description = "Order code to protect a resource with SemaphoreSlim.",
                    TargetSnippet = "var sem = new SemaphoreSlim(1, 1);\nawait sem.WaitAsync();\ntry {\n    await Task.Delay(10);\n} finally {\n    sem.Release();\n}",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var sem = new SemaphoreSlim(1, 1);", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "await sem.WaitAsync();", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "try {\n    await Task.Delay(10);", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "} finally {\n    sem.Release();\n}", CorrectOrder = 4 }
                    },
                    Hint = "Create semaphore -> wait async -> try block -> release in finally."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch9",
                Title = "TS Chapter 9: Concurrency Cheatsheet",
                Summary = "TPL, SemaphoreSlim, Channels, and Parallel.",
                KeyConcepts = new List<string>
                {
                    "Async throttling: await semaphore.WaitAsync(); ... semaphore.Release();",
                    "Parallel async: await Parallel.ForEachAsync(items, async (item, ct) => ...)",
                    "Bounded channel: Channel.CreateBounded<T>(capacity)"
                },
                CodeSnippets = new List<string>
                {
                    "await Task.WhenAll(task1, task2);"
                }
            }
        });

        // Module: TS 10: Dependency Injection & Lifetimes
        modules.Add(new CourseModule
        {
            Id = "ts_ch10",
            Title = "TS 10: Dependency Injection & Lifetimes",
            Description = "Inversion of Control (IoC), IServiceCollection, Transient, Scoped, Singleton lifetimes, Generic Host, and Keyed Services.",
            Icon = "Network",
            Category = "Architecture & Patterns",
            EstimatedMinutes = 45,
            Order = 25,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch10_less1",
                    ModuleId = "ts_ch10",
                    Title = "Dependency Injection, Service Lifetimes & Keyed Services",
                    Summary = "Architect decoupled systems with IServiceCollection, understand Transient vs Scoped vs Singleton lifetimes, and use .NET 8/9/10 Keyed Services.",
                    Order = 1,
                    BeginnerAnalogy = "DI is like ordering catering: instead of baking bread and making cheese yourself in the dining room, a central caterer (IoC container) supplies prepared ingredients on demand!",
                    MemoryTrick = "T-S-S: Transient (new every call), Scoped (new per HTTP request), Singleton (single instance forever).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Dependency Injection Service Lifetimes</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">AddTransient&lt;T&gt;()  -&gt; Instantiated every time requested</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">AddScoped&lt;T&gt;()     -&gt; Instantiated once per client HTTP request</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">AddSingleton&lt;T&gt;()  -&gt; Instantiated once and shared across entire application</text></svg>",
                    StarterCode = "// TS Chapter 10: Dependency Injection & Keyed Services\npublic interface INotificationService { string Send(string msg); }\n\npublic class EmailService : INotificationService\n{\n    public string Send(string msg) => $\"[Email] {msg}\";\n}\n\npublic class SmsService : INotificationService\n{\n    public string Send(string msg) => $\"[SMS] {msg}\";\n}\n\n// Simulating Keyed Services Resolution (.NET 8/9/10)\nvar services = new Dictionary<string, INotificationService>\n{\n    { \"email\", new EmailService() },\n    { \"sms\", new SmsService() }\n};\n\nConsole.WriteLine(services[\"email\"].Send(\"Order shipped!\"));\nConsole.WriteLine(services[\"sms\"].Send(\"Your code is 1234.\"));\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Inversion of Control decouples classes from concrete dependencies.",
                        "2. Service Lifetimes: Transient (stateless), Scoped (per-request), Singleton (app-wide).",
                        "3. Keyed Services ([FromKeyedServices(\"name\")]) register multiple implementations of an interface."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch10_q1",
                    QuestionText = "What happens if a Singleton service consumes a Scoped service directly in its constructor?",
                    Options = new List<string> { "It works without any side effects", "It causes Captive Dependency: the Scoped service is captured for the lifetime of the application, leading to memory leaks or concurrency bugs", "The compiler rejects it as a syntax error", "The Scoped service becomes transient" },
                    CorrectAnswerIndex = 1,
                    Explanation = "Captive dependencies occur when a long-lived service holds onto a shorter-lived service, preventing proper disposal."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch10_f1",
                    Front = "What are Keyed Services in .NET?",
                    Back = "A feature allowing multiple implementations of the same interface to be registered with distinct service keys (e.g. AddKeyedSingleton<IService, S1>(\"s1\")).",
                    Category = "Architecture"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch10_c1",
                    Title = "Register Services in DI Container",
                    Description = "Arrange service registration and resolution.",
                    TargetSnippet = "var builder = Host.CreateApplicationBuilder();\nbuilder.Services.AddSingleton<ICalculator, Calculator>();\nusing var host = builder.Build();\nvar calc = host.Services.GetRequiredService<ICalculator>();",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var builder = Host.CreateApplicationBuilder();", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "builder.Services.AddSingleton<ICalculator, Calculator>();", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "using var host = builder.Build();", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "var calc = host.Services.GetRequiredService<ICalculator>();", CorrectOrder = 4 }
                    },
                    Hint = "Create builder -> register service -> build host -> resolve service."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch10",
                Title = "TS Chapter 10: Dependency Injection Cheatsheet",
                Summary = "Lifetimes, Generic Host, and Keyed Services.",
                KeyConcepts = new List<string>
                {
                    "Transient: builder.Services.AddTransient<IService, Service>();",
                    "Scoped: builder.Services.AddScoped<IService, Service>();",
                    "Singleton: builder.Services.AddSingleton<IService, Service>();",
                    "Keyed service: builder.Services.AddKeyedScoped<IService, Service>(\"key\");"
                },
                CodeSnippets = new List<string>
                {
                    "public class MyController([FromKeyedServices(\"fast\")] IService s)"
                }
            }
        });

        // Module: TS 11: Unit Testing & Mocking
        modules.Add(new CourseModule
        {
            Id = "ts_ch11",
            Title = "TS 11: Unit Testing & Mocking",
            Description = "xUnit testing ([Fact], [Theory], [InlineData]), NSubstitute mocking, FluentAssertions, and generating fake test data with Bogus.",
            Icon = "CheckCircle",
            Category = "Testing & Security",
            EstimatedMinutes = 50,
            Order = 26,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch11_less1",
                    ModuleId = "ts_ch11",
                    Title = "xUnit, NSubstitute Mocking & Bogus Data Generation",
                    Summary = "Write clean automated tests with xUnit, isolate system under test with NSubstitute mocks, articulate human-readable assertions with FluentAssertions, and generate realistic datasets with Bogus.",
                    Order = 1,
                    BeginnerAnalogy = "Mocking with NSubstitute is like using a crash test dummy in automobile safety tests: you test the car's airbag triggers without endangering real passengers (external databases or APIs)!",
                    MemoryTrick = "A-A-A: Arrange (setup mocks and test data), Act (call method), Assert (validate outcome).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Unit Testing Pipeline (xUnit + NSubstitute + Bogus)</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">1. Bogus:        Generates fake Customer { Name, Email, Address }</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">2. NSubstitute:  var repo = Substitute.For&lt;ICustomerRepository&gt;();</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">3. Assertions:   result.Should().BeTrue(); // FluentAssertions</text></svg>",
                    StarterCode = "// TS Chapter 11: xUnit & Mocking Simulation\npublic interface IUserRepository\n{\n    bool Exists(string email);\n}\n\npublic class AuthService(IUserRepository repo)\n{\n    public bool Register(string email)\n    {\n        if (repo.Exists(email)) return false;\n        return true;\n    }\n}\n\n// Simulating NSubstitute Test\nvar fakeRepo = new MockRepo(existsResult: false);\nvar auth = new AuthService(fakeRepo);\nbool isRegistered = auth.Register(\"alex@student.edu\");\n\nConsole.WriteLine($\"Test Passed: {isRegistered == true} (User registered successfully)\");\n\npublic class MockRepo(bool existsResult) : IUserRepository\n{\n    public bool Exists(string email) => existsResult;\n}\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. xUnit uses [Fact] for invariant tests and [Theory] with [InlineData] for parameterized tests.",
                        "2. NSubstitute (Substitute.For<T>()) mocks interface contracts with clean Returns() syntax.",
                        "3. Bogus generates hundreds of realistic test personas, addresses, and transaction models."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch11_q1",
                    QuestionText = "What is the purpose of NSubstitute in unit testing?",
                    Options = new List<string> { "To format JSON files", "To create mock objects that emulate dependencies and record invocations without calling real databases or services", "To speed up CSS compilation", "To run load tests" },
                    CorrectAnswerIndex = 1,
                    Explanation = "NSubstitute creates lightweight mock substitutes for interfaces to isolate the class under test."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch11_f1",
                    Front = "What is Bogus in .NET?",
                    Back = "A popular fake data generator library for C# used to populate realistic test databases, names, emails, and financial records.",
                    Category = "Testing"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch11_c1",
                    Title = "Write an xUnit Theory Test",
                    Description = "Arrange parameterized xUnit test attributes.",
                    TargetSnippet = "[Theory]\n[InlineData(2, 4)]\n[InlineData(3, 9)]\npublic void Square_ReturnsCorrectValue(int input, int expected)\n{\n    Assert.Equal(expected, input * input);\n}",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "[Theory]", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "[InlineData(2, 4)]\n[InlineData(3, 9)]", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "public void Square_ReturnsCorrectValue(int input, int expected)\n{", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "    Assert.Equal(expected, input * input);\n}", CorrectOrder = 4 }
                    },
                    Hint = "Theory attribute -> InlineData -> method signature -> assertion."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch11",
                Title = "TS Chapter 11: Unit Testing Cheatsheet",
                Summary = "xUnit, NSubstitute, and FluentAssertions.",
                KeyConcepts = new List<string>
                {
                    "xUnit theory: [Theory] [InlineData(1, true)]",
                    "Mocking: var sub = Substitute.For<IRepo>(); sub.Get(1).Returns(item);",
                    "Fluent assertion: result.Should().Be(expected);"
                },
                CodeSnippets = new List<string>
                {
                    "sub.Received(1).Save(Arg.Any<Order>());"
                }
            }
        });

        // Module: TS 12: Integration & Security Testing
        modules.Add(new CourseModule
        {
            Id = "ts_ch12",
            Title = "TS 12: Integration & Security Testing",
            Description = "Integration testing with WebApplicationFactory, real database containers using Testcontainers, Dev Tunnels, and OWASP Top 10 security scanning.",
            Icon = "ShieldCheck",
            Category = "Testing & Security",
            EstimatedMinutes = 50,
            Order = 27,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch12_less1",
                    ModuleId = "ts_ch12",
                    Title = "WebApplicationFactory, Testcontainers & Security Auditing",
                    Summary = "Spin up in-memory web test servers with WebApplicationFactory, execute tests against real disposable SQL containers via Testcontainers, and test against OWASP Top 10 threats.",
                    Order = 1,
                    BeginnerAnalogy = "Testcontainers is like a temporary test kitchen: Docker builds an exact replica of the production restaurant's oven and pantry, runs test meals, and tears it down completely with zero residue!",
                    MemoryTrick = "W-T-O: WebApplicationFactory (in-memory API), Testcontainers (disposable Docker DBs), OWASP (security vulnerability checks).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">WebApplicationFactory</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">In-Memory TestServer</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">var client = factory.CreateClient();</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Testcontainers for .NET</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Real disposable SQL / Redis containers</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">Spins up in Docker during test run</text></svg>",
                    StarterCode = "// TS Chapter 12: Integration Testing Simulation\n// Simulating WebApplicationFactory Integration Test\nConsole.WriteLine(\"=== ASP.NET Core Integration Test ===\");\nConsole.WriteLine(\"Spinning up WebApplicationFactory<Program>...\");\nConsole.WriteLine(\"Testcontainers: Starting MsSqlContainer (Docker)...\");\nConsole.WriteLine(\"Applying EF Core migrations to test container...\");\n\n// HTTP GET /api/products\nConsole.WriteLine(\"HTTP GET /api/products -> 200 OK (3 items returned)\");\nConsole.WriteLine(\"Test Assertion Passed: response.StatusCode == HttpStatusCode.OK\");\nConsole.WriteLine(\"Testcontainers: Disposed container cleanly.\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. WebApplicationFactory boots the entire ASP.NET Core stack in-memory for realistic integration tests.",
                        "2. Testcontainers for .NET spins up actual Docker containers (PostgreSQL, SQL Server, Redis) during test runs.",
                        "3. Security testing validates against SQL Injection, Broken Access Control, and XSS."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch12_q1",
                    QuestionText = "What is the primary benefit of Testcontainers for .NET over in-memory database providers like EF InMemory?",
                    Options = new List<string> { "It does not require Docker", "It runs against the exact same real database engine (SQL Server, Postgres) with full transaction, constraint, and SQL dialect fidelity", "It is slower", "It deletes all project files" },
                    CorrectAnswerIndex = 1,
                    Explanation = "In-memory database mocks do not support relational constraints or raw SQL; Testcontainers runs the genuine database inside a disposable container."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch12_f1",
                    Front = "What is WebApplicationFactory<TEntryPoint>?",
                    Back = "A test fixture in Microsoft.AspNetCore.Mvc.Testing that configures and hosts a WebApplication in-memory for end-to-end integration testing.",
                    Category = "Testing"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch12_c1",
                    Title = "Create Testcontainers Lifecycle",
                    Description = "Order statements to start and stop a SQL test container.",
                    TargetSnippet = "var container = new MsSqlBuilder().Build();\nawait container.StartAsync();\nstring conn = container.GetConnectionString();\nawait container.DisposeAsync();",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var container = new MsSqlBuilder().Build();", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "await container.StartAsync();", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "string conn = container.GetConnectionString();", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "await container.DisposeAsync();", CorrectOrder = 4 }
                    },
                    Hint = "Build container -> start async -> get connection string -> dispose async."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch12",
                Title = "TS Chapter 12: Integration Testing Cheatsheet",
                Summary = "WebApplicationFactory and Testcontainers.",
                KeyConcepts = new List<string>
                {
                    "Factory: public class ApiTests(WebApplicationFactory<Program> factory)",
                    "Testcontainer: var db = new PostgreSqlBuilder().Build(); await db.StartAsync();"
                },
                CodeSnippets = new List<string>
                {
                    "var client = factory.CreateClient();",
                    "var res = await client.GetAsync(\"/api/health\");"
                }
            }
        });

        // Module: TS 13: Benchmarking & Load Testing
        modules.Add(new CourseModule
        {
            Id = "ts_ch13",
            Title = "TS 13: Benchmarking & Load Testing",
            Description = "BenchmarkDotNet micro-benchmarking, [MemoryDiagnoser], Bombardier HTTP stress testing, and NBomber distributed load testing.",
            Icon = "Gauge",
            Category = "Tools & Diagnostics",
            EstimatedMinutes = 50,
            Order = 28,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch13_less1",
                    ModuleId = "ts_ch13",
                    Title = "Micro-Benchmarking with BenchmarkDotNet & NBomber",
                    Summary = "Measure nanosecond-level CPU execution and GC allocations with BenchmarkDotNet, and stress test web services under heavy concurrent user traffic using Bombardier and NBomber.",
                    Order = 1,
                    BeginnerAnalogy = "BenchmarkDotNet is like an Olympic electronic photo-finish camera: it runs dozens of warmup laps and measures execution down to the sub-nanosecond, filtering out OS background noise!",
                    MemoryTrick = "B-B-N: BenchmarkDotNet (micro code benchmarks), Bombardier (fast HTTP stress tool), NBomber (scenario load testing).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">BenchmarkDotNet Performance &amp; Allocation Metrics</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">Method              | Mean (ns) | Error (ns) | StdDev | Gen0   | Allocated</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">StringSubstring     | 12.45 ns  | 0.15 ns    | 0.14   | 0.0076 | 32 B</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">ReadOnlySpanSlice   |  0.02 ns  | 0.001 ns   | 0.001  | -      |  0 B</text></svg>",
                    StarterCode = "// TS Chapter 13: BenchmarkDotNet Simulation\nConsole.WriteLine(\"=== BenchmarkDotNet Execution Runner ===\");\nConsole.WriteLine(\"Warming up iterations (JIT Compilation)...\");\nConsole.WriteLine(\"Target: .NET 10.0 (x64 RyuJIT)\");\n\nvar results = new[]\n{\n    new { Method = \"StringConcat (+)\", MeanNs = 145.2, AllocatedBytes = 256 },\n    new { Method = \"StringBuilder\", MeanNs = 42.1, AllocatedBytes = 64 },\n    new { Method = \"StringCreate / Span\", MeanNs = 8.4, AllocatedBytes = 0 }\n};\n\nConsole.WriteLine(\"\nBenchmark Summary Table:\");\nforeach (var r in results)\n{\n    Console.WriteLine($\"  {r.Method,-22} | Mean: {r.MeanNs,5:F1} ns | Alloc: {r.AllocatedBytes,3} B\");\n}\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. BenchmarkDotNet runs multiple warmup iterations and measures nanosecond execution time.",
                        "2. [MemoryDiagnoser] tracks exact heap allocations and Gen 0/1/2 Garbage Collection counts.",
                        "3. Bombardier and NBomber simulate thousands of concurrent requests to identify service breaking points."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch13_q1",
                    QuestionText = "Why must benchmarks written with BenchmarkDotNet be compiled and run in 'Release' mode?",
                    Options = new List<string> { "Debug mode disables console logging", "Debug mode includes debugger instrumentation, disables compiler inlining, and yields misleadingly slow performance numbers", "Release mode is required for git commits", "BenchmarkDotNet throws an exception on Linux" },
                    CorrectAnswerIndex = 1,
                    Explanation = "BenchmarkDotNet mandates Release mode (/p:Configuration=Release) so RyuJIT optimizations, loop unrolling, and method inlining are active."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch13_f1",
                    Front = "What does [MemoryDiagnoser] do in BenchmarkDotNet?",
                    Back = "Measures the exact number of bytes allocated on the managed heap and reports Gen 0, Gen 1, and Gen 2 GC collection frequencies.",
                    Category = "Benchmarking"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch13_c1",
                    Title = "Define a BenchmarkDotNet Benchmark Class",
                    Description = "Arrange attributes on a benchmark class.",
                    TargetSnippet = "[MemoryDiagnoser]\npublic class StringBenchmarks\n{\n    [Benchmark]\n    public string Concat() => \"A\" + \"B\" + \"C\";\n}",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "[MemoryDiagnoser]", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "public class StringBenchmarks\n{", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "    [Benchmark]", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "    public string Concat() => \"A\" + \"B\" + \"C\";\n}", CorrectOrder = 4 }
                    },
                    Hint = "MemoryDiagnoser attribute -> class declaration -> Benchmark attribute -> method."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch13",
                Title = "TS Chapter 13: Benchmarking Cheatsheet",
                Summary = "BenchmarkDotNet, Bombardier, and NBomber.",
                KeyConcepts = new List<string>
                {
                    "Run benchmark: dotnet run -c Release",
                    "Bombardier command: bombardier -c 100 -n 10000 http://localhost:5000/api/items"
                },
                CodeSnippets = new List<string>
                {
                    "BenchmarkRunner.Run<MyBenchmarks>();"
                }
            }
        });

        // Module: TS 14: E2E Testing with Playwright
        modules.Add(new CourseModule
        {
            Id = "ts_ch14",
            Title = "TS 14: E2E Testing with Playwright",
            Description = "Functional and End-to-End testing with Microsoft Playwright for .NET, browser automation (Chromium, Firefox, WebKit), and Page Object Model.",
            Icon = "Monitor",
            Category = "Testing & Security",
            EstimatedMinutes = 50,
            Order = 29,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch14_less1",
                    ModuleId = "ts_ch14",
                    Title = "UI Automation with Microsoft Playwright & Page Object Model",
                    Summary = "Automate cross-browser testing across Chromium, WebKit, and Firefox using Microsoft Playwright for .NET, generate tests with Playwright Inspector, and structure tests with Page Objects.",
                    Order = 1,
                    BeginnerAnalogy = "Playwright is like a superhuman robot tester: it launches invisible browsers at lightning speed, clicks buttons, types in forms, and takes screenshot proof of every UI interaction!",
                    MemoryTrick = "P-A-G-E: Playwright launches browser -> Page navigates -> Actions (click/type) -> Expect assertions.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Microsoft Playwright for .NET Architecture</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">C# Test (xUnit) -&gt; Playwright Driver -&gt; Headless Chromium / WebKit / Firefox</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">await Page.GotoAsync(\"https://localhost:5173\");</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">await Expect(Page.GetByRole(AriaRole.Button)).ToBeVisibleAsync();</text></svg>",
                    StarterCode = "// TS Chapter 14: Playwright for .NET Simulation\nConsole.WriteLine(\"=== Microsoft Playwright for .NET ===\");\nConsole.WriteLine(\"Launching Headless Chromium browser instance...\");\n\nvar testSteps = new[]\n{\n    \"1. Page.GotoAsync('http://localhost:5173')\",\n    \"2. Page.GetByPlaceholder('Search').FillAsync('C# 13')\",\n    \"3. Page.GetByRole('button', new() { Name = 'Run' }).ClickAsync()\",\n    \"4. Expect(Page.Locator('.console-output')).ToContainTextAsync('Success')\"\n};\n\nforeach (var step in testSteps) Console.WriteLine($\"  Executing: {step}\");\nConsole.WriteLine(\"\nAll E2E Playwright Assertions Passed! (0 regressions)\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Microsoft Playwright for .NET provides cross-browser automation (Chromium, Firefox, WebKit).",
                        "2. Auto-waiting eliminates arbitrary sleep timers by waiting for elements to become actionable.",
                        "3. Page Object Model (POM) groups UI selector locators into maintainable page classes."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch14_q1",
                    QuestionText = "What feature makes Microsoft Playwright much more resilient to flakiness than older tools like Selenium?",
                    Options = new List<string> { "It disables JavaScript", "Auto-waiting: Playwright automatically waits for elements to be visible, enabled, and stable before performing actions", "It runs only on mobile phones", "It uses Flash" },
                    CorrectAnswerIndex = 1,
                    Explanation = "Playwright automatically performs auto-wait checks prior to clicking or typing, preventing timing race conditions."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch14_f1",
                    Front = "What is the Page Object Model (POM)?",
                    Back = "A design pattern in test automation that encapsulates page elements and actions into reusable classes, shielding test logic from HTML changes.",
                    Category = "Testing"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch14_c1",
                    Title = "Write a Playwright Test Step",
                    Description = "Arrange Playwright navigation and assertion statements.",
                    TargetSnippet = "await Page.GotoAsync(\"https://localhost:5173\");\nawait Page.GetByRole(AriaRole.Button, new() { Name = \"Submit\" }).ClickAsync();\nawait Expect(Page.Locator(\"#result\")).ToBeVisibleAsync();",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "await Page.GotoAsync(\"https://localhost:5173\");", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "await Page.GetByRole(AriaRole.Button, new() { Name = \"Submit\" }).ClickAsync();", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "await Expect(Page.Locator(\"#result\")).ToBeVisibleAsync();", CorrectOrder = 3 }
                    },
                    Hint = "Navigate to page -> click submit button -> assert result visible."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch14",
                Title = "TS Chapter 14: Playwright E2E Cheatsheet",
                Summary = "Playwright setup, locators, and assertions.",
                KeyConcepts = new List<string>
                {
                    "Install browsers: pwsh bin/Debug/net10.0/playwright.ps1 install",
                    "Locator: Page.GetByRole(AriaRole.Button, new() { Name = \"Save\" })",
                    "Assertion: await Expect(locator).ToBeVisibleAsync();"
                },
                CodeSnippets = new List<string>
                {
                    "await Page.GotoAsync(\"http://localhost:5173\");"
                }
            }
        });

        // Module: TS 15: Containerization with Docker
        modules.Add(new CourseModule
        {
            Id = "ts_ch15",
            Title = "TS 15: Containerization with Docker",
            Description = "Docker fundamentals, multi-stage Dockerfiles for .NET, image size optimization (Alpine, distroless), docker-compose, and container management.",
            Icon = "Box",
            Category = "Cloud & DevOps",
            EstimatedMinutes = 50,
            Order = 30,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch15_less1",
                    ModuleId = "ts_ch15",
                    Title = "Multi-Stage Dockerfiles & .NET Container Optimization",
                    Summary = "Package .NET microservices into minimal, secure production Docker container images using multi-stage builds and compose multi-service environments.",
                    Order = 1,
                    BeginnerAnalogy = "A multi-stage Dockerfile is like a rocket launch staging: the heavy booster engines (SDK and compiler) drop away into the ocean, and only the ultra-light capsule (runtime binary) enters orbit!",
                    MemoryTrick = "B-P-R: Build stage (SDK), Publish stage (Trimmed outputs), Runtime stage (Minimal ASP.NET image).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Stage 1: Build (SDK ~800MB)</text><text x=\"35\" y=\"75\" font-family=\"monospace\" font-size=\"11\">FROM mcr.microsoft.com/dotnet/sdk:10.0</text><text x=\"35\" y=\"105\" font-family=\"monospace\" font-size=\"11\">dotnet restore &amp;&amp; dotnet publish</text><rect x=\"320\" y=\"20\" width=\"260\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"335\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">Stage 2: Runtime (~80MB)</text><text x=\"335\" y=\"75\" font-family=\"monospace\" font-size=\"11\">FROM mcr.microsoft.com/dotnet/aspnet:10.0</text><text x=\"335\" y=\"105\" font-family=\"monospace\" font-size=\"11\">COPY --from=build /app/publish .</text></svg>",
                    StarterCode = "// TS Chapter 15: Docker Container Architecture Simulation\nvar dockerStages = new[]\n{\n    new { Stage = \"1. Base SDK Image\", Image = \"mcr.microsoft.com/dotnet/sdk:10.0\", SizeMB = 850 },\n    new { Stage = \"2. Publish Artifacts\", Image = \"Intermediate Build\", SizeMB = 25 },\n    new { Stage = \"3. Final Runtime\", Image = \"mcr.microsoft.com/dotnet/aspnet:10.0-alpine\", SizeMB = 85 }\n};\n\nConsole.WriteLine(\"Multi-Stage Dockerfile Size Breakdown:\");\nforeach (var s in dockerStages)\n{\n    Console.WriteLine($\"  {s.Stage,-20} | {s.Image,-45} | Size: {s.SizeMB,4} MB\");\n}\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Multi-stage Docker builds isolate compilers from the final production runtime image.",
                        "2. ASP.NET Alpine and Chiseled Ubuntu base images minimize attack surface and image transfer time.",
                        "3. docker-compose coordinates multi-container stacks (API + SQL Server + Redis)."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch15_q1",
                    QuestionText = "Why are multi-stage Docker builds standard practice for .NET applications?",
                    Options = new List<string> { "They enable running Windows games on Linux", "They keep the heavy .NET SDK out of the production image, yielding a smaller, faster, and more secure container", "They require 4 different computers", "Docker requires at least 2 stages" },
                    CorrectAnswerIndex = 1,
                    Explanation = "Multi-stage builds compile with the full SDK but copy only published binaries to a minimal runtime image."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch15_f1",
                    Front = "What is docker-compose?",
                    Back = "A tool for defining and running multi-container Docker applications using a declarative YAML file.",
                    Category = "DevOps"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch15_c1",
                    Title = "Assemble Multi-Stage Dockerfile",
                    Description = "Arrange Dockerfile instructions.",
                    TargetSnippet = "FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build\nWORKDIR /src\nRUN dotnet publish -c Release -o /app\nFROM mcr.microsoft.com/dotnet/aspnet:10.0\nWORKDIR /app\nCOPY --from=build /app .\nENTRYPOINT [\"dotnet\", \"MyApi.dll\"]",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build\nWORKDIR /src\nRUN dotnet publish -c Release -o /app", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "FROM mcr.microsoft.com/dotnet/aspnet:10.0\nWORKDIR /app", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "COPY --from=build /app .\nENTRYPOINT [\"dotnet\", \"MyApi.dll\"]", CorrectOrder = 3 }
                    },
                    Hint = "Build stage -> runtime base -> copy artifacts & entrypoint."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch15",
                Title = "TS Chapter 15: Docker Cheatsheet",
                Summary = "Docker CLI, Dockerfile, and docker-compose.",
                KeyConcepts = new List<string>
                {
                    "Build image: docker build -t myapi:1.0 .",
                    "Run container: docker run -d -p 5000:8080 --name myapp myapi:1.0",
                    "Compose up: docker compose up -d"
                },
                CodeSnippets = new List<string>
                {
                    "FROM mcr.microsoft.com/dotnet/aspnet:10.0",
                    "COPY --from=build /app/publish ."
                }
            }
        });

        // Module: TS 16: Cloud-Native with .NET Aspire
        modules.Add(new CourseModule
        {
            Id = "ts_ch16",
            Title = "TS 16: Cloud-Native with .NET Aspire",
            Description = ".NET Aspire orchestration, AppHost, ServiceDefaults, container integrations (Redis, PostgreSQL, RabbitMQ), and the Aspire Dashboard.",
            Icon = "Cloud",
            Category = "Cloud & DevOps",
            EstimatedMinutes = 55,
            Order = 31,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch16_less1",
                    ModuleId = "ts_ch16",
                    Title = ".NET Aspire Orchestration, ServiceDefaults & Telemetry",
                    Summary = "Construct modern cloud-native distributed solutions with .NET Aspire orchestration, automate service discovery, and visualize live distributed traces in the Aspire Dashboard.",
                    Order = 1,
                    BeginnerAnalogy = "NET Aspire is like a symphony orchestra conductor: instead of you manually tuning the violinist (Redis) and percussionist (Postgres), the conductor (AppHost) orchestrates all players into a harmonious performance!",
                    MemoryTrick = "A-S-D: AppHost (orchestrator), ServiceDefaults (resilience & telemetry), Dashboard (live distributed traces).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">.NET Aspire Cloud-Native Stack</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">MyApp.AppHost:          Orchestrates API + WebUI + Redis + PostgreSQL</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">MyApp.ServiceDefaults:  Configures OpenTelemetry, HealthChecks, Polly Resilience</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">Aspire Dashboard:       Unified live view of logs, traces, and metrics</text></svg>",
                    StarterCode = "// TS Chapter 16: .NET Aspire AppHost Simulation\n// (Simulating the AppHost Program.cs Orchestration)\nConsole.WriteLine(\"=== .NET Aspire AppHost Orchestration ===\");\n\nvar builder = \"DistributedApplication.CreateBuilder(args);\";\nvar redis = \"builder.AddRedis(\"cache\");\";\nvar postgres = \"builder.AddPostgres(\"db\");\";\nvar api = \"builder.AddProject<Projects.MyApi>(\"api\").WithReference(redis);\";\nvar frontend = \"builder.AddProject<Projects.WebUI>(\"web\").WithReference(api);\";\n\nConsole.WriteLine($\"1. {builder}\");\nConsole.WriteLine($\"2. {redis}\");\nConsole.WriteLine($\"3. {postgres}\");\nConsole.WriteLine($\"4. {api}\");\nConsole.WriteLine($\"5. {frontend}\");\nConsole.WriteLine(\"\nAspire Dashboard URL: http://localhost:18888 (Observability Live)\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Aspire AppHost coordinates multi-project references and containerized dependencies in C#.",
                        "2. ServiceDefaults provides shared OpenTelemetry, Health Checks, and HTTP resilience policies.",
                        "3. The Aspire Dashboard renders structured logs, traces, and metrics in real time during development."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch16_q1",
                    QuestionText = "What is the primary role of the AppHost project in a .NET Aspire solution?",
                    Options = new List<string> { "To serve HTML pages", "To act as the orchestrator defining dependencies, containers (Redis, Postgres), and inter-service references in C#", "To compile C++ code", "To replace Git" },
                    CorrectAnswerIndex = 1,
                    Explanation = "The AppHost project is the central orchestrator that defines and connects all services and containers in a distributed application."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch16_f1",
                    Front = "What is .NET Aspire?",
                    Back = "An opinionated cloud-native stack for building observable, production-ready distributed applications in .NET with built-in orchestration and telemetry.",
                    Category = "Cloud"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch16_c1",
                    Title = "Configure Aspire AppHost Orchestration",
                    Description = "Arrange Aspire AppHost statements.",
                    TargetSnippet = "var builder = DistributedApplication.CreateBuilder(args);\nvar cache = builder.AddRedis(\"cache\");\nbuilder.AddProject<Projects.Api>(\"api\").WithReference(cache);\nbuilder.Build().Run();",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "var builder = DistributedApplication.CreateBuilder(args);", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "var cache = builder.AddRedis(\"cache\");", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "builder.AddProject<Projects.Api>(\"api\").WithReference(cache);", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "builder.Build().Run();", CorrectOrder = 4 }
                    },
                    Hint = "Create builder -> add Redis component -> add API with reference -> build and run."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch16",
                Title = "TS Chapter 16: .NET Aspire Cheatsheet",
                Summary = "Aspire AppHost, ServiceDefaults, and components.",
                KeyConcepts = new List<string>
                {
                    "Create app: dotnet new aspire-starter -o MyAspireApp",
                    "Add Redis: builder.AddRedis(\"cache\")",
                    "Add Postgres: builder.AddPostgres(\"db\")"
                },
                CodeSnippets = new List<string>
                {
                    "builder.AddProject<Projects.Api>(\"api\").WithReference(cache);"
                }
            }
        });

        // Module: TS 17: Design Patterns & SOLID
        modules.Add(new CourseModule
        {
            Id = "ts_ch17",
            Title = "TS 17: Design Patterns & SOLID",
            Description = "SOLID principles, Gang of Four (GoF) design patterns (Factory, Singleton, Strategy, Observer, Repository, Unit of Work), and DRY / KISS / YAGNI heuristics.",
            Icon = "Puzzle",
            Category = "Architecture & Patterns",
            EstimatedMinutes = 50,
            Order = 32,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch17_less1",
                    ModuleId = "ts_ch17",
                    Title = "SOLID Principles & Gang of Four Design Patterns",
                    Summary = "Apply the 5 SOLID architectural principles and implement classic GoF design patterns (Strategy, Factory, Repository, Unit of Work) in modern C#.",
                    Order = 1,
                    BeginnerAnalogy = "The Open/Closed Principle is like adding a phone case: you extend the phone's capabilities and protection (Open for extension) without cracking open the glass screen (Closed for modification)!",
                    MemoryTrick = "S-O-L-I-D: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">SOLID Design Principles in C#</text><text x=\"40\" y=\"70\" font-family=\"monospace\" font-size=\"11\">S: Single Responsibility (One reason to change)</text><text x=\"40\" y=\"90\" font-family=\"monospace\" font-size=\"11\">O: Open/Closed (Open for extension, closed for modification)</text><text x=\"40\" y=\"110\" font-family=\"monospace\" font-size=\"11\">L: Liskov Substitution | I: Interface Segregation | D: Dependency Inversion</text></svg>",
                    StarterCode = "// TS Chapter 17: Strategy Pattern in C#\npublic interface IPaymentStrategy\n{\n    void Pay(decimal amount);\n}\n\npublic class CreditCardPayment : IPaymentStrategy\n{\n    public void Pay(decimal amount) => Console.WriteLine($\"Paid {amount:C} via Credit Card.\");\n}\n\npublic class BitcoinPayment : IPaymentStrategy\n{\n    public void Pay(decimal amount) => Console.WriteLine($\"Paid {amount:C} via Bitcoin Lightning.\");\n}\n\npublic class Checkout(IPaymentStrategy strategy)\n{\n    public void CompleteOrder(decimal amount) => strategy.Pay(amount);\n}\n\nvar order = new Checkout(new BitcoinPayment());\norder.CompleteOrder(49.99m);\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. SOLID principles guide maintainable, loosely-coupled object-oriented design.",
                        "2. The Strategy Pattern swaps algorithms at runtime without changing the consuming class.",
                        "3. Repository and Unit of Work patterns encapsulate data access and atomic transactions."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch17_q1",
                    QuestionText = "What does the Open/Closed Principle (OCP) state?",
                    Options = new List<string> { "Files must be closed after writing", "Software entities should be open for extension, but closed for modification", "Classes must have public fields", "Methods should never return null" },
                    CorrectAnswerIndex = 1,
                    Explanation = "OCP allows adding new behavior via inheritance or interfaces without altering existing tested code."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch17_f1",
                    Front = "What is the Strategy Pattern?",
                    Back = "A behavioral design pattern that defines a family of interchangeable algorithms behind a common interface, letting clients swap algorithms dynamically.",
                    Category = "Design Patterns"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch17_c1",
                    Title = "Implement Strategy Pattern",
                    Description = "Arrange Strategy interface and client implementation.",
                    TargetSnippet = "public interface IDiscountStrategy { decimal Apply(decimal price); }\npublic class VipDiscount : IDiscountStrategy { public decimal Apply(decimal p) => p * 0.8m; }\nIDiscountStrategy strategy = new VipDiscount();\nConsole.WriteLine(strategy.Apply(100m));",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "public interface IDiscountStrategy { decimal Apply(decimal price); }", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "public class VipDiscount : IDiscountStrategy { public decimal Apply(decimal p) => p * 0.8m; }", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "IDiscountStrategy strategy = new VipDiscount();", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "Console.WriteLine(strategy.Apply(100m));", CorrectOrder = 4 }
                    },
                    Hint = "Define strategy interface -> implement concrete strategy -> instantiate -> apply."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch17",
                Title = "TS Chapter 17: SOLID & Patterns Cheatsheet",
                Summary = "SOLID principles and GoF design patterns.",
                KeyConcepts = new List<string>
                {
                    "Single Responsibility: One reason to change per class.",
                    "Dependency Inversion: Depend on abstractions, not concretions.",
                    "Factory pattern: Centralized object creation logic."
                },
                CodeSnippets = new List<string>
                {
                    "public interface IStrategy { void Execute(); }"
                }
            }
        });

        // Module: TS 18: Clean Architecture & Solution Design
        modules.Add(new CourseModule
        {
            Id = "ts_ch18",
            Title = "TS 18: Clean Architecture & Solution Design",
            Description = "Uncle Bob's Clean Architecture, Hexagonal / Onion, Vertical Slice Architecture, CQRS, and C4 Mermaid system modeling.",
            Icon = "Compass",
            Category = "Architecture & Patterns",
            EstimatedMinutes = 55,
            Order = 33,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch18_less1",
                    ModuleId = "ts_ch18",
                    Title = "Clean Architecture, Vertical Slices & CQRS",
                    Summary = "Structure enterprise solutions with Clean Architecture layers (Domain, Application, Infrastructure, Presentation), contrast with Vertical Slices, and implement CQRS.",
                    Order = 1,
                    BeginnerAnalogy = "Clean Architecture is like an ancient fortress: the King and Queen (Domain Entities) live at the deepest innermost sanctuary, protected by layers of guards (Application), and completely isolated from outside weather (Databases & Web APIs)!",
                    MemoryTrick = "D-A-I-P: Domain (Entities/Rules) -> Application (Use Cases/CQRS) -> Infrastructure (EF Core/APIs) -> Presentation (UI/Web). Dependencies only point INWARD.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"300\" cy=\"90\" r=\"80\" fill=\"#f8fafc\" stroke=\"#111827\" stroke-width=\"2\"/><circle cx=\"300\" cy=\"90\" r=\"55\" fill=\"#e2e8f0\" stroke=\"#111827\" stroke-width=\"2\"/><circle cx=\"300\" cy=\"90\" r=\"30\" fill=\"#cbd5e1\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"278\" y=\"94\" font-family=\"monospace\" font-size=\"9\" font-weight=\"bold\">Domain</text><text x=\"265\" y=\"55\" font-family=\"monospace\" font-size=\"9\">Application</text><text x=\"255\" y=\"25\" font-family=\"monospace\" font-size=\"9\">Infrastructure / Web</text></svg>",
                    StarterCode = "// TS Chapter 18: Clean Architecture Domain & Use Case\n// 1. Domain Layer: Enterprise Business Rules (Zero external dependencies)\npublic class Customer(string id, string name)\n{\n    public string Id { get; } = id;\n    public string Name { get; private set; } = name;\n    public bool IsActive { get; set; } = true;\n}\n\n// 2. Application Layer: Use Case (CQRS Command Handler)\npublic record ActivateCustomerCommand(string CustomerId);\n\npublic class ActivateCustomerHandler\n{\n    public void Handle(ActivateCustomerCommand cmd, Customer customer)\n    {\n        customer.IsActive = true;\n        Console.WriteLine($\"Customer {customer.Name} ({cmd.CustomerId}) activated.\");\n    }\n}\n\nvar c = new Customer(\"C01\", \"Alex Rivera\");\nvar handler = new ActivateCustomerHandler();\nhandler.Handle(new ActivateCustomerCommand(c.Id), c);\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. The Dependency Rule: Source code dependencies must strictly point inward toward the Domain.",
                        "2. CQRS (Command Query Responsibility Segregation) separates state-modifying Commands from read-only Queries.",
                        "3. Vertical Slice Architecture organizes code by business feature rather than technical layers."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch18_q1",
                    QuestionText = "In Uncle Bob's Clean Architecture, what external libraries may the Core Domain layer reference?",
                    Options = new List<string> { "Entity Framework Core and ASP.NET Core", "None; the Domain layer should be pure C# POCOs with zero external framework dependencies", "React and Vite", "SQL Server drivers" },
                    CorrectAnswerIndex = 1,
                    Explanation = "The Domain layer must be pure and independent of UI, databases, frameworks, or external packages."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch18_f1",
                    Front = "What is CQRS?",
                    Back = "Command Query Responsibility Segregation: separating operations that read data (Queries) from operations that mutate data (Commands).",
                    Category = "Architecture"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch18_c1",
                    Title = "Clean Architecture Dependency Ordering",
                    Description = "Order layers from outermost to innermost core.",
                    TargetSnippet = "// 1. Presentation (Web / UI)\n// 2. Infrastructure (EF Core / Redis / Mail)\n// 3. Application (Use Cases / CQRS Handlers)\n// 4. Domain Core (Entities & Business Rules)",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "// 1. Presentation (Web / UI)", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "// 2. Infrastructure (EF Core / Redis / Mail)", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "// 3. Application (Use Cases / CQRS Handlers)", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "// 4. Domain Core (Entities & Business Rules)", CorrectOrder = 4 }
                    },
                    Hint = "Presentation -> Infrastructure -> Application -> Domain Core."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch18",
                Title = "TS Chapter 18: Clean Architecture Cheatsheet",
                Summary = "Clean Architecture layers, CQRS, and Mermaid diagrams.",
                KeyConcepts = new List<string>
                {
                    "Inward dependency: Presentation -> Infrastructure -> Application -> Domain",
                    "CQRS: IRequest<TResponse> for MediatR queries/commands"
                },
                CodeSnippets = new List<string>
                {
                    "public record GetCustomerQuery(int Id) : IRequest<CustomerDto>;"
                }
            }
        });

        // Module 34: Ch 34: .NET Model Context Protocol (MCP) Server Integration
        modules.Add(new CourseModule
        {
            Id = "mcp_ch1",
            Title = "Ch 34: .NET Model Context Protocol (MCP) Server Integration",
            Description = "Build Model Context Protocol (MCP) servers in .NET 9 to expose enterprise tools, resources, and prompts to Claude, Cursor, and Copilot via JSON-RPC 2.0.",
            Icon = "Cpu",
            Category = "AI & Modern Integrations",
            EstimatedMinutes = 45,
            Order = 34,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "mcp_ch1_less1",
                    ModuleId = "mcp_ch1",
                    Title = "Model Context Protocol (MCP) Architecture & JSON-RPC 2.0",
                    Summary = "Understand how MCP standardizes the protocol between AI clients and local/remote developer tools, implement tools and resources in C#, and configure stdio transport.",
                    Order = 1,
                    BeginnerAnalogy = "MCP is like a universal USB-C cable for AI models: instead of every AI client writing custom plugins for every database or tool, MCP provides a standard plug-and-play protocol for tools, resources, and prompts.",
                    MemoryTrick = "T-R-P: Tools (executable actions), Resources (contextual data/files), Prompts (reusable prompt templates).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"150\" height=\"160\" rx=\"8\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"55\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"13\">AI Host / Client</text><text x=\"35\" y=\"85\" font-family=\"monospace\" font-size=\"11\">Claude Desktop</text><text x=\"35\" y=\"110\" font-family=\"monospace\" font-size=\"11\">Cursor IDE</text><text x=\"35\" y=\"135\" font-family=\"monospace\" font-size=\"11\">GitHub Copilot</text><line x1=\"170\" y1=\"100\" x2=\"240\" y2=\"100\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"175\" y=\"90\" font-family=\"monospace\" font-size=\"10\">JSON-RPC 2.0</text><rect x=\"240\" y=\"20\" width=\"340\" height=\"160\" rx=\"8\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"260\" y=\"55\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"13\">.NET 9 MCP Server (Stdio / SSE)</text><text x=\"260\" y=\"85\" font-family=\"monospace\" font-size=\"11\">[McpTool] QueryDatabase(sql)</text><text x=\"260\" y=\"110\" font-family=\"monospace\" font-size=\"11\">[McpResource] ReadMetrics(uri)</text><text x=\"260\" y=\"135\" font-family=\"monospace\" font-size=\"11\">[McpPrompt] AnalyzeCodeReview(diff)</text></svg>",
                    StarterCode = "// Module 34: .NET 9 MCP Server Tool Registration & Dispatch\nusing System;\nusing System.Text.Json;\n\n// Simulate an MCP Tool request received over stdio\nvar requestJson = \"\"\"{\n    \"jsonrpc\": \"2.0\",\n    \"id\": \"msg-101\",\n    \"method\": \"tools/call\",\n    \"params\": {\n        \"name\": \"calculate_tax\",\n        \"arguments\": { \"amount\": 150.00, \"rate\": 0.08 }\n    }\n}\"\"\";\n\nusing var doc = JsonDocument.Parse(requestJson);\nvar root = doc.RootElement;\nstring toolName = root.GetProperty(\"params\").GetProperty(\"name\").GetString()!;\nvar args = root.GetProperty(\"params\").GetProperty(\"arguments\");\ndecimal amount = args.GetProperty(\"amount\").GetDecimal();\ndecimal rate = args.GetProperty(\"rate\").GetDecimal();\n\nConsole.WriteLine($\"[MCP Server] Received tool call: {toolName}\");\ndecimal tax = amount * rate;\ndecimal total = amount + tax;\n\nvar response = new\n{\n    jsonrpc = \"2.0\",\n    id = root.GetProperty(\"id\").GetString(),\n    result = new\n    {\n        content = new[]\n        {\n            new { type = \"text\", text = $\"Amount: {amount:C2}, Tax: {tax:C2}, Total: {total:C2}\" }\n        }\n    }\n};\n\nConsole.WriteLine(\"[MCP Server] Responding:\");\nConsole.WriteLine(JsonSerializer.Serialize(response, new JsonSerializerOptions { WriteIndented = true }));\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. MCP Specification: Built on JSON-RPC 2.0 with standard primitives: tools (functions), resources (data/files), and prompts (reusable templates).",
                        "2. Transports: Stdio (standard in/out for local desktop clients like Claude and Cursor) and Server-Sent Events (SSE with HTTP POST for distributed setups).",
                        "3. Security: MCP tools execute with host user permissions; always validate input arguments, sandbox file paths, and enforce authentication."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "mcp_ch1_q1",
                    QuestionText = "Which transport mechanism does Claude Desktop and Cursor primarily use to communicate with local MCP servers?",
                    Options = new List<string> { "Standard I/O (stdio) via stdin/stdout streams", "Bluetooth Low Energy", "Raw UDP Broadcast", "FTP file polling" },
                    CorrectAnswerIndex = 0,
                    Explanation = "Local MCP clients launch the server process as a child and communicate bidirectionally using newline-delimited JSON-RPC messages over standard input and output streams."
                },
                new QuizQuestion
                {
                    Id = "mcp_ch1_q2",
                    QuestionText = "In the Model Context Protocol specification, what is the key difference between a Resource and a Tool?",
                    Options = new List<string>
                    {
                        "Resources and Tools are completely identical in every way",
                        "A Resource provides read-only contextual data identified by a URI, whereas a Tool allows the AI model to execute side-effecting operations with arguments",
                        "Resources can only be written in Python, while Tools are written in C#",
                        "Tools only execute inside a browser web worker"
                    },
                    CorrectAnswerIndex = 1,
                    Explanation = "Resources act like GET requests (read-only documents, logs, schema definitions), while Tools are executable functions that take parameters and can perform actions."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "mcp_ch1_f1",
                    Front = "What is the Model Context Protocol (MCP)?",
                    Back = "An open standard created by Anthropic that allows AI applications (Claude, Cursor, Copilot) to securely connect to data sources, local development tools, and custom business logic via JSON-RPC 2.0.",
                    Category = "AI Protocols"
                },
                new Flashcard
                {
                    Id = "mcp_ch1_f2",
                    Front = "Why must MCP servers write diagnostic logs to stderr instead of stdout?",
                    Back = "Because stdout is reserved exclusively for structured JSON-RPC protocol messages. Writing non-JSON text to stdout will corrupt the transport stream and cause the client parser to fail.",
                    Category = "MCP Best Practices"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "mcp_ch1_c1",
                    Title = "Construct an MCP JSON-RPC Response",
                    Description = "Arrange the JSON response keys to formulate a compliant MCP tool result.",
                    TargetSnippet = "// 1. Protocol version\n\"jsonrpc\": \"2.0\",\n// 2. Correlation identifier\n\"id\": requestId,\n// 3. Response payload container\n\"result\": new { content = new[] { new { type = \"text\", text = output } } }",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "// 1. Protocol version\n\"jsonrpc\": \"2.0\",", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "// 2. Correlation identifier\n\"id\": requestId,", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "// 3. Response payload container\n\"result\": new { content = new[] { new { type = \"text\", text = output } } }", CorrectOrder = 3 }
                    },
                    Hint = "Protocol version first, then ID, then result payload container."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "mcp_ch1",
                Title = "Ch 34: .NET MCP Server Cheatsheet",
                Summary = "Architecture, JSON-RPC 2.0 specifications, and tool registration for .NET MCP servers.",
                KeyConcepts = new List<string>
                {
                    "MCP Primitives: Tools (callable actions), Resources (read-only URIs), Prompts (templates)",
                    "Stdio Transport: stdin/stdout for messages, stderr for logging",
                    "JsonSerializerOptions: CamelCase naming policy for JSON-RPC compliance"
                },
                CodeSnippets = new List<string>
                {
                    "// Logging safe from stdio corruption:\nConsole.Error.WriteLine(\"[Debug] Server initializing...\");"
                }
            }
        });

        // Module 35: Ch 35: Generative AI & ML with .NET 9
        modules.Add(new CourseModule
        {
            Id = "ai_ml_ch1",
            Title = "Ch 35: Generative AI & ML with .NET 9",
            Description = "Build intelligent applications using Microsoft.Extensions.AI, IChatClient, local models via Ollama, Semantic Kernel, and Retrieval Augmented Generation (RAG) in .NET 9.",
            Icon = "Brain",
            Category = "AI & Modern Integrations",
            EstimatedMinutes = 50,
            Order = 35,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ai_ml_ch1_less1",
                    ModuleId = "ai_ml_ch1",
                    Title = "Microsoft.Extensions.AI, IChatClient & Local Ollama Streaming",
                    Summary = "Master the unified Microsoft.Extensions.AI abstractions introduced in .NET 9, stream completions with IChatClient, use local Ollama models, and build RAG pipelines.",
                    Order = 1,
                    BeginnerAnalogy = "Microsoft.Extensions.AI is like ADO.NET or ILogger for AI: instead of locking your code to OpenAI or Anthropic SDKs, you write against IChatClient and can swap between local Ollama, Azure OpenAI, or Claude with a single line of DI config!",
                    MemoryTrick = "C-E-R: ChatClient (streaming/functions), Embeddings (vector representations), RAG (context retrieval).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"160\" height=\"160\" rx=\"8\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"55\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"12\">.NET 9 Application</text><text x=\"35\" y=\"90\" font-family=\"monospace\" font-size=\"11\">IChatClient</text><text x=\"35\" y=\"120\" font-family=\"monospace\" font-size=\"11\">IEmbeddingGenerator</text><text x=\"35\" y=\"150\" font-family=\"monospace\" font-size=\"11\">Semantic Kernel</text><line x1=\"180\" y1=\"100\" x2=\"250\" y2=\"100\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"190\" y=\"90\" font-family=\"monospace\" font-size=\"10\">Unified API</text><rect x=\"250\" y=\"20\" width=\"330\" height=\"160\" rx=\"8\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"270\" y=\"55\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"12\">Model Providers</text><text x=\"270\" y=\"85\" font-family=\"monospace\" font-size=\"11\">* Local Ollama (llama3.2 / phi3)</text><text x=\"270\" y=\"110\" font-family=\"monospace\" font-size=\"11\">* Azure OpenAI / Copilot</text><text x=\"270\" y=\"135\" font-family=\"monospace\" font-size=\"11\">* Vector DB: Qdrant / PgVector (RAG)</text></svg>",
                    StarterCode = "// Module 35: Microsoft.Extensions.AI Mock IChatClient Pipeline\nusing System;\nusing System.Collections.Generic;\nusing System.Threading.Tasks;\n\n// Simulate IChatClient prompt processing and streaming in .NET 9\npublic record ChatMessage(string Role, string Content);\n\npublic interface ISimulatedChatClient\n{\n    IAsyncEnumerable<string> CompleteStreamingAsync(string prompt);\n}\n\npublic class LocalOllamaClient : ISimulatedChatClient\n{\n    public async IAsyncEnumerable<string> CompleteStreamingAsync(string prompt)\n    {\n        string[] tokens = [\"[Local \", \"Ollama] \", \"Analyzed \", \"prompt: \", $\"'{prompt}'. \", \"Result: \", \".NET 9 \", \"AI \", \"integration \", \"ready!\"];\n        foreach (var token in tokens)\n        {\n            await Task.Delay(25); // Simulate model token generation\n            yield return token;\n        }\n    }\n}\n\nISimulatedChatClient client = new LocalOllamaClient();\nConsole.WriteLine(\"=== Streaming Response from .NET 9 IChatClient ===\");\nawait foreach (var token in client.CompleteStreamingAsync(\"Explain C# 13 params collections\"))\n{\n    Console.Write(token);\n}\nConsole.WriteLine(\"\n\n[Done] Successfully processed streaming tokens.\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Microsoft.Extensions.AI: Standard .NET 9 package providing IChatClient, IEmbeddingGenerator, and middleware pipelines.",
                        "2. Middleware Pipeline: Chain caching, rate-limiting, OpenTelemetry telemetry, and function calling decorators seamlessly.",
                        "3. RAG Architecture: Convert user documents into embeddings with IEmbeddingGenerator, store in a vector database, and retrieve relevant chunks before calling IChatClient."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ai_ml_ch1_q1",
                    QuestionText = "What is the primary architectural benefit of using Microsoft.Extensions.AI's IChatClient interface in .NET 9?",
                    Options = new List<string>
                    {
                        "It eliminates the need for an internet connection or CPU",
                        "It provides a vendor-agnostic abstraction that lets applications switch between OpenAI, Ollama, Anthropic, or Azure with zero code changes",
                        "It automatically rewrites SQL queries into C# code",
                        "It doubles the clock speed of your GPU"
                    },
                    CorrectAnswerIndex = 1,
                    Explanation = "IChatClient decouples your business logic from any specific AI provider SDK, allowing middleware chaining (caching, logging) and easy provider swapping."
                },
                new QuizQuestion
                {
                    Id = "ai_ml_ch1_q2",
                    QuestionText = "In Retrieval-Augmented Generation (RAG), what is the role of an embedding generator?",
                    Options = new List<string>
                    {
                        "To compile C# code into native assembly",
                        "To convert text chunks into high-dimensional numerical vectors that capture semantic meaning for similarity search",
                        "To encrypt user passwords in the database",
                        "To generate HTML stylesheets for the browser"
                    },
                    CorrectAnswerIndex = 1,
                    Explanation = "Embeddings convert text into dense vectors of floating-point numbers where semantically related concepts are close together in vector space."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ai_ml_ch1_f1",
                    Front = "What is Microsoft.Extensions.AI?",
                    Back = "The official unified .NET library providing core abstractions (IChatClient, IEmbeddingGenerator) and middleware for integrating generative AI and ML into .NET applications.",
                    Category = "AI & ML"
                },
                new Flashcard
                {
                    Id = "ai_ml_ch1_f2",
                    Front = "How does local LLM execution with Ollama benefit enterprise .NET apps?",
                    Back = "Ensures zero data egress for sensitive internal data, zero API cost per token, and offline reliability by running models like Llama 3 or Phi-3 locally on developer/server hardware.",
                    Category = "Local AI"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ai_ml_ch1_c1",
                    Title = "Configure the IChatClient Middleware Pipeline",
                    Description = "Order the middleware components in the builder pipeline.",
                    TargetSnippet = "// 1. Base provider client\nIChatClient client = new OllamaChatClient(endpoint, \"llama3.2\");\n// 2. Wrap with distributed caching\nclient = new DistributedCachingChatClient(client, cache);\n// 3. Wrap with OpenTelemetry logging\nclient = new OpenTelemetryChatClient(client);",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "// 1. Base provider client\nIChatClient client = new OllamaChatClient(endpoint, \"llama3.2\");", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "// 2. Wrap with distributed caching\nclient = new DistributedCachingChatClient(client, cache);", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "// 3. Wrap with OpenTelemetry logging\nclient = new OpenTelemetryChatClient(client);", CorrectOrder = 3 }
                    },
                    Hint = "Base provider first, then caching wrapper, then telemetry wrapper."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ai_ml_ch1",
                Title = "Ch 35: Generative AI & ML in .NET 9 Cheatsheet",
                Summary = "Microsoft.Extensions.AI, IChatClient streaming, Ollama setup, and RAG architectures.",
                KeyConcepts = new List<string>
                {
                    "IChatClient: Core interface for CompleteAsync and CompleteStreamingAsync",
                    "IEmbeddingGenerator: Core interface for vectorizing queries and documents",
                    "Middleware pipeline: Decorator pattern for caching, retries, and OpenTelemetry logging"
                },
                CodeSnippets = new List<string>
                {
                    "// Streaming response pattern:\nawait foreach (var update in chatClient.CompleteStreamingAsync(prompt))\n    Console.Write(update.Text);"
                }
            }
        });

        // Module 36: Ch 36: Cloud DevOps & Step-by-Step Azure Deployment
        modules.Add(new CourseModule
        {
            Id = "azure_cloud_ch1",
            Title = "Ch 36: Cloud DevOps & Step-by-Step Azure Deployment",
            Description = "Containerize .NET 9 microservices with multi-stage Dockerfiles, deploy to Azure Container Apps, automate with GitHub Actions CI/CD, and configure Bicep IaC with Managed Identity.",
            Icon = "Cloud",
            Category = "Cloud & DevOps",
            EstimatedMinutes = 55,
            Order = 36,
            Difficulty = "Advanced",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "azure_cloud_ch1_less1",
                    ModuleId = "azure_cloud_ch1",
                    Title = "Multi-Stage Dockerfile, Azure Container Apps & GitHub Actions CI/CD",
                    Summary = "Step-by-step production cloud deployment: write hardened multi-stage Docker builds, provision Azure Container Apps with Bicep, use Managed Identity instead of passwords, and automate deployment via GitHub Actions.",
                    Order = 1,
                    BeginnerAnalogy = "Deploying to the cloud is like shipping a modular home: a multi-stage Dockerfile packs only what's necessary to live in without construction debris, while Azure Container Apps manages electricity, water, and auto-scaling neighbors automatically.",
                    MemoryTrick = "B-D-A-M: Build (multi-stage Docker), Deploy (Azure Container Apps), Automate (GitHub Actions), Manage (Managed Identity).",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"160\" height=\"160\" rx=\"8\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"35\" y=\"55\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"12\">Developer Machine</text><text x=\"35\" y=\"90\" font-family=\"monospace\" font-size=\"11\">git push origin main</text><text x=\"35\" y=\"120\" font-family=\"monospace\" font-size=\"11\">Multi-stage Dockerfile</text><line x1=\"180\" y1=\"100\" x2=\"240\" y2=\"100\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"185\" y=\"90\" font-family=\"monospace\" font-size=\"10\">CI Trigger</text><rect x=\"240\" y=\"20\" width=\"150\" height=\"160\" rx=\"8\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"255\" y=\"55\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"12\">GitHub Actions</text><text x=\"255\" y=\"85\" font-family=\"monospace\" font-size=\"11\">1. dotnet test</text><text x=\"255\" y=\"110\" font-family=\"monospace\" font-size=\"11\">2. docker build</text><text x=\"255\" y=\"135\" font-family=\"monospace\" font-size=\"11\">3. push to ACR</text><line x1=\"390\" y1=\"100\" x2=\"440\" y2=\"100\" stroke=\"#111827\" stroke-width=\"2\"/><rect x=\"440\" y=\"20\" width=\"140\" height=\"160\" rx=\"8\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"450\" y=\"55\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"12\">Azure Cloud</text><text x=\"450\" y=\"85\" font-family=\"monospace\" font-size=\"10\">Container Apps</text><text x=\"450\" y=\"110\" font-family=\"monospace\" font-size=\"10\">Managed Identity</text><text x=\"450\" y=\"135\" font-family=\"monospace\" font-size=\"10\">Azure SQL / KeyVault</text></svg>",
                    StarterCode = "// Module 36: Cloud Health Checks & Cloud Configuration Diagnostic\nusing System;\nusing System.Collections.Generic;\n\nConsole.WriteLine(\"=== Cloud Environment & Deployment Diagnostics ===\");\n\n// Simulate cloud container environment variables\nvar envConfig = new Dictionary<string, string>\n{\n    [\"ASPNETCORE_ENVIRONMENT\"] = \"Production\",\n    [\"DOTNET_RUNNING_IN_CONTAINER\"] = \"true\",\n    [\"AZURE_CLIENT_ID\"] = \"managed-identity-guid-001\",\n    [\"CONTAINER_APP_NAME\"] = \"dotnet-lms-api\",\n    [\"CONTAINER_APP_REVISION\"] = \"dotnet-lms-api--rev1\"\n};\n\nforeach (var (key, val) in envConfig)\n{\n    Console.WriteLine($\"[{key}] = {val}\");\n}\n\n// Simulate zero-secret Managed Identity token acquisition\nConsole.WriteLine(\"\n[Security] Requesting Azure Managed Identity Token...\");\nstring simulatedToken = \"Bearer eyJhbGciOi...[MSI-Authenticated-Token]\";\nConsole.WriteLine($\"[Security] Acquired Token via Managed Identity: {simulatedToken[..25]}...\");\nConsole.WriteLine(\"[Status] Container healthy. Ready to receive traffic on port 8080.\");\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Multi-Stage Dockerfile: Build in mcr.microsoft.com/dotnet/sdk:9.0; copy compiled binaries into lightweight mcr.microsoft.com/dotnet/aspnet:9.0-chiseled (distroless, non-root user).",
                        "2. Azure Container Apps (ACA): Serverless Kubernetes environment supporting HTTP scaling, KEDA event-driven auto-scaling down to zero, and built-in Dapr.",
                        "3. Zero Secrets via Managed Identity: Instead of connection strings with passwords in appsettings.json, use Azure.Identity DefaultAzureCredential() with Azure RBAC roles.",
                        "4. Automated GitHub Actions: On push to main, build binaries, run unit tests, build Docker image, push to Azure Container Registry (ACR), and trigger ACA rolling revision update."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "azure_cloud_ch1_q1",
                    QuestionText = "Why are chiseled (distroless) Ubuntu containers recommended for production .NET 9 microservices?",
                    Options = new List<string>
                    {
                        "They include a full GUI desktop inside the container",
                        "They strip out all package managers (apt), shells (bash/sh), and unnecessary utilities, radically reducing CVE attack surface and image size to ~50MB",
                        "They allow running Windows 95 applications on Linux",
                        "They bypass all networking firewalls"
                    },
                    CorrectAnswerIndex = 1,
                    Explanation = "Chiseled images contain only the .NET runtime and minimal OS dependencies without package managers or shell interpreters, preventing malicious script execution."
                },
                new QuizQuestion
                {
                    Id = "azure_cloud_ch1_q2",
                    QuestionText = "What is the primary advantage of Azure Managed Identity over storing connection strings in GitHub Secrets or Azure Key Vault?",
                    Options = new List<string>
                    {
                        "It eliminates credentials entirely: Azure automatically handles token issuance and rotation between services with zero stored secrets",
                        "It makes database queries run 10x faster",
                        "It makes the database accessible to anyone on the internet without authorization",
                        "It requires printing secrets onto paper receipts"
                    },
                    CorrectAnswerIndex = 0,
                    Explanation = "Managed Identity provides Microsoft Entra tokens automatically to Azure resources with no passwords or connection strings to leak, rotate, or commit."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "azure_cloud_ch1_f1",
                    Front = "What is Azure Container Apps (ACA)?",
                    Back = "A fully managed serverless container service built on Kubernetes, Envoy, and KEDA that lets you deploy microservices with auto-scaling down to zero without managing k8s cluster infrastructure.",
                    Category = "Cloud Architecture"
                },
                new Flashcard
                {
                    Id = "azure_cloud_ch1_f2",
                    Front = "What is DefaultAzureCredential in Azure.Identity?",
                    Back = "A credential chain that seamlessly uses Environment variables, Workload/Managed Identity in production, and developer CLI logins (Azure CLI, VS Code) in local development without changing code.",
                    Category = "Cloud Security"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "azure_cloud_ch1_c1",
                    Title = "Sequence Multi-Stage Dockerfile Stages",
                    Description = "Order the Dockerfile instructions from build to final runtime container.",
                    TargetSnippet = "// 1. SDK build stage\nFROM mcr.microsoft.com/dotnet/sdk:9.0 AS build\n// 2. Publish optimized binaries\nRUN dotnet publish -c Release -o /app/publish\n// 3. Minimal runtime stage\nFROM mcr.microsoft.com/dotnet/aspnet:9.0-chiseled AS final\n// 4. Copy published output\nCOPY --from=build /app/publish .\nENTRYPOINT [\"dotnet\", \"DotnetLearnPortal.Api.dll\"]",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "// 1. SDK build stage\nFROM mcr.microsoft.com/dotnet/sdk:9.0 AS build", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "// 2. Publish optimized binaries\nRUN dotnet publish -c Release -o /app/publish", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "// 3. Minimal runtime stage\nFROM mcr.microsoft.com/dotnet/aspnet:9.0-chiseled AS final", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "// 4. Copy published output\nCOPY --from=build /app/publish .\nENTRYPOINT [\"dotnet\", \"DotnetLearnPortal.Api.dll\"]", CorrectOrder = 4 }
                    },
                    Hint = "SDK stage -> dotnet publish -> Minimal runtime stage -> Copy publish -> ENTRYPOINT."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "azure_cloud_ch1",
                Title = "Ch 36: Cloud DevOps & Azure Deployment Cheatsheet",
                Summary = "Multi-stage Dockerfile patterns, Azure Container Apps, GitHub Actions, and Managed Identity.",
                KeyConcepts = new List<string>
                {
                    "Chiseled containers: Non-root, distroless images without shell or package managers",
                    "Azure Container Apps: Serverless microservices with KEDA scaling and Envoy ingress",
                    "DefaultAzureCredential: Passwordless Entra ID authentication for cloud resources"
                },
                CodeSnippets = new List<string>
                {
                    "// Azure CLI Container Apps deployment:\naz containerapp up --name lms-api --ingress external --target-port 8080 --source ."
                }
            }
        });

        // Module: TS 19: Career, Teamwork & 60 Interview Q&As
        modules.Add(new CourseModule
        {
            Id = "ts_ch19",
            Title = "TS 19: Career, Teamwork & 60 Interview Q&As",
            Description = "Working in agile development teams, code review etiquette, high-impact resume crafting, and 60 essential C#/.NET technical interview questions.",
            Icon = "Briefcase",
            Category = "Career & Interview",
            EstimatedMinutes = 60,
            Order = 37,
            Difficulty = "Intermediate",
            Lessons = new List<Lesson>
            {
                new Lesson
                {
                    Id = "ts_ch19_less1",
                    ModuleId = "ts_ch19",
                    Title = "Team Engineering, Code Reviews & 60 Technical Interview Q&As",
                    Summary = "Master professional team workflows (Agile, Scrum, Pull Request etiquette), polish your resume, and drill 60 real-world C# and .NET technical interview questions.",
                    Order = 1,
                    BeginnerAnalogy = "A technical interview is like a collaborative jam session: the interviewer isn't just listening for perfect pitch, but watching how you listen, communicate, and solve musical problems together!",
                    MemoryTrick = "S-T-A-R: Situation, Task, Action, Result for behavioral and architectural interview questions.",
                    BlackAndWhiteDiagramSvg = "<svg viewBox=\"0 0 600 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"560\" height=\"140\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><text x=\"40\" y=\"45\" font-family=\"monospace\" font-weight=\"bold\">60 Top .NET Interview Focus Areas</text><text x=\"40\" y=\"75\" font-family=\"monospace\" font-size=\"11\">1. Language:   Value vs Ref types, Async state machine, Spans, Records</text><text x=\"40\" y=\"100\" font-family=\"monospace\" font-size=\"11\">2. Runtime:    GC Generations, LOH, Stack/Heap, ThreadPool</text><text x=\"40\" y=\"125\" font-family=\"monospace\" font-size=\"11\">3. System:     DI Lifetimes, Clean Architecture, Docker &amp; Aspire</text></svg>",
                    StarterCode = "// TS Chapter 19: Top Interview Questions Diagnostic\nvar interviewQA = new[]\n{\n    new { Q = \"What is the difference between Value and Reference types?\", A = \"Value types live on Stack (unless boxed/field) with direct values; Reference types live on Managed Heap with pointer on Stack.\" },\n    new { Q = \"What are the 3 GC Generations?\", A = \"Gen 0 (new short-lived), Gen 1 (survival buffer), Gen 2 (long-lived objects like singletons).\" },\n    new { Q = \"Why use IHttpClientFactory?\", A = \"Pools HttpMessageHandler instances to prevent socket exhaustion while respecting DNS TTL updates.\" }\n};\n\nConsole.WriteLine(\"=== Top .NET 10 Technical Interview Questions ===\");\nforeach (var (idx, item) in interviewQA.Index())\n{\n    Console.WriteLine($\"\n[Q{idx + 1}] {item.Q}\");\n    Console.WriteLine($\"[Answer]: {item.A}\");\n}\n",
                    ExplanationSteps = new List<string>
                    {
                        "1. Active participation in Agile standups, sprint planning, and constructive PR reviews.",
                        "2. Clear explanation of fundamentals: Stack vs Heap, GC generations, async state machines.",
                        "3. Practical architectural demonstrations using SOLID principles and Clean Architecture."
                    }
                }
            },
            Quizzes = new List<QuizQuestion>
            {
                new QuizQuestion
                {
                    Id = "ts_ch19_q1",
                    QuestionText = "When answering interview questions about past projects, which structured technique is recommended?",
                    Options = new List<string> { "Guessing without explaining", "The STAR method: Situation, Task, Action, and Result", "Reciting the C# grammar specification verbatim", "Refusing to discuss mistakes" },
                    CorrectAnswerIndex = 1,
                    Explanation = "The STAR method provides a clear, concise, and structured narrative demonstrating your concrete contributions and measurable results."
                }
            },
            Flashcards = new List<Flashcard>
            {
                new Flashcard
                {
                    Id = "ts_ch19_f1",
                    Front = "How do you explain the difference between Task.Run and async/await in an interview?",
                    Back = "Task.Run queues CPU-bound work onto a background threadpool thread; async/await handles I/O-bound asynchronous operations without consuming any thread while waiting.",
                    Category = "Interview"
                }
            },
            DragDropChallenges = new List<DragDropChallenge>
            {
                new DragDropChallenge
                {
                    Id = "ts_ch19_c1",
                    Title = "Structure the STAR Response Method",
                    Description = "Arrange the STAR technique steps in order.",
                    TargetSnippet = "// 1. Situation: Describe the context and challenge.\n// 2. Task: Explain your specific responsibility.\n// 3. Action: Detail the engineering steps you took.\n// 4. Result: Share measurable outcomes and impact.",
                    AvailableBlocks = new List<CodeBlockItem>
                    {
                        new CodeBlockItem { Id = "b1", Content = "// 1. Situation: Describe the context and challenge.", CorrectOrder = 1 },
                        new CodeBlockItem { Id = "b2", Content = "// 2. Task: Explain your specific responsibility.", CorrectOrder = 2 },
                        new CodeBlockItem { Id = "b3", Content = "// 3. Action: Detail the engineering steps you took.", CorrectOrder = 3 },
                        new CodeBlockItem { Id = "b4", Content = "// 4. Result: Share measurable outcomes and impact.", CorrectOrder = 4 }
                    },
                    Hint = "Situation -> Task -> Action -> Result."
                }
            },
            Cheatsheet = new PrintableCheatsheet
            {
                ModuleId = "ts_ch19",
                Title = "TS Chapter 19: Career & Interview Cheatsheet",
                Summary = "60 technical interview questions and agile best practices.",
                KeyConcepts = new List<string>
                {
                    "STAR Method: Situation, Task, Action, Result",
                    "Key topics: Memory/GC, Async internals, DI lifetimes, EF Core optimization",
                    "PR etiquette: Small commits, descriptive PR descriptions, polite comments"
                },
                CodeSnippets = new List<string>
                {
                    "// Always demonstrate clean, tested, and secure code patterns in live interviews"
                }
            }
        });

        return modules;
    }
}
