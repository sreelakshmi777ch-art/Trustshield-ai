import React, { useState } from 'react';
import { History, Download, Search, Filter, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const TransactionHistoryView: React.FC = () => {
  const { transactions, setActiveTab } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = transactions.filter(t =>
    t.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportCSV = () => {
    const headers = ['ID,Merchant,Category,Amount,RiskScore,RiskLevel,Status,Date,Time\n'];
    const rows = transactions.map(t => `${t.id},"${t.merchant}",${t.category},${t.amount},${t.riskScore},${t.riskLevel},${t.status},${t.date},${t.time}`);
    const blob = new Blob([...headers, ...rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quantumshield-transactions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-500/10 text-slate-500 font-bold text-xs">
            <History className="w-4 h-4" />
            <span>Immutable Telemetry Logs</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Transaction History & Audit
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Searchable historical database of all processed authorization requests and risk evaluation records.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all shadow-md self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-cyan-400" />
          <span>Export CSV Report</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search merchant, category, or location..."
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-medium text-xs focus:ring-2 focus:ring-cyan-500 outline-none shadow-sm"
        />
      </div>

      {/* Table */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-semibold">
              <th className="py-3 px-3">Transaction ID</th>
              <th className="py-3 px-3">Merchant / Category</th>
              <th className="py-3 px-3">Amount</th>
              <th className="py-3 px-3">Risk Level</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3">Date & Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {filtered.map(tx => (
              <tr
                key={tx.id}
                onClick={() => setActiveTab('explainable-ai')}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
              >
                <td className="py-3 px-3 font-mono text-[10px] text-cyan-500 font-bold">{tx.id}</td>
                <td className="py-3 px-3">
                  <p className="font-bold text-slate-900 dark:text-white">{tx.merchant}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{tx.category}</p>
                </td>
                <td className="py-3 px-3 font-extrabold text-slate-900 dark:text-white">
                  ${tx.amount.toFixed(2)}
                </td>
                <td className="py-3 px-3">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      tx.riskScore > 75
                        ? 'bg-red-500/10 text-red-500'
                        : tx.riskScore > 40
                        ? 'bg-amber-500/10 text-amber-500'
                        : 'bg-emerald-500/10 text-emerald-500'
                    }`}
                  >
                    {tx.riskLevel} ({tx.riskScore})
                  </span>
                </td>
                <td className="py-3 px-3 font-semibold">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] ${
                      tx.status === 'Blocked' || tx.status === 'Rejected'
                        ? 'bg-red-600 text-white'
                        : tx.status === 'Pending'
                        ? 'bg-amber-500 text-white'
                        : 'bg-emerald-500/10 text-emerald-500'
                    }`}
                  >
                    {tx.status}
                  </span>
                </td>
                <td className="py-3 px-3 text-slate-400 text-[10px] whitespace-nowrap">
                  {tx.date} • {tx.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
