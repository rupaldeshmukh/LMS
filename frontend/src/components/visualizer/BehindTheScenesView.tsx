import React, { useState } from 'react';
import {
  CodeAnalysisResult,
  MemorySimulationDto
} from '../../types';
import {
  Layers,
  Cpu,
  Trash2,
  Activity,
  Sparkles,
  Terminal
} from 'lucide-react';
import { MemoryAllocationVisualizer } from './MemoryAllocationVisualizer';
import { CompilerPipelineVisualizer } from './CompilerPipelineVisualizer';
import { GarbageCollectorVisualizer } from './GarbageCollectorVisualizer';
import { ExecutionFlowVisualizer } from './ExecutionFlowVisualizer';
import { MetaphorToggle } from './MetaphorToggle';

interface BehindTheScenesViewProps {
  analysis: CodeAnalysisResult;
  viewMode: 'simple' | 'advanced';
  onToggleViewMode: (mode: 'simple' | 'advanced') => void;
}

export const BehindTheScenesView: React.FC<BehindTheScenesViewProps> = ({
  analysis,
  viewMode,
  onToggleViewMode
}) => {
  const [activeTab, setActiveTab] = useState<'memory' | 'compiler' | 'gc' | 'debugger'>('memory');

  const memory = analysis.memorySimulation;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-950">
      {/* Sub-Header Toolbar */}
      <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
        {/* Visualizer Category Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-thin max-w-full pb-1.5 pt-0.5">
          {/* Memory Tab */}
          <button
            onClick={() => setActiveTab('memory')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'memory'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
            title="Stack vs Heap Memory Allocation"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>Memory</span>
            <span className="hidden xl:inline text-slate-300 font-normal">(Stack vs Heap)</span>
          </button>

          {/* Compiler Pipeline Tab */}
          <button
            onClick={() => setActiveTab('compiler')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'compiler'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
            title="Roslyn Parser, AST, CIL Bytecode and RyuJIT"
          >
            <Cpu className="w-3.5 h-3.5 text-purple-400 shrink-0" />
            <span>Compiler</span>
            <span className="hidden xl:inline text-slate-300 font-normal">(Roslyn/JIT)</span>
          </button>

          {/* Garbage Collection Tab */}
          <button
            onClick={() => setActiveTab('gc')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'gc'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
            title="Garbage Collection Generations 0, 1, 2, LOH"
          >
            <Trash2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>GC</span>
            <span className="hidden xl:inline text-slate-300 font-normal">(Gen 0/1/2)</span>
          </button>

          {/* Debugger Step Tab */}
          <button
            onClick={() => setActiveTab('debugger')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'debugger'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
            title="Step-by-step instruction execution"
          >
            <Activity className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Flow</span>
            <span className="hidden xl:inline text-slate-300 font-normal">(Execution)</span>
          </button>
        </div>

        {/* Metaphor / Technical View Switcher */}
        <MetaphorToggle
          viewMode={viewMode}
          onToggle={onToggleViewMode}
        />
      </div>

      {/* Visualizer Content Panel */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'memory' && (
          <MemoryAllocationVisualizer
            memory={memory}
            viewMode={viewMode}
          />
        )}

        {activeTab === 'compiler' && (
          <CompilerPipelineVisualizer
            steps={analysis.pipelineSteps}
            tokens={analysis.tokens}
            astRoot={analysis.astRoot}
            ilInstructions={analysis.ilInstructions}
            viewMode={viewMode}
          />
        )}

        {activeTab === 'gc' && (
          <GarbageCollectorVisualizer
            gcState={memory.gcState}
            heapObjects={memory.heapObjects}
            viewMode={viewMode}
          />
        )}

        {activeTab === 'debugger' && (
          <ExecutionFlowVisualizer
            memory={memory}
            viewMode={viewMode}
          />
        )}
      </div>
    </div>
  );
};
