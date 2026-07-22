import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, TrustedDevice, UserRole } from '../types';
import { INITIAL_TRUSTED_DEVICES } from '../data/mockData';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  signup: (displayName: string, email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  verifyOTP: (code: string) => boolean;
  toggleTwoFactor: () => void;
  updateProfileInfo: (updates: Partial<UserProfile>) => void;
  trustedDevices: TrustedDevice[];
  removeTrustedDevice: (id: string) => void;
  switchRole: (role: UserRole) => void;
  securityScore: number;
  recalculateSecurityScore: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY_USER = 'qsx_user';
const STORAGE_KEY_DEVICES = 'qsx_devices';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_USER);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    // Default logged in user for immediate interactive experience
    return {
      uid: 'usr-101',
      email: 'alex.chen@quantumshield.ai',
      displayName: 'Alex Chen',
      photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      role: 'user',
      securityScore: 88,
      twoFactorEnabled: true,
      rememberMe: true,
      trustedDevices: INITIAL_TRUSTED_DEVICES,
      createdAt: '2025-11-12',
      lastLogin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      phone: '+1 (415) 890-2101',
      country: 'United States'
    };
  });

  const [trustedDevices, setTrustedDevices] = useState<TrustedDevice[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_DEVICES);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_TRUSTED_DEVICES;
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY_USER);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_DEVICES, JSON.stringify(trustedDevices));
  }, [trustedDevices]);

  const recalculateSecurityScore = () => {
    if (!user) return;
    let score = 50;
    if (user.twoFactorEnabled) score += 25;
    if (user.email) score += 10;
    if (trustedDevices.length <= 3) score += 10;
    if (user.phone) score += 5;
    setUser(prev => prev ? { ...prev, securityScore: Math.min(100, score) } : null);
  };

  const login = async (email: string, password?: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const newUser: UserProfile = {
      uid: 'usr-' + Math.floor(Math.random() * 10000),
      email: email || 'alex.chen@quantumshield.ai',
      displayName: email ? email.split('@')[0] : 'Alex Chen',
      photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      role: email.includes('admin') ? 'admin' : 'user',
      securityScore: 88,
      twoFactorEnabled: true,
      rememberMe: true,
      trustedDevices,
      createdAt: new Date().toISOString().split('T')[0],
      lastLogin: 'Just now',
      phone: '+1 (415) 890-2101',
      country: 'United States'
    };
    setUser(newUser);
    setIsLoading(false);
    return true;
  };

  const signup = async (displayName: string, email: string, password?: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const newUser: UserProfile = {
      uid: 'usr-' + Math.floor(Math.random() * 10000),
      email,
      displayName: displayName || email.split('@')[0],
      photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(displayName)}`,
      role: 'user',
      securityScore: 75,
      twoFactorEnabled: false,
      rememberMe: true,
      trustedDevices,
      createdAt: new Date().toISOString().split('T')[0],
      lastLogin: 'Just now',
      phone: '',
      country: 'United States'
    };
    setUser(newUser);
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const verifyOTP = (code: string): boolean => {
    return code.length === 6;
  };

  const toggleTwoFactor = () => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, twoFactorEnabled: !prev.twoFactorEnabled };
      return updated;
    });
  };

  const updateProfileInfo = (updates: Partial<UserProfile>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  };

  const removeTrustedDevice = (id: string) => {
    setTrustedDevices(prev => prev.filter(d => d.id !== id));
  };

  const switchRole = (role: UserRole) => {
    setUser(prev => prev ? { ...prev, role } : null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        verifyOTP,
        toggleTwoFactor,
        updateProfileInfo,
        trustedDevices,
        removeTrustedDevice,
        switchRole,
        securityScore: user?.securityScore || 88,
        recalculateSecurityScore
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
