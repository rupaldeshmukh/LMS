import React, { useState, useEffect, useCallback } from 'react';
import {
  CourseModule,
  UserProfile,
  StudentPersona,
  ExecutionResult,
  CodeAnalysisResult,
  Badge,
  LeaderboardEntry
} from './types';
import { ApiService } from './services/api';
import { Header } from './components/layout/Header';
import { SplitView } from './components/layout/SplitView';
import { ModuleSidebar } from './components/layout/ModuleSidebar';
import { LessonViewer } from './components/learning/LessonViewer';
import { QuizComponent } from './components/learning/QuizComponent';
import { FlashcardDeck } from './components/learning/FlashcardDeck';
import { DragDropChallengeComponent } from './components/learning/DragDropChallenge';
import { PrinterFriendlyView } from './components/learning/PrinterFriendlyView';
import { CodeEditor } from './components/editor/CodeEditor';
import { ConsoleOutput } from './components/editor/ConsoleOutput';
import { BehindTheScenesView } from './components/visualizer/BehindTheScenesView';
import { DashboardModal } from './components/gamification/DashboardModal';
import { BadgeCabinet } from './components/gamification/BadgeCabinet';
import { LeaderboardModal } from './components/gamification/LeaderboardModal';
import { MicrosoftAuthModal } from './components/auth/MicrosoftAuthModal';
import { simulateCodeAnalysis } from './services/simulator';

