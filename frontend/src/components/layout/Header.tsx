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
  ShieldCheck,
  LogOut,
  UserCheck
} from 'lucide-react';
import { UserProfile, StudentPersona, ThemeMode } from '../../types';

interface HeaderProps {
  user: UserProfile;
  personas?: StudentPersona[];
  isAuthenticated?: boolean;
  themeMode: ThemeMode;
  onToggleTheme: (mode: ThemeMode) => void;
  onSwitchPersona?: (personaId: string) => void;
  onOpenDashboard: () => void;
  onOpenLeaderboard: () => void;
  onOpenBadges: () => void;
  onOpenAuth: () => void;
  onLogout?: () => void;
  onTogglePrintMode: () => void;
  isPrintMode: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  personas,
  isAuthenticated = false,
  themeMode,
  onToggleTheme,
  onSwitchPersona,
  onOpenDashboard,
  onOpenLeaderboard,
  onOpenBadges,
  onOpenAuth,
  onLogout,
  onTogglePrintMode,
  isPrintMode
}) => {
  const [accountDropdownOpen, setAccountDropdownOpen] = React.useState(false);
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

      {/* Center Actions: Theme Selector */}
      <div className="flex items-center gap-1.5 sm:gap-3">
        {/* 3-Stage Display Theme Toggle */}
        <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-xs">
          {/* Day Mode (White Display) */}
          <button
            onClick={() => onToggleTheme('light')}
            title="Day Mode: Neumorphism.io soft UI light display"
            className={`flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-all ${
              themeMode === 'light'
                ? 'bg-amber-400 text-black font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">Day</span>
          </button>

          {/* Slate Mode (Classroom UI) */}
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

          {/* Night Mode (Neumorphic Dark) */}
          <button
            onClick={() => onToggleTheme('oled')}
            title="Night Mode: Neumorphism.io soft UI dark display"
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
          className={`h-8 flex items-center gap-1.5 px-2.5 rounded-lg text-xs font-semibold transition-all border ${
            isPrintMode
              ? 'bg-amber-400 text-black border-amber-300 shadow-md font-bold'
              : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
          }`}
        >
          <Printer className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{isPrintMode ? 'Back to Lab' : 'Print Notes'}</span>
        </button>
      </div>

      {/* Right Actions: Microsoft Authentication & Account */}
      <div className="flex items-center gap-2 relative">
        {!isAuthenticated ? (
          <button
            onClick={onOpenAuth}
            className="h-8 flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] text-white px-3 rounded-lg text-xs font-semibold shadow-md shadow-[#0078D4]/20 transition-all hover:scale-102"
            title="Sign in with your Microsoft Work, School, or Personal Account"
          >
            <div className="grid grid-cols-2 gap-0.5 w-3 h-3 shrink-0">
              <div className="bg-[#F25022] w-1.5 h-1.5" />
              <div className="bg-[#7FBA00] w-1.5 h-1.5" />
              <div className="bg-[#00A4EF] w-1.5 h-1.5" />
              <div className="bg-[#FFB900] w-1.5 h-1.5" />
            </div>
            <span>Sign in with Microsoft</span>
          </button>
        ) : (
          <div className="relative">
            <button
              onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
              className="h-8 flex items-center gap-2 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-600 px-2.5 rounded-lg text-xs transition-all"
            >
              <div className="w-5 h-5 rounded-full bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-xs shrink-0">
                {user.avatar || '💻'}
              </div>
              <div className="text-left hidden sm:flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-semibold text-slate-200 text-xs">{user.name}</span>
                <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 bg-emerald-950/60 border border-emerald-800/40 px-1.5 py-0.5 rounded leading-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>Entra ID</span>
                </span>
              </div>
              <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
            </button>

            {/* Authenticated Account Menu */}
            {accountDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-slate-850 border border-slate-700 rounded-2xl shadow-2xl z-50 p-3 text-xs space-y-3">
                <div className="flex items-center gap-2.5 pb-2 border-b border-slate-700/80">
                  <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-base">
                    🛡️
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-100 truncate">{user.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{user.email || 'microsoft.user@domain.com'}</p>
                    <span className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-300 bg-emerald-950/80 border border-emerald-800/40 px-1.5 py-0.2 rounded mt-0.5">
                      <UserCheck className="w-2.5 h-2.5" />
                      Entra Verified
                    </span>
                  </div>
                </div>

                {/* Learning Stats */}
                <div className="grid grid-cols-2 gap-2 bg-slate-900/90 p-2 rounded-xl border border-slate-800">
                  <div className="text-center p-1">
                    <p className="text-[10px] text-slate-400">Total XP</p>
                    <p className="text-xs font-bold text-indigo-300">{user.totalXp} XP</p>
                  </div>
                  <div className="text-center p-1 border-l border-slate-800">
                    <p className="text-[10px] text-slate-400">Streak</p>
                    <p className="text-xs font-bold text-amber-400">{user.currentStreak} Days 🔥</p>
                  </div>
                </div>

                {/* Dashboard, Ranks & Badges Actions */}
                <div className="space-y-1.5">
                  <button
                    onClick={() => {
                      setAccountDropdownOpen(false);
                      onOpenDashboard();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 font-medium transition-colors"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Learning Dashboard & Milestones</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setAccountDropdownOpen(false);
                        onOpenLeaderboard();
                      }}
                      className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-750 border border-slate-700 text-slate-300 text-[11px] font-medium transition-colors"
                    >
                      <Trophy className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Classroom Ranks</span>
                    </button>

                    <button
                      onClick={() => {
                        setAccountDropdownOpen(false);
                        onOpenBadges();
                      }}
                      className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-750 border border-slate-700 text-slate-300 text-[11px] font-medium transition-colors"
                    >
                      <Award className="w-3.5 h-3.5 text-purple-400" />
                      <span>Badges</span>
                    </button>
                  </div>
                </div>

                {/* Sign Out Action */}
                {onLogout && (
                  <div className="pt-2 border-t border-slate-700/60">
                    <button
                      onClick={() => {
                        setAccountDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/40 text-rose-300 font-medium py-1.5 rounded-xl transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
