import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  Play,
  RotateCcw,
  Sparkles,
  Code2,
  Settings,
  ChevronDown,
  Terminal
} from 'lucide-react';

import { ThemeMode } from '../../types';

interface CodeEditorProps {
  code: string;
  onChange: (value: string) => void;
  onRunCode: () => void;
  onResetCode: () => void;
  isRunning: boolean;
  activeSnippetName?: string;
  themeMode?: ThemeMode;
  onSelectSnippet: (snippetCode: string, name: string) => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  onChange,
  onRunCode,
  onResetCode,
  isRunning,
  activeSnippetName = "Custom Playground",
  themeMode = 'slate',
  onSelectSnippet
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const snippets = [
    {
      name: "1. Hello .NET & String Interpolation",
      code: `using System;\n\nclass Program\n{\n    static void Main()\n    {\n        string name = "Alex";\n        int streak = 5;\n        Console.WriteLine($"Hello, {name}! Current streak: {streak} days.");\n    }\n}`
    },
    {
      name: "2. Value Types vs Reference Types",
      code: `using System;\n\nclass Person\n{\n    public string Name { get; set; } = "Taylor";\n}\n\nclass Program\n{\n    static void Main()\n    {\n        // Value type (Stack copy)\n        int a = 10;\n        int b = a;\n        b = 20;\n        Console.WriteLine($"a: {a}, b: {b}");\n\n        // Reference type (Heap object pointer)\n        Person p1 = new Person();\n        Person p2 = p1;\n        p2.Name = "Jordan";\n        Console.WriteLine($"p1.Name: {p1.Name}");\n    }\n}`
    },
    {
      name: "3. Switch Expressions & Pattern Matching",
      code: `using System;\n\nclass Program\n{\n    static string DescribeScore(int score) => score switch\n    {\n        >= 90 => "Grade A+ (Distinction)",\n        >= 75 => "Grade B (Great job)",\n        >= 60 => "Grade C (Pass)",\n        _ => "Keep Practicing!"\n    };\n\n    static void Main()\n    {\n        Console.WriteLine(DescribeScore(94));\n        Console.WriteLine(DescribeScore(78));\n    }\n}`
    },
    {
      name: "4. Immutable Records & Structs",
      code: `using System;\n\npublic record Student(string Name, int Grade);\n\nclass Program\n{\n    static void Main()\n    {\n        var s1 = new Student("Alex", 95);\n        var s2 = new Student("Alex", 95);\n        Console.WriteLine($"Are s1 and s2 value equal? {s1 == s2}");\n\n        // Non-destructive mutation with 'with'\n        var s3 = s1 with { Grade = 99 };\n        Console.WriteLine($"s3 grade: {s3.Grade}");\n    }\n}`
    },
    {
      name: "5. Garbage Collection & Generations",
      code: `using System;\n\nclass Program\n{\n    static void Main()\n    {\n        var data = new byte[1024];\n        Console.WriteLine($"Initial Gen: {GC.GetGeneration(data)}");\n        \n        GC.Collect(0, GCCollectionMode.Forced);\n        Console.WriteLine($"After Gen 0 GC: {GC.GetGeneration(data)}");\n    }\n}`
    },
    {
      name: "6. LINQ Deferred Execution",
      code: `using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        var numbers = new List<int> { 1, 2, 3, 4, 5 };\n        var evens = numbers.Where(n => n % 2 == 0);\n\n        Console.WriteLine("LINQ query defined (0 executed yet). Now iterating:");\n        foreach (var n in evens)\n        {\n            Console.WriteLine($"Found even number: {n}");\n        }\n    }\n}`
    },
    {
      name: "7. Async/Await & ThreadPool",
      code: `using System;\nusing System.Threading.Tasks;\n\nclass Program\n{\n    static async Task<string> FetchDataAsync()\n    {\n        await Task.Delay(100); // Non-blocking\n        return "Payload received!";\n    }\n\n    static async Task Main()\n    {\n        Console.WriteLine("Starting async fetch...");\n        string res = await FetchDataAsync();\n        Console.WriteLine(res);\n    }\n}`
    },
    {
      name: "8. Cloud Container Health Diagnostics",
      code: `using System;\nusing System.Net;\n\nclass Program\n{\n    static void Main()\n    {\n        string host = Dns.GetHostName();\n        string port = Environment.GetEnvironmentVariable("ASPNETCORE_HTTP_PORTS") ?? "8080";\n        string env = Environment.GetEnvironmentVariable("DOTNET_ENVIRONMENT") ?? "Production";\n\n        Console.WriteLine("=== .NET 9 Cloud Container Health Diagnostics ===");\n        Console.WriteLine($"Container Hostname : {host}");\n        Console.WriteLine($"Bound Port         : :{port}");\n        Console.WriteLine($"Environment Mode   : {env}");\n        Console.WriteLine("Health Check       : HTTP GET /healthz -> 200 OK [Healthy]");\n    }\n}`
    },
    {
      name: "9. .NET Model Context Protocol (MCP) Tool",
      code: `using System;\nusing System.Text.Json;\n\nclass McpToolSimulator\n{\n    static string ExecuteTool(string toolName, decimal amount, decimal rate)\n    {\n        decimal tax = amount * rate;\n        decimal total = amount + tax;\n        return JsonSerializer.Serialize(new { tool = toolName, subtotal = amount, tax = tax, total = total });\n    }\n\n    static void Main()\n    {\n        Console.WriteLine("=== .NET 9 MCP (Model Context Protocol) Server ===");\n        string result = ExecuteTool("calculate_invoice_tax", 150.00m, 0.08m);\n        Console.WriteLine($"AI Tool Execution Result: {result}");\n    }\n}`
    },
    {
      name: "10. Microsoft.Extensions.AI Chat Completion",
      code: `using System;\n\nclass Program\n{\n    static void Main()\n    {\n        Console.WriteLine("=== Microsoft.Extensions.AI (C# 13 & .NET 9) ===");\n        string systemPrompt = "You are an expert .NET 9 and Cloud DevOps tutor.";\n        string userPrompt = "Explain Ubuntu Chiseled containers in one sentence.";\n        string simulatedResponse = "Ubuntu Chiseled containers strip package managers, shells, and curl, delivering ultra-small (~95MB) non-root images with zero CVE vulnerabilities.";\n\n        Console.WriteLine($"[User]: {userPrompt}");\n        Console.WriteLine($"[AI Stream]: {simulatedResponse}");\n        Console.WriteLine("Tokens: 28 prompt + 24 completion = 52 total.");\n    }\n}`
    },
    {
      name: "11. Step-by-Step Azure Container App Deploy",
      code: `using System;\n\nclass Program\n{\n    static void Main()\n    {\n        Console.WriteLine("=== Step-by-Step Azure Cloud Deployment Guide ===");\n        Console.WriteLine("[Step 1] az login --use-device-code");\n        Console.WriteLine("[Step 2] az group create -n rg-dotnetlab -l eastus");\n        Console.WriteLine("[Step 3] az acr create -n crlearnlab --sku Basic --admin-enabled true");\n        Console.WriteLine("[Step 4] az containerapp env create -n cae-learnlab -g rg-dotnetlab");\n        Console.WriteLine("[Step 5] az containerapp create -n api -g rg-dotnetlab --environment cae-learnlab --image crlearnlab.azurecr.io/api:1.0 --target-port 8080 --ingress external");\n        Console.WriteLine("\nStatus: 200 OK -> Live at https://api.eastus.azurecontainerapps.io");\n    }\n}`
    }
  ];

