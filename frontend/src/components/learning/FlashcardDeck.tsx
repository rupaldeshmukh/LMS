import React, { useState } from 'react';
import { Flashcard } from '../../types';
import {
  Layers,
  RotateCw,
  Check,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Sparkles,
  Code
} from 'lucide-react';

interface FlashcardDeckProps {
  flashcards: Flashcard[];
  moduleTitle: string;
  onBackToLesson: () => void;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({
  flashcards,
  moduleTitle,
  onBackToLesson
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<Set<string>>(new Set());

  if (!flashcards || flashcards.length === 0) {
    return (
      <div className="p-8 text-center text-slate-400 space-y-4">
        <Layers className="w-12 h-12 mx-auto text-slate-600" />
        <p>No flashcards available for this topic yet.</p>
        <button
          onClick={onBackToLesson}
          className="bg-amber-600 text-white px-4 py-2 rounded-xl text-xs font-semibold"
        >
          Return to Lesson
        </button>
      </div>
    );
  }

  const currentCard = flashcards[currentIdx];
  const isMastered = masteredIds.has(currentCard.id);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIdx((currentIdx + 1) % flashcards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIdx((currentIdx - 1 + flashcards.length) % flashcards.length);
  };

  const toggleMastered = () => {
    setMasteredIds(prev => {
      const next = new Set(prev);
      if (next.has(currentCard.id)) {
        next.delete(currentCard.id);
      } else {
        next.add(currentCard.id);
      }
      return next;
    });
  };

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto space-y-6 text-slate-200">
      {/* Header Deck Info */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold">
          <Layers className="w-4 h-4" />
          <span>Flashcards • Card {currentIdx + 1} of {flashcards.length}</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-emerald-400 font-medium">
            {masteredIds.size} Mastered
          </span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400">
            {flashcards.length - masteredIds.size} In Review
          </span>
        </div>
      </div>

      {/* 3D Flip Card Container */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-full min-h-[300px] cursor-pointer perspective-1000 group relative"
      >
        <div
          className={`flashcard-surface w-full min-h-[300px] rounded-3xl p-6 transition-all duration-500 shadow-2xl flex flex-col justify-between border ${
            !isFlipped
              ? 'bg-gradient-to-br from-slate-850 via-slate-900 to-slate-950 border-slate-700/80 hover:border-amber-500/50'
              : 'bg-gradient-to-br from-amber-950/40 via-slate-900 to-indigo-950/40 border-amber-500/60'
          }`}
        >
          {/* Card Top Pill */}
          <div className="flex items-center justify-between text-xs">
            <span className="bg-amber-950/60 text-amber-300 border border-amber-700/50 px-2.5 py-0.5 rounded-full font-semibold text-[11px]">
              {currentCard.category || "Core Concept"}
            </span>

            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <RotateCw className="w-3 h-3 group-hover:rotate-180 transition-transform duration-500" />
              <span>{isFlipped ? "Click to see Term" : "Click to Flip"}</span>
            </div>
          </div>

          {/* Card Body */}
          <div className="py-6 text-center space-y-4">
            {!isFlipped ? (
              <div className="space-y-3">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">C# & .NET Term</p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {currentCard.front || currentCard.term}
                </h3>
                <p className="text-xs text-slate-400 italic">
                  (Think you know it? Click card to reveal definition & analogy!)
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-left animate-fadeIn">
                <div className="space-y-1">
                  <p className="text-[10px] text-amber-400 uppercase tracking-wider font-bold">Definition</p>
                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                    {currentCard.back || currentCard.definition}
                  </p>
                </div>

                {currentCard.simpleMetaphor && (
                  <div className="bg-amber-950/40 border border-amber-500/30 rounded-xl p-3 flex items-start gap-2.5">
                    <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-amber-100/90">
                      <span className="font-bold text-amber-400">Analogy: </span>
                      {currentCard.simpleMetaphor}
                    </div>
                  </div>
                )}

                {currentCard.memoryTrick && (
                  <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-2.5 flex items-center gap-2 text-xs text-purple-200">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span><strong>Mnemonic:</strong> {currentCard.memoryTrick}</span>
                  </div>
                )}

                {currentCard.codeExample && (
                  <div className="bg-slate-950 rounded-xl p-2.5 font-mono text-[11px] text-emerald-300 border border-slate-800">
                    <div className="text-[10px] text-slate-500 font-sans mb-1 flex items-center gap-1">
                      <Code className="w-3 h-3" /> Quick Syntax
                    </div>
                    <pre><code>{currentCard.codeExample}</code></pre>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Card Bottom Hint */}
          <div className="text-center text-[10px] text-slate-500">
            Card {currentIdx + 1} of {flashcards.length} • {moduleTitle}
          </div>
        </div>
      </div>

      {/* Navigation & Mastery Controls */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          onClick={handlePrev}
          className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {/* Mastered Button */}
        <button
          onClick={toggleMastered}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            isMastered
              ? 'bg-emerald-950 border border-emerald-500 text-emerald-300'
              : 'bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Check className="w-4 h-4" />
          <span>{isMastered ? "Mastered!" : "Mark as Mastered"}</span>
        </button>

        <button
          onClick={handleNext}
          className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-md shadow-indigo-600/30"
        >
          <span className="hidden sm:inline">Next Card</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="text-center">
        <button
          onClick={onBackToLesson}
          className="text-xs text-slate-400 hover:text-slate-200 transition-colors"
        >
          Return to Lesson Content
        </button>
      </div>
    </div>
  );
};
