import {
  Transaction,
  FraudAlert,
  DigitalTwinProfile,
  CyberNewsItem,
  CyberQuizQuestion,
  ScamDatabaseEntry,
  TrustedDevice
} from '../types';

export const INITIAL_TRUSTED_DEVICES: TrustedDevice[] = [
  {
    id: 'dev-1',
    name: 'MacBook Pro 16" (M3 Max)',
    type: 'desktop',
    location: 'San Francisco, CA, USA',
    ipAddress: '192.168.1.42',
    lastActive: 'Active Now',
    isCurrent: true
  },
  {
    id: 'dev-2',
    name: 'iPhone 15 Pro Max',
    type: 'mobile',
    location: 'San Francisco, CA, USA',
    ipAddress: '172.56.21.99',
    lastActive: '2 hours ago',
    isCurrent: false
  },
  {
    id: 'dev-3',
    name: 'iPad Pro 12.9"',
    type: 'tablet',
    location: 'San Jose, CA, USA',
    ipAddress: '192.168.1.88',
    lastActive: '3 days ago',
    isCurrent: false
  }
];

export const INITIAL_DIGITAL_TWIN: DigitalTwinProfile = {
  avgMonthlySpend: 4250,
  usualTxRange: [15, 350],
  frequentMerchants: ['Amazon', 'Starbucks', 'Uber', 'Target', 'Netflix', 'Whole Foods', 'GitHub'],
  usualLocations: ['San Francisco, CA', 'Palo Alto, CA', 'San Jose, CA'],
  primaryDevice: 'MacBook Pro 16" / Safari',
  usualHours: '08:00 - 22:30',
  favoriteCategories: ['Groceries', 'Tech & Cloud', 'Dining', 'Subscriptions', 'Travel'],
  riskTolerance: 18,
  lastLearnedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
};

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'TXN-90812',
    userId: 'usr-101',
    userName: 'Alex Chen',
    amount: 2450.00,
    currency: 'USD',
    merchant: 'CryptoVault Exchange Inc',
    category: 'Crypto Transfer',
    date: '2026-07-21',
    time: '03:14 AM',
    location: 'Bucharest, Romania',
    device: 'Unknown Android 11',
    browser: 'Opera Mini 6.2',
    os: 'Android',
    ipAddress: '185.220.101.5',
    paymentMethod: 'Crypto',
    riskScore: 94,
    riskLevel: 'Very High Risk',
    status: 'Blocked',
    explainableReason: 'Flagged due to unverified new device in Romania attempting a $2,450 crypto transfer at 3:14 AM local time, deviating completely from 90-day spending baseline.',
    riskFactors: [
      'New device fingerprint unrecognized',
      'Geographic velocity anomaly (3,200 miles in 20 minutes)',
      'High-risk category (Offshore Crypto Exchange)',
      'Unusual midnight transaction window'
    ],
    aiTwinDecision: 'REJECT_AND_VERIFY',
    requiresSmartApproval: true
  },
  {
    id: 'TXN-90811',
    userId: 'usr-101',
    userName: 'Alex Chen',
    amount: 14.50,
    currency: 'USD',
    merchant: 'Starbucks Coffee',
    category: 'Dining',
    date: '2026-07-21',
    time: '08:45 AM',
    location: 'San Francisco, CA',
    device: 'iPhone 15 Pro Max',
    browser: 'Mobile Safari',
    os: 'iOS',
    ipAddress: '172.56.21.99',
    paymentMethod: 'Debit Card',
    riskScore: 4,
    riskLevel: 'Safe',
    status: 'Completed',
    explainableReason: 'Matches primary user spending routine, recognized device and frequent local merchant.',
    riskFactors: [],
    aiTwinDecision: 'ALLOW'
  },
  {
    id: 'TXN-90810',
    userId: 'usr-101',
    userName: 'Alex Chen',
    amount: 129.99,
    currency: 'USD',
    merchant: 'Amazon.com',
    category: 'Groceries & Electronics',
    date: '2026-07-20',
    time: '02:15 PM',
    location: 'San Francisco, CA',
    device: 'MacBook Pro 16"',
    browser: 'Chrome 126.0',
    os: 'macOS',
    ipAddress: '192.168.1.42',
    paymentMethod: 'Credit Card',
    riskScore: 8,
    riskLevel: 'Safe',
    status: 'Completed',
    explainableReason: 'Standard purchase within typical transaction amount limits from trusted home IP.',
    riskFactors: [],
    aiTwinDecision: 'ALLOW'
  },
  {
    id: 'TXN-90809',
    userId: 'usr-101',
    userName: 'Alex Chen',
    amount: 780.00,
    currency: 'USD',
    merchant: 'Luxury Watches Express',
    category: 'Retail & Jewelry',
    date: '2026-07-20',
    time: '11:50 PM',
    location: 'Miami, FL',
    device: 'Windows PC (Chrome)',
    browser: 'Chrome 122',
    os: 'Windows 11',
    ipAddress: '104.28.19.4',
    paymentMethod: 'Credit Card',
    riskScore: 68,
    riskLevel: 'High Risk',
    status: 'Pending',
    explainableReason: 'Transaction held for OTP smart approval due to high amount, new Windows device, and late night purchase time.',
    riskFactors: [
      'High transaction value relative to daily average',
      'Unusual location (Miami vs San Francisco)',
      'First-time merchant'
    ],
    aiTwinDecision: 'HOLD_FOR_OTP',
    requiresSmartApproval: true
  },
  {
    id: 'TXN-90808',
    userId: 'usr-101',
    userName: 'Alex Chen',
    amount: 45.00,
    currency: 'USD',
    merchant: 'Uber Technologies Inc',
    category: 'Travel',
    date: '2026-07-19',
    time: '06:30 PM',
    location: 'San Francisco, CA',
    device: 'iPhone 15 Pro Max',
    browser: 'Uber App',
    os: 'iOS',
    ipAddress: '172.56.21.99',
    paymentMethod: 'Credit Card',
    riskScore: 6,
    riskLevel: 'Safe',
    status: 'Completed',
    explainableReason: 'Routine commuter ride share transaction.',
    riskFactors: [],
    aiTwinDecision: 'ALLOW'
  },
  {
    id: 'TXN-90807',
    userId: 'usr-101',
    userName: 'Alex Chen',
    amount: 1200.00,
    currency: 'USD',
    merchant: 'Global Wire Transfer Ltd',
    category: 'Wire Transfer',
    date: '2026-07-18',
    time: '04:10 AM',
    location: 'Lagos, Nigeria',
    device: 'Linux X11 (Firefox)',
    browser: 'Firefox ESR',
    os: 'Linux',
    ipAddress: '197.210.8.22',
    paymentMethod: 'Wire Transfer',
    riskScore: 98,
    riskLevel: 'Very High Risk',
    status: 'Blocked',
    explainableReason: 'System automatically blocked wire transfer. Zero historical interaction with beneficiary, proxy IP detected, and credentials recently flagged in breach database.',
    riskFactors: [
      'Known anonymizing proxy network',
      'High-risk geographic origin',
      'Immediate wire transfer attempt post login'
    ],
    aiTwinDecision: 'REJECT_AND_VERIFY'
  }
];

