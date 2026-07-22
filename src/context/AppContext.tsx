import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Transaction,
  FraudAlert,
  DigitalTwinProfile,
  ScamDatabaseEntry,
  TransactionStatus
} from '../types';
import {
  INITIAL_TRANSACTIONS,
  INITIAL_ALERTS,
  INITIAL_DIGITAL_TWIN,
  SCAM_DATABASE
} from '../data/mockData';

interface AppContextType {
  transactions: Transaction[];
  alerts: FraudAlert[];
  digitalTwin: DigitalTwinProfile;
  scamDatabase: ScamDatabaseEntry[];
  pendingSmartApproval: Transaction | null;
  setPendingSmartApproval: (tx: Transaction | null) => void;
  emergencyRecoveryActive: boolean;
  setEmergencyRecoveryActive: (active: boolean) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Handlers
  addTransaction: (tx: Omit<Transaction, 'id'>) => Transaction;
  updateTransactionStatus: (id: string, status: TransactionStatus) => void;
  approveTransaction: (id: string) => void;
  rejectTransaction: (id: string) => void;
  addAlert: (alert: Omit<FraudAlert, 'id' | 'createdAt' | 'isRead'>) => void;
  markAlertAsRead: (id: string) => void;
  markAllAlertsAsRead: () => void;
  updateDigitalTwin: (updates: Partial<DigitalTwinProfile>) => void;
  addScamEntry: (entry: Omit<ScamDatabaseEntry, 'id' | 'dateAdded'>) => void;
  triggerLiveSimulatedTransaction: () => void;
  unreadAlertsCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_TXS = 'qsx_transactions';
const STORAGE_KEY_ALERTS = 'qsx_alerts';
const STORAGE_KEY_TWIN = 'qsx_twin';
const STORAGE_KEY_SCAM_DB = 'qsx_scam_db';
const STORAGE_KEY_THEME = 'qsx_theme';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_TXS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_TRANSACTIONS;
  });

  const [alerts, setAlerts] = useState<FraudAlert[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_ALERTS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_ALERTS;
  });

  const [digitalTwin, setDigitalTwin] = useState<DigitalTwinProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_TWIN);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_DIGITAL_TWIN;
  });

  const [scamDatabase, setScamDatabase] = useState<ScamDatabaseEntry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_SCAM_DB);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return SCAM_DATABASE;
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    if (saved !== null) return saved === 'dark';
    return true; // Default to sleek dark mode
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [pendingSmartApproval, setPendingSmartApproval] = useState<Transaction | null>(null);
  const [emergencyRecoveryActive, setEmergencyRecoveryActive] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ALERTS, JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TWIN, JSON.stringify(digitalTwin));
  }, [digitalTwin]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SCAM_DB, JSON.stringify(scamDatabase));
  }, [scamDatabase]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_THEME, darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const addTransaction = (txData: Omit<Transaction, 'id'>): Transaction => {
    const id = `TXN-${Math.floor(10000 + Math.random() * 90000)}`;
    const newTx: Transaction = { ...txData, id };

    setTransactions(prev => [newTx, ...prev]);

    // If High or Very High Risk, automatically generate alert
    if (newTx.riskLevel === 'High Risk' || newTx.riskLevel === 'Very High Risk') {
      addAlert({
        userId: newTx.userId,
        title: `${newTx.riskLevel.toUpperCase()}: ${newTx.merchant}`,
        message: `Fraud Risk Score ${newTx.riskScore}/100. ${newTx.explainableReason}`,
        severity: newTx.riskLevel === 'Very High Risk' ? 'critical' : 'warning',
        transactionId: id,
        category: 'Transaction'
      });
    }

    if (newTx.requiresSmartApproval || newTx.status === 'Pending') {
      setPendingSmartApproval(newTx);
    }

    return newTx;
  };

  const updateTransactionStatus = (id: string, status: TransactionStatus) => {
    setTransactions(prev =>
      prev.map(t => (t.id === id ? { ...t, status } : t))
    );
  };

  const approveTransaction = (id: string) => {
    updateTransactionStatus(id, 'Approved');
    if (pendingSmartApproval?.id === id) {
      setPendingSmartApproval(null);
    }
  };

  const rejectTransaction = (id: string) => {
    updateTransactionStatus(id, 'Rejected');
    if (pendingSmartApproval?.id === id) {
      setPendingSmartApproval(null);
    }
  };

  const addAlert = (alertData: Omit<FraudAlert, 'id' | 'createdAt' | 'isRead'>) => {
    const newAlert: FraudAlert = {
      ...alertData,
      id: `ALT-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: 'Just now',
      isRead: false
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  const markAlertAsRead = (id: string) => {
    setAlerts(prev => prev.map(a => (a.id === id ? { ...a, isRead: true } : a)));
  };

  const markAllAlertsAsRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, isRead: true })));
  };

  const updateDigitalTwin = (updates: Partial<DigitalTwinProfile>) => {
    setDigitalTwin(prev => ({ ...prev, ...updates }));
  };

  const addScamEntry = (entryData: Omit<ScamDatabaseEntry, 'id' | 'dateAdded'>) => {
    const newEntry: ScamDatabaseEntry = {
      ...entryData,
      id: `scam-${Math.floor(100 + Math.random() * 900)}`,
      dateAdded: new Date().toISOString().split('T')[0]
    };
    setScamDatabase(prev => [newEntry, ...prev]);
  };

  const triggerLiveSimulatedTransaction = () => {
    const merchants = [
      { name: 'Tokyo Electronics Direct', cat: 'Retail', risk: 82, level: 'High Risk' as const, decision: 'HOLD_FOR_OTP' as const },
      { name: 'San Francisco Transit', cat: 'Travel', risk: 3, level: 'Safe' as const, decision: 'ALLOW' as const },
      { name: 'Offshore Bet Exchange', cat: 'Gambling', risk: 96, level: 'Very High Risk' as const, decision: 'REJECT_AND_VERIFY' as const }
    ];
    const picked = merchants[Math.floor(Math.random() * merchants.length)];
    const now = new Date();

    addTransaction({
      userId: 'usr-101',
      userName: 'Alex Chen',
      amount: Math.floor(20 + Math.random() * 1800),
      currency: 'USD',
      merchant: picked.name,
      category: picked.cat,
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      location: picked.risk > 50 ? 'Osaka, Japan' : 'San Francisco, CA',
      device: picked.risk > 50 ? 'Unknown Windows Machine' : 'MacBook Pro 16"',
      browser: 'Chrome 126',
      os: 'macOS',
      ipAddress: '198.51.100.42',
      paymentMethod: 'Credit Card',
      riskScore: picked.risk,
      riskLevel: picked.level,
      status: picked.risk > 50 ? 'Pending' : 'Completed',
      explainableReason: `Live Simulation: Transaction at ${picked.name} evaluated. Risk score ${picked.risk}/100 based on velocity and device fingerprint matching.`,
      riskFactors: picked.risk > 50 ? ['Anomalous transaction location', 'Unrecognized device'] : [],
      aiTwinDecision: picked.decision,
      requiresSmartApproval: picked.risk > 50
    });
  };

  const unreadAlertsCount = alerts.filter(a => !a.isRead).length;

  return (
    <AppContext.Provider
      value={{
        transactions,
        alerts,
        digitalTwin,
        scamDatabase,
        pendingSmartApproval,
        setPendingSmartApproval,
        emergencyRecoveryActive,
        setEmergencyRecoveryActive,
        darkMode,
        toggleDarkMode,
        activeTab,
        setActiveTab,
        addTransaction,
        updateTransactionStatus,
        approveTransaction,
        rejectTransaction,
        addAlert,
        markAlertAsRead,
        markAllAlertsAsRead,
        updateDigitalTwin,
        addScamEntry,
        triggerLiveSimulatedTransaction,
        unreadAlertsCount
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
