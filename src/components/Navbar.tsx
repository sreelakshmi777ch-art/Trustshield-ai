import React, { useState } from 'react';
import {
  ShieldCheck,
  Bell,
  Sun,
  Moon,
  AlertTriangle,
  User,
  LogOut,
  ShieldAlert,
  ChevronDown,
  CheckCircle,
  Activity,
  Zap,
  Lock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC<{ onOpenAuth: () => void }> = ({ onOpenAuth }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const {
    darkMode,
    toggleDarkMode,
    alerts,
    unreadAlertsCount,
    markAlertAsRead,
    markAllAlertsAsRead,
    emergencyRecoveryActive,
    setEmergencyRecoveryActive,
    setActiveTab,
    triggerLiveSimulatedTransaction
  } = useApp();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#05060B]/80 backdrop-blur-md text-slate-100 transition-colors duration-200">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 shadow-[0_0_15px_rgba(6,182,212,0.5)] text-white">
            <div className="w-5 h-5 border-2 border-white rounded-sm rotate-45 flex items-center justify-center">
              <div className="w-1 h-1 bg-white rounded-full" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                TRUSTSHIELD<span className="text-cyan-400 font-black italic">.AI</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                PROD v3.6
              </span>
            </div>
            <p className="text-[10px] text-slate-500 hidden sm:block font-medium">
              Predict. Prevent. Protect.
            </p>
          </div>
        </div>

        {/* Live Threat Level & Quick Controls */}
        <div className="hidden lg:flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="text-slate-400">Network Status:</span>
            <span className="font-medium text-emerald-400 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              <span>Operational</span>
            </span>
          </div>

          {/* Trigger Simulation Button */}
          <button
            onClick={triggerLiveSimulatedTransaction}
            className="flex items-center space-x-1.5 text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyan-500/40 text-slate-300 transition-all font-medium"
            title="Simulate incoming real-time payment"
          >
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Simulate TXN</span>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Emergency Recovery Toggle Button */}
          <button
            onClick={() => {
              setEmergencyRecoveryActive(!emergencyRecoveryActive);
              if (!emergencyRecoveryActive) {
                setActiveTab('recovery');
              }
            }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 shadow-sm ${
              emergencyRecoveryActive
                ? 'bg-red-600 text-white animate-bounce shadow-red-500/50'
                : 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 hover:bg-red-100'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span className="hidden sm:inline">
              {emergencyRecoveryActive ? 'EMERGENCY MODE ACTIVE' : 'EMERGENCY RECOVERY'}
            </span>
          </button>

          {/* Dark / Light Mode Switch */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadAlertsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {unreadAlertsCount}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xl z-50 p-4 transition-all">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center space-x-2">
                    <Bell className="w-4 h-4 text-cyan-500" />
                    <span className="font-semibold text-sm text-slate-900 dark:text-white">Fraud Alerts</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500 font-medium">
                      {unreadAlertsCount} unread
                    </span>
                  </div>
                  {unreadAlertsCount > 0 && (
                    <button
                      onClick={markAllAlertsAsRead}
                      className="text-xs text-blue-500 hover:underline font-medium"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/50 my-2">
                  {alerts.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
                      No security alerts recorded.
                    </p>
                  ) : (
                    alerts.slice(0, 5).map(alert => (
                      <div
                        key={alert.id}
                        onClick={() => {
                          markAlertAsRead(alert.id);
                          setActiveTab('alerts');
                          setNotificationsOpen(false);
                        }}
                        className={`p-3 rounded-xl cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/40 ${
                          !alert.isRead ? 'bg-blue-50/50 dark:bg-blue-950/20' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded ${
                              alert.severity === 'critical'
                                ? 'bg-red-500/10 text-red-500'
                                : alert.severity === 'warning'
                                ? 'bg-amber-500/10 text-amber-500'
                                : 'bg-blue-500/10 text-blue-500'
                            }`}
                          >
                            {alert.title}
                          </span>
                          <span className="text-[10px] text-slate-400">{alert.createdAt}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                          {alert.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                <button
                  onClick={() => {
                    setActiveTab('alerts');
                    setNotificationsOpen(false);
                  }}
                  className="w-full text-center text-xs py-2 text-cyan-500 font-semibold hover:bg-slate-100 dark:hover:bg-slate-700/50 rounded-lg transition-colors mt-1"
                >
                  View All Fraud Alerts
                </button>
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <img
                  src={user?.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80"}
                  alt={user?.displayName}
                  className="w-8 h-8 rounded-lg object-cover ring-2 ring-cyan-500/40"
                />
                <div className="hidden md:block text-left">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white leading-tight">
                    {user?.displayName}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    {user?.role === 'admin' ? 'Security Admin' : 'Verified User'}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xl z-50 p-2 transition-all">
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700/60 mb-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{user?.displayName}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
                    <div className="mt-2 flex items-center justify-between text-[10px] bg-slate-100 dark:bg-slate-700/50 p-1.5 rounded-lg">
                      <span className="text-slate-600 dark:text-slate-300">Security Score</span>
                      <span className="font-bold text-emerald-500">{user?.securityScore}/100</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab('security');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 rounded-xl transition-colors"
                  >
                    <Lock className="w-4 h-4 text-slate-400" />
                    <span>Security Dashboard</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab('settings');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 rounded-xl transition-colors"
                  >
                    <User className="w-4 h-4 text-slate-400" />
                    <span>Profile & Settings</span>
                  </button>

                  {user?.role === 'admin' && (
                    <button
                      onClick={() => {
                        setActiveTab('admin');
                        setProfileOpen(false);
                      }}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/30 rounded-xl transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4 text-purple-500" />
                      <span>Admin Control Panel</span>
                    </button>
                  )}

                  <div className="border-t border-slate-100 dark:border-slate-700/60 my-1"></div>

                  <button
                    onClick={() => {
                      logout();
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors"
                  >
                    <LogOut className="w-4 h-4 text-red-500" />
                    <span>Secure Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 shadow-md shadow-blue-500/20 transition-all"
            >
              <User className="w-4 h-4" />
              <span>Sign In / Sign Up</span>
            </button>
          )}

        </div>
      </div>
    </header>
  );
};
