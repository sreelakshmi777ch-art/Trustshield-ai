import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  KeyRound,
  CheckCircle2,
  XCircle,
  Clock,
  Smartphone,
  Send,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SmartApprovalsView: React.FC = () => {
  const {
    transactions,
    approveTransaction,
    rejectTransaction,
    pendingSmartApproval
  } = useApp();

  const [otpCode, setOtpCode] = useState(['', '', '', '', '', '']);
  const [verifying, setVerifying] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [activeTxId, setActiveTxId] = useState<string | null>(
    pendingSmartApproval?.id || transactions.find(t => t.status === 'Pending')?.id || null
  );

  const pendingList = transactions.filter(t => t.status === 'Pending' || t.requiresSmartApproval);
  const activeTx = transactions.find(t => t.id === activeTxId) || pendingList[0];

  const handleOtpChange = (index: number, val: string) => {
    if (val.length > 1) val = val[0];
    const newOtp = [...otpCode];
    newOtp[index] = val;
    setOtpCode(newOtp);

    // Auto focus next input
    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleVerifyAndApprove = async () => {
    if (!activeTx) return;
    setVerifying(true);
    await new Promise(r => setTimeout(r, 800)); // Simulate cryptographic OTP match
    approveTransaction(activeTx.id);
    setVerifying(false);
    setOtpCode(['', '', '', '', '', '']);
    setOtpSent(false);
  };

  const handleReject = (id: string) => {
    rejectTransaction(id);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 font-bold text-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>Smart OTP Circuit & Sandbox Hold</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Smart Transaction Approvals
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
          High-risk or abnormal payments are automatically paused in a 5-minute security hold queue. Authenticate via SMS 2FA OTP or biometric key to authorize funds release.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Pending Held Transactions List */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            HELD TRANSACTIONS ({pendingList.length})
          </h2>

          {pendingList.length === 0 ? (
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <p className="text-xs font-bold text-slate-900 dark:text-white">No Transactions Held</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">All recent transactions cleared automated risk screening.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingList.map(tx => (
                <div
                  key={tx.id}
                  onClick={() => setActiveTxId(tx.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    activeTx?.id === tx.id
                      ? 'bg-amber-500/10 border-amber-500 shadow-md'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-xs text-slate-900 dark:text-white">{tx.merchant}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">{tx.category} • {tx.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-extrabold text-xs text-slate-900 dark:text-white">
                        {tx.currency} ${tx.amount.toFixed(2)}
                      </p>
                      <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">
                        HOLD FOR OTP
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Verification Modal / Panel */}
        <div className="lg:col-span-7">
          {activeTx ? (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider">
                    SECURITY HOLD QUEUE • ID: {activeTx.id}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{activeTx.merchant}</h2>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-slate-900 dark:text-white">${activeTx.amount.toFixed(2)}</p>
                  <span className="text-[10px] text-slate-400">Risk Score: {activeTx.riskScore}/100</span>
                </div>
              </div>

              {/* Hold Reason Box */}
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 space-y-1">
                <div className="flex items-center space-x-2 text-xs font-bold text-amber-700 dark:text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Why Was This Transaction Paused?</span>
                </div>
                <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                  {activeTx.explainableReason}
                </p>
              </div>

              {/* 2FA OTP Step */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-4 text-center">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
                  <KeyRound className="w-6 h-6" />
                </div>
                
                <div>
                  <h3 className="text-sm font-bold">Smart Security Verification</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Enter the 6-digit security code sent to +1 (415) ***-2101 to release funds.
                  </p>
                </div>

                {!otpSent ? (
                  <button
                    onClick={() => setOtpSent(true)}
                    className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition-all shadow-md"
                  >
                    Send 6-Digit OTP Code
                  </button>
                ) : (
                  <div className="space-y-4">
                    <p className="text-[10px] text-emerald-400 font-bold">
                      ✅ OTP Code Sent! (Demo auto-code: <span className="font-mono text-cyan-300">849201</span>)
                    </p>

                    <div className="flex justify-center gap-2">
                      {otpCode.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`otp-input-${idx}`}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={e => handleOtpChange(idx, e.target.value)}
                          className="w-10 h-12 text-center text-lg font-bold rounded-xl bg-slate-950 border border-slate-700 text-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none"
                        />
                      ))}
                    </div>

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        onClick={handleVerifyAndApprove}
                        disabled={verifying || otpCode.join('').length < 6}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold disabled:opacity-40 hover:scale-105 transition-all"
                      >
                        {verifying ? 'Verifying Code...' : 'Authorize & Release Funds'}
                      </button>

                      <button
                        onClick={() => handleReject(activeTx.id)}
                        className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all"
                      >
                        Block & Reject Payment
                      </button>
                    </div>
                  </div>
                )}

              </div>

            </div>
          ) : (
            <div className="p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <ShieldCheck className="w-12 h-12 text-emerald-500 mx-auto" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Smart Circuit Standby</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Select a transaction from the hold list to verify identity via OTP.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