export const App: React.FC = () => {
  // Curriculum & Navigation State
  const [modules, setModules] = useState<CourseModule[]>([]);
  const [activeModuleId, setActiveModuleId] = useState<string>('ch1');
  const [activeLessonId, setActiveLessonId] = useState<string>('ch1_less1');
  const [learningTab, setLearningTab] = useState<'lesson' | 'quiz' | 'flashcards' | 'challenge' | 'cheatsheet'>('lesson');

  // User Profile & Gamification
  const [user, setUser] = useState<UserProfile | null>(null);
  const [personas, setPersonas] = useState<StudentPersona[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  // Modals
  const [showDashboard, setShowDashboard] = useState(false);
  const [showBadges, setShowBadges] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [isPrintMode, setIsPrintMode] = useState(false);

  // Editor & Execution State
  const [editorCode, setEditorCode] = useState<string>('');
  const [activeSnippetName, setActiveSnippetName] = useState<string>('Lesson Starter Code');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [analysisResult, setAnalysisResult] = useState<CodeAnalysisResult>(() => simulateCodeAnalysis(''));

  // Visualizer View Mode: Simple (Metaphors) vs Advanced (Technical CLR)
  const [viewMode, setViewMode] = useState<'simple' | 'advanced'>('simple');
  // Right Studio Layout: Split (Editor + Runtime), Editor Only, or Visualizer Only
  const [studioLayout, setStudioLayout] = useState<'split' | 'editor' | 'visualizer'>('split');

  // Load initial data
  useEffect(() => {
    async function loadData() {
      const loadedModules = await ApiService.getModules();
      setModules(loadedModules);

      const initialMod = loadedModules[0];
      if (initialMod) {
        setActiveModuleId(initialMod.id);
        if (initialMod.lessons[0]) {
          setActiveLessonId(initialMod.lessons[0].id);
          setEditorCode(initialMod.lessons[0].starterCode);
          const initialAnalysis = simulateCodeAnalysis(initialMod.lessons[0].starterCode);
          setAnalysisResult(initialAnalysis);
        }
      }

      const initialProfile = await ApiService.getUserProfile('user_alex');
      setUser(initialProfile);

      const loadedPersonas = await ApiService.getPersonas();
      setPersonas(loadedPersonas);

      const loadedLeaderboard = await ApiService.getLeaderboard();
      setLeaderboard(loadedLeaderboard);
    }

    loadData();
  }, []);

  const currentModule = modules.find(m => m.id === activeModuleId) || modules[0];
  const currentLesson = currentModule?.lessons.find(l => l.id === activeLessonId) || currentModule?.lessons[0];

  // Switch Lesson Handler
  const handleSelectLesson = (moduleId: string, lessonId: string) => {
    setActiveModuleId(moduleId);
    setActiveLessonId(lessonId);

    const mod = modules.find(m => m.id === moduleId);
    const les = mod?.lessons.find(l => l.id === lessonId);
    if (les && les.starterCode) {
      setEditorCode(les.starterCode);
      setActiveSnippetName(`${les.title} (Starter)`);
      const analysis = simulateCodeAnalysis(les.starterCode);
      setAnalysisResult(analysis);
    }
  };

  // Run Code Execution Handler
  const handleRunCode = useCallback(async () => {
    if (!editorCode.trim() || isRunning) return;
    setIsRunning(true);

    try {
      const result = await ApiService.runCode(editorCode);
      setExecutionResult(result);

      if (result.analysis) {
        setAnalysisResult(result.analysis);
      } else {
        const localAnalysis = simulateCodeAnalysis(editorCode);
        setAnalysisResult(localAnalysis);
      }

      // Update student progress & code runs
      if (user) {
        const updated = await ApiService.updateProgress({
          userId: user.id,
          xpEarned: 15
        });
        setUser(updated);
      }
    } catch (err) {
      console.error("Code execution error:", err);
    } finally {
      setIsRunning(false);
    }
  }, [editorCode, isRunning, user]);

  // Global Ctrl+Enter Keyboard Shortcut for Running Code
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRunCode();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleRunCode]);

  // Bookmark Toggle Handler
  const handleToggleBookmark = () => {
    if (!user || !currentLesson) return;
    const isBookmarked = user.bookmarkedLessonIds.includes(currentLesson.id);
    const updatedBookmarks = isBookmarked
      ? user.bookmarkedLessonIds.filter(id => id !== currentLesson.id)
      : [...user.bookmarkedLessonIds, currentLesson.id];

    setUser({ ...user, bookmarkedLessonIds: updatedBookmarks });
  };

  // Mark Completed Handler
  const handleToggleComplete = async () => {
    if (!user || !currentLesson) return;
    const isCompleted = user.completedLessonIds.includes(currentLesson.id);

    if (!isCompleted) {
      const updated = await ApiService.updateProgress({
        userId: user.id,
        lessonId: currentLesson.id,
        xpEarned: 25
      });
      setUser(updated);
    } else {
      setUser({
        ...user,
        completedLessonIds: user.completedLessonIds.filter(id => id !== currentLesson.id)
      });
    }
  };

  // Quiz Completion Handler
  const handleQuizComplete = async (score: number, total: number, xp: number) => {
    if (!user || !currentModule) return;
    const updated = await ApiService.updateProgress({
      userId: user.id,
      quizId: `${currentModule.id}_quiz`,
      xpEarned: xp
    });
    setUser(updated);
  };

  // Challenge Completion Handler
  const handleSolveChallenge = async (xp: number) => {
    if (!user || !currentModule) return;
    const updated = await ApiService.updateProgress({
      userId: user.id,
      challengeId: `${currentModule.id}_challenge`,
      xpEarned: xp
    });
    setUser(updated);
  };

  // Persona Switch Handler
  const handleSwitchPersona = async (personaId: string) => {
    const profile = await ApiService.getUserProfile(personaId);
    setUser(profile);
  };

  // Microsoft Login Handler
  const handleMicrosoftLogin = async (email: string, name: string) => {
    const profile = await ApiService.loginMicrosoft(email, name);
    setUser(profile);
  };

  if (!user || modules.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="space-y-3 text-center">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-400 font-mono">Initializing .NET Learning Lab Studio...</p>
        </div>
      </div>
    );
  }

  // If in Print Mode, render full-screen printer sheet
  if (isPrintMode) {
    return (
      <PrinterFriendlyView
        modules={modules}
        activeModuleId={activeModuleId}
        onClosePrintMode={() => setIsPrintMode(false)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans">
      {/* Top Navigation Bar */}
      <Header
        user={user}
        personas={personas}
        onSwitchPersona={handleSwitchPersona}
        onOpenDashboard={() => setShowDashboard(true)}
        onOpenLeaderboard={() => setShowLeaderboard(true)}
        onOpenBadges={() => setShowBadges(true)}
        onOpenAuth={() => setShowAuth(true)}
        onTogglePrintMode={() => setIsPrintMode(true)}
        isPrintMode={isPrintMode}
      />

      {/* Main Workspace Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Module Sidebar */}
        <ModuleSidebar
          modules={modules}
          activeModuleId={activeModuleId}
          activeLessonId={activeLessonId}
          activeTab={learningTab}
          completedLessonIds={user.completedLessonIds}
          completedQuizIds={user.completedQuizIds}
          completedChallengeIds={user.completedChallengeIds}
          bookmarkedLessonIds={user.bookmarkedLessonIds}
          onSelectLesson={handleSelectLesson}
          onSelectTab={setLearningTab}
        />

        {/* Resizable Split-Screen Workspace */}
        <SplitView
          leftTitle="Learning Area & Theory"
          rightTitle="Behind-the-Scenes & C# Studio"
          defaultRatio={0.46}
          leftPane={
            <div className="h-full overflow-y-auto">
              {learningTab === 'lesson' && currentLesson && (
                <LessonViewer
                  lesson={currentLesson}
                  module={currentModule}
                  isCompleted={user.completedLessonIds.includes(currentLesson.id)}
                  isBookmarked={user.bookmarkedLessonIds.includes(currentLesson.id)}
                  onToggleComplete={handleToggleComplete}
                  onToggleBookmark={handleToggleBookmark}
                  onLoadCodeIntoEditor={(code) => {
                    setEditorCode(code);
                    setActiveSnippetName(`${currentLesson.title} Snippet`);
                    setAnalysisResult(simulateCodeAnalysis(code));
                  }}
                  onOpenQuizTab={() => setLearningTab('quiz')}
                  onOpenFlashcardsTab={() => setLearningTab('flashcards')}
                  onOpenPrintView={() => setIsPrintMode(true)}
                />
              )}

              {learningTab === 'quiz' && (
                <QuizComponent
                  quizzes={currentModule.quizzes}
                  moduleTitle={currentModule.title}
                  onCompleteQuiz={handleQuizComplete}
                  onBackToLesson={() => setLearningTab('lesson')}
                />
              )}

              {learningTab === 'flashcards' && (
                <FlashcardDeck
                  flashcards={currentModule.flashcards}
                  moduleTitle={currentModule.title}
                  onBackToLesson={() => setLearningTab('lesson')}
                />
              )}

              {learningTab === 'challenge' && currentModule.dragDropChallenges[0] && (
                <DragDropChallengeComponent
                  challenge={currentModule.dragDropChallenges[0]}
                  onSolveChallenge={handleSolveChallenge}
                  onSendToEditor={(code) => {
                    setEditorCode(code);
                    setActiveSnippetName(`${currentModule.title} Puzzle`);
                    setAnalysisResult(simulateCodeAnalysis(code));
                  }}
                  onBackToLesson={() => setLearningTab('lesson')}
                />
              )}
            </div>
          }
          rightPane={
            <div className="h-full flex flex-col overflow-hidden">
              {/* Studio Layout Control Header */}
              <div className="h-9 px-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[11px]">
                  <button
                    onClick={() => setStudioLayout('split')}
                    className={`px-2.5 py-0.5 rounded-md font-semibold transition-all ${
                      studioLayout === 'split'
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Split Studio
                  </button>
                  <button
                    onClick={() => setStudioLayout('editor')}
                    className={`px-2.5 py-0.5 rounded-md font-semibold transition-all ${
                      studioLayout === 'editor'
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    C# Editor Only
                  </button>
                  <button
                    onClick={() => setStudioLayout('visualizer')}
                    className={`px-2.5 py-0.5 rounded-md font-semibold transition-all ${
                      studioLayout === 'visualizer'
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Behind-the-Scenes Only
                  </button>
                </div>

                <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
                  Roslyn Compiler & CoreCLR RyuJIT Virtual Runtime
                </span>
              </div>

              {/* Upper Section: Monaco C# Editor & Behind-the-Scenes */}
              <div className="flex-1 flex flex-col xl:flex-row overflow-hidden border-b border-slate-800">
                {/* C# Code Editor (Shown in 'split' or 'editor' layout) */}
                {studioLayout !== 'visualizer' && (
                  <div
                    className={`flex flex-col overflow-hidden border-b xl:border-b-0 ${
                      studioLayout === 'split' ? 'flex-1 xl:border-r border-slate-800' : 'w-full flex-1'
                    }`}
                  >
                    <CodeEditor
                      code={editorCode}
                      onChange={(val) => {
                        setEditorCode(val);
                        setAnalysisResult(simulateCodeAnalysis(val));
                      }}
                      onRunCode={handleRunCode}
                      onResetCode={() => {
                        if (currentLesson?.starterCode) {
                          setEditorCode(currentLesson.starterCode);
                          setAnalysisResult(simulateCodeAnalysis(currentLesson.starterCode));
                        }
                      }}
                      isRunning={isRunning}
                      activeSnippetName={activeSnippetName}
                      onSelectSnippet={(snipCode, name) => {
                        setEditorCode(snipCode);
                        setActiveSnippetName(name);
                        setAnalysisResult(simulateCodeAnalysis(snipCode));
                      }}
                    />
                  </div>
                )}

                {/* Behind-the-Scenes Runtime & Memory Visualizer (Shown in 'split' or 'visualizer' layout) */}
                {studioLayout !== 'editor' && (
                  <div
                    className={`flex flex-col overflow-hidden bg-slate-950 ${
                      studioLayout === 'split' ? 'flex-1' : 'w-full flex-1'
                    }`}
                  >
                    <BehindTheScenesView
                      analysis={analysisResult}
                      viewMode={viewMode}
                      onToggleViewMode={setViewMode}
                    />
                  </div>
                )}
              </div>

              {/* Lower Section: Real-time Live Console Output (Shown when editor is visible) */}
              {studioLayout !== 'visualizer' && (
                <ConsoleOutput
                  result={executionResult}
                  isRunning={isRunning}
                />
              )}
            </div>
          }
        />
      </div>

      {/* Gamification & Profile Modals */}
      {showDashboard && (
        <DashboardModal
          user={user}
          onClose={() => setShowDashboard(false)}
        />
      )}

      {showBadges && (
        <BadgeCabinet
          badges={user.badges}
          onClose={() => setShowBadges(false)}
        />
      )}

      {showLeaderboard && (
        <LeaderboardModal
          leaderboard={leaderboard}
          onClose={() => setShowLeaderboard(false)}
        />
      )}

      {showAuth && (
        <MicrosoftAuthModal
          personas={personas}
          onSelectPersona={handleSwitchPersona}
          onMicrosoftLogin={handleMicrosoftLogin}
          onClose={() => setShowAuth(false)}
        />
      )}
    </div>
  );
};

export default App;
