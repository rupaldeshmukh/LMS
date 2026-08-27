import {
  CourseModule,
  ExecutionResult,
  CodeAnalysisResult,
  UserProfile,
  LeaderboardEntry,
  StudentPersona,
  Badge
} from '../types';
import { simulateExecution, simulateCodeAnalysis } from './simulator';
import { initialModulesData, studentPersonasData } from '../data/curriculumData';

// Supports ASP.NET Core default port 5191 or 5000
const API_BASE = 'http://localhost:5191/api';

let backendOffline = false;

async function fetchWithFastTimeout(url: string, options: RequestInit = {}, timeoutMs = 600): Promise<Response> {
  if (backendOffline) {
    throw new Error("Backend marked offline");
  }
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (err) {
    clearTimeout(id);
    backendOffline = true;
    // Re-check backend after 30 seconds
    setTimeout(() => { backendOffline = false; }, 30000);
    throw err;
  }
}

export const ApiService = {
  async getModules(): Promise<CourseModule[]> {
    try {
      const res = await fetchWithFastTimeout(`${API_BASE}/curriculum/modules`);
      if (res.ok) return await res.json();
    } catch {
      // Backend offline, fallback to curriculum data instantly
    }
    return initialModulesData;
  },

  async runCode(code: string): Promise<ExecutionResult> {
    try {
      const res = await fetchWithFastTimeout(`${API_BASE}/codeexecution/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      }, 800);

      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Client-side Roslyn Simulator instant fallback
    }
    return simulateExecution(code);
  },

  async analyzeCode(code: string): Promise<CodeAnalysisResult> {
    try {
      const res = await fetchWithFastTimeout(`${API_BASE}/codeexecution/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      }, 500);

      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback
    }
    return simulateCodeAnalysis(code);
  },

  async getUserProfile(userId = 'user_alex'): Promise<UserProfile> {
    try {
      const res = await fetchWithFastTimeout(`${API_BASE}/user/profile?userId=${userId}`, {}, 400);
      if (res.ok) return await res.json();
    } catch {
      // Fallback
    }

    const persona = studentPersonasData.find((p: StudentPersona) => p.id === userId) || studentPersonasData[0];
    return {
      id: persona.id,
      name: persona.name,
      email: persona.email,
      avatar: persona.avatar,
      role: persona.role,
      totalXp: persona.totalXp,
      currentStreak: persona.streakDays,
      bestStreak: 12,
      completedLessonIds: ['ch1_less1'],
      completedQuizIds: ['ch1_quiz'],
      completedChallengeIds: ['ch1_challenge'],
      bookmarkedLessonIds: ['ch2_less1', 'ch5_less1'],
      badges: [
        { id: 'badge_first_code', title: 'First Execution', description: 'Run your very first C# program in the online coding editor.', icon: '⚡', category: 'Basics', xpReward: 50, isUnlocked: true, criteria: 'Execute code 1 time' },
        { id: 'badge_stack_master', title: 'Stack Master', description: 'Complete the Stack vs Heap memory allocation lesson.', icon: '📚', category: 'Memory', xpReward: 100, isUnlocked: false, criteria: 'Finish Module 2 Lesson 1' },
        { id: 'badge_gc_conqueror', title: 'GC Conqueror', description: 'Understand Generations 0, 1, 2 and trigger a simulated Garbage Collection.', icon: '🧹', category: 'Memory', xpReward: 150, isUnlocked: false, criteria: 'Finish Module 5 Lesson 1' },
        { id: 'badge_streak_fire', title: 'Streak Flame', description: 'Maintain a 5-day continuous learning streak.', icon: '🔥', category: 'General', xpReward: 120, isUnlocked: persona.streakDays >= 5, criteria: '5 consecutive active days' },
        { id: 'badge_century_club', title: '500 XP Club', description: 'Earn more than 500 total knowledge XP points.', icon: '🏅', category: 'General', xpReward: 150, isUnlocked: persona.totalXp >= 500, criteria: 'Reach 500+ XP' }
      ],
      joinedDate: new Date(Date.now() - 14 * 86400000).toISOString(),
      lastActiveDate: new Date().toISOString(),
      milestones: {
        syntaxMasteryPercentage: 65,
        memoryManagementPercentage: 40,
        oopProficiencyPercentage: 30,
        concurrencyProficiencyPercentage: 20,
        runtimeArchitecturePercentage: 25,
        totalCodeRuns: 15,
        totalChallengesSolved: 2
      }
    };
  },

  async updateProgress(params: { userId?: string; lessonId?: string; quizId?: string; challengeId?: string; xpEarned: number }): Promise<UserProfile> {
    try {
      const res = await fetchWithFastTimeout(`${API_BASE}/user/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      }, 400);
      if (res.ok) return await res.json();
    } catch {
      // Fallback
    }

    // Local fallback update
    const profile = await this.getUserProfile(params.userId);
    if (params.lessonId && !profile.completedLessonIds.includes(params.lessonId)) {
      profile.completedLessonIds.push(params.lessonId);
    }
    if (params.quizId && !profile.completedQuizIds.includes(params.quizId)) {
      profile.completedQuizIds.push(params.quizId);
    }
    if (params.challengeId && !profile.completedChallengeIds.includes(params.challengeId)) {
      profile.completedChallengeIds.push(params.challengeId);
    }
    profile.totalXp += params.xpEarned;
    return profile;
  },

  async getLeaderboard(): Promise<LeaderboardEntry[]> {
    try {
      const res = await fetchWithFastTimeout(`${API_BASE}/leaderboard`, {}, 400);
      if (res.ok) return await res.json();
    } catch {
      // Fallback
    }

    return [
      { rank: 1, userId: "user_taylor", name: "Taylor Reed", avatar: "⚡", title: "CLR Architect", totalXp: 1250, lessonsCompleted: 8, badgesCount: 9, streakDays: 14 },
      { rank: 2, userId: "user_jordan", name: "Jordan Chen", avatar: "🛠️", title: "OOP Specialist", totalXp: 890, lessonsCompleted: 6, badgesCount: 6, streakDays: 8 },
      { rank: 3, userId: "user_alex", name: "Alex Rivera", avatar: "🎓", title: "C# Explorer", totalXp: 420, lessonsCompleted: 2, badgesCount: 3, streakDays: 5, isCurrentUser: true },
      { rank: 4, userId: "user_maya", name: "Maya Patel", avatar: "🌟", title: "Code Craftsperson", totalXp: 380, lessonsCompleted: 3, badgesCount: 3, streakDays: 4 },
      { rank: 5, userId: "user_liam", name: "Liam Novak", avatar: "🚀", title: "Async Apprentice", totalXp: 310, lessonsCompleted: 2, badgesCount: 2, streakDays: 2 }
    ];
  },

  async getPersonas(): Promise<StudentPersona[]> {
    try {
      const res = await fetchWithFastTimeout(`${API_BASE}/user/personas`, {}, 400);
      if (res.ok) return await res.json();
    } catch {
      // Fallback
    }
    return studentPersonasData;
  },

  async loginMicrosoft(email: string, name: string): Promise<UserProfile> {
    try {
      const res = await fetchWithFastTimeout(`${API_BASE}/auth/microsoft-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, userName: name })
      }, 500);
      if (res.ok) {
        const data = await res.json();
        return data.profile;
      }
    } catch {
      // Fallback
    }

    return {
      id: `ms_${Date.now()}`,
      name: name || 'Microsoft Student',
      email: email || 'student@microsoft.com',
      avatar: '🟦',
      role: 'Azure AD Authenticated Learner',
      totalXp: 100,
      currentStreak: 1,
      bestStreak: 1,
      completedLessonIds: [],
      completedQuizIds: [],
      completedChallengeIds: [],
      bookmarkedLessonIds: [],
      badges: [],
      joinedDate: new Date().toISOString(),
      lastActiveDate: new Date().toISOString(),
      milestones: {
        syntaxMasteryPercentage: 10,
        memoryManagementPercentage: 0,
        oopProficiencyPercentage: 0,
        concurrencyProficiencyPercentage: 0,
        runtimeArchitecturePercentage: 0,
        totalCodeRuns: 0,
        totalChallengesSolved: 0
      }
    };
  }
};
