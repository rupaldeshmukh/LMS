import React, { useState } from 'react';
import {
  BookOpen,
  Code2,
  Cpu,
  Layers,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  LayoutGrid,
  Laptop,
  Sparkles,
  BookMarked,
  Terminal
} from 'lucide-react';

export type WorkspacePreset = 'all' | 'study' | 'dev' | 'runtime' | 'editor-only';

interface Workspace4ColProps {
  contentCol: React.ReactNode;
  theoryCol: React.ReactNode;
  editorCol: React.ReactNode;
  runtimeCol: React.ReactNode;
  activeLessonTitle?: string;
}

export const Workspace4Col: React.FC<Workspace4ColProps> = ({
  contentCol,
  theoryCol,
  editorCol,
  runtimeCol,
  activeLessonTitle
}) => {
  // Panel Open / Collapse states
  const [isContentOpen, setIsContentOpen] = useState(true);
  const [isTheoryOpen, setIsTheoryOpen] = useState(true);
  const [isEditorOpen, setIsEditorOpen] = useState(true);
  const [isRuntimeOpen, setIsRuntimeOpen] = useState(true);

  // Fullscreen / Solo Maximize state
  const [maximizedCol, setMaximizedCol] = useState<'none' | 'content' | 'theory' | 'editor' | 'runtime'>('none');

  // Handle Preset Switching
  const applyPreset = (preset: WorkspacePreset) => {
    setMaximizedCol('none');
    switch (preset) {
      case 'all':
        setIsContentOpen(true);
        setIsTheoryOpen(true);
        setIsEditorOpen(true);
        setIsRuntimeOpen(true);
        break;
      case 'study':
        setIsContentOpen(true);
        setIsTheoryOpen(true);
        setIsEditorOpen(false);
        setIsRuntimeOpen(false);
        break;
      case 'dev':
        setIsContentOpen(false);
        setIsTheoryOpen(true);
        setIsEditorOpen(true);
        setIsRuntimeOpen(false);
        break;
      case 'runtime':
        setIsContentOpen(false);
        setIsTheoryOpen(false);
        setIsEditorOpen(true);
        setIsRuntimeOpen(true);
        break;
      case 'editor-only':
        setIsContentOpen(false);
        setIsTheoryOpen(false);
        setIsEditorOpen(true);
        setIsRuntimeOpen(false);
        break;
    }
  };

  const toggleMaximize = (col: 'content' | 'theory' | 'editor' | 'runtime') => {
    setMaximizedCol(prev => (prev === col ? 'none' : col));
  };

  // Count open columns to dynamically distribute flex
  const openCols = [
    isContentOpen && 'content',
    isTheoryOpen && 'theory',
    isEditorOpen && 'editor',
    isRuntimeOpen && 'runtime'
  ].filter(Boolean);
  const openCount = openCols.length;

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-950">
      {/* Quick Layout Presets Bar */}
      <div className="h-9 px-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2 shrink-0 select-none">
        {/* Left: 4-Column Quick Toggle Buttons */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-thin py-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1 hidden md:inline">
            Workspace Views:
          </span>

          {/* All 4 Columns */}
          <button
            onClick={() => applyPreset('all')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all ${
              isContentOpen && isTheoryOpen && isEditorOpen && isRuntimeOpen && maximizedCol === 'none'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-750'
            }`}
            title="Open all 4 panels: Content, Theory, C# Studio, and Behind the Scenes"
          >
            <LayoutGrid className="w-3 h-3 text-indigo-300" />
            <span>4-Columns</span>
          </button>

          {/* Study Focus */}
          <button
            onClick={() => applyPreset('study')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all ${
              isContentOpen && isTheoryOpen && !isEditorOpen && !isRuntimeOpen && maximizedCol === 'none'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-750'
            }`}
            title="Study View: Content Tree + Theory Lessons"
          >
            <BookMarked className="w-3 h-3 text-blue-300" />
            <span>Study View</span>
          </button>

          {/* Dev View */}
          <button
            onClick={() => applyPreset('dev')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all ${
              !isContentOpen && isTheoryOpen && isEditorOpen && !isRuntimeOpen && maximizedCol === 'none'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-750'
            }`}
            title="Dev View: Theory + C# Editor"
          >
            <Laptop className="w-3 h-3 text-emerald-300" />
            <span>Dev View</span>
          </button>

          {/* Full Studio */}
          <button
            onClick={() => applyPreset('runtime')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all ${
              !isContentOpen && !isTheoryOpen && isEditorOpen && isRuntimeOpen && maximizedCol === 'none'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-750'
            }`}
            title="Studio View: C# Editor + Behind-the-Scenes Runtime"
          >
            <Sparkles className="w-3 h-3 text-purple-300" />
            <span>Studio View</span>
          </button>

          {/* Editor Only */}
          <button
            onClick={() => applyPreset('editor-only')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all ${
              !isContentOpen && !isTheoryOpen && isEditorOpen && !isRuntimeOpen && maximizedCol === 'none'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-750'
            }`}
            title="Focus Mode: Fullscreen Monaco C# Editor"
          >
            <Terminal className="w-3 h-3 text-amber-300" />
            <span>Editor Only</span>
          </button>
        </div>

        {/* Right: Active Lesson Breadcrumb & Column Pill Toggles */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="hidden lg:flex items-center gap-1 text-[10px] text-slate-400 font-mono pr-2 border-r border-slate-800">
            <span>Active:</span>
            <span className="text-indigo-300 font-semibold truncate max-w-[180px]">{activeLessonTitle || "C# 13 & .NET 10"}</span>
          </div>

          {/* Quick Column Visibility Pills */}
          <div className="flex items-center gap-0.5 bg-slate-950 p-0.5 rounded border border-slate-800 text-[10px]">
            <button
              onClick={() => setIsContentOpen(!isContentOpen)}
              className={`px-1.5 py-0.2 rounded transition-colors ${
                isContentOpen ? 'bg-indigo-600 text-white font-bold' : 'text-slate-500 hover:text-slate-300'
              }`}
              title="Toggle Content Column (1)"
            >
              1. Content
            </button>
            <button
              onClick={() => setIsTheoryOpen(!isTheoryOpen)}
              className={`px-1.5 py-0.2 rounded transition-colors ${
                isTheoryOpen ? 'bg-indigo-600 text-white font-bold' : 'text-slate-500 hover:text-slate-300'
              }`}
              title="Toggle Theory Column (2)"
            >
              2. Theory
            </button>
            <button
              onClick={() => setIsEditorOpen(!isEditorOpen)}
              className={`px-1.5 py-0.2 rounded transition-colors ${
                isEditorOpen ? 'bg-indigo-600 text-white font-bold' : 'text-slate-500 hover:text-slate-300'
              }`}
              title="Toggle C# Studio Column (3)"
            >
              3. Studio
            </button>
            <button
              onClick={() => setIsRuntimeOpen(!isRuntimeOpen)}
              className={`px-1.5 py-0.2 rounded transition-colors ${
                isRuntimeOpen ? 'bg-indigo-600 text-white font-bold' : 'text-slate-500 hover:text-slate-300'
              }`}
              title="Toggle Runtime Column (4)"
            >
              4. Runtime
            </button>
          </div>
        </div>
      </div>

      {/* Main 4-Column Workspace Grid */}
      <div className="flex-1 flex flex-col md:flex-row overflow-x-auto overflow-y-hidden relative w-full">
        {/* =========================================================================
            COLUMN 1: CONTENT (Modules & Syllabus Tree / Index Sidebar)
           ========================================================================= */}
        {maximizedCol === 'none' || maximizedCol === 'content' ? (
          isContentOpen ? (
            <div
              className={`flex flex-col h-full border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900 transition-all ${
                maximizedCol === 'content' || openCount === 1
                  ? 'flex-1 w-full'
                  : openCount === 4
                  ? 'w-full md:w-60 lg:w-64 md:shrink-0'
                  : 'flex-1 min-w-[240px]'
              }`}
            >
              {/* Column 1 Header */}
              <div className="h-9 px-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0 select-none">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                  <span>1. Content & Curriculum</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => toggleMaximize('content')}
                    title={maximizedCol === 'content' ? "Restore Columns" : "Maximize Content Column"}
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {maximizedCol === 'content' ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                  </button>
                  <button
                    onClick={() => setIsContentOpen(false)}
                    title="Collapse Content Column"
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Column 1 Body */}
              <div className="flex-1 overflow-hidden">
                {contentCol}
              </div>
            </div>
          ) : (
            /* Collapsed Column 1 Strip */
            <div className="hidden md:flex flex-col items-center py-4 px-1 bg-slate-900 border-r border-slate-800 select-none shrink-0 w-9 hover:bg-slate-850 transition-colors collapsed-column-strip cursor-pointer" onClick={() => setIsContentOpen(true)}>
              <button
                onClick={(e) => { e.stopPropagation(); setIsContentOpen(true); }}
                title="Expand 1. Content & Curriculum"
                aria-label="Expand 1. Content & Curriculum"
                className="flex flex-col items-center gap-3 text-slate-400 hover:text-indigo-400 w-full collapsed-strip-btn"
              >
                <ChevronRight className="w-4 h-4 text-indigo-400" />
                <BookOpen className="w-3.5 h-3.5" />
                <span className="text-[11px] font-bold tracking-widest [writing-mode:vertical-lr] rotate-180 uppercase text-slate-400">
                  1. Content
                </span>
              </button>
            </div>
          )
        ) : null}

        {/* =========================================================================
            COLUMN 2: LEARNING AREA & THEORY (Lessons, Analogies, Quizzes, Cards)
           ========================================================================= */}
        {maximizedCol === 'none' || maximizedCol === 'theory' ? (
          isTheoryOpen ? (
            <div
              className={`flex flex-col h-full border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900/70 transition-all flex-1 min-w-[280px] lg:min-w-[320px] ${
                maximizedCol === 'theory' || openCount === 1 ? 'w-full flex-1' : ''
              }`}
            >
              {/* Column 2 Header */}
              <div className="h-9 px-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0 select-none">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200 truncate pr-2">
                  <Layers className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="truncate">2. Learning Area & Theory</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => toggleMaximize('theory')}
                    title={maximizedCol === 'theory' ? "Restore Columns" : "Maximize Theory Column"}
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {maximizedCol === 'theory' ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                  </button>
                  <button
                    onClick={() => setIsTheoryOpen(false)}
                    title="Collapse Theory Column"
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Column 2 Body */}
              <div className="flex-1 overflow-y-auto">
                {theoryCol}
              </div>
            </div>
          ) : (
            /* Collapsed Column 2 Strip */
            <div className="hidden md:flex flex-col items-center py-4 px-1 bg-slate-900 border-r border-slate-800 select-none shrink-0 w-9 hover:bg-slate-850 transition-colors collapsed-column-strip cursor-pointer" onClick={() => setIsTheoryOpen(true)}>
              <button
                onClick={(e) => { e.stopPropagation(); setIsTheoryOpen(true); }}
                title="Expand 2. Learning Area & Theory"
                aria-label="Expand 2. Learning Area & Theory"
                className="flex flex-col items-center gap-3 text-slate-400 hover:text-blue-400 w-full collapsed-strip-btn"
              >
                <ChevronRight className="w-4 h-4 text-blue-400" />
                <Layers className="w-3.5 h-3.5" />
                <span className="text-[11px] font-bold tracking-widest [writing-mode:vertical-lr] rotate-180 uppercase text-slate-400">
                  2. Theory
                </span>
              </button>
            </div>
          )
        ) : null}

        {/* =========================================================================
            COLUMN 3: C# CODE STUDIO (Monaco Editor + Toolbar + Console Output)
           ========================================================================= */}
        {maximizedCol === 'none' || maximizedCol === 'editor' ? (
          isEditorOpen ? (
            <div
              className={`flex flex-col h-full border-b md:border-b-0 md:border-r border-slate-800 bg-slate-950 transition-all flex-[1.4] min-w-[360px] lg:min-w-[420px] ${
                maximizedCol === 'editor' || openCount === 1 ? 'w-full flex-1' : ''
              }`}
            >
              {/* Column 3 Header */}
              <div className="h-9 px-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0 select-none">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200 truncate pr-2">
                  <Code2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">3. C# Code Studio</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => toggleMaximize('editor')}
                    title={maximizedCol === 'editor' ? "Restore Columns" : "Maximize C# Studio Column"}
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {maximizedCol === 'editor' ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                  </button>
                  <button
                    onClick={() => setIsEditorOpen(false)}
                    title="Collapse C# Studio Column"
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Column 3 Body */}
              <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
                {editorCol}
              </div>
            </div>
          ) : (
            /* Collapsed Column 3 Strip */
            <div className="hidden md:flex flex-col items-center py-4 px-1 bg-slate-900 border-r border-slate-800 select-none shrink-0 w-9 hover:bg-slate-850 transition-colors collapsed-column-strip cursor-pointer" onClick={() => setIsEditorOpen(true)}>
              <button
                onClick={(e) => { e.stopPropagation(); setIsEditorOpen(true); }}
                title="Expand 3. C# Code Studio"
                aria-label="Expand 3. C# Code Studio"
                className="flex flex-col items-center gap-3 text-slate-400 hover:text-emerald-400 w-full collapsed-strip-btn"
              >
                <ChevronRight className="w-4 h-4 text-emerald-400" />
                <Code2 className="w-3.5 h-3.5" />
                <span className="text-[11px] font-bold tracking-widest [writing-mode:vertical-lr] rotate-180 uppercase text-slate-400">
                  3. Studio
                </span>
              </button>
            </div>
          )
        ) : null}

        {/* =========================================================================
            COLUMN 4: BEHIND THE SCENE (Memory, Compiler, GC, Execution Flow)
           ========================================================================= */}
        {maximizedCol === 'none' || maximizedCol === 'runtime' ? (
          isRuntimeOpen ? (
            <div
              className={`flex flex-col h-full bg-slate-950 transition-all flex-1 min-w-[280px] lg:min-w-[320px] ${
                maximizedCol === 'runtime' || openCount === 1 ? 'w-full flex-1' : ''
              }`}
            >
              {/* Column 4 Header */}
              <div className="h-9 px-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0 select-none">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200 truncate pr-2">
                  <Cpu className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span className="truncate">4. Behind the Scene</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => toggleMaximize('runtime')}
                    title={maximizedCol === 'runtime' ? "Restore Columns" : "Maximize Runtime Column"}
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {maximizedCol === 'runtime' ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                  </button>
                  <button
                    onClick={() => setIsRuntimeOpen(false)}
                    title="Collapse Behind the Scene Column"
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Column 4 Body */}
              <div className="flex-1 overflow-hidden flex flex-col">
                {runtimeCol}
              </div>
            </div>
          ) : (
            /* Collapsed Column 4 Strip */
            <div className="hidden md:flex flex-col items-center py-4 px-1 bg-slate-900 select-none shrink-0 w-9 hover:bg-slate-850 transition-colors collapsed-column-strip cursor-pointer" onClick={() => setIsRuntimeOpen(true)}>
              <button
                onClick={(e) => { e.stopPropagation(); setIsRuntimeOpen(true); }}
                title="Expand 4. Behind the Scene"
                aria-label="Expand 4. Behind the Scene"
                className="flex flex-col items-center gap-3 text-slate-400 hover:text-purple-400 w-full collapsed-strip-btn"
              >
                <ChevronLeft className="w-4 h-4 text-purple-400" />
                <Cpu className="w-3.5 h-3.5" />
                <span className="text-[11px] font-bold tracking-widest [writing-mode:vertical-lr] rotate-180 uppercase text-slate-400">
                  4. Runtime
                </span>
              </button>
            </div>
          )
        ) : null}
      </div>
    </div>
  );
};
