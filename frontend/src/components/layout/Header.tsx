import React from 'react';
import {
  Code2,
  Flame,
  Award,
  Printer,
  ChevronDown,
  Sun,
  Moon,
  Sparkles,
  Trophy,
  LayoutDashboard,
  ShieldCheck
} from 'lucide-react';
import { UserProfile, StudentPersona, ThemeMode } from '../../types';

interface HeaderProps {
  user: UserProfile;
  personas: StudentPersona[];
  themeMode: ThemeMode;
  onToggleTheme: (mode: ThemeMode) => void;
  onSwitchPersona: (personaId: string) => void;
  onOpenDashboard: () => void;
  onOpenLeaderboard: () => void;
  onOpenBadges: () => void;
  onOpenAuth: () => void;
  onTogglePrintMode: () => void;
  isPrintMode: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  personas,
  themeMode,
  onToggleTheme,
  onSwitchPersona,
  onOpenDashboard,
  onOpenLeaderboard,
  onOpenBadges,
  onOpenAuth,
  onTogglePrintMode,
  isPrintMode
}) => {
  const [personaDropdownOpen, setPersonaDropdownOpen] = React.useState(false);
  const isLight = themeMode === 'light';

  return (
    <header className="h-14 px-4 bg-slate-900 border-b border-slate-800 text-white flex items-center justify-between sticky top-0 z-40 shadow-xs print:hidden transition-colors">
      {/* Brand & Title */}
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl text-white shadow-md shadow-indigo-500/20 flex items-center justify-center shrink-0">
          <Code2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-sm sm:text-base tracking-tight text-white flex items-center gap-1.5">
              .NET <span className={isLight ? "text-slate-900 font-extrabold" : "text-indigo-400"}>LearnLab</span>
            </h1>
            <span className="hidden md:inline bg-indigo-100 dark:bg-indigo-950 text-indigo-950 dark:text-indigo-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-300 dark:border-indigo-700/50 header-studio-tag">
              Interactive C# Studio
            </span>
          </div>
          <p className="text-[11px] text-slate-400 hidden sm:block">
            Split-Screen C# Virtual Classroom & Behind-the-Scenes Runtime Lab
          </p>
        </div>
      </div>

      {/* Center Actions: Gamification Stats & Theme Selector */}
      <div className="flex items-center gap-1.5 sm:gap-3">
        {/* Streak Counter */}
        <button
          onClick={onOpenDashboard}
          title="Daily Learning Streak"
          className="flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-750 border border-amber-500/40 px-2.5 py-1 rounded-lg text-xs font-semibold text-amber-400 transition-all hover:scale-105"
        >
          <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span className="font-bold">{user.currentStreak} Day Streak</span>
        </button>

        {/* XP Points */}
        <button
          onClick={onOpenBadges}
          title="Total Knowledge XP"
          className="flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-750 border border-purple-500/40 px-2.5 py-1 rounded-lg text-xs font-semibold text-purple-300 transition-all hover:scale-105"
        >
          <Award className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-bold">{user.totalXp} XP</span>
        </button>

        {/* Leaderboard Button */}
        <button
          onClick={onOpenLeaderboard}
          title="Classroom Leaderboard"
          className="hidden md:flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-750 border border-emerald-500/40 px-2.5 py-1 rounded-lg text-xs font-semibold text-emerald-400 transition-all hover:scale-105"
        >
          <Trophy className="w-3.5 h-3.5 text-emerald-400" />
          <span>Ranks</span>
        </button>

        {/* Dashboard Modal Button */}
        <button
          onClick={onOpenDashboard}
          title="Student Milestones & Radar"
          className="hidden lg:flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-750 border border-blue-500/40 px-2.5 py-1 rounded-lg text-xs font-semibold text-blue-400 transition-all hover:scale-105"
        >
          <LayoutDashboard className="w-3.5 h-3.5 text-blue-400" />
          <span>Milestones</span>
        </button>

        {/* 3-Stage Display Theme Toggle */}
        <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-xs">
          {/* Day Mode (White Display) */}
          <button
            onClick={() => onToggleTheme('light')}
            title="Day Mode: High-contrast white display"
            className={`flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-all ${
              themeMode === 'light'
                ? 'bg-amber-400 text-black font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">Day</span>
          </button>

          {/* Slate Mode (Current UI) */}
          <button
            onClick={() => onToggleTheme('slate')}
            title="Slate Mode: Modern deep navy & slate classroom"
            className={`flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-all ${
              themeMode === 'slate'
                ? 'bg-indigo-600 text-white font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span className="hidden sm:inline">Slate</span>
          </button>

          {/* OLED Night Mode (Pure Black) */}
          <button
            onClick={() => onToggleTheme('oled')}
            title="Night Mode: OLED pitch black & high contrast"
            className={`flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-all ${
              themeMode === 'oled'
                ? 'bg-purple-600 text-white font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Moon className="w-3.5 h-3.5 text-purple-300" />
            <span className="hidden sm:inline">Night</span>
          </button>
        </div>

        {/* Print / Study Cheatsheet Mode Toggle */}
        <button
          onClick={onTogglePrintMode}
          title="Toggle Black & White Printer-Friendly Study Cheatsheet"
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all border ${
            isPrintMode
              ? 'bg-amber-400 text-black border-amber-300 shadow-md font-bold'
              : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
          }`}
        >
          <Printer className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{isPrintMode ? 'Back to Lab' : 'Print Notes'}</span>
        </button>
      </div>

      {/* Right Actions: Persona Switcher & Microsoft Auth */}
      <div className="flex items-center gap-2 relative">
        <div className="relative">
          <button
            onClick={() => setPersonaDropdownOpen(!personaDropdownOpen)}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-600 px-2.5 py-1 rounded-lg text-xs transition-all"
          >
            <span className="text-base">{user.avatar}</span>
            <div className="text-left hidden sm:block">
              <p className="font-semibold text-slate-200 leading-tight">{user.name}</p>
              <p className="text-[10px] text-slate-400">{user.role}</p>
            </div>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {/* Persona Selection Dropdown */}
          {personaDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl z-50 p-2 text-xs">
              <div className="px-2 py-1.5 border-b border-slate-700/60 mb-1">
                <p className="font-semibold text-slate-300">Switch Student Persona</p>
                <p className="text-[11px] text-slate-400">Test different skill levels & data</p>
              </div>
              <div className="space-y-1">
                {personas.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onSwitchPersona(p.id);
                      setPersonaDropdownOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                      user.id === p.id
                        ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 font-semibold'
                        : 'hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    <span className="text-lg">{p.avatar}</span>
                    <div className="flex-1 truncate">
                      <p className="font-medium text-slate-200">{p.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{p.role}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-2 pt-2 border-t border-slate-700/60">
                <button
                  onClick={() => {
                    setPersonaDropdownOpen(false);
                    onOpenAuth();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-1.5 rounded-lg transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Microsoft Azure AD Login</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
