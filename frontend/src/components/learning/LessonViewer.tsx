import React from 'react';
import { LearningGuideIntro, LearningGuidePractice } from './LearningGuide';
import {
  Lesson,
  CourseModule,
  LessonStep
} from '../../types';
import {
  Lightbulb,
  Sparkles,
  Bookmark,
  CheckCircle2,
  Play,
  HelpCircle,
  Layers,
  Printer,
  FileCode,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

interface LessonViewerProps {
  lesson: Lesson;
  module: CourseModule;
  isCompleted: boolean;
  isBookmarked: boolean;
  onToggleComplete: () => void;
  onToggleBookmark: () => void;
  onLoadCodeIntoEditor: (code: string) => void;
  onNavigateNextLesson?: () => void;
  onOpenQuizTab: () => void;
  onOpenFlashcardsTab: () => void;
  onOpenPrintView: () => void;
}

export const LessonViewer: React.FC<LessonViewerProps> = ({
  lesson,
  module,
  isCompleted,
  isBookmarked,
  onToggleComplete,
  onToggleBookmark,
  onLoadCodeIntoEditor,
  onNavigateNextLesson,
  onOpenQuizTab,
  onOpenFlashcardsTab,
  onOpenPrintView
}) => {
  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6 text-slate-200">
      {/* Lesson Header & Breadcrumbs */}
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-indigo-400 font-medium">
            <span>{module.title}</span>
            <ChevronRight className="w-3 h-3 text-slate-500" />
            <span className="text-slate-300">Lesson {lesson.order}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Bookmark button */}
            <button
              onClick={onToggleBookmark}
              title={isBookmarked ? "Remove Bookmark" : "Bookmark Lesson"}
              className={`p-1.5 rounded-lg border transition-colors ${
                isBookmarked
                  ? 'bg-amber-950/60 border-amber-500 text-amber-400'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
            </button>

            {/* Print Study Sheet button */}
            <button
              onClick={onOpenPrintView}
              title="Print B&W Study Cheatsheet"
              className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          {lesson.title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          {lesson.summary}
        </p>
      </div>

      {/* 1. Beginner-Friendly Everyday Analogy Card */}
      {lesson.beginnerAnalogy && (
        <div className="bg-gradient-to-br from-amber-950/40 via-amber-900/20 to-transparent border border-amber-500/30 rounded-2xl p-4 sm:p-5 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <div className="p-1 bg-amber-500/20 rounded-md">
              <Lightbulb className="w-4 h-4 text-amber-400" />
            </div>
            <span>An everyday example</span>
          </div>
          <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-sans">
            {lesson.beginnerAnalogy}
          </p>
        </div>
      )}

      {/* 2. Memory Trick & Mnemonic Banner */}
      {lesson.memoryTrick && (
        <div className="bg-gradient-to-r from-purple-950/50 via-indigo-950/40 to-slate-900 border border-purple-500/30 rounded-xl p-3.5 flex items-start gap-3">
          <div className="p-1.5 bg-purple-500/20 rounded-lg shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-purple-300 uppercase tracking-wider">
              Memory Trick & Mnemonic
            </h4>
            <p className="text-xs text-purple-200 mt-0.5 font-medium">
              {lesson.memoryTrick}
            </p>
          </div>
        </div>
      )}

      {/* 3. Black & White Printer-Friendly Diagram */}
      {lesson.blackAndWhiteDiagramSvg && (
        <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Architectural Diagram (Printer-Friendly Schematic)</span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">B&W High-Contrast Vector</span>
          </div>

          <div
            className="bg-white rounded-xl p-4 overflow-x-auto shadow-inner flex items-center justify-center min-h-[160px]"
            dangerouslySetInnerHTML={{ __html: lesson.blackAndWhiteDiagramSvg }}
          />
        </div>
      )}

      {/* 4. Lesson Core Markdown Content */}
      {lesson.contentMarkdown && (
        <div className="prose prose-invert max-w-none text-slate-300 text-xs sm:text-sm space-y-4">
          <div className="whitespace-pre-line leading-relaxed font-sans">
            {lesson.contentMarkdown}
          </div>
        </div>
      )}

      {lesson.learningGuide && <LearningGuideIntro guide={lesson.learningGuide} />}

      {/* 5. Starter Code Box with "Load into Editor" CTA */}
      {lesson.starterCode && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
          <div className="bg-slate-850 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <FileCode className="w-4 h-4 text-indigo-400" />
              <span>{lesson.learningGuide?.runMode === 'local-project' ? `Local example · ${lesson.learningGuide.codeLanguage}` : 'Interactive Code Snippet'}</span>
            </div>

            {lesson.learningGuide?.runMode !== 'local-project' && <button
              onClick={() => onLoadCodeIntoEditor(lesson.starterCode)}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 rounded-lg text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
            >
              <Play className="w-3 h-3 fill-white" />
              <span>Load in C# Studio</span>
            </button>}
          </div>

          <pre className="p-4 bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed">
            <code>{lesson.starterCode}</code>
          </pre>
        </div>
      )}

      {/* 6. Step-by-Step Progressive Guides / Explanation Steps */}
      {((lesson.steps && lesson.steps.length > 0) || (lesson.explanationSteps && lesson.explanationSteps.length > 0)) && (
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <span>Key Breakdown & Step-by-Step Guide</span>
          </h3>

          <div className="space-y-2.5">
            {lesson.steps?.map((step: LessonStep) => (
              <div
                key={step.stepNumber}
                className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-2 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-indigo-600/30 border border-indigo-500/50 text-indigo-300 text-[11px] font-bold flex items-center justify-center">
                      {step.stepNumber}
                    </span>
                    <h4 className="text-xs font-semibold text-slate-200">{step.title}</h4>
                  </div>
                  {step.codeSnippet && (
                    <button
                      onClick={() => onLoadCodeIntoEditor(step.codeSnippet)}
                      className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
                    >
                      <span>Try Step</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <p className="text-xs text-slate-400">{step.description}</p>

                {step.whatHappensUnderTheHood && (
                  <div className="bg-slate-950/60 rounded-lg p-2 text-[11px] text-slate-300 border border-slate-800/80 flex items-center gap-2">
                    <span className="text-emerald-400 font-bold shrink-0">Under the Hood:</span>
                    <span>{step.whatHappensUnderTheHood}</span>
                  </div>
                )}
              </div>
            ))}

            {lesson.explanationSteps?.map((stepStr: string, idx: number) => (
              <div
                key={idx}
                className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-1 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-indigo-600/30 border border-indigo-500/50 text-indigo-300 text-[11px] font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed">{stepStr}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {lesson.learningGuide && <LearningGuidePractice guide={lesson.learningGuide} />}

      {/* 7. Lesson Footer Actions: Completion & Next Steps */}
      <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Mark Completed Button */}
        <button
          onClick={onToggleComplete}
          className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs transition-all shadow-md ${
            isCompleted
              ? 'bg-emerald-950 border border-emerald-600 text-emerald-300 hover:bg-emerald-900'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 hover:scale-105'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Completed (Click to Unmark)' : 'Mark Lesson as Completed (+25 XP)'}</span>
        </button>

        {/* Activity Navigations */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={onOpenQuizTab}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-purple-300 border border-purple-500/30 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Take Topic Quiz</span>
          </button>

          <button
            onClick={onOpenFlashcardsTab}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Review Flashcards</span>
          </button>

          {onNavigateNextLesson && (
            <button
              onClick={onNavigateNextLesson}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