export const INITIAL_ALERTS: FraudAlert[] = [
  {
    id: 'ALT-101',
    userId: 'usr-101',
    title: 'CRITICAL: High Risk Transaction Blocked',
    message: 'Blocked $2,450.00 Crypto transfer from Bucharest, Romania on unrecognized Android device.',
    severity: 'critical',
    isRead: false,
    createdAt: '10 minutes ago',
    transactionId: 'TXN-90812',
    category: 'Transaction'
  },
  {
    id: 'ALT-102',
    userId: 'usr-101',
    title: 'SMART APPROVAL REQUIRED',
    message: 'Purchase of $780.00 at Luxury Watches Express requires identity OTP confirmation.',
    severity: 'warning',
    isRead: false,
    createdAt: '1 hour ago',
    transactionId: 'TXN-90809',
    category: 'Transaction'
  },
  {
    id: 'ALT-103',
    userId: 'usr-101',
    title: 'Suspicious Phishing SMS Blocked',
    message: 'Intercepted malicious text claiming to be Chase Bank requesting immediate login.',
    severity: 'info',
    isRead: true,
    createdAt: 'Yesterday',
    category: 'Phishing'
  },
  {
    id: 'ALT-104',
    userId: 'usr-101',
    title: 'New Device Login Detected',
    message: 'Successful login from MacBook Pro 16" in San Francisco, CA.',
    severity: 'info',
    isRead: true,
    createdAt: '2 days ago',
    category: 'Login'
  }
];

