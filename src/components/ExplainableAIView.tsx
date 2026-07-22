import React, { useState } from 'react';
import {
  Brain,
  ShieldAlert,
  AlertTriangle,
  Smartphone,
  Globe,
  Clock,
  DollarSign,
  ShoppingBag,
  CheckCircle2,
  ChevronRight,
  Info
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Transaction } from '../types';

export const ExplainableAIView: React.FC = () => {
  const { transactions } = useApp();
  const [selectedTx, setSelectedTx] = useState<Transaction>(
    transactions.find(t => t.riskScore > 50) || transactions[0]
  );

  const factorIcons: Record<string, React.ElementType> = {
    device: Smartphone,
    location: Globe,
    time: Clock,
    amount: DollarSign,
    merchant: ShoppingBag
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-500 font-bold text-xs">
          <Brain className="w-4 h-4" />
          <span>Transparent AI Reasoner (XAI)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Explainable AI Diagnostic Center
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
          Black-box decisions cause confusion. Trustshield-ai translates complex neural weight activations into clear, actionable, human-understandable risk explanations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Transaction Selector List */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">SELECT TRANSACTION TO DIAGNOSE</h2>
          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar">
            {transactions.map(tx => (
              <div
                key={tx.id}
                onClick={() => setSelectedTx(tx)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedTx.id === tx.id
                    ? 'bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border-purple-500 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-xs text-slate-900 dark:text-white">{tx.merchant}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{tx.category} • {tx.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-xs text-slate-900 dark:text-white">
                      {tx.currency} ${tx.amount.toFixed(2)}
                    </p>
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold ${
                        tx.riskScore > 75
                          ? 'bg-red-500/10 text-red-500'
                          : tx.riskScore > 40
                          ? 'bg-amber-500/10 text-amber-500'
                          : 'bg-emerald-500/10 text-emerald-500'
                      }`}
                    >
                      Score: {tx.riskScore}/100
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explainable AI Deep Dive */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-500">
                DIAGNOSIS FOR {selectedTx.id}
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{selectedTx.merchant}</h2>
            </div>
            <div className="text-right">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  selectedTx.status === 'Blocked' || selectedTx.status === 'Rejected'
                    ? 'bg-red-600 text-white'
                    : selectedTx.status === 'Pending'
                    ? 'bg-amber-500 text-white'
                    : 'bg-emerald-500 text-white'
                }`}
              >
                {selectedTx.status.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Plain English Summary Box */}
          <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-2 border border-slate-800">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs">
              <Brain className="w-4 h-4" />
              <span>Plain English AI Decision Summary</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              "{selectedTx.explainableReason}"
            </p>
          </div>

          {/* Risk Factors Decomposition Cards */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              TELEMETRY VECTOR DECOMPOSITION
            </h3>

            <div className="grid grid-cols-1 gap-3">
              
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Device Fingerprint & OS</p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                    Detected: {selectedTx.device} ({selectedTx.os} / {selectedTx.browser})
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {selectedTx.device.includes('Unknown')
                      ? '⚠️ Unverified new hardware fingerprint not present in trusted device vault.'
                      : '✅ Hardware signature matches primary user profile.'}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Geographic & IP Velocity</p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                    Location: {selectedTx.location} | IP: {selectedTx.ipAddress}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {selectedTx.location.includes('San Francisco')
                      ? '✅ Location consistent with home baseline.'
                      : '⚠️ Geographic jump detected. Velocity delta requires identity re-validation.'}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Time & Temporal Baseline</p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                    Attempt Time: {selectedTx.time}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {selectedTx.time.includes('AM') && parseInt(selectedTx.time) < 5
                      ? '⚠️ Late night hours (01:00 AM - 05:00 AM) statistically associated with hijacked credentials.'
                      : '✅ Within standard waking activity hours.'}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Action Recommendation */}
          <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-300 flex items-center justify-between text-xs font-medium">
            <div className="flex items-center space-x-2">
              <Info className="w-4 h-4 text-cyan-500" />
              <span>Suggested Security Rule: Keep Smart OTP Approval active for transactions &gt; $500.</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
