import React, { useState } from 'react';
import { StudentPersona, UserProfile } from '../../types';
import { X, ShieldCheck, User, Sparkles, CheckCircle2 } from 'lucide-react';

interface MicrosoftAuthModalProps {
  personas: StudentPersona[];
  onSelectPersona: (personaId: string) => void;
  onMicrosoftLogin: (email: string, name: string) => void;
  onClose: () => void;
}

export const MicrosoftAuthModal: React.FC<MicrosoftAuthModalProps> = ({
  personas,
  onSelectPersona,
  onMicrosoftLogin,
  onClose
}) => {
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail) return;
    onMicrosoftLogin(customEmail, customName || 'Microsoft Student');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full shadow-2xl p-6 text-slate-200 space-y-6 animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-600/30 border border-indigo-500/40 rounded-xl text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Student Authentication</h2>
              <p className="text-xs text-slate-400">Microsoft Azure AD / MSAL Integration</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Microsoft Sign-In Simulated Action */}
        <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4 space-y-3">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Sign In with Microsoft Account (Azure AD)
          </h4>

          <form onSubmit={handleCustomLogin} className="space-y-2.5">
            <input
              type="text"
              placeholder="Your Full Name (e.g. Maya Patel)"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <input
              type="email"
              placeholder="school.email@university.edu or @microsoft.com"
              value={customEmail}
              onChange={(e) => setCustomEmail(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] text-white font-semibold py-2 rounded-xl text-xs transition-colors shadow-md shadow-[#0078D4]/20"
            >
              <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5 shrink-0">
                <div className="bg-[#F25022] w-1.5 h-1.5" />
                <div className="bg-[#7FBA00] w-1.5 h-1.5" />
                <div className="bg-[#00A4EF] w-1.5 h-1.5" />
                <div className="bg-[#FFB900] w-1.5 h-1.5" />
              </div>
              <span>Sign in with Microsoft Identity</span>
            </button>
          </form>
        </div>

        {/* Quick Student Persona Switcher */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-300 uppercase tracking-wider">Or Switch Demo Student Profile:</span>
            <span className="text-[10px] text-slate-500">Instant test accounts</span>
          </div>

          <div className="space-y-1.5">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  onSelectPersona(p.id);
                  onClose();
                }}
                className="w-full flex items-center justify-between p-2.5 bg-slate-950/80 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 rounded-xl text-xs text-left transition-all"
              >
                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                  <span className="text-xl shrink-0">{p.avatar}</span>
                  <div className="truncate">
                    <p className="font-bold text-slate-200">{p.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{p.role}</p>
                  </div>
                </div>

                <span className="text-[10px] font-mono text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-800/40 shrink-0">
                  {p.totalXp} XP
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
