import React from 'react';
import { ExecutionResult } from '../../types';
import {
  Terminal,
  Clock,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Copy,
  Check,
  Play
} from 'lucide-react';

interface ConsoleOutputProps {
  result: ExecutionResult | null;
  isRunning: boolean;
  onRunCode?: () => void;
}

export const ConsoleOutput: React.FC<ConsoleOutputProps> = ({
  result,
  isRunning,
  onRunCode
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (!result) return;
    const text = result.stdout || result.stderr || '';
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-44 sm:h-52 bg-slate-950 border-t border-slate-800 flex flex-col shrink-0 text-xs font-mono">
      {/* Console Header / Status Bar */}
      <div className="h-8 px-3 bg-slate-900 border-b border-slate-800/80 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 text-slate-300">
          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-bold">Standard Output (Console)</span>
        </div>

        {/* Metrics Pill */}
        <div className="flex items-center gap-3">
          {isRunning ? (
            <span className="text-amber-400 font-semibold animate-pulse flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Executing in CLR...</span>
            </span>
          ) : result ? (
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1 text-slate-400">
                <Clock className="w-3 h-3 text-slate-500" />
                <span>{result.executionTimeMs} ms</span>
              </span>

              <span className="flex items-center gap-1 text-slate-400">
                <Cpu className="w-3 h-3 text-slate-500" />
                <span>{result.memoryAllocatedBytes} B</span>
              </span>

              <span className={`px-2 py-0.5 rounded font-bold ${
                result.success
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/40'
                  : 'bg-rose-950 text-rose-400 border border-rose-800/40'
              }`}>
                {result.success ? "Exit Code: 0" : "Execution Error"}
              </span>
            </div>
          ) : null}

          {result && (
            <button
              onClick={handleCopy}
              title="Copy Output"
              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            </button>
          )}
        </div>
      </div>

      {/* Output Stream Body */}
      <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-slate-950 text-slate-200 select-text">
        {isRunning ? (
          <div className="text-slate-500 italic">
            Roslyn is compiling C# code to CIL bytecode and invoking RyuJIT execution engine...
          </div>
        ) : !result ? (
          <div className="flex flex-col items-start gap-2.5 text-slate-400 py-1">
            <p className="text-slate-400 text-xs">
              Click <span className="font-bold text-emerald-400">"Run"</span> above or press <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px] text-slate-300 font-mono">Ctrl + Enter</kbd> to execute in the virtual sandbox and view real-time stdout.
            </p>
            {onRunCode && (
              <button
                onClick={onRunCode}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 hover:text-white border border-emerald-500/40 rounded-lg text-xs font-semibold cursor-pointer transition-all hover:scale-105"
              >
                <Play className="w-3 h-3 fill-emerald-400 text-emerald-400" />
                <span>Click here to Run C# Code</span>
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Compiler Diagnostics List */}
            {result.diagnostics && result.diagnostics.length > 0 && (
              <div className="space-y-1 pb-2 border-b border-slate-850">
                {result.diagnostics.map((diag, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-2 p-1.5 rounded text-[11px] ${
                      diag.severity === 'Error'
                        ? 'bg-rose-950/40 text-rose-300 border border-rose-900/50'
                        : 'bg-amber-950/40 text-amber-300 border border-amber-900/50'
                    }`}
                  >
                    {diag.severity === 'Error' ? (
                      <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-400" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-400" />
                    )}
                    <div>
                      <span className="font-bold">[{diag.id}] (Line {diag.line}, Col {diag.column}): </span>
                      <span>{diag.message}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Standard Output Content */}
            {result.stdout && (
              <pre className="text-emerald-300 whitespace-pre-wrap leading-relaxed font-mono">
                {result.stdout}
              </pre>
            )}

            {/* Standard Error Content */}
            {result.stderr && (
              <pre className="text-rose-400 whitespace-pre-wrap leading-relaxed font-mono">
                {result.stderr}
              </pre>
            )}
          </>
        )}
      </div>
    </div>
  );
};
