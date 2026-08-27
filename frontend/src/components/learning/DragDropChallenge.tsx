import React, { useState } from 'react';
import { DragDropChallenge } from '../../types';
import {
  Puzzle,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface DragDropChallengeProps {
  challenge: DragDropChallenge;
  onSolveChallenge: (xp: number) => void;
  onSendToEditor: (assembledCode: string) => void;
  onBackToLesson: () => void;
}

interface UnifiedBlock {
  id: string;
  text: string;
  correctOrder?: number;
  roleTag?: string;
}

export const DragDropChallengeComponent: React.FC<DragDropChallengeProps> = ({
  challenge,
  onSolveChallenge,
  onSendToEditor,
  onBackToLesson
}) => {
  const getInitialBlocks = (): UnifiedBlock[] => {
    if (challenge.availableBlocks && challenge.availableBlocks.length > 0) {
      return [...challenge.availableBlocks].sort(() => Math.random() - 0.5).map(b => ({
        id: b.id,
        text: b.content,
        correctOrder: b.correctOrder
      }));
    }
    if (challenge.scrambledBlocks && challenge.scrambledBlocks.length > 0) {
      return challenge.scrambledBlocks.map(b => ({
        id: b.id,
        text: b.text,
        roleTag: b.roleTag
      }));
    }
    return [];
  };

  const [currentBlocks, setCurrentBlocks] = useState<UnifiedBlock[]>(getInitialBlocks);
  const [isEvaluated, setIsEvaluated] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    if (isEvaluated && isCorrect) return;
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= currentBlocks.length) return;

    const updated = [...currentBlocks];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    setCurrentBlocks(updated);
    setIsEvaluated(false);
  };

  const handleValidate = () => {
    let correct = false;
    if (challenge.correctOrderIds && challenge.correctOrderIds.length > 0) {
      const currentOrder = currentBlocks.map(b => b.id);
      correct = challenge.correctOrderIds.every((id, idx) => id === currentOrder[idx]);
    } else {
      correct = currentBlocks.every((b, idx) => b.correctOrder === idx + 1);
    }

    setIsEvaluated(true);
    setIsCorrect(correct);

    if (correct) {
      onSolveChallenge(challenge.xpReward || 50);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Fallback
      }
    }
  };

  const handleReset = () => {
    setCurrentBlocks(getInitialBlocks());
    setIsEvaluated(false);
    setIsCorrect(false);
  };

  const assembledCodePreview = currentBlocks.map(b => b.text).join('\n');

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto space-y-6 text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
          <Puzzle className="w-4 h-4" />
          <span>Interactive Code Assembly Challenge</span>
        </div>
        <span className="text-xs bg-emerald-950/80 border border-emerald-700/50 text-emerald-300 px-2.5 py-0.5 rounded-full font-mono">
          +{challenge.xpReward || 50} XP
        </span>
      </div>

      {/* Challenge Title & Prompt */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 shadow-lg">
        <h3 className="text-lg font-bold text-white">{challenge.title}</h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {challenge.description}
        </p>

        {challenge.hint && (
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex items-start gap-2.5 text-xs text-slate-400">
            <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <span><strong>Hint:</strong> {challenge.hint}</span>
          </div>
        )}
      </div>

      {/* Interactive Code Sorter Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
          <span>Arrange Blocks in Order (Use Up/Down arrows):</span>
          <span className="text-[11px] text-slate-500">{currentBlocks.length} code blocks</span>
        </div>

        <div className="space-y-2">
          {currentBlocks.map((block, idx) => (
            <div
              key={block.id}
              className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                isEvaluated && isCorrect
                  ? 'bg-emerald-950/60 border-emerald-500/80 text-emerald-200'
                  : 'bg-slate-850 border-slate-700/80 text-slate-200 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0 font-mono text-xs overflow-x-auto">
                <span className="w-5 h-5 rounded-md bg-slate-700 text-slate-300 text-[10px] font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="truncate">{block.text}</span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {block.roleTag && (
                  <span className="hidden sm:inline text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-sans">
                    {block.roleTag}
                  </span>
                )}

                <button
                  onClick={() => moveBlock(idx, 'up')}
                  disabled={idx === 0 || (isEvaluated && isCorrect)}
                  title="Move Up"
                  className="p-1 rounded bg-slate-750 hover:bg-slate-700 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => moveBlock(idx, 'down')}
                  disabled={idx === currentBlocks.length - 1 || (isEvaluated && isCorrect)}
                  title="Move Down"
                  className="p-1 rounded bg-slate-750 hover:bg-slate-700 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Validation Result Banner */}
      {isEvaluated && (
        <div className={`p-4 rounded-2xl border flex items-start gap-3 animate-fadeIn ${
          isCorrect
            ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
            : 'bg-rose-950/60 border-rose-500 text-rose-200'
        }`}>
          {isCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1 text-xs">
            <p className="font-bold text-sm">
              {isCorrect ? "Awesome! Program structure is 100% correct!" : "Not quite in working order yet."}
            </p>
            <p className="text-slate-300 leading-relaxed">
              {isCorrect
                ? `You earned +${challenge.xpReward || 50} XP! Ready to test this live in the C# Studio editor?`
                : "Check the order of your statements and variables."}
            </p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Puzzle</span>
        </button>

        <div className="flex items-center gap-2">
          {!isCorrect ? (
            <button
              onClick={handleValidate}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-xl text-xs font-semibold shadow-md shadow-emerald-600/30 transition-all hover:scale-105"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Validate Code Order</span>
            </button>
          ) : (
            <button
              onClick={() => onSendToEditor(challenge.targetSnippet || challenge.assembledCodeTemplate || assembledCodePreview)}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Send & Run in C# Studio</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
