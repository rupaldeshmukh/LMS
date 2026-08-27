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
    <div className="p-3 sm:p-4 space-y-4 overflow-y-auto w-full memory-visualizer-container">
      {/* Intro Metaphor / Architecture Banner */}
      <div className="intro-banner p-3.5 rounded-2xl border space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <Info className="w-3.5 h-3.5 shrink-0 banner-icon" />
          <span className="banner-title font-bold">
            {isSimple ? "How .NET Memory Works (Metaphor View)" : "CLR Memory Space Architecture"}
          </span>
        </div>
        <p className="text-xs leading-relaxed banner-desc">
          {isSimple
            ? "The Stack is your personal workbench (super-fast, tidy, cleaned automatically). The Managed Heap is a shared storage warehouse where big objects live as long as you hold their keycard!"
            : "Value types (primitives, structs) are stored inline on the thread stack frame (RSP register). Reference types (classes, strings, arrays) are allocated on the GC Heap with an 8-byte pointer on the stack."}
        </p>
      </div>

      {/* Main Memory Diagram: Stack & Heap */}
      <div className="flex flex-col gap-4 w-full">
        {/* =========================================================================
            THE STACK CONTAINER
           ========================================================================= */}
        <div className="memory-card stack-card rounded-2xl p-3 sm:p-4 space-y-3 border shadow-sm w-full">
          {/* Stack Header */}
          <div className="flex items-center justify-between border-b pb-2.5 stack-header-border">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg stack-icon-box border">
                <Layers className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold section-heading">
                  THE STACK (Thread Execution)
                </h4>
                <p className="text-[10px] section-subheading">
                  {isSimple ? "Fast local variables tray" : "LIFO Execution Frame • RSP"}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono count-pill px-2 py-0.5 rounded shrink-0 border font-bold">
              {stackFrames.length} Frame(s)
            </span>
          </div>

          {/* Stack Frames */}
          <div className="space-y-2.5">
            {stackFrames.map((frame, idx) => (
              <div
                key={frame.frameId || idx}
                className="stack-frame-box rounded-xl p-3 space-y-2 border"
              >
                <div className="flex items-center justify-between gap-1 text-xs font-bold frame-title-border border-b pb-1">
                  <span className="truncate frame-title">Stack Frame: {frame.methodName}</span>
                  <span className="text-[10px] frame-index font-mono shrink-0">Frame #{idx}</span>
                </div>

                {isSimple && frame.simpleMetaphor && (
                  <p className="text-[11px] font-medium metaphor-box p-2 rounded-lg border leading-relaxed">
                    💡 {frame.simpleMetaphor}
                  </p>
                )}

                {/* Local Variables Inside Stack Frame */}
                <div className="space-y-2 pt-0.5">
                  {frame.variables.map((variable, vIdx) => (
                    <div
                      key={vIdx}
                      className={`p-2.5 rounded-lg border text-xs flex flex-col gap-1.5 transition-all ${
                        variable.isReferenceType ? 'var-card-ref' : 'var-card-val'
                      }`}
                    >
                      {/* Variable Name & Value Badge Header */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-bold var-name text-xs truncate">{variable.name}</span>
                          <span className="text-[10px] var-type font-mono shrink-0 font-semibold">({variable.type})</span>
                        </div>

                        {/* Value Badge */}
                        <div className="shrink-0 max-w-[50%]">
                          {variable.isReferenceType ? (
                            <div
                              title={variable.targetHeapAddress || variable.value}
                              className="flex items-center gap-1 font-mono text-[10px] value-badge-pill px-2 py-0.5 rounded border shadow-xs truncate font-bold"
                            >
                              <Link className="w-2.5 h-2.5 shrink-0" />
                              <span className="font-bold truncate">
                                {variable.targetHeapAddress || variable.value}
                              </span>
                            </div>
                          ) : (
                            <span
                              title={variable.value}
                              className="font-mono font-bold value-badge-pill px-2 py-0.5 rounded border text-[10px] shadow-xs truncate block"
                            >
                              {variable.value}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Explanation / Memory Location */}
                      <p className="text-[11px] font-medium leading-relaxed break-words var-desc">
                        {isSimple ? variable.simpleMetaphor : `${variable.memoryLocation} • ${variable.sizeBytes} Bytes`}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            THE MANAGED HEAP CONTAINER
           ========================================================================= */}
        <div className="memory-card heap-card rounded-2xl p-3 sm:p-4 space-y-3 border shadow-sm w-full">
          {/* Heap Header */}
          <div className="flex items-center justify-between border-b pb-2.5 heap-header-border">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg heap-icon-box border">
                <Database className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold section-heading">
                  THE MANAGED HEAP (GC Managed)
                </h4>
                <p className="text-[10px] section-subheading">
                  {isSimple ? "Shared objects warehouse" : "Garbage Collected Heap"}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono count-pill px-2 py-0.5 rounded shrink-0 border font-bold">
              {heapObjects.length} Object(s)
            </span>
          </div>

          {/* Heap Objects */}
          <div className="space-y-2.5">
            {heapObjects.length === 0 ? (
              <div className="p-4 text-center text-xs italic empty-heap-text">
                No reference objects currently allocated on the Managed Heap.
              </div>
            ) : (
              heapObjects.map((obj, idx) => (
                <div
                  key={obj.address || idx}
                  className="heap-object-box rounded-xl p-3 space-y-2 border"
                >
                  <div className="flex items-center justify-between gap-1.5 text-xs font-semibold frame-title-border border-b pb-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="font-mono font-bold value-badge-pill px-1.5 py-0.5 rounded border text-[10px] shrink-0">
                        {obj.address}
                      </span>
                      <span className="font-bold truncate object-typename">{obj.typeName}</span>
                    </div>

                    <span className="text-[10px] value-badge-pill px-2 py-0.5 rounded font-mono shrink-0 border font-bold">
                      Gen {obj.generation} • {obj.sizeBytes}B
                    </span>
                  </div>

                  {isSimple ? (
                    <p className="text-[11px] font-medium heap-metaphor-box p-2 rounded-lg border leading-relaxed break-words">
                      📦 {obj.simpleMetaphor}
                    </p>
                  ) : (
                    <div className="space-y-1 text-[11px] font-mono">
                      <div className="flex items-center justify-between text-slate-400">
                        <span>GC Root Source:</span>
                        <span className="font-bold">{obj.gcRootSource}</span>
                      </div>
                      <div className="p-2 rounded-lg border space-y-1 heap-fields-box">
                        {Object.entries(obj.fields).map(([k, v]) => (
                          <div key={k} className="flex items-center justify-between">
                            <span>{k}:</span>
                            <span className="font-bold">{v}</span>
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
