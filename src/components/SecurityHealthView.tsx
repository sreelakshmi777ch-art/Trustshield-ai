import React from 'react';
import { Lock, ShieldCheck, Smartphone, CheckCircle2, Key, Trash2, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const SecurityHealthView: React.FC = () => {
  const { user, toggleTwoFactor, trustedDevices, removeTrustedDevice, securityScore, recalculateSecurityScore } = useAuth();

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="space-y-1">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 font-bold text-xs">
          <Lock className="w-4 h-4" />
          <span>Identity & Vault Security</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Security Health & Vault
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Manage 2FA authentication, trusted hardware devices, and account encryption parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Security Score Breakdown Card */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">QUANTUM SECURITY SCORE</p>
            <p className="text-5xl font-black text-emerald-400">{securityScore}/100</p>
            <p className="text-xs text-slate-300">Vault status: High Protection Level</p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-300">Two-Factor Authentication (2FA)</span>
              <span className={user?.twoFactorEnabled ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                {user?.twoFactorEnabled ? 'ENABLED (+25 pts)' : 'DISABLED'}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-300">Trusted Hardware Vault</span>
              <span className="text-emerald-400 font-bold">{trustedDevices.length} Devices (+10 pts)</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-300">Email Verification</span>
              <span className="text-emerald-400 font-bold">VERIFIED (+10 pts)</span>
            </div>
          </div>

          <button
            onClick={recalculateSecurityScore}
            className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold transition-all flex items-center justify-center space-x-2"
          >
            <RefreshCw className="w-4 h-4 text-cyan-400" />
            <span>Recalculate Security Score</span>
          </button>
        </div>

        {/* 2FA & Trusted Devices Controls */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 2FA Toggle Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Two-Factor Authentication (2FA)</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Require OTP code for high-risk payouts</p>
              </div>
              <button
                onClick={toggleTwoFactor}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  user?.twoFactorEnabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                    user?.twoFactorEnabled ? 'left-7' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Trusted Devices Manager */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Trusted Hardware Devices ({trustedDevices.length})</h2>
            
            <div className="space-y-3">
              {trustedDevices.map(dev => (
                <div key={dev.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-3">
                    <Smartphone className="w-5 h-5 text-cyan-500" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{dev.deviceName}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">{dev.browserOS} • {dev.ipLocation}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeTrustedDevice(dev.id)}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
