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
import { Workspace4Col } from './components/layout/Workspace4Col';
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
import { initialModulesData } from './data/curriculumData';
import { ThemeMode } from './types';
import { msalService, MicrosoftUser } from './services/auth/msalService';

export const App: React.FC = () => {
  // Theme Mode: 1. Day (White), 2. Slate (Current Navy), 3. Night (OLED Black)
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    return (localStorage.getItem('dotnet_learnlab_theme') as ThemeMode) || 'slate';
  });

  // Curriculum & Navigation State
  const [modules, setModules] = useState<CourseModule[]>([]);
  const [activeModuleId, setActiveModuleId] = useState<string>('ch1');
  const [activeLessonId, setActiveLessonId] = useState<string>('ch1_less1');
  const [learningTab, setLearningTab] = useState<'lesson' | 'quiz' | 'flashcards' | 'challenge' | 'cheatsheet'>('lesson');

  // User Profile & Authentication State
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  // Modals
  const [showDashboard, setShowDashboard] = useState(false);
  const [showBadges, setShowBadges] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [isPrintMode, setIsPrintMode] = useState(false);

  // Editor & Execution State
  const defaultStarter = initialModulesData[0]?.lessons[0]?.starterCode || `using System;\n\nclass Program\n{\n    static void Main()\n    {\n        string name = "Student";\n        int streak = 1;\n        Console.WriteLine($"Hello, {name}! Welcome to C# 13 & .NET 9.");\n    }\n}`;
  const [editorCode, setEditorCode] = useState<string>(defaultStarter);
  const [activeSnippetName, setActiveSnippetName] = useState<string>('Ch 1 Lesson 1 (Starter)');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [analysisResult, setAnalysisResult] = useState<CodeAnalysisResult>(() => simulateCodeAnalysis(defaultStarter));

  // Visualizer View Mode: Simple (Metaphors) vs Advanced (Technical CLR)
  const [viewMode, setViewMode] = useState<'simple' | 'advanced'>('simple');

  // Sync Theme Mode to document root class and localStorage
  useEffect(() => {
    document.documentElement.className = `theme-${themeMode}`;
    localStorage.setItem('dotnet_learnlab_theme', themeMode);
  }, [themeMode]);

  // Load initial data and initialize MSAL authentication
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

      // Initialize Microsoft MSAL
      try {
        await msalService.initialize();
        const activeMsUser = await msalService.getCurrentUser();
        if (activeMsUser) {
          const profile = await ApiService.loginMicrosoft(activeMsUser.email, activeMsUser.name);
          setUser(profile);
          setIsAuthenticated(true);
        } else {
          // Default unauthenticated guest profile
          const guestProfile: UserProfile = {
            id: 'guest_student',
            name: 'Guest Learner',
            email: '',
            avatar: '🌱',
            role: 'C# & .NET Explorer',
            totalXp: 0,
            currentStreak: 0,
            bestStreak: 0,
            completedLessonIds: [],
            completedQuizIds: [],
            completedChallengeIds: [],
            bookmarkedLessonIds: [],
            badges: [],
            joinedDate: new Date().toISOString(),
            lastActiveDate: new Date().toISOString(),
            milestones: {
              syntaxMasteryPercentage: 0,
              memoryManagementPercentage: 0,
              oopProficiencyPercentage: 0,
              concurrencyProficiencyPercentage: 0,
              runtimeArchitecturePercentage: 0,
              totalCodeRuns: 0,
              totalChallengesSolved: 0
            }
          };
          setUser(guestProfile);
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.warn('MSAL initialization check error:', err);
        const fallback = await ApiService.getUserProfile('user_guest');
        setUser(fallback);
      }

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
    if (les && les.starterCode && les.learningGuide?.runMode !== 'local-project') {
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

  // Microsoft Login Success Handler
  const handleMicrosoftLoginSuccess = async (msUser: MicrosoftUser) => {
    const profile = await ApiService.loginMicrosoft(msUser.email, msUser.name);
    setUser(profile);
    setIsAuthenticated(true);
    setShowAuth(false);
  };

  // Microsoft Logout Handler
  const handleLogout = async () => {
    await msalService.logout();
    setIsAuthenticated(false);
    const guestProfile: UserProfile = {
      id: 'guest_student',
      name: 'Guest Learner',
      email: '',
      avatar: '🌱',
      role: 'C# & .NET Explorer',
      totalXp: 0,
      currentStreak: 0,
      bestStreak: 0,
      completedLessonIds: [],
      completedQuizIds: [],
      completedChallengeIds: [],
      bookmarkedLessonIds: [],
      badges: [],
      joinedDate: new Date().toISOString(),
      lastActiveDate: new Date().toISOString(),
      milestones: {
        syntaxMasteryPercentage: 0,
        memoryManagementPercentage: 0,
        oopProficiencyPercentage: 0,
        concurrencyProficiencyPercentage: 0,
        runtimeArchitecturePercentage: 0,
        totalCodeRuns: 0,
        totalChallengesSolved: 0
      }
    };
    setUser(guestProfile);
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
        isAuthenticated={isAuthenticated}
        themeMode={themeMode}
        onToggleTheme={setThemeMode}
        onOpenDashboard={() => setShowDashboard(true)}
        onOpenLeaderboard={() => setShowLeaderboard(true)}
        onOpenBadges={() => setShowBadges(true)}
        onOpenAuth={() => setShowAuth(true)}
        onLogout={handleLogout}
        onTogglePrintMode={() => setIsPrintMode(true)}
        isPrintMode={isPrintMode}
      />

      {/* Main 4-Column Workspace Grid */}
      <Workspace4Col
        activeLessonTitle={currentLesson?.title}
        /* COLUMN 1: Content & Modules Tree */
        contentCol={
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
        }
        /* COLUMN 2: Learning Area & Theory */
        theoryCol={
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
        /* COLUMN 3: C# Code Studio */
        editorCol={
          <div className="h-full flex flex-col min-h-0">
            <div className="flex-1 min-h-0 flex flex-col relative">
              <CodeEditor
                code={editorCode}
                themeMode={themeMode}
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

            {/* Real-time Console Output */}
            <ConsoleOutput
              result={executionResult}
              isRunning={isRunning}
              onRunCode={handleRunCode}
            />
          </div>
        }
        /* COLUMN 4: Behind the Scene Runtime Lab */
        runtimeCol={
          <BehindTheScenesView
            analysis={analysisResult}
            viewMode={viewMode}
            onToggleViewMode={setViewMode}
          />
        }
      />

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
          onSuccess={handleMicrosoftLoginSuccess}
          onClose={() => setShowAuth(false)}
        />
      )}
    </div>
  );
};

export default App;
