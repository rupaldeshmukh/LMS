import React from 'react';
import { MemorySimulationDto } from '../../types';
import {
  Layers,
  ArrowRight,
  Database,
  Cpu,
  Info,
  Box,
  Link,
  ShieldAlert
} from 'lucide-react';

interface MemoryAllocationVisualizerProps {
  memory: MemorySimulationDto;
  viewMode: 'simple' | 'advanced';
}

export const MemoryAllocationVisualizer: React.FC<MemoryAllocationVisualizerProps> = ({
  memory,
  viewMode
}) => {
  const isSimple = viewMode === 'simple';
  const stackFrames = memory.stackFrames || [];
  const heapObjects = memory.heapObjects || [];

  return (
    <div className="p-4 sm:p-5 space-y-6 text-slate-200 overflow-y-auto">
      {/* Intro Metaphor / Architecture Banner */}
      <div className={`p-4 rounded-2xl border space-y-1.5 ${
        isSimple
          ? 'bg-amber-950/30 border-amber-500/30 text-amber-100'
          : 'bg-indigo-950/30 border-indigo-500/30 text-indigo-100'
      }`}>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <Info className="w-4 h-4 text-amber-400" />
          <span>{isSimple ? "How .NET Memory Works (Metaphor View)" : "CLR Memory Space Architecture"}</span>
        </div>
        <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
          {isSimple
            ? "The Stack is your personal workbench (super-fast, tidy, cleaned automatically). The Managed Heap is a shared storage warehouse where big objects live as long as you hold their keycard!"
            : "Value types (primitives, structs) are stored inline on the thread stack frame (RSP register). Reference types (classes, strings, arrays) are allocated on the GC Heap with an 8-byte pointer on the stack."}
        </p>
      </div>

      {/* Main Memory Diagram: Split Stack vs Heap */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left Column: The Stack */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-md">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-indigo-600/30 border border-indigo-500/40 text-indigo-400">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">THE STACK (Thread Execution)</h4>
                <p className="text-[10px] text-slate-400">
                  {isSimple ? "Fast tray of local lunchboxes (Auto-cleaned)" : "LIFO Execution Frame • CPU Stack Pointer (RSP)"}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono bg-slate-800 text-indigo-300 px-2 py-0.5 rounded">
              Stack Depth: {stackFrames.length} Frame(s)
            </span>
          </div>

          {/* Stack Frames */}
          <div className="space-y-3">
            {stackFrames.map((frame, idx) => (
              <div
                key={frame.frameId || idx}
                className="bg-slate-950/80 border border-indigo-500/30 rounded-xl p-3 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-semibold text-indigo-300 border-b border-slate-800/80 pb-1.5">
                  <span className="truncate max-w-[200px]">Stack Frame: {frame.methodName}</span>
                  <span className="text-[10px] text-slate-500 font-mono shrink-0">Frame #{idx}</span>
                </div>

                {isSimple && frame.simpleMetaphor && (
                  <p className="text-[11px] text-amber-200/90 italic bg-amber-950/20 p-2 rounded-lg border border-amber-500/20 leading-relaxed">
                    💡 {frame.simpleMetaphor}
                  </p>
                )}

                {/* Local Variables Inside Stack Frame */}
                <div className="space-y-2 pt-1">
                  {frame.variables.map((variable, vIdx) => (
                    <div
                      key={vIdx}
                      className={`p-2 rounded-lg border text-xs flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 transition-all ${
                        variable.isReferenceType
                          ? 'bg-purple-950/30 border-purple-500/40 text-purple-200'
                          : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-white">{variable.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono">({variable.type})</span>
                        </div>
                        <p className="text-[11px] text-slate-300 leading-snug">
                          {isSimple ? variable.simpleMetaphor : `${variable.memoryLocation} • ${variable.sizeBytes} Bytes`}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        {variable.isReferenceType ? (
                          <div className="flex items-center gap-1 text-purple-300 font-mono text-[10px] bg-purple-900/60 px-2 py-1 rounded border border-purple-600/50 whitespace-nowrap">
                            <Link className="w-3 h-3 shrink-0" />
                            <span>{variable.targetHeapAddress || variable.value}</span>
                          </div>
                        ) : (
                          <span className="font-mono text-emerald-300 font-bold bg-emerald-900/60 px-2 py-0.5 rounded border border-emerald-600/50 text-[11px] whitespace-nowrap">
                            {variable.value}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: The Managed Heap */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-md">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-purple-600/30 border border-purple-500/40 text-purple-400">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">THE MANAGED HEAP (GC Managed)</h4>
                <p className="text-[10px] text-slate-400">
                  {isSimple ? "Shared luggage warehouse for dynamic objects" : "Garbage Collected Heap (Gen 0, 1, 2, LOH)"}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono bg-slate-800 text-purple-300 px-2 py-0.5 rounded shrink-0 whitespace-nowrap">
              {heapObjects.length} Object(s)
            </span>
          </div>

          {/* Heap Objects */}
          <div className="space-y-3">
            {heapObjects.length === 0 ? (
              <div className="p-6 text-center text-slate-500 text-xs italic">
                No reference objects currently allocated on the Managed Heap.
              </div>
            ) : (
              heapObjects.map((obj, idx) => (
                <div
                  key={obj.address || idx}
                  className="bg-slate-950/80 border border-purple-500/30 rounded-xl p-3 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-semibold text-purple-300 border-b border-slate-800/80 pb-1.5">
                    <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                      <span className="font-mono text-amber-300 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-700/40 text-[10px] whitespace-nowrap shrink-0">
                        {obj.address}
                      </span>
                      <span className="text-white font-bold truncate max-w-[150px]">{obj.typeName}</span>
                    </div>

                    <span className="text-[10px] bg-purple-900/60 text-purple-300 px-2 py-0.5 rounded font-mono whitespace-nowrap shrink-0">
                      Gen {obj.generation} • {obj.sizeBytes}B
                    </span>
                  </div>

                  {isSimple ? (
                    <p className="text-[11px] text-purple-200/90 italic bg-purple-950/20 p-2 rounded-lg border border-purple-500/20 leading-relaxed">
                      📦 {obj.simpleMetaphor}
                    </p>
                  ) : (
                    <div className="space-y-1 text-[11px] font-mono">
                      <div className="flex items-center justify-between text-slate-400">
                        <span>GC Root Source:</span>
                        <span className="text-slate-200">{obj.gcRootSource}</span>
                      </div>
                      <div className="bg-slate-900 p-2 rounded-lg border border-slate-800 space-y-1">
                        {Object.entries(obj.fields).map(([k, v]) => (
                          <div key={k} className="flex items-center justify-between">
                            <span className="text-slate-400">{k}:</span>
                            <span className="text-emerald-400">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
