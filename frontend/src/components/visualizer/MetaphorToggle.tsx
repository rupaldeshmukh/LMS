import React from 'react';
import { Sparkles, Terminal } from 'lucide-react';

interface MetaphorToggleProps {
  viewMode: 'simple' | 'advanced';
  onToggle: (mode: 'simple' | 'advanced') => void;
}

export const MetaphorToggle: React.FC<MetaphorToggleProps> = ({
  viewMode,
  onToggle
}) => {
  return (
    <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs">
      <button
        onClick={() => onToggle('simple')}
        className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-medium transition-all ${
          viewMode === 'simple'
            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm font-semibold'
            : 'text-slate-400 hover:text-slate-200'
        }`}
        title="Beginner-friendly visual analogies (Lunchbox, Warehouse, Cleaning Robot)"
      >
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        <span>Simple View (Metaphors)</span>
      </button>

      <button
        onClick={() => onToggle('advanced')}
        className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-medium transition-all ${
          viewMode === 'advanced'
            ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-sm font-semibold'
            : 'text-slate-400 hover:text-slate-200'
        }`}
        title="Technical runtime details (Memory addresses 0x00A1F0, CIL opcodes, RyuJIT tiering)"
      >
        <Terminal className="w-3.5 h-3.5 text-indigo-400" />
        <span>Advanced View (CLR/IL)</span>
      </button>
    </div>
  );
};
