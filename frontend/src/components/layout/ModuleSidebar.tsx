import React, { useState } from 'react';
import {
  CourseModule,
  Lesson
} from '../../types';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  FileQuestion,
  Layers,
  Sparkles,
  Puzzle,
  Search,
  Bookmark
} from 'lucide-react';

interface ModuleSidebarProps {
  modules: CourseModule[];
  activeModuleId: string;
  activeLessonId: string;
  activeTab: 'lesson' | 'quiz' | 'flashcards' | 'challenge' | 'cheatsheet';
  completedLessonIds: string[];
  completedQuizIds: string[];
  completedChallengeIds: string[];
  bookmarkedLessonIds: string[];
  onSelectLesson: (moduleId: string, lessonId: string) => void;
  onSelectTab: (tab: 'lesson' | 'quiz' | 'flashcards' | 'challenge' | 'cheatsheet') => void;
}

export const ModuleSidebar: React.FC<ModuleSidebarProps> = ({
  modules,
  activeModuleId,
  activeLessonId,
  activeTab,
  completedLessonIds,
  completedQuizIds,
  completedChallengeIds,
  bookmarkedLessonIds,
  onSelectLesson,
  onSelectTab
}) => {
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    [activeModuleId]: true
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Language Fundamentals',
    'Object-Oriented Programming',
    'Libraries & Tooling',
    'Data & Databases',
    'Web & Cloud Services',
    'Tools & Diagnostics',
    'Architecture & Patterns',
    'Testing & Security',
    'Cloud & DevOps',
    'Career & Interview'
  ];

  const toggleModule = (id: string) => {
    setExpandedModules(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredModules = modules.filter(m => {
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    const matchesSearch =
      (m.title && m.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (m.description && m.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (m.shortDescription && m.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())) ||
      m.lessons.some(l => l.title.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-slate-900 flex flex-col h-full">
      {/* Search & Header */}
      <div className="p-3 border-b border-slate-800 space-y-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search 34 modules, C# 13 & .NET 10..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700/80 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Category Pills Slider */}
        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-thin">
          {categories.map(cat => {
            const isSelected = selectedCategory === cat;
            const count = cat === 'All' ? modules.length : modules.filter(m => m.category === cat).length;
            if (count === 0 && cat !== 'All') return null;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-800/70 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {cat === 'All' ? `All (${count})` : `${cat} (${count})`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Module Navigation Tree */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
        {filteredModules.map((module) => {
          const isCurrentModule = module.id === activeModuleId;
          const isExpanded = expandedModules[module.id];
          const totalLessons = module.lessons.length;
          const completedCount = module.lessons.filter(l => completedLessonIds.includes(l.id)).length;
          const isFullyCompleted = totalLessons > 0 && completedCount === totalLessons;

          return (
            <div
              key={module.id}
              className={`rounded-xl border transition-all overflow-hidden ${
                isCurrentModule
                  ? 'border-indigo-500/40 bg-slate-850/60 shadow-sm'
                  : 'border-slate-800/80 bg-slate-900/40 hover:border-slate-700'
              }`}
            >
              {/* Module Header Accordion Trigger */}
              <button
                onClick={() => toggleModule(module.id)}
                className="w-full p-2.5 flex items-center justify-between text-left transition-colors"
              >
                <div className="flex items-center gap-2 flex-1 min-w-0 pr-2">
                  <div className={`p-1.5 rounded-lg shrink-0 ${
                    isCurrentModule ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    <Code2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-200 truncate leading-tight">
                      {module.title}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-1 leading-relaxed">
                      {module.description || module.shortDescription}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                        module.difficulty === 'Beginner'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800/40'
                          : module.difficulty === 'Intermediate'
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-400 border border-amber-300 dark:border-amber-800/40'
                          : 'bg-purple-100 dark:bg-purple-950 text-purple-900 dark:text-purple-400 border border-purple-300 dark:border-purple-800/40'
                      }`}>
                        {module.difficulty}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                        {module.estimatedMinutes} min
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {isFullyCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                  ) : (
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                      {completedCount}/{totalLessons}
                    </span>
                  )}
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                  )}
                </div>
              </button>

              {/* Collapsible Module Children */}
              {isExpanded && (
                <div className="px-2 pb-2 pt-1 border-t border-slate-800/60 space-y-1">
                  {/* Lessons */}
                  {module.lessons.map((lesson) => {
                    const isActive = isCurrentModule && activeLessonId === lesson.id && activeTab === 'lesson';
                    const isDone = completedLessonIds.includes(lesson.id);
                    const isBookmarked = bookmarkedLessonIds.includes(lesson.id);

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => {
                          onSelectLesson(module.id, lesson.id);
                          onSelectTab('lesson');
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all text-left ${
                          isActive
                            ? 'bg-indigo-600 text-white font-bold shadow-sm'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate pr-2">
                          <BookOpen className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                          <span className={`truncate ${isActive ? 'text-white font-bold' : ''}`}>{lesson.title}</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {isBookmarked && <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400" />}
                          {isDone && <CheckCircle2 className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-emerald-400'}`} />}
                        </div>
                      </button>
                    );
                  })}

                  {/* Module Activity Tabs: Quizzes, Flashcards, Code Puzzles */}
                  <div className="grid grid-cols-3 gap-1 pt-1.5 border-t border-slate-800/40 text-[11px]">
                    {/* Quiz button */}
                    <button
                      onClick={() => {
                        onSelectLesson(module.id, module.lessons[0]?.id || '');
                        onSelectTab('quiz');
                      }}
                      className={`flex items-center justify-center gap-1 py-1 px-1.5 rounded-md transition-colors ${
                        isCurrentModule && activeTab === 'quiz'
                          ? 'bg-purple-600 text-white font-medium'
                          : 'bg-slate-800/60 hover:bg-slate-800 text-purple-300'
                      }`}
                    >
                      <FileQuestion className="w-3 h-3" />
                      <span>Quiz</span>
                    </button>

                    {/* Flashcards button */}
                    <button
                      onClick={() => {
                        onSelectLesson(module.id, module.lessons[0]?.id || '');
                        onSelectTab('flashcards');
                      }}
                      className={`flex items-center justify-center gap-1 py-1 px-1.5 rounded-md transition-colors ${
                        isCurrentModule && activeTab === 'flashcards'
                          ? 'bg-amber-600 text-white font-medium'
                          : 'bg-slate-800/60 hover:bg-slate-800 text-amber-300'
                      }`}
                    >
                      <Layers className="w-3 h-3" />
                      <span>Cards</span>
                    </button>

                    {/* Drag-Drop Puzzle button */}
                    <button
                      onClick={() => {
                        onSelectLesson(module.id, module.lessons[0]?.id || '');
                        onSelectTab('challenge');
                      }}
                      className={`flex items-center justify-center gap-1 py-1 px-1.5 rounded-md transition-colors ${
                        isCurrentModule && activeTab === 'challenge'
                          ? 'bg-emerald-600 text-white font-medium'
                          : 'bg-slate-800/60 hover:bg-slate-800 text-emerald-300'
                      }`}
                    >
                      <Puzzle className="w-3 h-3" />
                      <span>Puzzle</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
