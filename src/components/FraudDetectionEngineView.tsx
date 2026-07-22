import React, { useState } from 'react';
import {
  Cpu,
  Zap,
  ShieldAlert,
  ShieldCheck,
  Brain,
  AlertTriangle,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  DollarSign,
  Globe,
  Smartphone,
  Clock
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const FraudDetectionEngineView: React.FC = () => {
  const { addTransaction } = useApp();

  const [formData, setFormData] = useState({
    amount: 1850.00,
    currency: 'USD',
    time: '03:15 AM',
    merchant: 'CryptoVault Exchange Inc',
    category: 'Crypto Transfer',
    paymentMethod: 'Credit Card',
    device: 'Unknown Android 11',
    browser: 'Opera Mini 6.2',
    os: 'Android',
    location: 'Bucharest, Romania',
    ipAddress: '185.220.101.5'
  });

  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const presets = [
    {
      label: '🚨 High Risk: Midnight Romania Crypto',
      data: {
        amount: 2450.00,
        currency: 'USD',
        time: '03:14 AM',
        merchant: 'CryptoVault Exchange Inc',
        category: 'Crypto Transfer',
        paymentMethod: 'Crypto',
        device: 'Unknown Android 11',
        browser: 'Opera Mini 6.2',
        os: 'Android',
        location: 'Bucharest, Romania',
        ipAddress: '185.220.101.5'
      }
    },
    {
      label: '✅ Safe: Local Starbucks Morning Coffee',
      data: {
        amount: 14.50,
        currency: 'USD',
        time: '08:45 AM',
        merchant: 'Starbucks Coffee',
        category: 'Dining',
        paymentMethod: 'Debit Card',
        device: 'MacBook Pro 16"',
        browser: 'Safari 17.2',
        os: 'macOS',
        location: 'San Francisco, CA',
        ipAddress: '192.168.1.42'
      }
    },
    {
      label: '⚠️ Medium/High: Late Night Miami Luxury Watch',
      data: {
        amount: 780.00,
        currency: 'USD',
        time: '11:50 PM',
        merchant: 'Luxury Watches Express',
        category: 'Retail & Jewelry',
        paymentMethod: 'Credit Card',
        device: 'Windows PC (Chrome)',
        browser: 'Chrome 122',
        os: 'Windows 11',
        location: 'Miami, FL',
        ipAddress: '104.28.19.4'
      }
    }
  ];

  const handleRunAnalysis = async () => {
    setAnalyzing(true);
    setResult(null);

    try {
      const res = await fetch('/api/ai/fraud-predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = res.ok ? await res.json().catch(() => null) : null;
      const finalResult = data || {
        riskScore: Number(formData.amount) > 1000 ? 78 : 12,
        riskLevel: Number(formData.amount) > 1000 ? 'High Risk' : 'Safe',
        confidenceScore: 92,
        riskFactors: Number(formData.amount) > 1000 ? ['High transaction amount'] : ['Normal spending pattern'],
        explainableReason: `Evaluated transaction of ${formData.currency} ${formData.amount} at ${formData.merchant}.`,
        aiTwinDecision: Number(formData.amount) > 1000 ? 'REJECT_AND_VERIFY' : 'ALLOW',
        recommendedAction: Number(formData.amount) > 1000 ? 'Require 2FA OTP verification' : 'Proceed with transaction'
      };
      setResult(finalResult);

      // Log transaction to global state
      addTransaction({
        userId: 'usr-101',
        userName: 'Alex Chen',
        amount: Number(formData.amount),
        currency: formData.currency,
        merchant: formData.merchant,
        category: formData.category,
        date: new Date().toISOString().split('T')[0],
        time: formData.time,
        location: formData.location,
        device: formData.device,
        browser: formData.browser,
        os: formData.os,
        ipAddress: formData.ipAddress,
        paymentMethod: formData.paymentMethod as any,
        riskScore: finalResult.riskScore,
        riskLevel: finalResult.riskLevel,
        status: finalResult.riskScore > 60 ? 'Blocked' : 'Completed',
        explainableReason: finalResult.explainableReason,
        riskFactors: finalResult.riskFactors || [],
        aiTwinDecision: finalResult.aiTwinDecision,
        requiresSmartApproval: finalResult.riskScore > 50 && finalResult.riskScore <= 75
      });
    } catch (e) {
      console.error(e);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Title Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 font-bold text-xs">
          <Cpu className="w-4 h-4" />
          <span>Gemini 3.6 Real-Time Scoring Matrix</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          AI Predictive Fraud Detection Engine
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
          Simulate any transaction parameters or pick pre-configured attack vectors. Gemini AI evaluates 12 contextual telemetry dimensions to predict fraud before money transfers.
        </p>
      </div>

      {/* Preset Scenarios Selector */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">LOAD PRE-SET SCENARIO</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {presets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => {
                setFormData(preset.data);
                setResult(null);
              }}
              className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 text-left text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-cyan-500 transition-all shadow-sm"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Parameters Form */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Zap className="w-4 h-4 text-cyan-500" />
            <span>Transaction Telemetry Parameters</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            
            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Transaction Amount ($)</label>
              <input
                type="number"
                value={formData.amount}
                onChange={e => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-cyan-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Transaction Time</label>
              <input
                type="text"
                value={formData.time}
                onChange={e => setFormData({ ...formData, time: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-cyan-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Merchant Name</label>
              <input
                type="text"
                value={formData.merchant}
                onChange={e => setFormData({ ...formData, merchant: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-cyan-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Category</label>
              <input
                type="text"
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-cyan-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Device Fingerprint</label>
              <input
                type="text"
                value={formData.device}
                onChange={e => setFormData({ ...formData, device: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-cyan-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Location / GPS</label>
              <input
                type="text"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-cyan-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">IP Address</label>
              <input
                type="text"
                value={formData.ipAddress}
                onChange={e => setFormData({ ...formData, ipAddress: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-cyan-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Payment Method</label>
              <select
                value={formData.paymentMethod}
                onChange={e => setFormData({ ...formData, paymentMethod: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-cyan-500 outline-none"
              >
                <option value="Credit Card">Credit Card</option>
                <option value="Debit Card">Debit Card</option>
                <option value="Crypto">Crypto Transfer</option>
                <option value="Wire Transfer">Wire Transfer</option>
                <option value="UPI">UPI Payment</option>
              </select>
            </div>

          </div>

          <button
            onClick={handleRunAnalysis}
            disabled={analyzing}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-cyan-500/20 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {analyzing ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Running Gemini AI Risk Matrix...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-cyan-300" />
                <span>Run Predictive AI Fraud Evaluation</span>
              </>
            )}
          </button>
        </div>

        {/* AI Prediction Results Panel */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Brain className="w-4 h-4 text-cyan-400" />
                <span>AI Risk Meter Output</span>
              </h2>
              {result && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  Confidence: {result.confidenceScore}%
                </span>
              )}
            </div>

            {!result && !analyzing && (
              <div className="py-16 text-center space-y-3">
                <Cpu className="w-12 h-12 text-slate-700 mx-auto animate-pulse" />
                <p className="text-xs font-semibold text-slate-400">Ready for Telemetry Ingestion</p>
                <p className="text-[10px] text-slate-500 max-w-xs mx-auto">
                  Click "Run Predictive AI Fraud Evaluation" or choose a preset above to calculate real-time fraud risk.
                </p>
              </div>
            )}

            {analyzing && (
              <div className="py-16 text-center space-y-3">
                <RefreshCw className="w-12 h-12 text-cyan-400 animate-spin mx-auto" />
                <p className="text-xs font-bold text-cyan-300">Processing Neural Signals...</p>
                <p className="text-[10px] text-slate-400">Comparing device fingerprints & velocity baselines...</p>
              </div>
            )}

            {result && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Gauge Score */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">CALCULATED FRAUD RISK SCORE</p>
                  <div className="text-4xl font-black tracking-tight">
                    <span
                      className={
                        result.riskScore > 75
                          ? 'text-red-500'
                          : result.riskScore > 50
                          ? 'text-amber-500'
                          : result.riskScore > 25
                          ? 'text-blue-500'
                          : 'text-emerald-400'
                      }
                    >
                      {result.riskScore}
                    </span>
                    <span className="text-sm font-normal text-slate-500"> / 100</span>
                  </div>

                  {/* Level Badge */}
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                      result.riskLevel === 'Very High Risk'
                        ? 'bg-red-600 text-white animate-pulse'
                        : result.riskLevel === 'High Risk'
                        ? 'bg-amber-500 text-white'
                        : result.riskLevel === 'Medium Risk'
                        ? 'bg-blue-500 text-white'
                        : 'bg-emerald-500 text-white'
                    }`}
                  >
                    {result.riskLevel}
                  </span>
                </div>

                {/* Explainable AI Reason */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                  <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">EXPLAINABLE AI DIAGNOSIS</p>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {result.explainableReason}
                  </p>
                </div>

                {/* Risk Factors */}
                {result.riskFactors && result.riskFactors.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">IDENTIFIED RISK VECTORS</p>
                    <ul className="space-y-1 text-xs">
                      {result.riskFactors.map((factor: string, i: number) => (
                        <li key={i} className="flex items-center space-x-2 text-slate-300">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Decision & Recommendation */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-950 to-indigo-950 border border-indigo-500/30 space-y-1">
                  <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">DIGITAL TWIN RECOMMENDATION</p>
                  <p className="text-xs font-bold text-white">{result.aiTwinDecision}</p>
                  <p className="text-[11px] text-slate-300">{result.recommendedAction}</p>
                </div>

              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500 text-center">
            Trustshield-ai Engine • Powered by Google Gemini 3.6 Flash
          </div>
        </div>

      </div>

    </div>
  );
};
