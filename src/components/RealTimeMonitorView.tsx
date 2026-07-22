import React, { useState } from 'react';
import { Activity, Zap, ShieldAlert, CheckCircle2, Clock, Filter, RefreshCw, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const RealTimeMonitorView: React.FC = () => {
  const { transactions, triggerLiveSimulatedTransaction, setActiveTab } = useApp();
  const [filterRisk, setFilterRisk] = useState<string>('all');

  const filtered = transactions.filter(t => {
    if (filterRisk === 'high') return t.riskScore > 60;
    if (filterRisk === 'safe') return t.riskScore <= 25;
    return true;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 font-bold text-xs">
            <Activity className="w-4 h-4 animate-pulse text-cyan-400" />
            <span>Sub-10ms Payment Ingestion Feed</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Real-Time Transaction Monitor
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Live stream of authorization requests evaluated by Gemini AI and Digital Twin behavioral models.
          </p>
        </div>

        <button
          onClick={triggerLiveSimulatedTransaction}
          className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 hover:scale-105 transition-all self-start sm:self-auto"
        >
          <Zap className="w-4 h-4" />
          <span>Simulate Live Transaction</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 text-xs font-bold">
        <span className="text-slate-400 flex items-center space-x-1 mr-2">
          <Filter className="w-3.5 h-3.5" />
          <span>Filter:</span>
        </span>
        <button
          onClick={() => setFilterRisk('all')}
          className={`px-3 py-1.5 rounded-xl transition-all ${
            filterRisk === 'all' ? 'bg-cyan-500 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          All ({transactions.length})
        </button>
        <button
          onClick={() => setFilterRisk('high')}
          className={`px-3 py-1.5 rounded-xl transition-all ${
            filterRisk === 'high' ? 'bg-red-600 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          High Risk ({transactions.filter(t => t.riskScore > 60).length})
        </button>
        <button
          onClick={() => setFilterRisk('safe')}
          className={`px-3 py-1.5 rounded-xl transition-all ${
            filterRisk === 'safe' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          Safe ({transactions.filter(t => t.riskScore <= 25).length})
        </button>
      </div>

      {/* Live Stream Table */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-semibold">
              <th className="py-3 px-3">Merchant / Category</th>
              <th className="py-3 px-3">Amount</th>
              <th className="py-3 px-3">Location & Device</th>
              <th className="py-3 px-3">Risk Score</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {filtered.map(tx => (
              <tr
                key={tx.id}
                onClick={() => setActiveTab('explainable-ai')}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
              >
                <td className="py-3 px-3">
                  <p className="font-bold text-slate-900 dark:text-white">{tx.merchant}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{tx.category} • {tx.paymentMethod}</p>
                </td>
                <td className="py-3 px-3 font-extrabold text-slate-900 dark:text-white">
                  {tx.currency} ${tx.amount.toFixed(2)}
                </td>
                <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                  <p className="font-medium">{tx.location}</p>
                  <p className="text-[10px] text-slate-400">{tx.device}</p>
                </td>
                <td className="py-3 px-3">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      tx.riskScore > 75
                        ? 'bg-red-500/10 text-red-500'
                        : tx.riskScore > 40
                        ? 'bg-amber-500/10 text-amber-500'
                        : 'bg-emerald-500/10 text-emerald-500'
                    }`}
                  >
                    {tx.riskLevel} ({tx.riskScore}/100)
                  </span>
                </td>
                <td className="py-3 px-3">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      tx.status === 'Blocked' || tx.status === 'Rejected'
                        ? 'bg-red-600 text-white'
                        : tx.status === 'Pending'
                        ? 'bg-amber-500 text-white animate-pulse'
                        : 'bg-emerald-500/10 text-emerald-500'
                    }`}
                  >
                    {tx.status}
                  </span>
                </td>
                <td className="py-3 px-3 text-slate-400 text-[10px] whitespace-nowrap">
                  {tx.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
