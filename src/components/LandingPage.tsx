import React from 'react';
import {
  ShieldCheck,
  Zap,
  Cpu,
  Brain,
  Fingerprint,
  Activity,
  LifeBuoy,
  Lock,
  Search,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Award,
  Globe,
  Sparkles,
  Users,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LandingPage: React.FC<{ onOpenAuth: () => void }> = ({ onOpenAuth }) => {
  const { setActiveTab } = useApp();

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-cyan-500 selection:text-black">
      
      {/* Glow Backdrop Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-cyan-500/10 via-blue-600/10 to-transparent blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-8 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 animate-spin text-cyan-300" />
          <span>Next-Generation Predictive AI Cybersecurity Platform</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
          Stop Financial Fraud <br className="hidden sm:inline" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
            Before Money Leaves the Account
          </span>
        </h1>

        {/* Tagline */}
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
          Trustshield-ai leverages real-time <strong className="text-cyan-400">Gemini AI</strong>, continuous <strong className="text-blue-400">AI Digital Twin behavior modeling</strong>, and <strong className="text-indigo-400">Explainable AI (XAI)</strong> to predict and block suspicious activity in milliseconds.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold text-sm shadow-xl shadow-cyan-500/20 hover:scale-105 transition-all flex items-center justify-center space-x-2"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Launch Security Dashboard</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>

          <button
            onClick={() => setActiveTab('ai-engine')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold text-sm transition-all flex items-center justify-center space-x-2"
          >
            <Cpu className="w-5 h-5 text-cyan-400" />
            <span>Test AI Fraud Engine</span>
          </button>
        </div>

        {/* Live Statistics Counter Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 p-6 rounded-3xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl">
          <div className="p-4 border-r border-slate-800/80">
            <p className="text-3xl font-extrabold text-cyan-400">$14.2M+</p>
            <p className="text-xs text-slate-400 mt-1">Fraud Loss Prevented</p>
          </div>
          <div className="p-4 border-r border-slate-800/80">
            <p className="text-3xl font-extrabold text-emerald-400">99.8%</p>
            <p className="text-xs text-slate-400 mt-1">Prediction Precision</p>
          </div>
          <div className="p-4 border-r border-slate-800/80">
            <p className="text-3xl font-extrabold text-blue-400">&lt;10ms</p>
            <p className="text-xs text-slate-400 mt-1">Real-Time Latency</p>
          </div>
          <div className="p-4">
            <p className="text-3xl font-extrabold text-purple-400">250,000+</p>
            <p className="text-xs text-slate-400 mt-1">Protected Transactions</p>
          </div>
        </div>
      </section>

      {/* Feature Architecture Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">COMPLETE CYBER DEFENSE ECOSYSTEM</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            Why Modern Banking & Fintechs Trust Trustshield-ai
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: AI Fraud Engine */}
          <div
            onClick={() => setActiveTab('ai-engine')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
              AI Predictive Fraud Engine
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Analyzes transaction velocity, device fingerprints, IP proxy networks, merchant categories, and operating system signals using Gemini 3.6 Flash.
            </p>
          </div>

          {/* Card 2: AI Digital Twin */}
          <div
            onClick={() => setActiveTab('digital-twin')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Fingerprint className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
              AI Behavioral Digital Twin
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Creates a dynamic behavioral shadow profile of each user (salary dates, favorite merchants, typical hours, location range) to instantly spot micro-deviations.
            </p>
          </div>

          {/* Card 3: Explainable AI */}
          <div
            onClick={() => setActiveTab('explainable-ai')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 hover:bg-slate-900 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">
              Transparent Explainable AI
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              No black-box decisions. Explains why a transaction was flagged in plain English (e.g. "Location velocity gap: 3,000 miles in 10 mins").
            </p>
          </div>

          {/* Card 4: Cyber Threat Scanner */}
          <div
            onClick={() => setActiveTab('scanner')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-900 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
              Cyber & Phishing Scanner
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Instantly checks suspicious SMS texts, emails, QR codes, domains, and phone numbers to expose credential harvesting before victims tap links.
            </p>
          </div>

          {/* Card 5: Smart Transaction Approval */}
          <div
            onClick={() => setActiveTab('approvals')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-900 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
              Smart Approval Circuit
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Holds high-risk transfers in a secure sandbox queue and requires instant 2FA OTP or biometric verification before release.
            </p>
          </div>

          {/* Card 6: AI Recovery Assistant */}
          <div
            onClick={() => setActiveTab('recovery')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-red-500/50 hover:bg-slate-900 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <LifeBuoy className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors">
              Emergency Recovery Mode
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              In case of fraud, provides immediate calm guidance, auto-generates formal Bank Dispute Emails, Police FIR summaries, and tracks recovery progress.
            </p>
          </div>

        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-900/40 rounded-3xl border border-slate-800 my-12">
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">PREDICTIVE WORKFLOW</h2>
          <p className="text-3xl font-extrabold text-white mt-2">How Trustshield-ai Protects You in 3 Steps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 relative">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center mx-auto mb-4 border border-cyan-500/30">
              1
            </div>
            <h3 className="font-bold text-white text-base">PREDICT</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Every payment request is ingested alongside 40+ device, location, and behavioral telemetry signals. Gemini AI computes risk score in under 10ms.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 relative">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 font-bold flex items-center justify-center mx-auto mb-4 border border-blue-500/30">
              2
            </div>
            <h3 className="font-bold text-white text-base">PREVENT</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              AI Digital Twin compares transaction against historical user memory. High risk transfers are held for OTP verification or automatically blocked.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 relative">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 font-bold flex items-center justify-center mx-auto mb-4 border border-indigo-500/30">
              3
            </div>
            <h3 className="font-bold text-white text-base">PROTECT</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Full transparent Explainable AI report generated. If fraud occurred elsewhere, Emergency Recovery Assistant auto-prepares formal legal bank notices.
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack Showcase */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center border-t border-slate-800/80">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">POWERED BY ENTERPRISE STACK</p>
        <div className="flex flex-wrap items-center justify-center gap-8 text-slate-400 text-sm font-semibold">
          <span className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Google Gemini 3.6 AI</span>
          </span>
          <span className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
            <Globe className="w-4 h-4 text-amber-400" />
            <span>Firebase Firestore DB</span>
          </span>
          <span className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
            <Zap className="w-4 h-4 text-blue-400" />
            <span>Node.js Express Server</span>
          </span>
          <span className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>React 19 + Tailwind CSS</span>
          </span>
        </div>
      </section>

      {/* Pricing / Defense Tiers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">CYBER DEFENSE PLANS</h2>
          <p className="text-3xl font-extrabold text-white mt-2">Tailored Protection for Individuals & Banks</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter */}
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Personal Shield</h3>
              <p className="text-xs text-slate-400 mt-1">Ideal for individual retail banking protection.</p>
              <p className="text-3xl font-extrabold text-white mt-6">$0 <span className="text-xs text-slate-400 font-normal">/ month</span></p>
              <ul className="mt-6 space-y-3 text-xs text-slate-300">
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span>Basic AI Fraud Risk Scoring</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span>Phishing SMS & QR Scanner</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span>Emergency Recovery Assistant</span></li>
              </ul>
            </div>
            <button onClick={() => setActiveTab('dashboard')} className="mt-8 w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold transition-all">Get Started Free</button>
          </div>

          {/* Pro Digital Twin */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-cyan-950/40 to-slate-900 border-2 border-cyan-500/50 flex flex-col justify-between relative shadow-2xl shadow-cyan-500/10">
            <span className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider">Most Popular</span>
            <div>
              <h3 className="text-lg font-bold text-white">Quantum Pro Twin</h3>
              <p className="text-xs text-cyan-300 mt-1">Continuous Digital Twin behavioral learning.</p>
              <p className="text-3xl font-extrabold text-white mt-6">$19 <span className="text-xs text-slate-400 font-normal">/ month</span></p>
              <ul className="mt-6 space-y-3 text-xs text-slate-200">
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /><span>Full AI Digital Twin Shadow Baseline</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /><span>Explainable AI Risk Breakdown</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /><span>Smart OTP Hold Circuit Integration</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /><span>24/7 AI Cyber Security Chatbot</span></li>
              </ul>
            </div>
            <button onClick={() => setActiveTab('dashboard')} className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold hover:scale-105 transition-all shadow-lg shadow-cyan-500/20">Upgrade to Quantum Pro</button>
          </div>

          {/* Enterprise Bank */}
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Bank Enterprise</h3>
              <p className="text-xs text-slate-400 mt-1">For neo-banks and high-volume financial institutions.</p>
              <p className="text-3xl font-extrabold text-white mt-6">Custom <span className="text-xs text-slate-400 font-normal">/ API volume</span></p>
              <ul className="mt-6 space-y-3 text-xs text-slate-300">
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span>Real-Time Express API Endpoint Webhooks</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span>Admin Control Panel & Fraud Analytics Export</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span>Custom Scam Database Management</span></li>
              </ul>
            </div>
            <button onClick={() => setActiveTab('dashboard')} className="mt-8 w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold transition-all">Contact Enterprise Sales</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-cyan-400" />
          <span className="font-bold text-white">Trustshield-ai</span>
          <span>© 2026 Trustshield-ai Technologies Inc. All rights reserved.</span>
        </div>
        <div className="flex space-x-6 text-slate-400">
          <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Security Terms</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Cyber Helpline</a>
        </div>
      </footer>

    </div>
  );
};