  return (
    <div className="flex-1 min-h-0 flex flex-col h-full bg-slate-950 relative w-full overflow-hidden">
      {/* Editor Top Toolbar */}
      <div className="h-11 px-2 sm:px-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-1.5 shrink-0 relative z-30 select-none">
        <div className="flex items-center gap-1.5 min-w-0">
          {/* Snippet Picker Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 px-2 py-1 rounded-lg text-xs text-slate-200 transition-colors"
            >
              <Code2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="font-semibold max-w-[100px] sm:max-w-[150px] md:max-w-[190px] truncate">
                {activeSnippetName}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
            </button>

            {dropdownOpen && (
              <>
                {/* Backdrop to close dropdown on click outside */}
                <div
                  className="fixed inset-0 z-40 bg-black/10"
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="absolute left-0 top-full mt-1.5 w-72 sm:w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 p-1.5 space-y-1 snippet-dropdown-menu animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-2 py-1 text-[10px] text-slate-400 uppercase font-bold tracking-wider border-b border-slate-800/80 mb-1">
                    Preset C# Snippets
                  </div>
                  {snippets.map((snip, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onSelectSnippet(snip.code, snip.name);
                        setDropdownOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-lg text-xs text-slate-200 hover:bg-indigo-600 hover:text-white transition-colors truncate"
                    >
                      {snip.name}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <button
            onClick={onResetCode}
            title="Reset to starter snippet"
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Run Button & Shortcut Tip */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden xl:inline text-[10px] text-slate-500 font-mono whitespace-nowrap">
            Ctrl+Enter
          </span>

          <button
            onClick={onRunCode}
            disabled={isRunning}
            title="Execute C# Code (Ctrl + Enter)"
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-3 py-1 rounded-xl text-xs font-bold shadow-md shadow-emerald-600/30 transition-all shrink-0 hover:scale-105"
          >
            <Play className={`w-3.5 h-3.5 fill-white shrink-0 ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? "..." : "Run"}</span>
          </button>
        </div>
      </div>

      {/* Monaco Code Editor */}
      <div className="flex-1 min-h-[280px] overflow-hidden w-full">
        <Editor
          height="500px"
          language="csharp"
          theme={themeMode === 'light' ? 'vs' : 'vs-dark'}
          value={code}
          onChange={(val) => onChange(val || '')}
          options={{
            fontSize: 13,
            fontFamily: "'Fira Code', 'Cascadia Code', Consolas, monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 12, bottom: 12 },
            lineNumbers: 'on',
            lineNumbersMinChars: 3,
            lineDecorationsWidth: 4,
            glyphMargin: false,
            renderLineHighlight: 'all',
            tabSize: 4,
            bracketPairColorization: { enabled: true },
            wordWrap: 'on',
          }}
        />
      </div>
    </div>
  );
};
