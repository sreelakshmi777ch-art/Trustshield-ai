import React, { useState } from 'react';
import { User, Lock, Smartphone, Moon, Sun, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export const SettingsProfileView: React.FC = () => {
  const { user, updateProfileInfo } = useAuth();
  const { darkMode, toggleDarkMode } = useApp();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateProfileInfo({ displayName, phone });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-4xl mx-auto">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Account Settings & Profile
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Manage identity parameters, dark mode preferences, and phone contacts.
        </p>
      </div>

      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        
        <div className="flex items-center space-x-4">
          <img
            src={user?.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80"}
            alt="Profile"
            className="w-16 h-16 rounded-2xl object-cover ring-2 ring-cyan-500"
          />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{user?.displayName}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-500 dark:text-slate-400 font-bold mb-1">Display Name</label>
            <input
              type="text"
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-500 dark:text-slate-400 font-bold mb-1">Phone Number (2FA OTP)</label>
            <input
              type="text"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium outline-none"
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Theme Mode</p>
              <p className="text-[10px] text-slate-400">Toggle dark / light fintech theme</p>
            </div>
            <button
              onClick={toggleDarkMode}
              className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs"
            >
              {darkMode ? 'Dark Theme' : 'Light Theme'}
            </button>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-2"
        >
          {saved ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : null}
          <span>{saved ? 'Settings Saved' : 'Save Profile Changes'}</span>
        </button>

      </div>
    </div>
  );
};
