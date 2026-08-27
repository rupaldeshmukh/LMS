import React from 'react';
import { MemorySimulationDto } from '../../types';
import {
  Layers,
  Database,
  Info,
  Link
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
    <div className="p-3 sm:p-4 space-y-4 text-slate-200 overflow-y-auto w-full">
      {/* Intro Metaphor / Architecture Banner */}
      <div className={`p-3.5 rounded-2xl border space-y-1 ${
        isSimple
          ? 'bg-amber-950/30 border-amber-500/30 text-amber-100'
          : 'bg-indigo-950/30 border-indigo-500/30 text-indigo-100'
      }`}>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>{isSimple ? "How .NET Memory Works (Metaphor View)" : "CLR Memory Space Architecture"}</span>
        </div>
        <p className="text-xs leading-relaxed text-slate-300">
          {isSimple
            ? "The Stack is your personal workbench (super-fast, tidy, cleaned automatically). The Managed Heap is a shared storage warehouse where big objects live as long as you hold their keycard!"
            : "Value types (primitives, structs) are stored inline on the thread stack frame (RSP register). Reference types (classes, strings, arrays) are allocated on the GC Heap with an 8-byte pointer on the stack."}
        </p>
      </div>

      {/* Main Memory Diagram: Stack & Heap */}
      <div className="flex flex-col gap-4 w-full">
        {/* The Stack */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 sm:p-4 space-y-3 shadow-md w-full">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-indigo-600/30 border border-indigo-500/40 text-indigo-400">
                <Layers className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white">THE STACK (Thread Execution)</h4>
                <p className="text-[10px] text-slate-400">
                  {isSimple ? "Fast local variables tray" : "LIFO Execution Frame • RSP"}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono bg-slate-800 text-indigo-300 px-2 py-0.5 rounded shrink-0">
              {stackFrames.length} Frame(s)
            </span>
          </div>

          {/* Stack Frames */}
          <div className="space-y-2.5">
            {stackFrames.map((frame, idx) => (
              <div
                key={frame.frameId || idx}
                className="bg-slate-950/80 border border-indigo-500/30 rounded-xl p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-1 text-xs font-semibold text-indigo-300 border-b border-slate-800/80 pb-1">
                  <span className="truncate">Stack Frame: {frame.methodName}</span>
                  <span className="text-[10px] text-slate-500 font-mono shrink-0">Frame #{idx}</span>
                </div>

                {isSimple && frame.simpleMetaphor && (
                  <p className="text-[11px] text-amber-200/90 italic bg-amber-950/20 p-2 rounded-lg border border-amber-500/20 leading-relaxed">
                    💡 {frame.simpleMetaphor}
                  </p>
                )}

                {/* Local Variables Inside Stack Frame */}
                <div className="space-y-2 pt-0.5">
                  {frame.variables.map((variable, vIdx) => (
                    <div
                      key={vIdx}
                      className={`p-2.5 rounded-lg border text-xs flex flex-col gap-1.5 transition-all ${
                        variable.isReferenceType
                          ? 'bg-purple-950/30 border-purple-500/40 text-purple-200'
                          : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                      }`}
                    >
                      {/* Variable Name & Value Badge Header */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-bold text-white text-xs truncate">{variable.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono shrink-0">({variable.type})</span>
                        </div>

                        {/* Value Badge */}
                        <div className="shrink-0 max-w-[50%]">
                          {variable.isReferenceType ? (
                            <div
                              title={variable.targetHeapAddress || variable.value}
                              className="flex items-center gap-1 font-mono text-[10px] bg-slate-900 text-white px-2 py-0.5 rounded border border-slate-700 shadow-xs truncate"
                            >
                              <Link className="w-2.5 h-2.5 shrink-0 text-white" />
                              <span className="text-white font-bold truncate">
                                {variable.targetHeapAddress || variable.value}
                              </span>
                            </div>
                          ) : (
                            <span
                              title={variable.value}
                              className="font-mono text-white font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-700 text-[10px] shadow-xs truncate block"
                            >
                              {variable.value}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Explanation / Memory Location */}
                      <p className="text-[11px] text-slate-300 leading-relaxed break-words">
                        {isSimple ? variable.simpleMetaphor : `${variable.memoryLocation} • ${variable.sizeBytes} Bytes`}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The Managed Heap */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 sm:p-4 space-y-3 shadow-md w-full">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-purple-600/30 border border-purple-500/40 text-purple-400">
                <Database className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white">THE MANAGED HEAP (GC Managed)</h4>
                <p className="text-[10px] text-slate-400">
                  {isSimple ? "Shared objects warehouse" : "Garbage Collected Heap"}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono bg-slate-800 text-purple-300 px-2 py-0.5 rounded shrink-0">
              {heapObjects.length} Object(s)
            </span>
          </div>

          {/* Heap Objects */}
          <div className="space-y-2.5">
            {heapObjects.length === 0 ? (
              <div className="p-4 text-center text-slate-500 text-xs italic">
                No reference objects currently allocated on the Managed Heap.
              </div>
            ) : (
              heapObjects.map((obj, idx) => (
                <div
                  key={obj.address || idx}
                  className="bg-slate-950/80 border border-purple-500/30 rounded-xl p-3 space-y-2"
                >
                  <div className="flex items-center justify-between gap-1.5 text-xs font-semibold text-purple-300 border-b border-slate-800/80 pb-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="font-mono text-white font-bold bg-slate-900 px-1.5 py-0.5 rounded border border-slate-700 text-[10px] shrink-0">
                        {obj.address}
                      </span>
                      <span className="text-white font-bold truncate">{obj.typeName}</span>
                    </div>

                    <span className="text-[10px] bg-slate-900 text-white px-2 py-0.5 rounded font-mono shrink-0 border border-slate-700">
                      Gen {obj.generation} • {obj.sizeBytes}B
                    </span>
                  </div>

                  {isSimple ? (
                    <p className="text-[11px] text-purple-200/90 italic bg-purple-950/20 p-2 rounded-lg border border-purple-500/20 leading-relaxed break-words">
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
