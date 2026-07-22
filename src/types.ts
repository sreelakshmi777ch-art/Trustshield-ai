export type RiskLevel = 'Safe' | 'Medium Risk' | 'High Risk' | 'Very High Risk';
export type TransactionStatus = 'Completed' | 'Pending' | 'Blocked' | 'Approved' | 'Rejected';
export type AlertSeverity = 'info' | 'warning' | 'critical' | 'emergency';
export type UserRole = 'user' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  securityScore: number;
  twoFactorEnabled: boolean;
  rememberMe: boolean;
  trustedDevices: TrustedDevice[];
  createdAt: string;
  lastLogin: string;
  phone?: string;
  country?: string;
}

export interface TrustedDevice {
  id: string;
  name: string;
  type: 'mobile' | 'desktop' | 'tablet';
  location: string;
  ipAddress: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface Transaction {
  id: string;
  userId: string;
  userName?: string;
  amount: number;
  currency: string;
  merchant: string;
  category: string;
  date: string;
  time: string;
  location: string;
  device: string;
  browser: string;
  os: string;
  ipAddress: string;
  paymentMethod: 'Credit Card' | 'Debit Card' | 'Wire Transfer' | 'Crypto' | 'UPI' | 'PayPal';
  riskScore: number; // 0 - 100
  riskLevel: RiskLevel;
  status: TransactionStatus;
  explainableReason: string;
  riskFactors: string[];
  aiTwinDecision: 'ALLOW' | 'HOLD_FOR_OTP' | 'REJECT_AND_VERIFY';
  requiresSmartApproval?: boolean;
}

export interface DigitalTwinProfile {
  avgMonthlySpend: number;
  usualTxRange: [number, number];
  frequentMerchants: string[];
  usualLocations: string[];
  primaryDevice: string;
  usualHours: string;
  favoriteCategories: string[];
  riskTolerance: number;
  lastLearnedDate: string;
}

export interface FraudAlert {
  id: string;
  userId: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  isRead: boolean;
  createdAt: string;
  transactionId?: string;
  category: 'Transaction' | 'Login' | 'Phishing' | 'Account';
}

export interface CyberThreatScanResult {
  id: string;
  type: 'url' | 'sms' | 'email' | 'qr' | 'phone';
  content: string;
  isSafe: boolean;
  threatLevel: string;
  threatScore: number;
  threatType: string;
  signalsDetected: string[];
  plainEnglishExplanation: string;
  preventionTips: string[];
  timestamp: string;
}

export interface RecoveryIncident {
  id: string;
  userId: string;
  amountStolen: number;
  currency: string;
  bankName: string;
  transactionId: string;
  incidentDate: string;
  paymentChannel: string;
  description: string;
  recoveryProbability: string;
  emergencyChecklist: { step: string; status: string; detail: string }[];
  formalBankEmailDraft: string;
  officialComplaintLetter: string;
  firSummary: string;
  status: 'In Progress' | 'Action Required' | 'Resolved' | 'Under Investigation';
  createdAt: string;
}

export interface CyberNewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  date: string;
  tag: 'Phishing' | 'Banking' | 'Malware' | 'Ransomware' | 'AI Scam';
  url: string;
}

export interface CyberQuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ScamDatabaseEntry {
  id: string;
  type: 'Domain' | 'SMS Number' | 'Email' | 'UPI ID';
  value: string;
  threatType: string;
  reportsCount: number;
  addedBy: string;
  status: 'Verified Fraud' | 'Suspicious' | 'Under Review';
  dateAdded: string;
}
