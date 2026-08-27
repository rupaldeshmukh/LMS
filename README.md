# .NET LearnLab: Interactive C# & .NET Learning Portal for Students

An interactive virtual classroom and coding lab for students learning **C# and .NET**. The platform combines structured, beginner-friendly pedagogy with real-time **Behind-the-Scenes** transparency into memory allocation, compiler stages, Garbage Collection, and CLR execution.

---

## 🌟 Key Features

### 1. Split-Screen Learning Lab
- **Left Side (Learning Area)**:
  - **8 Curriculum Modules**: C# Foundations, Stack vs Heap Memory, Control Flow & Pattern Matching, OOP & Records, Garbage Collection & Generations, Collections & LINQ Internals, Async/Await Concurrency, and .NET Runtime Architecture (Roslyn, CIL & RyuJIT).
  - **Everyday Analogies**: Relatable mental models (Stack = Lunchbox tray, Heap = Storage warehouse, JIT = Speed-reading translator, GC = Cleaning robot).
  - **Memory Tricks & Mnemonics**: Quick retention aids (e.g. `N-C-M-S`, `V-S-R-H`, `A-W-A-I-T`).
  - **Printer-Friendly Study Materials**: High-contrast, black-and-white vector schematics and printable study sheets (`window.print()`).
  - **Interactive Quizzes**: Multiple-choice, code output prediction, and instant rationale explanations.
  - **3D Flashcards Deck**: Flip cards with spaced repetition mastery tracking.
  - **Drag-and-Drop Code Assembly Puzzles**: Hands-on code ordering challenges with live syntax verification.

### 2. Behind-the-Scenes Runtime Transparency
- **Interactive In-Browser C# Editor**: Powered by Monaco Editor with syntax highlighting, IntelliSense, error hints, preset snippets, and keyboard shortcuts (`Ctrl+Enter` to run).
- **Memory Allocation Visualizer**: Real-time rendering of **The Stack** (local variables, frame pointer, value types) and **The Managed Heap** (allocated objects, MethodTable pointers, reference pointers) with interactive link arrows.
- **Compiler Pipeline Stepper**:
  1. *Lexical Analysis* (Tokens view)
  2. *Roslyn Syntax Parsing* (Interactive AST tree explorer)
  3. *Semantic Analysis & Type Binding*
  4. *CIL / MSIL Bytecode Disassembly* (ECMA-335 opcodes with analogies)
  5. *RyuJIT Machine Compilation* (Tier 0 / Tier 1 compilation to x64/ARM64)
- **Garbage Collection (GC) Simulator**: Visualizes Generations 0, 1, and 2, GC Roots, and allows triggering simulated Mark-Sweep-Compact sweeps with generation promotions.
- **Execution Flow Debugger**: Step forward through code execution, watching variables update line-by-line.
- **Simple View vs Advanced View Toggle**:
  - *Simple View*: Child- and beginner-friendly visual metaphors.
  - *Advanced View*: Hardware and CLR reality (`0x00A1F0`, MethodTables, SyncBlock, RSP registers).

### 3. Gamification, Personalization & Microsoft Auth
- **Microsoft Authentication**: Azure AD / Microsoft Identity (MSAL) integration ready.
- **Student Personas**: Instant switching between "Alex (Beginner)", "Jordan (Intermediate)", "Taylor (CLR Architect)", and "Guest".
- **Gamification Suite**: XP points, daily streak counters, 12 achievement badges, student milestone radar, and classroom leaderboards.

---

## 🚀 Quick 1-Click Launch (Runs Both Backend & Frontend)

You can launch both the ASP.NET Core backend and the React frontend simultaneously with any of the following methods from the project root:

### Option A: PowerShell (Recommended on Windows)
```powershell
.\start.ps1
```

### Option B: Windows Explorer Batch File
Double-click [`start.bat`](file:///c:/Users/rupal/OneDrive/Desktop/LMS/start.bat) from File Explorer or run in CMD:
```cmd
start.bat
```

### Option C: npm
```bash
npm start
```

### Option D: Linux / macOS / Git Bash
```bash
chmod +x start.sh
./start.sh
```

---

## 🛠️ Manual Step-by-Step Start (Optional)

---

### Step 3: Run Backend Tests

```bash
dotnet test backend/DotnetLearnPortal.Tests/DotnetLearnPortal.Tests.csproj
```

---

## 🏛️ Project Architecture

```
LMS/
├── backend/
│   ├── DotnetLearnPortal.Api/
│   │   ├── Controllers/
│   │   │   ├── CodeExecutionController.cs    # Roslyn compilation & AST/IL inspection
│   │   │   ├── CurriculumController.cs         # Modules, lessons, quizzes, flashcards
│   │   │   ├── UserController.cs               # Student profiles, bookmarks, badges, XP
│   │   │   ├── LeaderboardController.cs        # Classroom rankings
│   │   │   └── AuthController.cs               # Microsoft Identity (MSAL)
│   │   ├── Models/
│   │   │   ├── CodeExecutionModels.cs          # AST, IL, Memory simulation DTOs
│   │   │   ├── CurriculumModels.cs             # Curriculum & quiz models
│   │   │   └── UserModels.cs                   # Gamification & profile models
│   │   └── Services/
│   │       ├── RoslynCompilerService.cs        # Roslyn AST, CIL bytecode & type binder
│   │       ├── CodeExecutionService.cs         # Sandboxed in-memory runner with timeout
│   │       ├── CurriculumService.cs            # 8 curated educational modules
│   │       └── UserService.cs                  # Progress, XP, streaks & badges
│   └── DotnetLearnPortal.Tests/                # Automated xUnit test suite
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/                         # Header, Resizable SplitView, Sidebar
│   │   │   ├── learning/                       # LessonViewer, Quiz, Flashcards, DragDrop, Print
│   │   │   ├── visualizer/                     # Memory, Compiler, GC, Debugger, MetaphorToggle
│   │   │   ├── editor/                         # Monaco C# Editor, ConsoleOutput, Snippets
│   │   │   ├── gamification/                   # Dashboard, Badges, Leaderboard
│   │   │   └── auth/                           # MicrosoftAuthModal
│   │   ├── services/                           # API client & offline simulator
│   │   └── data/                               # Curriculum dataset
│   └── package.json
└── README.md
```
