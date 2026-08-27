import React from 'react';
import { LeaderboardEntry } from '../../types';
import { X, Trophy, Medal, Flame, Award } from 'lucide-react';

interface LeaderboardModalProps {
  leaderboard: LeaderboardEntry[];
  onClose: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  leaderboard,
  onClose
}) => {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 text-slate-200 space-y-6 animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-emerald-400" />
            <div>
              <h2 className="text-xl font-bold text-white">Classroom Leaderboard</h2>
              <p className="text-xs text-slate-400">See how your C# learning progress compares with peers!</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Leaderboard Table List */}
        <div className="space-y-2">
          {leaderboard.map((entry) => {
            const isTop3 = entry.rank <= 3;
            return (
              <div
                key={entry.userId}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all ${
                  entry.isCurrentUser
                    ? 'bg-indigo-950/60 border-indigo-500/80 shadow-md ring-1 ring-indigo-500'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {/* Rank Badge */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs font-mono shrink-0 ${
                    entry.rank === 1
                      ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30'
                      : entry.rank === 2
                      ? 'bg-slate-300 text-slate-950'
                      : entry.rank === 3
                      ? 'bg-amber-700 text-amber-100'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {entry.rank}
                  </div>

                  <span className="text-xl shrink-0">{entry.avatar}</span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-xs text-white truncate">{entry.name}</h4>
                      {entry.isCurrentUser && (
                        <span className="text-[10px] bg-indigo-600 text-white px-1.5 py-0.2 rounded-full font-semibold">
                          You
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-400 truncate">{entry.title}</p>
                  </div>
                </div>

                {/* Score & Badges */}
                <div className="flex items-center gap-4 text-right shrink-0">
                  <div className="flex items-center gap-1 text-xs text-amber-400 font-semibold">
                    <Flame className="w-3.5 h-3.5 fill-amber-500" />
                    <span>{entry.streakDays}d</span>
                  </div>

                  <div className="text-xs font-extrabold text-purple-300 bg-purple-950/60 border border-purple-800/40 px-2.5 py-1 rounded-xl font-mono">
                    {entry.totalXp} XP
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
