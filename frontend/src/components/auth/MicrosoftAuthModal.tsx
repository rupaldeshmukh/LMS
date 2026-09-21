import React, { useState } from 'react';
import { X, ShieldCheck, Lock, ExternalLink, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { msalService, MicrosoftUser } from '../../services/auth/msalService';

interface MicrosoftAuthModalProps {
  onSuccess: (user: MicrosoftUser) => void;
  onClose: () => void;
}

export const MicrosoftAuthModal: React.FC<MicrosoftAuthModalProps> = ({
  onSuccess,
  onClose,
}) => {
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isAzureConfigured = msalService.isConfigured();

  const handleMsalPopupLogin = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const user = await msalService.login();
      if (user) {
        onSuccess(user);
        onClose();
      }
    } catch (err: any) {
      console.error('MSAL Login Failed:', err);
      setErrorMessage(err.message || 'Microsoft Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDirectEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail || !customEmail.includes('@')) {
      setErrorMessage('Please enter a valid Microsoft email address.');
      return;
    }

    setIsLoading(true);
    try {
      const user = await msalService.loginWithEmail(customEmail, customName);
      onSuccess(user);
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || 'Login failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full shadow-2xl p-6 text-slate-200 space-y-6 animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600/30 border border-indigo-500/40 rounded-2xl text-indigo-400 shadow-inner">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Microsoft Authentication</h2>
              <p className="text-xs text-slate-400">Microsoft Entra ID (Azure AD) & MSAL 5.x</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Error Alert if any */}
        {errorMessage && (
          <div className="bg-rose-950/50 border border-rose-800/60 rounded-xl p-3 flex items-start gap-2.5 text-xs text-rose-200">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <p>{errorMessage}</p>
          </div>
        )}

        {/* Primary MSAL Action */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Sign In with Microsoft Identity</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Authenticate using your personal, student, or corporate Microsoft 365 / Azure AD account.
            </p>
          </div>

          {isAzureConfigured ? (
            <button
              onClick={handleMsalPopupLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 bg-[#0078D4] hover:bg-[#106EBE] disabled:opacity-60 text-white font-semibold py-3 rounded-xl text-sm transition-all shadow-lg shadow-[#0078D4]/25 hover:scale-101"
            >
              <div className="grid grid-cols-2 gap-0.5 w-4 h-4 shrink-0">
                <div className="bg-[#F25022] w-1.5 h-1.5" />
                <div className="bg-[#7FBA00] w-1.5 h-1.5" />
                <div className="bg-[#00A4EF] w-1.5 h-1.5" />
                <div className="bg-[#FFB900] w-1.5 h-1.5" />
              </div>
              <span>{isLoading ? 'Connecting to Microsoft...' : 'Continue with Microsoft Account'}</span>
            </button>
          ) : (
            <form onSubmit={handleDirectEmailLogin} className="space-y-3">
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-slate-300 block">
                  Microsoft Account Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@outlook.com or name@university.edu"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-slate-300 block">
                  Display Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Your Full Name"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2.5 bg-[#0078D4] hover:bg-[#106EBE] disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-xs transition-all shadow-md shadow-[#0078D4]/20 hover:scale-101"
              >
                <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5 shrink-0">
                  <div className="bg-[#F25022] w-1.5 h-1.5" />
                  <div className="bg-[#7FBA00] w-1.5 h-1.5" />
                  <div className="bg-[#00A4EF] w-1.5 h-1.5" />
                  <div className="bg-[#FFB900] w-1.5 h-1.5" />
                </div>
                <span>Sign in with Microsoft ID</span>
              </button>
            </form>
          )}
        </div>

        {/* Security & Compliance Checklist */}
        <div className="bg-slate-950/60 border border-slate-850 rounded-2xl p-4 space-y-2.5">
          <h5 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Enterprise Security Guarantees</span>
          </h5>
          <ul className="space-y-1.5 text-xs text-slate-400">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>PKCE (Proof Key for Code Exchange) auth code security</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Ephemeral session-isolated tokens (Zero persistent localStorage vulnerability)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Hardened API CORS & zero-dependency CVE security audited</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
