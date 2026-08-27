import React from 'react';
import { Badge } from '../../types';
import { X, Award, CheckCircle2, Lock } from 'lucide-react';

interface BadgeCabinetProps {
  badges: Badge[];
  onClose: () => void;
}

export const BadgeCabinet: React.FC<BadgeCabinetProps> = ({
  badges,
  onClose
}) => {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 text-slate-200 space-y-6 animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-purple-400" />
            <div>
              <h2 className="text-xl font-bold text-white">Achievements & Badges Cabinet</h2>
              <p className="text-xs text-slate-400">Unlock badges by learning concepts, completing quizzes, and solving coding challenges.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badge Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                b.isUnlocked
                  ? 'bg-gradient-to-br from-purple-950/40 to-slate-900 border-purple-500/50 shadow-md'
                  : 'bg-slate-950/60 border-slate-800/80 opacity-60'
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                b.isUnlocked
                  ? 'bg-purple-900/40 border border-purple-500/60 shadow-inner'
                  : 'bg-slate-800 border border-slate-700 grayscale'
              }`}>
                {b.isUnlocked ? b.icon : '🔒'}
              </div>

              <div className="space-y-1 flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-white truncate">{b.title}</h4>
                  <span className="text-[10px] font-mono text-purple-300 font-bold bg-purple-950/60 px-1.5 py-0.5 rounded border border-purple-800/40">
                    +{b.xpReward} XP
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                  {b.description}
                </p>
                <div className="text-[10px] text-slate-500 font-mono pt-1">
                  Criteria: {b.criteria}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
