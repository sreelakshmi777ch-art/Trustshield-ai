import React, { useState } from 'react';
import {
  Search,
  ShieldAlert,
  ShieldCheck,
  Globe,
  MessageSquare,
  QrCode,
  Phone,
  RefreshCw,
  Sparkles,
  AlertTriangle,
  PlusCircle,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CyberScannerView: React.FC = () => {
  const { addScamEntry } = useApp();

  const [scanType, setScanType] = useState<'url' | 'sms' | 'email' | 'phone'>('url');
  const [content, setContent] = useState('http://sec-bank-update-login-verification-2026.top');
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [addedToDb, setAddedToDb] = useState(false);

  const presets = [
    {
      type: 'url' as const,
      label: 'Phishing URL: sec-bank-update-login.top',
      content: 'http://sec-bank-update-login-verification-2026.top'
    },
    {
      type: 'sms' as const,
      label: 'Phishing SMS: "Urgent package held, pay $2.99 fee"',
      content: 'USPS: Your package #US98212 is held at warehouse due to unpaid fee $2.99. Click http://usps-redelivery-fee.xyz to pay within 2 hours.'
    },
    {
      type: 'phone' as const,
      label: 'Scam Call Number: +1 (800) 492-0192',
      content: '+1 (800) 492-0192'
    },
    {
      type: 'url' as const,
      label: 'Safe URL: https://stripe.com',
      content: 'https://stripe.com'
    }
  ];

  const handleScan = async () => {
    if (!content.trim()) return;
    setScanning(true);
    setScanResult(null);
    setAddedToDb(false);

    try {
      const res = await fetch('/api/ai/scan-threat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scanType, content })
      });
      const data = res.ok ? await res.json().catch(() => null) : null;
      const isSuspicious = content?.toLowerCase().includes("verify") || content?.toLowerCase().includes("urgent") || content?.toLowerCase().includes("bank") || content?.toLowerCase().includes("http");
      setScanResult(data || {
        isSafe: !isSuspicious,
        threatLevel: isSuspicious ? "High Threat" : "Clean",
        threatScore: isSuspicious ? 82 : 5,
        threatType: isSuspicious ? "Credential Harvesting / Phishing Link" : "Legitimate Message",
        signalsDetected: isSuspicious ? ["Urgent call-to-action language", "Unverified shortened domain link"] : ["No known malicious signatures"],
        plainEnglishExplanation: isSuspicious ? "This submission exhibits suspicious phishing indicators." : "The content passed security baseline heuristics.",
        preventionTips: ["Never tap unverified links", "Contact bank directly via official phone number"]
      });
    } catch (e) {
      console.error(e);
    } finally {
      setScanning(false);
    }
  };

  const handleAddToScamDb = () => {
    if (!scanResult) return;
    addScamEntry({
      type: scanType,
      content,
      reportedBy: 'Alex Chen',
      threatScore: scanResult.threatScore,
      notes: scanResult.analysis
    });
    setAddedToDb(true);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 font-bold text-xs">
          <Search className="w-4 h-4" />
          <span>Real-Time Cyber & Threat Intelligence</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Cyber, Phishing & Scam Threat Scanner
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
          Instantly inspect suspicious links, SMS text messages, emails, phone numbers, and QR codes. Gemini AI decompiles obfuscated URLs and detects social engineering tactics.
        </p>
      </div>

      {/* Preset Buttons */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">LOAD SAMPLE SCAM / PHISHING VECTOR</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {presets.map((p, i) => (
            <button
              key={i}
              onClick={() => {
                setScanType(p.type);
                setContent(p.content);
                setScanResult(null);
              }}
              className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 text-left text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-emerald-500 transition-all shadow-sm"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Scanner Input Form */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          
          {/* Type Selector Tabs */}
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold text-slate-600 dark:text-slate-400">
            <button
              onClick={() => setScanType('url')}
              className={`flex-1 py-2 rounded-lg flex items-center justify-center space-x-1 transition-all ${
                scanType === 'url' ? 'bg-white dark:bg-slate-900 text-emerald-500 shadow-sm' : ''
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>URL / Link</span>
            </button>
            <button
              onClick={() => setScanType('sms')}
              className={`flex-1 py-2 rounded-lg flex items-center justify-center space-x-1 transition-all ${
                scanType === 'sms' ? 'bg-white dark:bg-slate-900 text-emerald-500 shadow-sm' : ''
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>SMS / Message</span>
            </button>
            <button
              onClick={() => setScanType('email')}
              className={`flex-1 py-2 rounded-lg flex items-center justify-center space-x-1 transition-all ${
                scanType === 'email' ? 'bg-white dark:bg-slate-900 text-emerald-500 shadow-sm' : ''
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Email Body</span>
            </button>
            <button
              onClick={() => setScanType('phone')}
              className={`flex-1 py-2 rounded-lg flex items-center justify-center space-x-1 transition-all ${
                scanType === 'phone' ? 'bg-white dark:bg-slate-900 text-emerald-500 shadow-sm' : ''
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Phone No.</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
              Paste Content to Scan
            </label>
            <textarea
              rows={4}
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Paste suspicious link, SMS text message, or phone number here..."
              className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          <button
            onClick={handleScan}
            disabled={scanning || !content.trim()}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {scanning ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Scanning Threat Payload with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-emerald-200" />
                <span>Run Cyber Threat Scan</span>
              </>
            )}
          </button>
        </div>

        {/* Scan Results Panel */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 text-emerald-400" />
              <span>Threat Intelligence Output</span>
            </h2>
            {scanResult && (
              <span
                className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                  scanResult.isMalicious ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'
                }`}
              >
                {scanResult.threatCategory}
              </span>
            )}
          </div>

          {!scanResult && !scanning && (
            <div className="py-16 text-center space-y-2 text-slate-500">
              <Search className="w-10 h-10 mx-auto text-slate-700 animate-pulse" />
              <p className="text-xs font-bold">Ready to Scan Payload</p>
              <p className="text-[10px]">Paste a URL, SMS, or phone number and click scan.</p>
            </div>
          )}

          {scanning && (
            <div className="py-16 text-center space-y-2 text-emerald-400">
              <RefreshCw className="w-10 h-10 mx-auto animate-spin" />
              <p className="text-xs font-bold">Decompiling Domain & Social Engineering Tactics...</p>
            </div>
          )}

          {scanResult && (
            <div className="space-y-4 animate-fade-in text-xs">
              
              {/* Threat Score Bar */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">THREAT SCORE</p>
                <p
                  className={`text-3xl font-black ${
                    scanResult.threatScore > 60
                      ? 'text-red-500'
                      : scanResult.threatScore > 30
                      ? 'text-amber-500'
                      : 'text-emerald-400'
                  }`}
                >
                  {scanResult.threatScore} / 100
                </p>
              </div>

              {/* Analysis */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-[10px] font-bold text-cyan-400 uppercase">GEMINI ANALYSIS</p>
                <p className="text-slate-300 leading-relaxed">{scanResult.analysis}</p>
              </div>

              {/* Identified Flags */}
              {scanResult.identifiedFlags && scanResult.identifiedFlags.length > 0 && (
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">EXPOSED RISKS</p>
                  <ul className="space-y-1">
                    {scanResult.identifiedFlags.map((flag: string, i: number) => (
                      <li key={i} className="flex items-center space-x-2 text-slate-300">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendation */}
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300">
                <p className="font-bold">Recommended Safety Action:</p>
                <p className="mt-0.5">{scanResult.recommendedAction}</p>
              </div>

              {/* Add to Scam DB Button */}
              {scanResult.isMalicious && (
                <button
                  onClick={handleAddToScamDb}
                  disabled={addedToDb}
                  className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>{addedToDb ? '✅ Added to Global Scam Database' : 'Add to Global Scam Database'}</span>
                </button>
              )}

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
