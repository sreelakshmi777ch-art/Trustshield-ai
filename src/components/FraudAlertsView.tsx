import React, { useState } from 'react';
import { Bell, ShieldAlert, CheckCircle2, AlertTriangle, Info, Check, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const FraudAlertsView: React.FC = () => {
  const { alerts, markAlertAsRead, markAllAlertsAsRead, setActiveTab, setEmergencyRecoveryActive } = useApp();
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning'>('all');

  const filtered = alerts.filter(a => {
    if (filter === 'critical') return a.severity === 'critical';
    if (filter === 'warning') return a.severity === 'warning';
    return true;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/10 text-red-500 font-bold text-xs">
            <Bell className="w-4 h-4" />
            <span>Fraud Notification Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Fraud Alert Center
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time security notifications triggered by high-risk transactions or account velocity anomalies.
          </p>
        </div>

        <button
          onClick={markAllAlertsAsRead}
          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors self-start sm:self-auto"
        >
          Mark All as Read
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map(alert => (
          <div
            key={alert.id}
            className={`p-5 rounded-3xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              !alert.isRead
                ? 'bg-red-50/40 dark:bg-red-950/20 border-red-200 dark:border-red-900/50'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div
                className={`p-3 rounded-2xl shrink-0 ${
                  alert.severity === 'critical'
                    ? 'bg-red-500/10 text-red-500'
                    : alert.severity === 'warning'
                    ? 'bg-amber-500/10 text-amber-500'
                    : 'bg-blue-500/10 text-blue-500'
                }`}
              >
                {alert.severity === 'critical' ? <ShieldAlert className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{alert.title}</h3>
                  <span className="text-[10px] text-slate-400">{alert.createdAt}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {alert.message}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 self-end sm:self-center">
              {!alert.isRead && (
                <button
                  onClick={() => markAlertAsRead(alert.id)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  Mark Read
                </button>
              )}
              {alert.severity === 'critical' && (
                <button
                  onClick={() => {
                    setEmergencyRecoveryActive(true);
                    setActiveTab('recovery');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
                >
                  Emergency Recovery
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
