import React, { useState } from 'react';
import { QuizQuestion } from '../../types';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Code
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizComponentProps {
  quizzes: QuizQuestion[];
  moduleTitle: string;
  onCompleteQuiz: (score: number, total: number, xp: number) => void;
  onBackToLesson: () => void;
}

export const QuizComponent: React.FC<QuizComponentProps> = ({
  quizzes,
  moduleTitle,
  onCompleteQuiz,
  onBackToLesson
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  if (!quizzes || quizzes.length === 0) {
    return (
      <div className="p-8 text-center text-slate-400 space-y-4">
        <HelpCircle className="w-12 h-12 mx-auto text-slate-600" />
        <p>No quizzes available for this module yet.</p>
        <button
          onClick={onBackToLesson}
          className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-semibold"
        >
          Return to Lesson
        </button>
      </div>
    );
  }

  const currentQuiz = quizzes[currentIdx];
  const correctIdx = currentQuiz.correctAnswerIndex ?? currentQuiz.correctOptionIndex ?? 0;
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === correctIdx;

  const handleSelectOption = (index: number) => {
    if (showExplanation) return; // Prevent changing after submit
    setSelectedOption(index);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    setShowExplanation(true);
    setUserAnswers(prev => ({ ...prev, [currentIdx]: selectedOption }));

    if (selectedOption === correctIdx) {
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch {
        // Safe fallback
      }
    }
  };

  const handleNext = () => {
    if (currentIdx < quizzes.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      // Calculate final score
      let correctCount = 0;
      let totalXp = 0;
      quizzes.forEach((q, idx) => {
        const cIdx = q.correctAnswerIndex ?? q.correctOptionIndex ?? 0;
        if (userAnswers[idx] === cIdx || (idx === currentIdx && isCorrect)) {
          correctCount++;
          totalXp += q.xpReward || 25;
        }
      });

      setIsFinished(true);
      onCompleteQuiz(correctCount, quizzes.length, totalXp);

      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch {
        // Fallback
      }
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setUserAnswers({});
    setIsFinished(false);
  };

  // Result Summary View
  if (isFinished) {
    let score = 0;
    quizzes.forEach((q, idx) => {
      const cIdx = q.correctAnswerIndex ?? q.correctOptionIndex ?? 0;
      if (userAnswers[idx] === cIdx) score++;
    });
    const percentage = Math.round((score / quizzes.length) * 100);

    return (
      <div className="p-6 max-w-lg mx-auto text-center space-y-6 text-slate-200">
        <div className="p-4 bg-gradient-to-b from-purple-950/60 to-slate-900 border border-purple-500/40 rounded-3xl space-y-4 shadow-xl">
          <div className="w-16 h-16 rounded-full bg-purple-600/30 border-2 border-purple-500 flex items-center justify-center mx-auto shadow-lg shadow-purple-500/20">
            <Award className="w-8 h-8 text-purple-400" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">Quiz Completed!</h3>
            <p className="text-xs text-slate-400 mt-1">{moduleTitle}</p>
          </div>

          <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-300">
            {score} / {quizzes.length} Correct ({percentage}%)
          </div>

          <div className="inline-flex items-center gap-2 bg-purple-900/50 border border-purple-500/40 px-3 py-1.5 rounded-full text-xs font-semibold text-purple-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>+{score * 25} Knowledge XP Earned!</span>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={handleRestart}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-xl text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry Quiz</span>
            </button>

            <button
              onClick={onBackToLesson}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
            >
              <span>Back to Lessons</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto space-y-6 text-slate-200">
      {/* Quiz Progress Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-xs text-purple-400 font-semibold">
          <HelpCircle className="w-4 h-4" />
          <span>Knowledge Check • Question {currentIdx + 1} of {quizzes.length}</span>
        </div>
        <span className="text-xs bg-purple-950/80 border border-purple-700/50 text-purple-300 px-2 py-0.5 rounded-full font-mono">
          +{currentQuiz.xpReward || 25} XP
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / quizzes.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
        <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
          {currentQuiz.questionText || currentQuiz.question}
        </h3>

        {/* Code Snippet Box (if present) */}
        {currentQuiz.codeSnippet && (
          <div className="bg-slate-950 border border-slate-850 rounded-xl p-3 font-mono text-xs text-slate-200 overflow-x-auto">
            <div className="text-[10px] text-slate-500 font-sans mb-1 flex items-center gap-1">
              <Code className="w-3 h-3" /> C# Code Snippet
            </div>
            <pre><code>{currentQuiz.codeSnippet}</code></pre>
          </div>
        )}

        {/* Options List */}
        <div className="space-y-2.5 pt-2">
          {currentQuiz.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOption = idx === correctIdx;

            let optionStyle = "bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-300";
            if (showExplanation) {
              if (isCorrectOption) {
                optionStyle = "bg-emerald-950/80 border-emerald-500 text-emerald-200 font-semibold";
              } else if (isSelected && !isCorrectOption) {
                optionStyle = "bg-rose-950/80 border-rose-500 text-rose-200";
              }
            } else if (isSelected) {
              optionStyle = "bg-purple-900/60 border-purple-500 text-purple-200 font-semibold ring-1 ring-purple-500";
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                disabled={showExplanation}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-xs sm:text-sm text-left transition-all ${optionStyle}`}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
                  <span className="w-5 h-5 rounded-full bg-slate-700/60 text-slate-300 font-mono text-xs flex items-center justify-center shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="leading-snug">{opt}</span>
                </div>

                {showExplanation && (
                  <div className="shrink-0">
                    {isCorrectOption ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : isSelected ? (
                      <XCircle className="w-5 h-5 text-rose-400" />
                    ) : null}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Explanation Banner */}
        {showExplanation && (
          <div className={`p-4 rounded-xl border space-y-1.5 animate-fadeIn ${
            isCorrect
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
              : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
          }`}>
            <div className="flex items-center gap-2 font-bold text-xs">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Correct! Spot on!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span>Not quite! Review the reasoning below:</span>
                </>
              )}
            </div>
            <p className="text-xs leading-relaxed text-slate-300">
              {currentQuiz.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Footer Controls */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={onBackToLesson}
          className="text-xs text-slate-400 hover:text-slate-200 transition-colors"
        >
          Return to Lesson
        </button>

        {!showExplanation ? (
          <button
            onClick={handleCheckAnswer}
            disabled={!isAnswered}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              isAnswered
                ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/30'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <span>{currentIdx < quizzes.length - 1 ? 'Next Question' : 'Finish Quiz'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
