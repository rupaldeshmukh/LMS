import React from 'react';
import { UserProfile } from '../../types';
import {
  X,
  Award,
  Flame,
  CheckCircle2,
  Cpu,
  BookOpen,
  Trophy,
  Zap,
  Layers,
  Code
} from 'lucide-react';

interface DashboardModalProps {
  user: UserProfile;
  onClose: () => void;
}

export const DashboardModal: React.FC<DashboardModalProps> = ({
  user,
  onClose
}) => {
  const m = user.milestones;

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 text-slate-200 space-y-6 animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl p-2 bg-slate-800 rounded-2xl border border-slate-700">
              {user.avatar}
            </span>
            <div>
              <h2 className="text-xl font-bold text-white">{user.name}</h2>
              <p className="text-xs text-indigo-400 font-medium">{user.role}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-950 p-3.5 rounded-2xl border border-amber-500/30 text-center space-y-1">
            <Flame className="w-5 h-5 text-amber-500 mx-auto" />
            <div className="text-lg font-extrabold text-amber-400">{user.currentStreak} Days</div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Active Streak</div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-purple-500/30 text-center space-y-1">
            <Award className="w-5 h-5 text-purple-400 mx-auto" />
            <div className="text-lg font-extrabold text-purple-300">{user.totalXp} XP</div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Knowledge</div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-indigo-500/30 text-center space-y-1">
            <BookOpen className="w-5 h-5 text-indigo-400 mx-auto" />
            <div className="text-lg font-extrabold text-indigo-300">{user.completedLessonIds.length}</div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Lessons Done</div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-2xl border border-emerald-500/30 text-center space-y-1">
            <Trophy className="w-5 h-5 text-emerald-400 mx-auto" />
            <div className="text-lg font-extrabold text-emerald-300">{user.badges.filter(b => b.isUnlocked).length}</div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Badges Earned</div>
          </div>
        </div>

        {/* Skill Proficiency Radar Bars */}
        <div className="bg-slate-950 border border-slate-850 rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-400" />
            <span>C# & .NET Skill Proficiency Breakdown</span>
          </h3>

          <div className="space-y-3 text-xs">
            {/* Syntax & Language */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-300">C# Syntax & Foundations</span>
                <span className="text-indigo-400">{m.syntaxMasteryPercentage}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-indigo-500 h-full rounded-full transition-all duration-500" style={{ width: `${m.syntaxMasteryPercentage}%` }} />
              </div>
            </div>

            {/* Memory & GC */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-300">Stack, Heap & Garbage Collection</span>
                <span className="text-purple-400">{m.memoryManagementPercentage}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full transition-all duration-500" style={{ width: `${m.memoryManagementPercentage}%` }} />
              </div>
            </div>

            {/* OOP & Records */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-300">OOP, Records, Structs & Interfaces</span>
                <span className="text-emerald-400">{m.oopProficiencyPercentage}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: `${m.oopProficiencyPercentage}%` }} />
              </div>
            </div>

            {/* Concurrency */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-300">Async/Await & ThreadPool Concurrency</span>
                <span className="text-amber-400">{m.concurrencyProficiencyPercentage}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full transition-all duration-500" style={{ width: `${m.concurrencyProficiencyPercentage}%` }} />
              </div>
            </div>

            {/* Runtime Architecture */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-300">Roslyn AST, CIL Bytecode & RyuJIT</span>
                <span className="text-rose-400">{m.runtimeArchitecturePercentage}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full transition-all duration-500" style={{ width: `${m.runtimeArchitecturePercentage}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
