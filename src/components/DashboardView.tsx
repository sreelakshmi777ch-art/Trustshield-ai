import React from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Activity,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Lock,
  Cpu,
  Fingerprint,
  Zap,
  Clock,
  TrendingUp,
  Search,
  ExternalLink,
  LifeBuoy
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { CYBER_NEWS } from '../data/mockData';

export const DashboardView: React.FC = () => {
  const { user } = useAuth();
  const {
    transactions,
    alerts,
    digitalTwin,
    setActiveTab,
    triggerLiveSimulatedTransaction,
    setEmergencyRecoveryActive
  } = useApp();

  // Calculate summary metrics
  const todayCount = transactions.length;
  const blockedCount = transactions.filter(t => t.status === 'Blocked' || t.status === 'Rejected').length;
  const highRiskCount = transactions.filter(t => t.riskLevel === 'High Risk' || t.riskLevel === 'Very High Risk').length;
  const avgRiskScore = transactions.length > 0
    ? Math.round(transactions.reduce((acc, t) => acc + t.riskScore, 0) / transactions.length)
    : 12;

  // Recharts Chart Data
  const monthlyTrendsData = [
    { month: 'Jan', processed: 420, blocked: 18, riskAvg: 12 },
    { month: 'Feb', processed: 580, blocked: 24, riskAvg: 15 },
    { month: 'Mar', processed: 710, blocked: 19, riskAvg: 11 },
    { month: 'Apr', processed: 890, blocked: 32, riskAvg: 18 },
    { month: 'May', processed: 1050, blocked: 28, riskAvg: 14 },
    { month: 'Jun', processed: 1320, blocked: 45, riskAvg: 22 },
    { month: 'Jul', processed: 1480, blocked: 52, riskAvg: 19 }
  ];

  const categoryDistributionData = [
    { name: 'Safe Retail', value: 65, color: '#10b981' },
    { name: 'Dining & Travel', value: 20, color: '#3b82f6' },
    { name: 'Held / OTP', value: 10, color: '#f59e0b' },
    { name: 'Blocked Fraud', value: 5, color: '#ef4444' }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto text-slate-100">
      
      {/* Top Banner / Welcome Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-[#080912] text-white border border-white/10 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 z-10">
          <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400 uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>AI Real-Time Command Center Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {user?.displayName || 'Alex'} 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Your Trustshield-ai Digital Twin is actively monitoring payment velocity and device fingerprints across all connected accounts.
          </p>
        </div>

        {/* Security Health Score Card */}
        <div className="flex items-center space-x-6 bg-white/5 p-4 sm:p-5 rounded-2xl border border-white/10 z-10">
          <div className="relative flex items-center justify-center">
            <svg className="w-16 h-16 transform -rotate-90">
              <circle cx="32" cy="32" r="26" stroke="currentColor" strokeWidth="6" className="text-white/5" fill="transparent" />
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="currentColor"
                strokeWidth="6"
                className="text-cyan-400 transition-all duration-1000"
                strokeDasharray={2 * Math.PI * 26}
                strokeDashoffset={(2 * Math.PI * 26) * (1 - (user?.securityScore || 88) / 100)}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <span className="absolute text-sm font-extrabold text-white">
              {user?.securityScore || 88}%
            </span>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">SECURITY SCORE</p>
            <p className="text-sm font-bold text-emerald-400 mt-0.5">EXCELLENT SHIELD</p>
            <p className="text-[10px] text-slate-400 mt-1">2FA Enabled • 3 Trusted Devices</p>
          </div>
        </div>
      </div>

      {/* Main Bento Grid Row 1 */}
      <div className="grid grid-cols-12 gap-4">
        
        {/* Bento Card 1: Fraud Risk Score Gauge (4 Cols) */}
        <div className="col-span-12 lg:col-span-4 bg-gradient-to-b from-slate-900 to-[#080912] rounded-3xl p-6 border border-white/10 flex flex-col relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <div className="w-32 h-32 border-[10px] border-cyan-400 rounded-full" />
          </div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase">Fraud Risk Score</span>
            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] rounded border border-emerald-500/20 uppercase font-bold">
              Ultra Secure
            </span>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center gap-2 py-2">
            <div className="relative flex items-center justify-center">
              <svg className="w-36 h-36 transform -rotate-90">
                <circle cx="72" cy="72" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                <circle cx="72" cy="72" r="60" stroke="currentColor" strokeWidth="10" fill="transparent" strokeDasharray="377" strokeDashoffset={377 - (377 * (avgRiskScore / 100))} className="text-cyan-400 transition-all duration-1000" strokeLinecap="round" />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-light tracking-tighter">{avgRiskScore}<span className="text-lg opacity-50">%</span></span>
                <span className="text-[10px] text-slate-500 font-bold uppercase">Low Risk</span>
              </div>
            </div>
            <p className="text-xs text-center text-slate-400 mt-3 px-2">
              AI Confidence 99.8% based on user behavioral fingerprinting and device trust scores.
            </p>
          </div>
        </div>

        {/* Bento Card 2: AI Digital Twin Spending Profile Sync (5 Cols) */}
        <div className="col-span-12 lg:col-span-5 bg-slate-900/40 rounded-3xl p-6 border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase">AI Digital Twin Status</span>
                <h3 className="text-lg font-medium text-white mt-0.5">Spending Profile Sync</h3>
              </div>
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Fingerprint className="w-5 h-5 text-cyan-400" />
              </div>
            </div>

            <div className="space-y-4 my-2">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] uppercase text-slate-400 font-bold">
                  <span>Daily Habits</span>
                  <span className="text-cyan-400">In Pattern</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[94%] bg-cyan-500/80 rounded-full" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] uppercase text-slate-400 font-bold">
                  <span>Location Fidelity</span>
                  <span className="text-emerald-400">Exact Match</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[100%] bg-emerald-500/80 rounded-full" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] uppercase text-slate-400 font-bold">
                  <span>Device Signature</span>
                  <span className="text-amber-400">Authenticated</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[82%] bg-amber-500/80 rounded-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
            <p className="text-[11px] text-cyan-300 leading-relaxed italic">
              "Your digital twin predicts a typical Starbucks purchase in roughly 15 minutes based on your Tuesday morning routine."
            </p>
          </div>
        </div>

        {/* Bento Card 3: Threat Level & Shield Strip (3 Cols) */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
          <div className="flex-1 bg-[#0C1222] rounded-3xl p-6 border border-white/10 flex flex-col justify-between">
            <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase">Threat Level</span>
            <div className="text-4xl font-bold text-white my-2">LOW</div>
            <div className="h-1 bg-emerald-500 w-full rounded-full mb-2" />
            <p className="text-[10px] text-slate-400">
              Global fraud networks currently reporting low activity in your regional sector.
            </p>
          </div>

          <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl p-4 flex items-center justify-between shadow-lg shadow-cyan-500/10">
            <div>
              <span className="text-sm font-bold text-white block">Shield Mode</span>
              <span className="text-[10px] text-cyan-100">Proactive Sub-10ms Protection</span>
            </div>
            <div className="w-10 h-5 bg-white/20 rounded-full p-1 cursor-pointer" onClick={triggerLiveSimulatedTransaction}>
              <div className="w-3 h-3 bg-white rounded-full ml-auto" />
            </div>
          </div>
        </div>

      </div>

      {/* Quick Action Bento Grid */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest">AI SECURITY QUICK ACTIONS</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          
          <button
            onClick={triggerLiveSimulatedTransaction}
            className="p-4 rounded-2xl bg-slate-900/40 border border-white/10 hover:border-cyan-500/40 hover:bg-white/5 transition-all text-left group"
          >
            <Zap className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform mb-2" />
            <p className="text-xs font-bold text-white">Simulate Payment</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Test AI Risk Scoring live</p>
          </button>

          <button
            onClick={() => setActiveTab('scanner')}
            className="p-4 rounded-2xl bg-slate-900/40 border border-white/10 hover:border-emerald-500/40 hover:bg-white/5 transition-all text-left group"
          >
            <Search className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform mb-2" />
            <p className="text-xs font-bold text-white">Scan Phishing SMS/URL</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Gemini Threat Check</p>
          </button>

          <button
            onClick={() => setActiveTab('digital-twin')}
            className="p-4 rounded-2xl bg-slate-900/40 border border-white/10 hover:border-blue-500/40 hover:bg-white/5 transition-all text-left group"
          >
            <Fingerprint className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform mb-2" />
            <p className="text-xs font-bold text-white">View Digital Twin</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Check learned behavior</p>
          </button>

          <button
            onClick={() => {
              setEmergencyRecoveryActive(true);
              setActiveTab('recovery');
            }}
            className="p-4 rounded-2xl bg-red-500/5 border border-red-500/20 hover:border-red-500/50 hover:bg-red-500/10 transition-all text-left group"
          >
            <LifeBuoy className="w-5 h-5 text-red-400 group-hover:scale-110 transition-transform mb-2" />
            <p className="text-xs font-bold text-red-400">Emergency Recovery</p>
            <p className="text-[10px] text-red-400/80 mt-0.5">Report fraud & Bank Notice</p>
          </button>

        </div>
      </div>

      {/* Main Bento Grid Row 2 */}
      <div className="grid grid-cols-12 gap-4">
        
        {/* Live Transaction Intelligence Bento Table (8 Cols) */}
        <div className="col-span-12 lg:col-span-8 bg-slate-900/40 rounded-3xl border border-white/10 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-white/10 flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Live Transaction Intelligence</h3>
            <button
              onClick={() => setActiveTab('history')}
              className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider hover:underline"
            >
              View All History
            </button>
          </div>

          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-[10px] uppercase text-slate-500 font-bold border-b border-white/5 bg-white/5">
                <tr>
                  <th className="px-5 py-3">Merchant</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Risk</th>
                  <th className="px-5 py-3">AI Verdict</th>
                  <th className="px-5 py-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {transactions.slice(0, 5).map(tx => {
                  const isBlocked = tx.status === 'Blocked' || tx.status === 'Rejected';
                  return (
                    <tr
                      key={tx.id}
                      onClick={() => setActiveTab('explainable-ai')}
                      className={`hover:bg-white/5 transition-colors cursor-pointer ${
                        isBlocked ? 'bg-red-500/5 border-l-2 border-red-500' : ''
                      }`}
                    >
                      <td className="px-5 py-3 flex items-center gap-3">
                        <div
                          className={`w-7 h-7 rounded-md flex items-center justify-center font-bold text-xs ${
                            isBlocked ? 'bg-red-500/20 text-red-400' : 'bg-cyan-500/20 text-cyan-400'
                          }`}
                        >
                          {tx.merchant.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-white">{tx.merchant}</p>
                          <p className="text-[10px] text-slate-400">{tx.category} • {tx.location}</p>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`px-2 py-0.5 text-[10px] rounded font-bold uppercase ${
                            isBlocked
                              ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                              : tx.status === 'Pending'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse'
                              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 font-mono font-bold text-slate-200">
                        {tx.riskScore}%
                      </td>
                      <td className="px-5 py-3 text-xs text-slate-400 italic">
                        {tx.riskScore > 70 ? 'Suspicious Location Masking' : 'Routine Spending Match'}
                      </td>
                      <td className="px-5 py-3 text-sm font-bold text-right text-white">
                        ${tx.amount.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cyber Health Console Bento Grid (4 Cols) */}
        <div className="col-span-12 lg:col-span-4 bg-slate-900/40 rounded-3xl p-6 border border-white/10 flex flex-col justify-between">
          <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-4">Cyber Health Console</span>
          
          <div className="grid grid-cols-2 gap-3 flex-1">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">2FA Active</span>
              <span className="text-lg font-bold text-white">99.9%</span>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-2">
                <Activity className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">Phishing Block</span>
              <span className="text-lg font-bold text-white">24 <span className="text-[10px] text-slate-500 font-normal">today</span></span>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">Scam Links</span>
              <span className="text-lg font-bold text-white">0 <span className="text-[10px] text-slate-500 font-normal">Active</span></span>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center mb-2">
                <Lock className="w-4 h-4 text-purple-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">Device Trust</span>
              <span className="text-lg font-bold text-white">Excellent</span>
            </div>
          </div>
        </div>

      </div>

      {/* Analytics Bento Row */}
      <div className="grid grid-cols-12 gap-4">
        
        {/* Monthly Fraud Trends Area Chart Bento Card (8 Cols) */}
        <div className="col-span-12 lg:col-span-8 p-6 rounded-3xl bg-slate-900/40 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Predictive Fraud Prevention Trends</h2>
              <p className="text-xs text-slate-400">Processed vs Blocked suspicious payment attempts</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300">
              YTD 2026
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrendsData}>
                <defs>
                  <linearGradient id="colorProcessed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorBlocked" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#080912',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '0.75rem',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Area type="monotone" dataKey="processed" stroke="#3b82f6" fillOpacity={1} fill="url(#colorProcessed)" name="Processed Payments" />
                <Area type="monotone" dataKey="blocked" stroke="#ef4444" fillOpacity={1} fill="url(#colorBlocked)" name="Blocked Attacks" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution Pie Chart Bento Card (4 Cols) */}
        <div className="col-span-12 lg:col-span-4 p-6 rounded-3xl bg-slate-900/40 border border-white/10 space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-white">Transaction Risk Distribution</h2>
            <p className="text-xs text-slate-400">Current month risk allocation</p>
          </div>

          <div className="h-44 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
            {categoryDistributionData.map((cat, idx) => (
              <div key={idx} className="flex items-center space-x-2 text-[11px]">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                <span className="text-slate-400 truncate">{cat.name}:</span>
                <span className="font-bold text-white">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
