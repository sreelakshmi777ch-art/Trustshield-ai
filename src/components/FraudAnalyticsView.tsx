import React from 'react';
import { BarChart3, TrendingUp, Cpu, ShieldAlert, ArrowUpRight } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line } from 'recharts';

export const FraudAnalyticsView: React.FC = () => {
  const riskScoreDistribution = [
    { range: '0-20 (Safe)', count: 185 },
    { range: '21-40 (Low)', count: 42 },
    { range: '41-60 (Med)', count: 18 },
    { range: '61-80 (High)', count: 12 },
    { range: '81-100 (Critical)', count: 5 }
  ];

  const hourlyAttackTrend = [
    { hour: '00:00', attacks: 2 },
    { hour: '03:00', attacks: 8 },
    { hour: '06:00', attacks: 1 },
    { hour: '09:00', attacks: 3 },
    { hour: '12:00', attacks: 2 },
    { hour: '15:00', attacks: 4 },
    { hour: '18:00', attacks: 3 },
    { hour: '21:00', attacks: 7 }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="space-y-1">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 font-bold text-xs">
          <BarChart3 className="w-4 h-4" />
          <span>Advanced AI Security Telemetry</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Fraud & Risk Analytics
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Deep behavioral telemetry and threat distribution metrics compiled across all transaction pipelines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Risk Score Histogram */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Risk Score Distribution Histogram</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskScoreDistribution}>
                <XAxis dataKey="range" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hourly Attack Pattern */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Hourly Fraud Attempt Frequency (24h)</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyAttackTrend}>
                <XAxis dataKey="hour" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip />
                <Line type="monotone" dataKey="attacks" stroke="#ef4444" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};
