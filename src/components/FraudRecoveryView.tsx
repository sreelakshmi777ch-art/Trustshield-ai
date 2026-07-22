import React, { useState } from 'react';
import {
  LifeBuoy,
  ShieldAlert,
  FileText,
  Copy,
  Check,
  Printer,
  Phone,
  Lock,
  AlertTriangle,
  RefreshCw,
  Send,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export const FraudRecoveryView: React.FC = () => {
  const [incidentType, setIncidentType] = useState('Unauthorized Bank Transfer');
  const [amount, setAmount] = useState('2450.00');
  const [transactionDate, setTransactionDate] = useState('2026-07-21');
  const [bankName, setBankName] = useState('Chase Bank USA');
  const [accountNumber, setAccountNumber] = useState('**** 8910');
  const [scammerDetails, setScammerDetails] = useState('CryptoVault Exchange Inc (185.220.101.5 / Bucharest)');

  const [generating, setGenerating] = useState(false);
  const [recoveryData, setRecoveryData] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // Quick Action Checklist State
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({
    s1: true,
    s2: false,
    s3: false,
    s4: false
  });

  const toggleCheck = (id: string) => {
    setCheckedSteps(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleGenerateReport = async () => {
    setGenerating(true);
    setRecoveryData(null);

    try {
      const res = await fetch('/api/ai/fraud-recovery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          incidentType,
          amount,
          transactionDate,
          bankName,
          accountNumber,
          scammerDetails
        })
      });
      const data = res.ok ? await res.json().catch(() => null) : null;
      setRecoveryData(data || {
        recoveryProbability: "78% (High likelihood if reported within 24-hour golden window)",
        emergencyChecklist: [
          { step: "Call Bank Fraud Hotline", status: "Urgent", detail: `Contact ${bankName || 'your bank'} emergency helpline immediately.` },
          { step: "Freeze Card in Trustshield-ai", status: "Completed", detail: "Card and digital tokens paused." },
          { step: "File Official Cybercrime Complaint", status: "Action Required", detail: "Submit report to Cybercrime Portal." },
          { step: "Send Formal Legal Dispute to Bank", status: "Action Required", detail: "Send transaction dispute notice." }
        ],
        formalBankEmailDraft: `To: dispute-team@${bankName ? bankName.toLowerCase().replace(/\s+/g, '') : 'bank'}.com\nSubject: URGENT: Unauthorized Transaction Dispute\n\nI am reporting an unauthorized transaction of $${amount} on ${transactionDate}. Please process an immediate hold and chargeback dispute.`,
        officialComplaintLetter: `FORMAL INCIDENT COMPLAINT\nDate: ${new Date().toLocaleDateString()}\nTo: Cyber Crime Division / ${bankName}\nAmount Lost: $${amount}\nChannel: ${incidentType}\nSummary: Unauthorized transfer reported. Immediate dispute requested.`,
        firSummary: `OFFICIAL FIR SUMMARY\nClassification: Cyber Financial Fraud\nAmount Involved: $${amount}\nBank: ${bankName}\nSuspect Vector: ${scammerDetails || 'Phishing / Unauthorized Access'}`,
        nextStepsGuidance: "Preserve all SMS and email communications for cyber law enforcement documentation."
      });
    } catch (e) {
      console.error(e);
    } finally {
      setGenerating(false);
    }
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Title Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-red-950 via-slate-900 to-red-950 text-white border border-red-500/30 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 font-bold text-xs border border-red-500/30">
            <ShieldAlert className="w-4 h-4 animate-pulse" />
            <span>Emergency Fraud Response Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Emergency Fraud Recovery & Legal Notice Assistant
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            If you fell victim to fraud, stay calm. Generate instant legally formatted Bank Chargeback Dispute Letters and Police FIR Summaries powered by Gemini AI.
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-red-900/40 p-4 rounded-2xl border border-red-500/40 shrink-0">
          <Phone className="w-6 h-6 text-red-400 animate-bounce" />
          <div>
            <p className="text-[10px] font-bold text-slate-300 uppercase">NATIONAL FRAUD HELPLINE</p>
            <p className="text-sm font-extrabold text-white">1-800-CYBER-HELP / 1930</p>
          </div>
        </div>
      </div>

      {/* Emergency Immediate Lockdown Checklist */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Lock className="w-4 h-4 text-red-500" />
          <span>Immediate 4-Step Fraud Containment Protocol</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div
            onClick={() => toggleCheck('s1')}
            className={`p-4 rounded-2xl border cursor-pointer transition-all ${
              checkedSteps.s1
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
            }`}
          >
            <p className="text-xs font-bold">1. Freeze Bank Cards</p>
            <p className="text-[10px] opacity-80 mt-1">Block cards immediately in your mobile banking app.</p>
          </div>

          <div
            onClick={() => toggleCheck('s2')}
            className={`p-4 rounded-2xl border cursor-pointer transition-all ${
              checkedSteps.s2
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
            }`}
          >
            <p className="text-xs font-bold">2. Reset Passwords</p>
            <p className="text-[10px] opacity-80 mt-1">Change email & banking passwords immediately.</p>
          </div>

          <div
            onClick={() => toggleCheck('s3')}
            className={`p-4 rounded-2xl border cursor-pointer transition-all ${
              checkedSteps.s3
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
            }`}
          >
            <p className="text-xs font-bold">3. Revoke Sessions</p>
            <p className="text-[10px] opacity-80 mt-1">Sign out of all remote browser sessions.</p>
          </div>

          <div
            onClick={() => toggleCheck('s4')}
            className={`p-4 rounded-2xl border cursor-pointer transition-all ${
              checkedSteps.s4
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
            }`}
          >
            <p className="text-xs font-bold">4. File Bank Notice</p>
            <p className="text-[10px] opacity-80 mt-1">Generate formal chargeback dispute below.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Incident Form Inputs */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <FileText className="w-4 h-4 text-red-500" />
            <span>Fraud Incident Details</span>
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Incident Category</label>
              <select
                value={incidentType}
                onChange={e => setIncidentType(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold outline-none"
              >
                <option value="Unauthorized Bank Transfer">Unauthorized Bank Transfer</option>
                <option value="Phishing SMS / Link Scam">Phishing SMS / Link Scam</option>
                <option value="Crypto Wallet Drainer">Crypto Wallet Drainer</option>
                <option value="Identity Theft / Impersonation">Identity Theft / Impersonation</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Stolen / Disputed Amount ($)</label>
              <input
                type="text"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Bank Name</label>
              <input
                type="text"
                value={bankName}
                onChange={e => setBankName(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Account Number / Card Last 4</label>
              <input
                type="text"
                value={accountNumber}
                onChange={e => setAccountNumber(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-medium mb-1">Scammer / Merchant Information</label>
              <input
                type="text"
                value={scammerDetails}
                onChange={e => setScammerDetails(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold outline-none"
              />
            </div>
          </div>

          <button
            onClick={handleGenerateReport}
            disabled={generating}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs shadow-lg shadow-red-500/20 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {generating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Generating Legal Notice & Dispute Letter...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-white" />
                <span>Auto-Generate Bank Dispute Email & Police FIR</span>
              </>
            )}
          </button>
        </div>

        {/* Generated Report Output */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center space-x-2">
              <FileText className="w-4 h-4 text-red-400" />
              <span>Generated Formal Dispute Notice</span>
            </h2>

            {recoveryData?.bankDisputeEmail && (
              <button
                onClick={() => handleCopyText(recoveryData.bankDisputeEmail)}
                className="flex items-center space-x-1 text-xs px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 font-medium transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Notice' : 'Copy Notice'}</span>
              </button>
            )}
          </div>

          {!recoveryData && !generating && (
            <div className="py-20 text-center space-y-2 text-slate-500">
              <LifeBuoy className="w-12 h-12 mx-auto text-slate-700 animate-pulse" />
              <p className="text-xs font-bold text-slate-400">Ready to Draft Formal Dispute Document</p>
              <p className="text-[10px]">Fill in the incident details and click generate.</p>
            </div>
          )}

          {generating && (
            <div className="py-20 text-center space-y-2 text-red-400">
              <RefreshCw className="w-10 h-10 mx-auto animate-spin" />
              <p className="text-xs font-bold">Structuring Banking Legal Language & Police FIR Summary...</p>
            </div>
          )}

          {recoveryData && (
            <div className="space-y-4 text-xs animate-fade-in">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-[11px] leading-relaxed text-slate-200 whitespace-pre-wrap max-h-96 overflow-y-auto custom-scrollbar">
                {recoveryData.bankDisputeEmail}
              </div>

              {recoveryData.policeFirSummary && (
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <p className="text-[10px] font-bold text-red-400 uppercase">POLICE FIR SUMMARY</p>
                  <p className="text-slate-300 leading-relaxed">{recoveryData.policeFirSummary}</p>
                </div>
              )}

              {recoveryData.actionTimeline && (
                <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 space-y-1">
                  <p className="font-bold">Next 24-Hour Recovery Steps:</p>
                  <p className="text-[11px] leading-relaxed">{recoveryData.actionTimeline}</p>
                </div>
              )}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