export const CYBER_NEWS: CyberNewsItem[] = [
  {
    id: 'news-1',
    title: 'Global Banking Malware Uses Deepfake Voice Clips to Bypass Phone Verification',
    summary: 'Security researchers warn against sophisticated AI voice clones impersonating high-net-worth clients during bank telephone authorization calls.',
    source: 'CyberDefense Digest',
    date: 'July 21, 2026',
    tag: 'AI Scam',
    url: '#'
  },
  {
    id: 'news-2',
    title: 'New Phishing Campaign Mimics Federal Tax Refund Portals via QR Codes',
    summary: 'Attackers deploy malicious QR codes in physical mailers directing victims to fake credential harvesting forms.',
    source: 'ThreatPost Daily',
    date: 'July 20, 2026',
    tag: 'Phishing',
    url: '#'
  },
  {
    id: 'news-3',
    title: 'Zero-Day Ransomware Targets Fintech Cloud Storage Endpoints',
    summary: 'Financial organizations urged to enforce multi-factor authentication and real-time behavioral Digital Twin anomaly detection.',
    source: 'Fintech Security Review',
    date: 'July 18, 2026',
    tag: 'Ransomware',
    url: '#'
  }
];

export const SCAM_DATABASE: ScamDatabaseEntry[] = [
  {
    id: 'scam-1',
    type: 'Domain',
    value: 'secure-chase-auth-verify.com',
    threatType: 'Banking Credential Harvesting',
    reportsCount: 1420,
    addedBy: 'Trustshield-ai Threat Intel',
    status: 'Verified Fraud',
    dateAdded: '2026-07-20'
  },
  {
    id: 'scam-2',
    type: 'SMS Number',
    value: '+1 (800) 555-0199',
    threatType: 'Fake IRS / Tax Refund SMS Scam',
    reportsCount: 890,
    addedBy: 'Community Report',
    status: 'Verified Fraud',
    dateAdded: '2026-07-19'
  },
  {
    id: 'scam-3',
    type: 'Email',
    value: 'support-billing@paypa1-security-alert.net',
    threatType: 'PayPal Account Suspension Phishing',
    reportsCount: 2150,
    addedBy: 'Trustshield-ai AI Bot',
    status: 'Verified Fraud',
    dateAdded: '2026-07-18'
  },
  {
    id: 'scam-4',
    type: 'UPI ID',
    value: 'refund-cashback-instant@paytm',
    threatType: 'Fake QR Code Cashback Fraud',
    reportsCount: 640,
    addedBy: 'Cyber Helpline DB',
    status: 'Verified Fraud',
    dateAdded: '2026-07-15'
  }
];

export const CYBER_QUIZ_QUESTIONS: CyberQuizQuestion[] = [
  {
    id: 1,
    question: "You receive an SMS: 'Your bank account is locked! Click http://bit.ly/bank-sec to verify.' What is the safest action?",
    options: [
      "Click the link quickly so your account isn't locked",
      "Reply 'STOP' to the text message",
      "Ignore the link and open your official bank app or call the number on the back of your card",
      "Forward the link to your friends to check if it's safe"
    ],
    correctIndex: 2,
    explanation: "Banks will never send shortened bit.ly links requiring urgent credential entry. Always access your bank through official trusted channels."
  },
  {
    id: 2,
    question: "What is an AI Digital Twin in cybersecurity?",
    options: [
      "A copy of your computer's hard drive",
      "An AI model that learns your baseline behavior to predict and flag unauthorized anomalies in real time",
      "A duplicate social media profile generated by hackers",
      "A hardware dongle used for two-factor authentication"
    ],
    correctIndex: 1,
    explanation: "An AI Digital Twin learns your normal spending velocity, merchants, devices, and times to proactively block suspicious deviations."
  },
  {
    id: 3,
    question: "A caller claiming to be your bank's fraud department asks you for the 6-digit OTP sent to your phone. Should you share it?",
    options: [
      "Yes, if they know your full name and last 4 digits",
      "Never share OTPs with anyone — bank employees will never ask for your OTP",
      "Only if they promise to refund your money",
      "Yes, but only if they call during business hours"
    ],
    correctIndex: 1,
    explanation: "One-Time Passwords (OTPs) are secret keys meant exclusively for your personal entry. No genuine bank official will ever ask for an OTP over the phone."
  },
  {
    id: 4,
    question: "What does 'Explainable AI' (XAI) mean in fraud prevention?",
    options: [
      "AI that writes science fiction stories",
      "AI that provides clear, understandable human reasons why a specific transaction was blocked or flagged",
      "AI that translates code into spoken English",
      "A chatbot that talks about computers"
    ],
    correctIndex: 1,
    explanation: "Explainable AI breaks down black-box neural net predictions into transparent risk factors like 'Unrecognized device in new country at 3 AM'."
  }
];
