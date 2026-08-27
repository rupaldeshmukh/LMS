import React, { useState } from 'react';
import {
  CompilerPipelineStepDto,
  TokenDto,
  AstNodeDto,
  IlInstructionDto
} from '../../types';
import {
  Layers,
  Code2,
  Terminal,
  Cpu,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  Info,
  Binary
} from 'lucide-react';

interface CompilerPipelineVisualizerProps {
  steps: CompilerPipelineStepDto[];
  tokens: TokenDto[];
  astRoot?: AstNodeDto;
  ilInstructions: IlInstructionDto[];
  viewMode: 'simple' | 'advanced';
}

export const CompilerPipelineVisualizer: React.FC<CompilerPipelineVisualizerProps> = ({
  steps,
  tokens,
  astRoot,
  ilInstructions,
  viewMode
}) => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const isSimple = viewMode === 'simple';
  const currentStep = steps[activeStageIdx] || steps[0];

  return (
    <div className="p-4 sm:p-5 space-y-6 text-slate-200 overflow-y-auto">
      {/* 5-Stage Stepper Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 sm:p-4 shadow-md">
        <div className="flex items-center justify-between overflow-x-auto gap-2 pb-2">
          {steps.map((step, idx) => {
            const isActive = activeStageIdx === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStageIdx(idx)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold scale-102'
                    : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60'
                }`}
              >
                <span className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-mono ${
                  isActive ? 'bg-white text-indigo-700 font-bold' : 'bg-slate-700 text-slate-300'
                }`}>
                  {idx + 1}
                </span>
                <span>{step.stageName.split('. ')[1] || step.stageName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Detail Card */}
      {currentStep && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] text-indigo-400 font-mono uppercase tracking-wider font-bold">
                {currentStep.toolName}
              </span>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {currentStep.stageName}
              </h3>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-700/40 px-2.5 py-1 rounded-full self-start sm:self-auto">
              <CheckCircle2 className="w-4 h-4" />
              <span>Compilation Stage Ready</span>
            </div>
          </div>

          {/* Simple Metaphor vs Advanced Technical Description */}
          <div className={`p-4 rounded-xl border space-y-1.5 ${
            isSimple
              ? 'bg-amber-950/30 border-amber-500/30 text-amber-100'
              : 'bg-indigo-950/30 border-indigo-500/30 text-indigo-100'
          }`}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <Info className="w-4 h-4 text-amber-400" />
              <span>{isSimple ? "What's happening here? (Simple Metaphor)" : "Technical Compiler Specification"}</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
              {isSimple ? currentStep.simpleMetaphor : currentStep.advancedTechnicalDetail}
            </p>
          </div>

          {/* Highlights */}
          {currentStep.highlights && currentStep.highlights.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {currentStep.highlights.map((h, i) => (
                <span
                  key={i}
                  className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-lg font-mono flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>{h}</span>
                </span>
              ))}
            </div>
          )}

          {/* Stage-Specific Live Data Renderers */}
          <div className="pt-3 border-t border-slate-800 space-y-3">
            {/* Stage 1: Tokens View */}
            {activeStageIdx === 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Extracted Roslyn Tokens ({tokens.length})
                </h4>
                <div className="flex flex-wrap gap-1.5 max-h-56 overflow-y-auto p-3 bg-slate-950 rounded-xl border border-slate-800">
                  {tokens.map((tok, i) => (
                    <span
                      key={i}
                      title={tok.description}
                      className={`px-2 py-0.5 rounded text-xs font-mono border cursor-help ${
                        tok.category === 'Keyword'
                          ? 'bg-purple-950/80 border-purple-600/60 text-purple-300 font-bold'
                          : tok.category === 'Identifier'
                          ? 'bg-blue-950/80 border-blue-600/60 text-blue-300'
                          : tok.category === 'Literal'
                          ? 'bg-amber-950/80 border-amber-600/60 text-amber-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {tok.text}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Stage 2: AST Tree Explorer */}
            {activeStageIdx === 1 && astRoot && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Roslyn Abstract Syntax Tree (AST) Explorer
                </h4>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 max-h-64 overflow-y-auto">
                  <AstTreeNode node={astRoot} depth={0} />
                </div>
              </div>
            )}

            {/* Stage 4: CIL / MSIL Bytecode Disassembly */}
            {activeStageIdx === 3 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Common Intermediate Language (CIL/MSIL) Disassembly
                </h4>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {ilInstructions.map((il, i) => (
                    <div
                      key={i}
                      className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-start justify-between gap-3 text-xs font-mono"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500">{il.offset}:</span>
                          <span className="text-amber-400 font-bold">{il.opCode}</span>
                          {il.operand && <span className="text-emerald-400">{il.operand}</span>}
                        </div>
                        <p className="text-[11px] text-slate-400 font-sans">
                          {isSimple ? `💡 ${il.simpleAnalogy}` : il.technicalExplanation}
                        </p>
                      </div>

                      <span className="text-[10px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 shrink-0">
                        {il.stackEffect}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stage 5: RyuJIT Machine Compilation */}
            {activeStageIdx === 4 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  RyuJIT Tiered Machine Instructions
                </h4>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1.5">
                  <div className="text-emerald-400 font-bold">// Target: x64 CPU Architecture (Tier 0 Quick JIT)</div>
                  <div>sub rsp, 0x28           <span className="text-slate-500">// Allocate shadow stack space</span></div>
                  <div>mov rcx, [0x7FFE0042]    <span className="text-slate-500">// Load String object pointer into RCX</span></div>
                  <div>call System.Console.WriteLine <span className="text-slate-500">// Fast direct call via register</span></div>
                  <div>add rsp, 0x28           <span className="text-slate-500">// Clean up stack frame</span></div>
                  <div>ret                     <span className="text-slate-500">// Return to host OS</span></div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Recursive AST Tree Node Component
const AstTreeNode: React.FC<{ node: AstNodeDto; depth: number }> = ({ node, depth }) => {
  const [expanded, setExpanded] = useState(depth < 2);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="space-y-1 text-xs font-mono" style={{ marginLeft: `${depth * 14}px` }}>
      <div
        onClick={() => hasChildren && setExpanded(!expanded)}
        className={`flex items-center gap-1.5 p-1 rounded hover:bg-slate-900 cursor-pointer text-slate-300 transition-colors ${
          hasChildren ? 'font-semibold text-indigo-300' : 'text-slate-400'
        }`}
      >
        {hasChildren ? (
          expanded ? <ChevronDown className="w-3.5 h-3.5 text-slate-400" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        ) : (
          <span className="w-3.5 h-3.5 text-emerald-400 text-center font-bold">•</span>
        )}
        <span className="text-white font-bold">{node.type}</span>
        <span className="text-slate-500 text-[11px] truncate max-w-[200px]">"{node.text}"</span>
      </div>

      {expanded && hasChildren && (
        <div className="space-y-1 border-l border-slate-800 ml-1.5 pl-2">
          {node.children.map((child, idx) => (
            <AstTreeNode key={idx} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};
