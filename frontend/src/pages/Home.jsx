import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Database, Search, Target, ShieldAlert, CheckCircle2, ArrowRight, Zap, 
  Activity, Clock, FileText, BarChart3, LayoutDashboard, FileOutput, Server, Code, XCircle, BrainCircuit,
  Sparkles, ShieldCheck, Eye, Compass, GitPullRequest, HelpCircle, Layers, Check, MessageSquare, Play,
  Briefcase, Code2, AlertTriangle, AlertOctagon, Terminal, ArrowUpRight, Cpu, Radio, Network, CheckCircle
} from 'lucide-react';
import UploadBox from '../components/UploadBox';

const ParticleVortex = () => {
  // FULL-SCREEN Advanced Quantum Data Wave
  const rows = 36;
  const cols = 36;
  const particles = [];
  
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const dx = i - rows / 2;
      const dy = j - cols / 2;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      const delay = (dist * -0.2).toFixed(2);
      
      // HSL Color radiating perfectly 
      const hue = 210 + (dist * 4); 
      const color = `hsl(${hue}, 90%, 75%)`;

      // We push EVERY particle to ensure the grid covers the entire screen, no culling!
      particles.push({ id: `${i}-${j}`, i, j, delay, color });
    }
  }

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden -z-10 bg-[#05050A] flex items-center justify-center pointer-events-none">
      <style>{`
        @keyframes quantum-wave {
          0% { transform: translateZ(-80px) scale(0.5); opacity: 0.1; }
          100% { transform: translateZ(80px) scale(2); opacity: 0.8; }
        }
        @keyframes slow-spin {
          from { transform: perspective(1000px) rotateX(60deg) rotateZ(0deg); }
          to { transform: perspective(1000px) rotateX(60deg) rotateZ(360deg); }
        }
        .quantum-grid {
          animation: slow-spin 120s linear infinite;
          transform-style: preserve-3d;
        }
        .quantum-dot {
          will-change: transform, opacity;
        }
      `}</style>

      {/* Ambient Full-Screen Core Glow */}
      <div className="absolute w-[100vw] h-[100vw] bg-indigo-900/10 rounded-full blur-[150px]" />
      
      <div className="relative w-full h-full flex items-center justify-center">
        {/* MASSIVE 200vw x 200vw grid to ensure corners are covered even during rotation */}
        <div className="relative quantum-grid" style={{ width: '200vw', height: '200vw' }}>
          {particles.map(p => (
            <div
              key={p.id}
              className="absolute rounded-full quantum-dot"
              style={{
                width: '5px',
                height: '5px',
                backgroundColor: p.color,
                left: `${(p.i / rows) * 100}%`,
                top: `${(p.j / cols) * 100}%`,
                boxShadow: `0 0 12px ${p.color}`,
                animation: `quantum-wave 3s ease-in-out ${p.delay}s infinite alternate`
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Very subtle edge vignette, just for softening the very edges */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,#05050A_100%)]" />
    </div>
  );
};

export default function Home() {
  const demoRef = useRef(null);
  const [activePreviewTab, setActivePreviewTab] = useState('traceability'); // 'traceability' | 'ask' | 'review'

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const enterpriseTrustMetrics = [
    { value: "100%", label: "Canonical Parity", desc: "Zero divergence across API, Graph & Dossier" },
    { value: "6-Tier", label: "Traceability Continuum", desc: "BRD → SRS → FRD → Stories → Tests → CRs" },
    { value: "all-mpnet", label: "Semantic Foundation", desc: "Dense 768-dim embeddings + Lexical anchors" },
    { value: "<380ms", label: "Inference Velocity", desc: "Instant deterministic graph synthesis" }
  ];

  const flagshipPillars = [
    {
      badge: "FEATURE 01",
      title: "Ask ReqVision",
      subtitle: "Deterministic Natural Language Engine",
      desc: "Query your living software topology in plain English. Generates direct answers backed by canonical evidence hops, supporting artifacts, and zero AI hallucination.",
      icon: <MessageSquare className="w-6 h-6 text-cyan-400" />,
      features: ["Evidence Hop Provenance", "Zero Hallucination Guarantee", "Deep-Link 360° Inspection", "Strict Fallback Contract"]
    },
    {
      badge: "FEATURE 02",
      title: "Business ↔ Engineering Mode",
      subtitle: "Dual-Perspective Operating System",
      desc: "One single source of truth, tailored for two distinct stakeholders. Executive delivery assurance for business leaders; dense similarity vectors (SEM/LEX/HYB) for architects.",
      icon: <Briefcase className="w-6 h-6 text-indigo-400" />,
      features: ["Plain-Language Delivery Assurance", "Dense Mathematical Similarity (SEM/LEX)", "Operational Risk Exposure Radar", "100% Shared Canonical Truth"]
    },
    {
      badge: "FEATURE 03",
      title: "Engineering Review Mode",
      subtitle: "Tell the Story of the Software",
      desc: "A guided 6-stage presentation walkthrough from baseline ingested scope to verified capabilities, active change blast radius, and an executive software health scorecard.",
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      features: ["6-Stage Guided Walkthrough", "Keyboard-Navigable (← / →)", "Surfaced Test Gap Alerts", "Executive Software Health Summary"]
    }
  ];

  const pipelineStages = [
    { step: "01", name: "Multi-Tier Ingest", tag: "NORMALIZATION", desc: "Parses BRDs, SRSs, FRDs, User Stories, Test Suites, CRs & Meeting Minutes into normalized semantic entities." },
    { step: "02", name: "Capability Signatures", tag: "EXTRACTION", desc: "Extracts structured action verbs, target objects, measurable quantities, temporal constraints, and actor roles." },
    { step: "03", name: "Hybrid Semantic Fusion", tag: "all-mpnet-base-v2", desc: "Combines 768-dimensional dense vector embeddings with exact lexical token anchors and intent compatibility." },
    { step: "04", name: "Hard Protection Gates", tag: "PRECISION LAYER", desc: "Rigidly isolates Latency vs Throughput NFRs, history subtypes, and prevents false semantic-neighbor contamination." },
    { step: "05", name: "Canonical Graph Store", tag: "SINGLE SOURCE", desc: "Generates an immutable multi-tier knowledge graph with 100% parity across Matrix, Dashboard, and PDF." },
    { step: "06", name: "Living Surveillance", tag: "CONTINUOUS AUDIT", desc: "Monitors test verification gaps, models change blast radius propagation, and computes 5-pillar health scores." }
  ];

  return (
    <div className="relative min-h-screen bg-transparent overflow-hidden font-sans text-slate-100">
      <ParticleVortex />

      {/* Enterprise Top Navigation */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-50 relative">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)]">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-white tracking-tight">ReqVision<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">AI</span></span>
              <span className="px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-[10px] font-mono font-bold text-cyan-300">v2.4 Enterprise</span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">Software Engineering Intelligence</span>
          </div>
        </div>

        <div className="flex gap-6 items-center">
          <Link to="/dashboard" className="hidden lg:block text-xs font-mono font-bold text-slate-300 hover:text-cyan-400 transition-colors">
            Intelligence Matrix
          </Link>
          <button onClick={scrollToDemo} className="hidden lg:block text-xs font-mono font-bold text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer">
            Workbench
          </button>
          <a 
            href="https://github.com/PrathamMrana/ReqVision-AI--N" 
            target="_blank" 
            rel="noreferrer" 
            className="hidden sm:flex text-xs font-mono font-bold text-slate-300 hover:text-white transition-colors items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700"
          >
            <Code className="w-3.5 h-3.5"/> GitHub
          </a>
          <div className="w-px h-6 bg-slate-800 hidden sm:block"></div>
          <button 
            onClick={scrollToDemo} 
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded-xl text-xs font-mono font-bold shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all cursor-pointer flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
            Launch Audit
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Ultra High-Impact Hero Section */}
        <div className="min-h-[calc(100vh-140px)] flex flex-col justify-center items-center text-center max-w-5xl mx-auto py-12">
          
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold tracking-wider uppercase mb-8 shadow-[0_0_20px_rgba(6,182,212,0.2)] backdrop-blur-xl"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>NEXT-GEN SOFTWARE ENGINEERING INTELLIGENCE</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">FROZEN ACCURACY ENGINE</span>
          </motion.div>
          
          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-black text-white tracking-tight leading-[1.08]"
          >
            Trace Every Requirement. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300">
              Guarantee Every Release.
            </span>
          </motion.h1>
          
          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-sans font-normal"
          >
            ReqVision AI autonomously reconstructs the living multi-tier knowledge graph of your software systems—connecting strategic BRDs down to technical capabilities, automated tests, and steering committee decisions. Detect silent test gaps, calculate blast radius, and audit software health in seconds.
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <button 
              onClick={scrollToDemo} 
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl font-mono text-sm font-bold shadow-[0_0_35px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
            >
              <span>Analyze Software Documents</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <Link 
              to="/dashboard" 
              className="w-full sm:w-auto px-8 py-4 bg-slate-900/80 hover:bg-slate-800/90 text-slate-200 hover:text-white border border-slate-700/80 hover:border-cyan-500/50 rounded-2xl font-mono text-sm font-bold transition-all flex items-center justify-center gap-2 backdrop-blur-xl shadow-lg"
            >
              <Eye className="w-4 h-4 text-cyan-400" />
              <span>Explore Live Dashboard</span>
            </Link>
          </motion.div>

          {/* 4-Pillar Trust Metrics Strip */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl"
          >
            {enterpriseTrustMetrics.map((m, idx) => (
              <div 
                key={idx} 
                className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 backdrop-blur-xl text-left space-y-1 hover:border-cyan-500/40 transition-colors shadow-lg"
              >
                <div className="text-2xl sm:text-3xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">
                  {m.value}
                </div>
                <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">{m.label}</div>
                <div className="text-[11px] text-slate-400 font-sans leading-tight">{m.desc}</div>
              </div>
            ))}
          </motion.div>

        </div>

        {/* 2. $10M Production-Grade Interactive Mission Control Mockup */}
        <div className="py-12 scroll-mt-20">
          <div className="text-center mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> MISSION CONTROL ENVIRONMENT
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Enterprise Software Intelligence in Action
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
              Real-time multi-tier traceability, automated gap detection, and deterministic natural language queries running directly on canonical graph truth.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/[0.1] bg-[#080C1A]/90 backdrop-blur-2xl shadow-[0_30px_100px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Window Chrome */}
            <div className="px-6 py-4 border-b border-slate-800/80 bg-slate-950/90 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-400/40"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-400/40"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-400/40"></span>
                </div>
                <div className="h-4 w-px bg-slate-800 mx-1"></div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-slate-300 font-bold">reqvision.ai</span>
                  <span className="text-slate-600">/</span>
                  <span>enterprise-topology</span>
                </div>
              </div>

              {/* View Selector Tabs */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono">
                {[
                  { id: 'traceability', label: 'Traceability Matrix', icon: <Layers className="w-3.5 h-3.5" /> },
                  { id: 'ask', label: 'Ask ReqVision', icon: <MessageSquare className="w-3.5 h-3.5" /> },
                  { id: 'review', label: 'Engineering Review', icon: <Sparkles className="w-3.5 h-3.5 text-amber-400" /> }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActivePreviewTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                      activePreviewTab === tab.id 
                        ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mockup Interactive Content Area */}
            <div className="p-6 sm:p-8 space-y-6">
              
              {/* Top KPI Ribbon */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">Software Health Score</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black font-mono text-emerald-400">95.3</span>
                    <span className="text-xs font-mono text-emerald-300 bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800 font-bold">GRADE A</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">Traceability Rate</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black font-mono text-cyan-400">96.2%</span>
                    <span className="text-[10px] font-mono text-slate-400">BRD → SRS</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">Automated Verification</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black font-mono text-sky-400">92.4%</span>
                    <span className="text-[10px] font-mono text-slate-400">Story → Test</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">Surfaced Test Gaps</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black font-mono text-amber-400">1</span>
                    <span className="text-[10px] font-mono text-amber-300 bg-amber-950/80 px-1.5 py-0.5 rounded border border-amber-800 font-bold">US-313 ACTION</span>
                  </div>
                </div>
              </div>

              {/* Dynamic View Tab Rendering */}
              {activePreviewTab === 'traceability' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
                    <span>CANONICAL MULTI-TIER RELATIONSHIP MATRIX</span>
                    <span className="text-cyan-400 font-bold">Model: sentence-transformers/all-mpnet-base-v2</span>
                  </div>

                  <div className="space-y-2 font-mono text-xs">
                    {/* Row 1: MATCHED */}
                    <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-cyan-400 font-bold">REQ-011</span>
                        <span className="text-slate-500">➔</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                          IMPLEMENTED_BY
                        </span>
                        <span className="text-slate-500">➔</span>
                        <span className="text-sky-400 font-bold">CAP-211</span>
                        <span className="text-slate-300 hidden md:inline font-sans text-xs">Deployment rule change audit and tracking capability</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-slate-400 font-bold">SEM 84% • LEX 71% • HYB 88%</span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-emerald-400" /> MATCHED
                        </span>
                      </div>
                    </div>

                    {/* Row 2: VERIFIED_BY */}
                    <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-cyan-400 font-bold">US-301</span>
                        <span className="text-slate-500">➔</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-950 text-sky-300 border border-sky-800">
                          VERIFIED_BY
                        </span>
                        <span className="text-slate-500">➔</span>
                        <span className="text-sky-400 font-bold">TC-401</span>
                        <span className="text-slate-300 hidden md:inline font-sans text-xs">Automated token authentication and session verification suite</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-slate-400 font-bold">SEM 89% • LEX 78% • HYB 92%</span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-emerald-400" /> MATCHED
                        </span>
                      </div>
                    </div>

                    {/* Row 3: UNMAPPED TEST GAP */}
                    <div className="p-3.5 rounded-2xl bg-amber-950/20 border border-amber-500/30 transition-all flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-amber-400 font-bold">US-313</span>
                        <span className="text-slate-500">➔</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-800">
                          VERIFIED_BY
                        </span>
                        <span className="text-slate-500">➔</span>
                        <span className="text-slate-500 italic">No Downstream Test</span>
                        <span className="text-slate-300 hidden md:inline font-sans text-xs">Configuration snapshot search and historical audit query</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-amber-400 font-bold">Test Gap Detected</span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-900 text-slate-400 border border-slate-700 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-amber-400" /> UNMAPPED
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePreviewTab === 'ask' && (
                <div className="p-5 rounded-2xl bg-[#0B1020] border border-cyan-500/30 space-y-4 font-mono text-xs">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold">
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquiry: "What does CR-502 affect and what is its blast radius?"</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-sans leading-relaxed space-y-2">
                    <p className="font-semibold text-white">
                      CR-502 directly modifies REQ-004 (CloudOps Specification). Blast radius propagation reaches downstream functional capability CAP-202 and user story US-302.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800 font-mono text-[11px]">
                      <span className="text-slate-400">Canonical Evidence Trail:</span>
                      <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">CR-502 (Proposed)</span>
                      <span>➔</span>
                      <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">REQ-004 (Direct Impact)</span>
                      <span>➔</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">CAP-202 (Realized)</span>
                    </div>
                  </div>
                </div>
              )}

              {activePreviewTab === 'review' && (
                <div className="p-5 rounded-2xl bg-[#0B1020] border border-amber-500/30 space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between text-amber-300 font-bold">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>Stage 03 — Quality Assurance Verification & Gap Surveillance</span>
                    </div>
                    <span className="text-[10px] text-slate-400">Guided Presentation View</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-sans">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="text-[10px] font-mono text-slate-400 font-bold uppercase">Automated Coverage</div>
                      <div className="text-xl font-bold text-cyan-400 font-mono">92.4%</div>
                      <div className="text-[10px] text-slate-500 font-mono">Procedure Validated</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="text-[10px] font-mono text-slate-400 font-bold uppercase">Verified Stories</div>
                      <div className="text-xl font-bold text-emerald-400 font-mono">9 of 10</div>
                      <div className="text-[10px] text-slate-500 font-mono">Active Verification Hops</div>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/40">
                      <div className="text-[10px] font-mono text-amber-300 font-bold uppercase">Unverified Stories</div>
                      <div className="text-xl font-bold text-amber-400 font-mono">1 Gap</div>
                      <div className="text-[10px] text-amber-200 font-mono">US-313 Attention Required</div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </motion.div>
        </div>

        {/* 3. The 3 Flagship Pillars Showcase */}
        <div className="py-24">
          <div className="text-center mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-widest">
              <Zap className="w-3.5 h-3.5 text-cyan-400" /> FLAGSHIP PRODUCT CAPABILITIES
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Engineered for Mission-Critical Certainty
            </h2>
            <p className="text-slate-400 text-base max-w-2xl mx-auto">
              Three signature capabilities designed to bridge executive delivery clarity with deep architectural precision.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {flagshipPillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-[#0B1020]/90 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between shadow-2xl relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-48 h-24 bg-cyan-500/5 blur-2xl group-hover:bg-cyan-500/10 transition-colors pointer-events-none" />
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-extrabold text-cyan-400 px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-800/60">
                      {pillar.badge}
                    </span>
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                      {pillar.icon}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-black text-white">{pillar.title}</h3>
                    <div className="text-xs font-mono text-cyan-300 mt-0.5">{pillar.subtitle}</div>
                  </div>
                  
                  <p className="text-slate-300 text-sm leading-relaxed font-sans font-normal">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800/80 space-y-2">
                  <div className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-wider">
                    Core Specifications:
                  </div>
                  {pillar.features.map((f, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs font-mono text-slate-300">
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. Interactive Workbench Section */}
        <div className="pt-12 pb-28 scroll-mt-20" ref={demoRef}>
          <div className="text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold tracking-widest uppercase shadow-sm">
              <Zap className="w-3.5 h-3.5 text-amber-400" /> LIVE INTELLIGENCE WORKBENCH
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Execute Full Software Traceability Audit
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
              Upload your raw specifications or load our pre-configured enterprise datasets to experience instant multi-tier traceability and verification.
            </p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <UploadBox />
          </motion.div>
        </div>

        {/* 5. The 6-Stage Traceability Pipeline */}
        <div className="mt-20">
          <div className="text-center mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
              <Activity className="w-3.5 h-3.5 text-cyan-400" /> RIGOROUS ARCHITECTURAL PIPELINE
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              How Software Intelligence Works
            </h2>
            <p className="text-slate-400 text-base max-w-2xl mx-auto">
              A 6-stage NLP and mathematical assurance pipeline ensuring 100% deterministic precision.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pipelineStages.map((stage, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="p-6 rounded-3xl bg-slate-950/80 border border-slate-800/80 hover:border-cyan-500/40 transition-all space-y-3 relative group"
              >
                <div className="flex items-center justify-between font-mono">
                  <span className="text-3xl font-black text-slate-800 group-hover:text-cyan-500/30 transition-colors">
                    {stage.step}
                  </span>
                  <span className="text-[10px] font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800/50">
                    {stage.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors font-sans">
                  {stage.name}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">
                  {stage.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 6. Why ReqVision AI? (Enterprise Comparison Table) */}
        <div className="mt-36 max-w-5xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              Why Forward-Thinking Engineering Teams Choose ReqVision AI
            </h2>
            <p className="text-slate-400 text-base">
              Replace fragile manual Excel RTMs with autonomous architectural intelligence.
            </p>
          </div>

          <div className="bg-[#0B1020]/90 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-mono text-xs uppercase tracking-wider">
                  <th className="p-6 w-1/2">Manual Document Reviews & Spreadsheets</th>
                  <th className="p-6 w-1/2 bg-cyan-950/30 text-cyan-300 font-bold border-l border-slate-800">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-cyan-400" />
                      ReqVision AI Software Intelligence
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-sans">
                {[
                  ["Static Word/Excel Requirements Traceability Matrices", "Living, dynamic 6-tier knowledge graph updated on every spec change"],
                  ["Days or weeks spent manually cross-referencing documents", "Deterministic cross-document inference executed in <400 milliseconds"],
                  ["Undetected test gaps slipping directly into production", "Real-time surveillance radar flags unverified user stories automatically"],
                  ["Blind guess work when assessing change request blast radius", "Deterministic AFFECTS graph propagates direct and derived impacts"],
                  ["Subjective gut-feel sign-offs without quantitative backing", "Mathematical 5-pillar software health score with exact weightings"],
                  ["Isolated silos between product, engineering, and QA", "Dual-perspective OS with Executive Business and Engineering views"]
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-900/50 transition-colors">
                    <td className="p-6 text-slate-400 flex items-start gap-3">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{row[0]}</span>
                    </td>
                    <td className="p-6 bg-cyan-950/10 border-l border-slate-800 text-white font-semibold">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{row[1]}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Enterprise SaaS Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 mt-36 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">ReqVision<span className="text-cyan-400">AI</span></span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono text-cyan-300 bg-cyan-950 border border-cyan-800 font-bold">PRODUCTION ENTERPRISE</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-md font-sans">
              Autonomous Software Engineering Intelligence platform delivering continuous multi-tier requirements traceability, behavioral test verification, and change impact blast radius modeling.
            </p>
          </div>
          <div className="flex flex-wrap md:justify-end gap-8 text-xs font-mono font-bold">
            <a href="https://github.com/PrathamMrana/ReqVision-AI--N" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Code className="w-4 h-4"/> GitHub Repository
            </a>
            <Link to="/dashboard" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <LayoutDashboard className="w-4 h-4"/> Dashboard
            </Link>
            <span className="text-slate-500 flex items-center gap-1.5">
              <Server className="w-4 h-4"/> v2.4.0 Live
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

