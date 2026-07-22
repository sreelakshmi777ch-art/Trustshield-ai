import React, { useState } from 'react';
import {
  Home,
  LayoutDashboard,
  Cpu,
  Brain,
  Fingerprint,
  Activity,
  ShieldCheck,
  Bell,
  Search,
  MessageSquare,
  LifeBuoy,
  Lock,
  BarChart3,
  History,
  BookOpen,
  Settings,
  Users,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

interface SidebarNavGroup {
  group: string;
  items: {
    id: string;
    label: string;
    icon: React.ElementType;
    badge?: string | number;
    badgeColor?: string;
  }[];
}

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, unreadAlertsCount, pendingSmartApproval } = useApp();
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const navGroups: SidebarNavGroup[] = [
    {
      group: 'MAIN OVERVIEW',
      items: [
        { id: 'landing', label: 'Landing Page', icon: Home },
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'ai-engine', label: 'AI Fraud Engine', icon: Cpu },
        { id: 'explainable-ai', label: 'Explainable AI', icon: Brain },
        { id: 'digital-twin', label: 'AI Digital Twin', icon: Fingerprint }
      ]
    },
    {
      group: 'REAL-TIME & ALERTS',
      items: [
        { id: 'monitoring', label: 'Real-Time Monitor', icon: Activity },
        {
          id: 'approvals',
          label: 'Smart Approvals',
          icon: ShieldCheck,
          badge: pendingSmartApproval ? '1 HELD' : undefined,
          badgeColor: 'bg-amber-500 text-white'
        },
        {
          id: 'alerts',
          label: 'Fraud Alert Center',
          icon: Bell,
          badge: unreadAlertsCount > 0 ? unreadAlertsCount : undefined,
          badgeColor: 'bg-red-500 text-white'
        }
      ]
    },
    {
      group: 'CYBER DEFENSE & RECOVERY',
      items: [
        { id: 'scanner', label: 'Cyber Scanner', icon: Search },
        { id: 'chatbot', label: 'AI Security Chatbot', icon: MessageSquare },
        {
          id: 'recovery',
          label: 'Fraud Recovery',
          icon: LifeBuoy,
          badge: 'EMERGENCY',
          badgeColor: 'bg-red-600 text-white animate-pulse'
        }
      ]
    },
    {
      group: 'ANALYTICS & KNOWLEDGE',
      items: [
        { id: 'security', label: 'Security Health', icon: Lock },
        { id: 'analytics', label: 'Fraud Analytics', icon: BarChart3 },
        { id: 'history', label: 'Transaction Logs', icon: History },
        { id: 'awareness', label: 'Cyber Awareness', icon: BookOpen }
      ]
    },
    {
      group: 'SYSTEM',
      items: [
        ...(user?.role === 'admin'
          ? [{ id: 'admin', label: 'Admin Control Panel', icon: Users, badge: 'ADMIN', badgeColor: 'bg-purple-600 text-white' }]
          : []),
        { id: 'settings', label: 'Settings & Profile', icon: Settings }
      ]
    }
  ];

  return (
    <aside
      className={`relative sticky top-16 h-[calc(100vh-4rem)] bg-[#080912] border-r border-white/10 transition-all duration-300 flex flex-col z-30 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 bg-[#080912] border border-white/10 rounded-full p-1 text-slate-400 hover:text-cyan-400 shadow-md transition-all z-40"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 custom-scrollbar">
        {navGroups.map((group, idx) => (
          <div key={idx} className="space-y-1">
            {!collapsed && (
              <h3 className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                {group.group}
              </h3>
            )}
            {group.items.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-white/5 border border-white/10 text-cyan-400 shadow-sm'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : ''}`} />
                  {!collapsed && <span className="truncate flex-1 text-left">{item.label}</span>}
                  {!collapsed && item.badge && (
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                        item.badgeColor || 'bg-cyan-500 text-slate-950'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer Banner in Sidebar */}
      {!collapsed && (
        <div className="p-3 m-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-slate-100">
          <div className="flex items-center space-x-2 mb-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest font-bold text-blue-400">Gemini AI Live</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed">
            Behavioral fingerprinting & sub-10ms payment ingestion live.
          </p>
        </div>
      )}
    </aside>
  );
};
