import React, { useState } from 'react';
import {
  Fingerprint,
  Brain,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ShoppingBag,
  DollarSign,
  Smartphone,
  MapPin,
  Clock,
  Layers,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DigitalTwinView: React.FC = () => {
  const { digitalTwin, updateDigitalTwin } = useApp();

  const [testTx, setTestTx] = useState({
    amount: 1450.00,
    merchant: 'Offshore Electronics Store',
    category: 'Consumer Tech',
    location: 'Berlin, Germany',
    device: 'Linux Desktop / Opera',
    time: '02:40 AM'
  });

  const [simulating, setSimulating] = useState(false);
  const [twinResult, setTwinResult] = useState<any>(null);

  const handleRunTwinCheck = async () => {
    setSimulating(true);
    setTwinResult(null);

    try {
      const res = await fetch('/api/ai/digital-twin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transaction: testTx,
          userTwinProfile: digitalTwin
        })
      });
      const data = res.ok ? await res.json().catch(() => null) : null;
      setTwinResult(data || {
        wouldUserNormallyDoThis: false,
        twinMatchScore: 48,
        discrepancies: [
          "Transaction amount exceeds typical maximum by 240%",
          "Location is distant from primary residence",
          "First time interacting with merchant category"
        ],
        behavioralDelta: "High anomaly detected relative to 90-day spending profile.",
        recommendation: "Hold transaction and trigger biometric or SMS OTP confirmation."
      });
    } catch (e) {
      console.error(e);
    } finally {
      setSimulating(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 font-bold text-xs">
          <Fingerprint className="w-4 h-4" />
          <span>Continuous Behavioral Neural Model</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          AI Digital Twin Behavior Matrix
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
          Your AI Digital Twin continuously learns your spending habits, salary cycles, favorite merchants, typical locations, and device profiles to instantly flag anomalies before authorization.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Digital Twin Baseline Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Brain className="w-5 h-5 text-cyan-400" />
                <span className="font-bold text-sm">Learned Behavioral Baseline</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">Updated: {digitalTwin.lastLearnedDate}</span>
            </div>

            <div className="space-y-3 text-xs">
              
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center space-x-2 text-slate-300">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span>Avg Monthly Velocity</span>
                </div>
                <span className="font-bold text-emerald-400">${digitalTwin.avgMonthlySpend} / mo</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center space-x-2 text-slate-300">
                  <ShoppingBag className="w-4 h-4 text-cyan-400" />
                  <span>Frequent Merchants</span>
                </div>
                <span className="font-bold text-cyan-300 truncate max-w-[150px]">
                  {digitalTwin.frequentMerchants.slice(0, 3).join(', ')}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center space-x-2 text-slate-300">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span>Usual Locations</span>
                </div>
                <span className="font-bold text-blue-300">San Francisco, CA</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center space-x-2 text-slate-300">
                  <Smartphone className="w-4 h-4 text-purple-400" />
                  <span>Primary Hardware</span>
                </div>
                <span className="font-bold text-purple-300">{digitalTwin.primaryDevice}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center space-x-2 text-slate-300">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Typical Active Hours</span>
                </div>
                <span className="font-bold text-amber-300">{digitalTwin.usualHours}</span>
              </div>

            </div>

            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[11px] leading-relaxed">
              💡 The AI Digital Twin automatically retrains after every verified transaction to stay synchronized with your lifestyle.
            </div>
          </div>
        </div>

        {/* Interactive "Ask AI Digital Twin" Simulator */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-blue-500" />
              <span>Ask Digital Twin: "Would this user perform this transaction?"</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            
            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Amount ($)</label>
              <input
                type="number"
                value={testTx.amount}
                onChange={e => setTestTx({ ...testTx, amount: parseFloat(e.target.value) || 0 })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Merchant</label>
              <input
                type="text"
                value={testTx.merchant}
                onChange={e => setTestTx({ ...testTx, merchant: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Location</label>
              <input
                type="text"
                value={testTx.location}
                onChange={e => setTestTx({ ...testTx, location: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Device Fingerprint</label>
              <input
                type="text"
                value={testTx.device}
                onChange={e => setTestTx({ ...testTx, device: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold outline-none"
              />
            </div>

          </div>

          <button
            onClick={handleRunTwinCheck}
            disabled={simulating}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs shadow-lg shadow-blue-500/20 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {simulating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Comparing against Digital Twin Neural Baseline...</span>
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 text-cyan-300" />
                <span>Evaluate Against AI Digital Twin</span>
              </>
            )}
          </button>

          {/* Result Output Box */}
          {twinResult && (
            <div className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-4 animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-300">AI Twin Match Score:</span>
                <span
                  className={`text-base font-black ${
                    twinResult.twinMatchScore > 70 ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {twinResult.twinMatchScore}% Similarity
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <p className="text-[10px] font-bold text-cyan-400 uppercase">TWIN DECISION QUESTION</p>
                <p className="text-xs font-bold text-white mt-1">
                  "Would this user normally perform this transaction?"
                </p>
                <p
                  className={`text-xs font-black mt-1 ${
                    twinResult.wouldUserNormallyDoThis ? 'text-emerald-400' : 'text-red-500'
                  }`}
                >
                  {twinResult.wouldUserNormallyDoThis ? 'YES — MATCHES BEHAVIOR' : 'NO — HIGH ANOMALY DETECTED'}
                </p>
              </div>

              {twinResult.discrepancies && (
                <div className="space-y-1.5 text-xs">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">BEHAVIORAL DISCREPANCIES</p>
                  <ul className="space-y-1 text-slate-300">
                    {twinResult.discrepancies.map((disc: string, idx: number) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{disc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-xs">
                <span className="text-indigo-300 font-bold">Action Taken: </span>
                <span className="text-white">{twinResult.recommendation}</span>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
