import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { DashboardView } from './components/DashboardView';
import { FraudDetectionEngineView } from './components/FraudDetectionEngineView';
import { ExplainableAIView } from './components/ExplainableAIView';
import { DigitalTwinView } from './components/DigitalTwinView';
import { RealTimeMonitorView } from './components/RealTimeMonitorView';
import { SmartApprovalsView } from './components/SmartApprovalsView';
import { FraudAlertsView } from './components/FraudAlertsView';
import { CyberScannerView } from './components/CyberScannerView';
import { AIChatbotView } from './components/AIChatbotView';
import { FraudRecoveryView } from './components/FraudRecoveryView';
import { SecurityHealthView } from './components/SecurityHealthView';
import { FraudAnalyticsView } from './components/FraudAnalyticsView';
import { TransactionHistoryView } from './components/TransactionHistoryView';
import { CyberAwarenessView } from './components/CyberAwarenessView';
import { AdminPanelView } from './components/AdminPanelView';
import { SettingsProfileView } from './components/SettingsProfileView';
import { AuthModal } from './components/AuthModal';
import { ShieldAlert, ArrowRight } from 'lucide-react';

const MainContent: React.FC<{ onOpenAuth: () => void }> = ({ onOpenAuth }) => {
  const { activeTab, setActiveTab, pendingSmartApproval } = useApp();

  const renderTab = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingPage onOpenAuth={onOpenAuth} />;
      case 'dashboard':
        return <DashboardView />;
      case 'ai-engine':
        return <FraudDetectionEngineView />;
      case 'explainable-ai':
        return <ExplainableAIView />;
      case 'digital-twin':
        return <DigitalTwinView />;
      case 'monitoring':
        return <RealTimeMonitorView />;
      case 'approvals':
        return <SmartApprovalsView />;
      case 'alerts':
        return <FraudAlertsView />;
      case 'scanner':
        return <CyberScannerView />;
      case 'chatbot':
        return <AIChatbotView />;
      case 'recovery':
        return <FraudRecoveryView />;
      case 'security':
        return <SecurityHealthView />;
      case 'analytics':
        return <FraudAnalyticsView />;
      case 'history':
        return <TransactionHistoryView />;
      case 'awareness':
        return <CyberAwarenessView />;
      case 'admin':
        return <AdminPanelView />;
      case 'settings':
        return <SettingsProfileView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#05060B] text-slate-100 font-sans transition-colors duration-200">
      <Navbar onOpenAuth={onOpenAuth} />

      {/* Held Smart Approval Floating Notification Banner */}
      {pendingSmartApproval && activeTab !== 'approvals' && (
        <div className="bg-amber-500 text-slate-950 px-4 py-2.5 text-xs font-bold flex items-center justify-between shadow-md z-30 sticky top-16 animate-pulse">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4" />
            <span>
              TRANSACTION HELD FOR 2FA APPROVAL: {pendingSmartApproval.merchant} (${pendingSmartApproval.amount.toFixed(2)})
            </span>
          </div>
          <button
            onClick={() => setActiveTab('approvals')}
            className="flex items-center space-x-1 bg-slate-950 text-amber-400 px-3 py-1 rounded-lg text-[10px] uppercase font-extrabold hover:bg-slate-900"
          >
            <span>Review & Authorize</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Main Layout Grid */}
      {activeTab === 'landing' ? (
        renderTab()
      ) : (
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-w-0 pb-16">
            {renderTab()}
          </main>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <AuthProvider>
      <AppProvider>
        <MainContent onOpenAuth={() => setAuthOpen(true)} />
        <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
      </AppProvider>
    </AuthProvider>
  );
}
