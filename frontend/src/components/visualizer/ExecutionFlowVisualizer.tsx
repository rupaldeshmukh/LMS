import React, { useState } from 'react';
import { ExecutionFlowStepDto, MemorySimulationDto } from '../../types';
import {
  Play,
  SkipForward,
  RotateCcw,
  Code,
  Terminal,
  Activity,
  Info
} from 'lucide-react';

interface ExecutionFlowVisualizerProps {
  memory: MemorySimulationDto;
  viewMode: 'simple' | 'advanced';
}

export const ExecutionFlowVisualizer: React.FC<ExecutionFlowVisualizerProps> = ({
  memory,
  viewMode
}) => {
  const steps = memory.executionSteps || [];
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const isSimple = viewMode === 'simple';

  const activeStep = steps[currentStepIdx] || {
    stepIndex: 1,
    lineNumber: 1,
    codeSnippet: "Program.Main()",
    actionDescription: "Program initialized.",
    simpleViewDescription: "Opening the workshop desk and preparing local variables.",
    advancedViewDescription: "Setting up stack frame RSP and initializing registers.",
    changedVariables: []
  };

  const handleNextStep = () => {
    if (currentStepIdx < steps.length - 1) {
      setCurrentStepIdx(currentStepIdx + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx(currentStepIdx - 1);
    }
  };

  const handleReset = () => {
    setCurrentStepIdx(0);
  };

  return (
    <div className="p-4 sm:p-5 space-y-6 text-slate-200 overflow-y-auto">
      {/* Stepper Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white">Execution Debugger & Step-Through</span>
          <span className="text-[10px] bg-slate-800 text-indigo-300 font-mono px-2 py-0.5 rounded">
            Step {currentStepIdx + 1} of {Math.max(1, steps.length)}
          </span>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            title="Reset Debugger"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handlePrevStep}
            disabled={currentStepIdx === 0}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-200 transition-colors"
          >
            Previous
          </button>

          <button
            onClick={handleNextStep}
            disabled={currentStepIdx >= steps.length - 1}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-xs font-semibold text-white shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <span>Step Forward</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Active Line & Action Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Active Line Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono border-b border-slate-800 pb-2">
            <span>Executing Statement</span>
            <span>Line #{activeStep.lineNumber}</span>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-indigo-500/40 font-mono text-xs text-indigo-300">
            <code>{activeStep.codeSnippet}</code>
          </div>

          <div className="text-xs text-slate-300 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-500">Action:</span>
            <p>{activeStep.actionDescription}</p>
          </div>
        </div>

        {/* Runtime Explanation Card */}
        <div className={`p-4 rounded-2xl border flex flex-col justify-between ${
          isSimple
            ? 'bg-amber-950/30 border-amber-500/30 text-amber-100'
            : 'bg-indigo-950/30 border-indigo-500/30 text-indigo-100'
        }`}>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <Info className="w-4 h-4 text-amber-400" />
              <span>{isSimple ? "What happened to your memory? (Metaphor)" : "Low-Level Machine State"}</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
              {isSimple ? activeStep.simpleViewDescription : activeStep.advancedViewDescription}
            </p>
          </div>

          {activeStep.changedVariables && activeStep.changedVariables.length > 0 && (
            <div className="pt-3 border-t border-slate-800/60 mt-3 text-xs flex items-center gap-2 font-mono">
              <span className="text-emerald-400 font-bold">Modified Slots:</span>
              <span className="text-slate-300">{activeStep.changedVariables.join(', ')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
