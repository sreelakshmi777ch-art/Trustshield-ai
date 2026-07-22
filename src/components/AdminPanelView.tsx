import React, { useState } from 'react';
import { Users, ShieldCheck, Database, Plus, Trash2, Key } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export const AdminPanelView: React.FC = () => {
  const { user, switchRole } = useAuth();
  const { scamDatabase, addScamEntry } = useApp();

  const [newScam, setNewScam] = useState({
    type: 'url' as const,
    content: '',
    notes: ''
  });

  const handleAdd = () => {
    if (!newScam.content) return;
    addScamEntry({
      type: newScam.type,
      content: newScam.content,
      reportedBy: 'Admin ' + user?.displayName,
      threatScore: 95,
      notes: newScam.notes || 'Manually added by security admin.'
    });
    setNewScam({ type: 'url', content: '', notes: '' });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="space-y-1">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-500 font-bold text-xs">
          <Users className="w-4 h-4" />
          <span>Security Operations Center</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Admin Control Panel
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Global threat configuration, role management, and scam blacklists.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Role Switcher */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Active Role Management</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Current Role: <span className="font-bold text-purple-500 uppercase">{user?.role}</span>
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => switchRole('user')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                user?.role === 'user' ? 'bg-cyan-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
              }`}
            >
              Regular User
            </button>
            <button
              onClick={() => switchRole('admin')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                user?.role === 'admin' ? 'bg-purple-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
              }`}
            >
              Security Admin
            </button>
          </div>
        </div>

        {/* Scam Blacklist Manager */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Global Scam Database Blacklist</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <input
              type="text"
              value={newScam.content}
              onChange={e => setNewScam({ ...newScam, content: e.target.value })}
              placeholder="Domain, phone number, or SMS phrase..."
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
            />
            <button
              onClick={handleAdd}
              className="py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all"
            >
              Add to Blacklist
            </button>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
            {scamDatabase.map(s => (
              <div key={s.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                <div>
                  <p className="font-mono font-bold text-purple-400">{s.content}</p>
                  <p className="text-[10px] text-slate-400">{s.notes}</p>
                </div>
                <span className="text-[10px] bg-red-500/10 text-red-500 font-bold px-2 py-0.5 rounded">
                  Score: {s.threatScore}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
