import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  BrainCircuit, Sparkles, ArrowRight, Eye, Layers, Network, 
  AlertTriangle, GitPullRequest, MessageSquare, FileText, CheckCircle2, 
  HelpCircle, Code, LayoutDashboard, Database, Search, Zap, Check, 
  ChevronRight, UploadCloud, ShieldCheck, Compass, Cpu, Server,
  Radio, Play, RefreshCw, Terminal, Sliders, Shield, AlertCircle, Activity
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

  // Interactive Live Pipeline Simulator State
  const [pipelineMode, setPipelineMode] = useState('nominal'); // 'nominal' | 'gap' | 'impact'
  const [selectedNode, setSelectedNode] = useState(1);

  // Bento Interactive States
  const [perspectiveMode, setPerspectiveMode] = useState('business'); // 'business' | 'engineering'
  const [askQueryIndex, setAskQueryIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Pipeline Data Scenarios
  const pipelineScenarios = {
    nominal: {
      title: "End-to-End Verified Chain",
      badge: "100% TRACEABLE",
      badgeColor: "bg-emerald-950/80 text-emerald-300 border-emerald-500/40",
      description: "A complete feature flow where the business goal connects to system specifications, code capabilities, and automated tests with zero gaps.",
      nodes: [
        {
          id: "PRD",
          layer: "Business Intent",
          title: "Asset Circulation Management",
          code: "BR-001",
          desc: "Self-service catalog search, loans, and automated renewals with zero manual intervention.",
          status: "ROOT_DEFINED",
          statusColor: "text-cyan-400 bg-cyan-950/80 border-cyan-500/40",
          details: "Establishes customer-facing business requirement for self-service loan workflows."
        },
        {
          id: "SRS",
          layer: "System Specification",
          title: "OAuth 2.0 & Token Quota API",
          code: "REQ-101",
          desc: "Verify active loan quotas and authenticate requests via JWT tokens before checkout.",
          status: "SPECIFIED",
          statusColor: "text-sky-400 bg-sky-950/80 border-sky-500/40",
          details: "Defines the exact technical specification, token expiration, and permission boundaries."
        },
        {
          id: "CODE",
          layer: "Software Capability",
          title: "Checkout Validation Service",
          code: "CAP-201",
          desc: "Backend service worker validating user membership tiers, active loans, and fine balance.",
          status: "IMPLEMENTED",
          statusColor: "text-indigo-400 bg-indigo-950/80 border-indigo-500/40",
          details: "Implements the core business logic and database transaction validation."
        },
        {
          id: "TEST",
          layer: "Automated Verification",
          title: "Checkout & Expiry Regression Suite",
          code: "TC-401",
          desc: "Automated CI/CD suite asserting loan rejection on overdue fines and valid token handling.",
          status: "VERIFIED",
          statusColor: "text-emerald-400 bg-emerald-950/80 border-emerald-500/40",
          details: "Automated test passes in CI/CD, providing mathematical proof of verification."
        }
      ]
    },
    gap: {
      title: "Silent Test Gap Intercepted",
      badge: "QA RADAR ACTIVE",
      badgeColor: "bg-rose-950/80 text-rose-300 border-rose-500/40",
      description: "The Risk Radar surfaces a user story that exists in code capabilities but has ZERO mapped automated tests in the test suite.",
      nodes: [
        {
          id: "PRD",
          layer: "Business Intent",
          title: "Regulatory Configuration Log",
          code: "BR-003",
          desc: "Audit trail recording all administrative configuration updates for compliance reporting.",
          status: "ROOT_DEFINED",
          statusColor: "text-cyan-400 bg-cyan-950/80 border-cyan-500/40",
          details: "Mandates an immutable audit trail for administrative changes."
        },
        {
          id: "SRS",
          layer: "System Specification",
          title: "Snapshot Search & Diff API",
          code: "REQ-013",
          desc: "API endpoints to query historical snapshot diffs and verify cryptographic hashes.",
          status: "SPECIFIED",
          statusColor: "text-sky-400 bg-sky-950/80 border-sky-500/40",
          details: "Specifies search parameters, date range filtering, and diff formats."
        },
        {
          id: "CODE",
          layer: "Software Capability",
          title: "Snapshot Indexing Worker",
          code: "CAP-213",
          desc: "Background service recording differential state transitions on infrastructure deploys.",
          status: "IMPLEMENTED",
          statusColor: "text-indigo-400 bg-indigo-950/80 border-indigo-500/40",
          details: "Code exists in repository and actively records snapshot diffs."
        },
        {
          id: "TEST",
          layer: "Automated Verification",
          title: "No Verification Found",
          code: "TEST-GAP",
          desc: "Zero automated test procedures or unit assertions exist verifying snapshot search integrity.",
          status: "UNTESTED GAP",
          statusColor: "text-rose-400 bg-rose-950/80 border-rose-500/40",
          details: "CRITICAL: ReqVision flags this gap so QA can write tests before release."
        }
      ]
    },
    impact: {
      title: "Change Request Blast Radius",
      badge: "BLAST RADIUS ISOLATED",
      badgeColor: "bg-purple-950/80 text-purple-300 border-purple-500/40",
      description: "When a Change Request is submitted, ReqVision isolates the direct modifications and downstream components needing re-verification.",
      nodes: [
        {
          id: "CR",
          layer: "Change Proposal",
          title: "Scale Cluster Concurrency",
          code: "CR-502",
          desc: "Increase maximum concurrent transactions under peak load from 500 to 2,000 req/sec.",
          status: "CHANGE_REQUEST",
          statusColor: "text-amber-400 bg-amber-950/80 border-amber-500/40",
          details: "Proposed modification altering existing system scale and capacity parameters."
        },
        {
          id: "SRS",
          layer: "Direct Modification",
          title: "Throughput & Pool Config",
          code: "REQ-004",
          desc: "Direct modification: connection pool sizes and socket timeouts must be adjusted.",
          status: "AFFECTS_SPEC",
          statusColor: "text-purple-400 bg-purple-950/80 border-purple-500/40",
          details: "Direct impact on concurrency thresholds and database pool sizing."
        },
        {
          id: "CODE",
          layer: "Derived Propagation",
          title: "Distributed Lock Manager",
          code: "CAP-202",
          desc: "Derived impact: lock acquisition timeouts must be reduced to prevent thread exhaustion.",
          status: "PROPAGATED",
          statusColor: "text-indigo-400 bg-indigo-950/80 border-indigo-500/40",
          details: "Downstream subsystem requiring configuration update."
        },
        {
          id: "TEST",
          layer: "Re-Verification Target",
          title: "High-Concurrency Stress Test",
          code: "TC-402",
          desc: "Target test to re-run: stress load suite to validate stability at 2,000 req/sec.",
          status: "TARGET_TEST",
          statusColor: "text-emerald-400 bg-emerald-950/80 border-emerald-500/40",
          details: "Confines testing effort to the exact suite needed. Other suites unaffected."
        }
      ]
    }
  };

  const activePipeline = pipelineScenarios[pipelineMode];
  const activeNode = activePipeline.nodes[selectedNode] || activePipeline.nodes[0];

  // Natural Language Queries for Ask ReqVision
  const askQueries = [
    {
      q: "Where are our unverified test gaps?",
      icon: AlertCircle,
      tag: "RADAR",
      a: "The Silent Gap Radar identified 1 unverified user story: 'Snapshot Search & Diff'. The capability exists in code, but no automated test cases verify this behavior in your test suites.",
      target: "REQ-013 ➔ CAP-213 ➔ MISSING_TEST",
      action: "Recommended: Add automated test assertions before merging to staging."
    },
    {
      q: "What is the impact of Change Request CR-502?",
      icon: GitPullRequest,
      tag: "BLAST RADIUS",
      a: "CR-502 directly modifies Concurrency Parameters (REQ-004). The blast radius propagates downstream to the Distributed Lock Manager (CAP-202) and requires re-running Stress Test (TC-402). All other modules are isolated.",
      target: "CR-502 ➔ REQ-004 ➔ CAP-202 ➔ TC-402",
      action: "Blast radius status: Confined. Safe to proceed with targeted testing."
    },
    {
      q: "How are authentication requirements verified?",
      icon: ShieldCheck,
      tag: "TRACEABILITY",
      a: "Token Authentication (REQ-101) is implemented by the Checkout Validation Service (CAP-201) and fully verified by the Token Expiry Regression Suite (TC-401) with end-to-end assertions.",
      target: "BR-001 ➔ REQ-101 ➔ CAP-201 ➔ TC-401",
      action: "Verification status: 100% Verified. Zero regression risk."
    }
  ];

  const currentAsk = askQueries[askQueryIndex];

  // FAQs
  const faqs = [
    {
      q: "What types of documents can ReqVision AI analyze?",
      a: "ReqVision AI ingests standard Microsoft Word (.docx), PDF, Markdown, and plain text files. It automatically reads and classifies Business Requirements (BRD), System Specifications (SRS), Functional Requirements (FRD), Agile User Stories, Automated Test Specifications, and Change Requests."
    },
    {
      q: "How does the AI find connections between different documents?",
      a: "ReqVision uses a hybrid intelligence engine combining deep semantic understanding with exact lexical matching. It understands different phrasings for the same feature while strictly verifying technical constraints and names so you never get false connections."
    },
    {
      q: "What is the Silent Gap Radar?",
      a: "The Silent Gap Radar scans your specifications and user stories to pinpoint any requirement that has no corresponding test procedures. This alerts your QA and engineering leads early, ensuring no feature ships to customers untested."
    },
    {
      q: "How does Change Impact Analysis work?",
      a: "When a Change Request is uploaded, ReqVision maps out which specifications are directly modified and traces how that change ripples into downstream capabilities and automated tests. This reveals the exact blast radius before code is written."
    },
    {
      q: "Can I export the traceability results for compliance and audits?",
      a: "Yes. You can inspect the entire traceability matrix in the interactive dashboard and export a clean, comprehensive audit dossier ready for engineering reviews, compliance audits, or executive sign-offs."
    }
  ];

  return (
    <div className="relative min-h-screen bg-transparent overflow-hidden font-sans text-slate-100 selection:bg-cyan-500/30 selection:text-white">
      <ParticleVortex />

      {/* ── TOP GLASS NAVIGATION ────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-[#05050A]/85 border-b border-white/[0.08] transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-500 to-indigo-600 p-0.5 shadow-[0_0_25px_rgba(6,182,212,0.5)]">
              <div className="w-full h-full bg-[#080C1A] rounded-[14px] flex items-center justify-center">
                <BrainCircuit className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-white tracking-tight">ReqVision<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">AI</span></span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-950/90 border border-cyan-500/40 text-[10px] font-mono font-bold text-cyan-300">v2.4</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Software Architecture Intelligence</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-xs font-mono font-bold text-slate-300">
            <a href="#pipeline" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-cyan-400" /> Live Pipeline
            </a>
            <a href="#capabilities" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-sky-400" /> Core Modules
            </a>
            <a href="#how-it-works" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-indigo-400" /> How It Works
            </a>
            <Link to="/dashboard" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-400" /> Dashboard
            </Link>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <a 
              href="https://github.com/PrathamMrana/ReqVision-AI--N" 
              target="_blank" 
              rel="noreferrer" 
              className="hidden sm:flex text-xs font-mono font-bold text-slate-300 hover:text-white transition-colors items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 shadow-sm"
            >
              <Code className="w-3.5 h-3.5 text-slate-400"/>
              <span>GitHub</span>
            </a>

            <button 
              onClick={scrollToDemo} 
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-xl text-xs font-mono font-bold shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] transition-all cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
              <span>Launch Ingestion</span>
            </button>
          </div>

        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── HERO SECTION: DRAMATIC & MAGNETIC ──────────────────────────────── */}
        <section className="pt-20 pb-14 lg:pt-28 lg:pb-20 flex flex-col justify-center items-center text-center max-w-5xl mx-auto relative">
          
          {/* Luminous Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 blur-[140px] rounded-full pointer-events-none -z-10" />

          {/* Eyebrow Beacon Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-950/90 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold tracking-wider uppercase mb-8 shadow-[0_0_30px_rgba(6,182,212,0.25)] backdrop-blur-2xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span>INTELLIGENT SOFTWARE TRACEABILITY</span>
            <span className="text-slate-700 hidden sm:inline">•</span>
            <span className="text-slate-400 hidden sm:inline">ZERO ARCHITECTURAL DRIFT</span>
          </motion.div>
          
          {/* Magnetic Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-5xl sm:text-7xl lg:text-[86px] font-black tracking-[-0.04em] text-white leading-[1.03]"
          >
            Software Architecture, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 drop-shadow-[0_0_50px_rgba(6,182,212,0.4)]">
              Made Visible.
            </span>
          </motion.h1>
          
          {/* Punchy Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-7 text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-normal font-sans"
          >
            ReqVision AI transforms scattered specifications, user stories, and test suites into a living, interactive knowledge graph. Automatically discover cross-document relationships, uncover silent test gaps, and model change impacts in real time.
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
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl font-mono text-sm font-bold shadow-[0_0_35px_rgba(6,182,212,0.45)] hover:shadow-[0_0_50px_rgba(6,182,212,0.65)] transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
            >
              <span>Launch Ingestion Workbench</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <Link 
              to="/dashboard" 
              className="w-full sm:w-auto px-8 py-4 bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-cyan-500/50 rounded-2xl font-mono text-sm font-bold transition-all flex items-center justify-center gap-2.5 backdrop-blur-xl shadow-lg"
            >
              <Eye className="w-4 h-4 text-cyan-400" />
              <span>Explore Live Dashboard</span>
            </Link>
          </motion.div>

        </section>

        {/* ── HERO CENTERPIECE: INTERACTIVE LIVE TRACEABILITY PIPELINE ───────── */}
        <section id="pipeline" className="py-12 scroll-mt-24">
          
          <div className="rounded-3xl border border-white/[0.12] bg-[#080C1E]/95 backdrop-blur-3xl shadow-[0_30px_100px_rgba(0,0,0,0.85)] overflow-hidden">
            
            {/* Top Control Bar */}
            <div className="p-6 bg-slate-950/90 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400">
                  <Activity className="w-4 h-4 animate-spin text-cyan-400" />
                  <span>LIVE TRACEABILITY PIPELINE SIMULATOR</span>
                </div>
                <h3 className="text-xl font-black text-white">
                  Watch Requirements Flow Through The Verification Chain
                </h3>
              </div>

              {/* Scenario Toggles */}
              <div className="flex flex-wrap items-center p-1 rounded-2xl bg-slate-900 border border-slate-800 gap-1">
                {[
                  { id: 'nominal', label: '1. Verified Flow', icon: CheckCircle2 },
                  { id: 'gap', label: '2. Silent Gap Caught', icon: AlertTriangle },
                  { id: 'impact', label: '3. Change Impact', icon: GitPullRequest }
                ].map((sc) => {
                  const Icon = sc.icon;
                  return (
                    <button
                      key={sc.id}
                      onClick={() => {
                        setPipelineMode(sc.id);
                        setSelectedNode(1);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
                        pipelineMode === sc.id
                          ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{sc.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pipeline Narrative Banner */}
            <div className="px-6 py-3 bg-[#060914] border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="text-slate-400">Current Flow:</span>
                <span className="text-white font-bold">{activePipeline.title}</span>
                <span className="text-slate-700 hidden sm:inline">•</span>
                <span className="text-slate-300 hidden sm:inline font-sans">{activePipeline.description}</span>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${activePipeline.badgeColor}`}>
                {activePipeline.badge}
              </span>
            </div>

            {/* Visual 4-Node Pipeline Flowchart with Glowing Connectors */}
            <div className="p-6 sm:p-8 space-y-6">
              
              <div className="text-[11px] font-mono text-slate-400 uppercase font-bold tracking-wider flex items-center justify-between">
                <span>Click any node in the chain to inspect connection details:</span>
                <span className="text-cyan-400">Node {selectedNode + 1} of 4 Selected</span>
              </div>

              {/* 4 Interactive Nodes Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
                {activePipeline.nodes.map((node, idx) => {
                  const isSelected = selectedNode === idx;
                  const isGapAlert = node.code === 'TEST-GAP';
                  return (
                    <div key={node.id} className="relative">
                      <button
                        onClick={() => setSelectedNode(idx)}
                        className={`w-full p-5 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden h-full flex flex-col justify-between space-y-3 ${
                          isSelected
                            ? isGapAlert
                              ? 'bg-rose-950/80 border-rose-400 shadow-[0_0_25px_rgba(244,63,94,0.4)]'
                              : 'bg-cyan-950/80 border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.4)]'
                            : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-[10px] font-mono uppercase font-bold text-slate-500">
                            LAYER 0{idx + 1}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${node.statusColor}`}>
                            {node.status}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <div className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                            <span>{node.code}</span>
                            <span className="text-slate-600">/</span>
                            <span className="text-slate-300 font-sans font-bold">{node.layer}</span>
                          </div>
                          <div className="text-sm font-bold text-white leading-snug">
                            {node.title}
                          </div>
                        </div>

                        <p className="text-xs text-slate-300 font-sans leading-relaxed line-clamp-2">
                          {node.desc}
                        </p>
                      </button>

                      {/* Arrow Connector between nodes (desktop only) */}
                      {idx < 3 && (
                        <div className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-slate-900 border border-slate-700 items-center justify-center text-cyan-400 text-xs shadow-md">
                          ➔
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Selected Node Deep-Dive Inspector Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${pipelineMode}-${activeNode.code}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-6 sm:p-8 rounded-3xl bg-[#060914] border border-cyan-500/30 space-y-4 shadow-2xl relative overflow-hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800">
                          {activeNode.layer}
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className="text-xs font-mono text-slate-400">{activeNode.code}</span>
                      </div>
                      <h4 className="text-xl font-black text-white">{activeNode.title}</h4>
                    </div>

                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${activeNode.statusColor}`}>
                      {activeNode.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                      <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">Requirement Specification:</div>
                      <p className="text-slate-200 leading-relaxed">
                        "{activeNode.desc}"
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                      <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">AI Traceability Context:</div>
                      <p className="text-slate-300 leading-relaxed">
                        {activeNode.details}
                      </p>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>
          </div>
        </section>

        {/* ── BENTO GRID: 4 ADVANCED PRODUCT MODULES ───────────────────────── */}
        <section id="capabilities" className="py-16 scroll-mt-24">
          
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-widest">
              <Zap className="w-3.5 h-3.5 text-cyan-400" /> PLATFORM CAPABILITIES
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Built for Modern Software Engineering
            </h2>
            <p className="text-slate-400 text-base max-w-2xl mx-auto">
              Explore the four core intelligence engines that power continuous software traceability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Bento Card 1: Silent Gap Radar with Animated Rotating Scanner */}
            <div className="p-8 rounded-3xl bg-[#080C1E]/95 border border-white/[0.1] hover:border-amber-500/40 transition-all shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-amber-400 px-2.5 py-0.5 rounded-full bg-amber-950 border border-amber-800">
                    RADAR SURVEILLANCE
                  </span>
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-2xl font-black text-white">Silent Gap Radar™</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                  Surfaces features and user stories that exist in code but have zero automated tests. Eliminates blind spots before they reach production.
                </p>
              </div>

              {/* Visual Radar Mockup */}
              <div className="p-6 rounded-2xl bg-[#060814] border border-amber-500/30 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-amber-300 font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                    Live Test Gap Surveillance
                  </span>
                  <span className="text-[10px] bg-amber-950 px-2 py-0.5 rounded text-amber-200 border border-amber-800">
                    1 GAP FLAGGED
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <div className="text-white font-bold">Snapshot Diff & Query</div>
                    <div className="text-slate-400 text-[11px]">Implemented in CAP-213</div>
                  </div>
                  <span className="px-2 py-1 rounded bg-rose-950/80 border border-rose-500/50 text-rose-300 font-mono text-[10px] font-bold">
                    MISSING TEST
                  </span>
                </div>
              </div>

            </div>

            {/* Bento Card 2: Ask ReqVision (Natural Language Engine) */}
            <div className="p-8 rounded-3xl bg-[#080C1E]/95 border border-white/[0.1] hover:border-cyan-500/40 transition-all shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-cyan-400 px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-800">
                    ARCHITECTURE SEARCH
                  </span>
                  <MessageSquare className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-black text-white">Ask ReqVision™</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                  Query your architecture in natural language. Instant answers synthesized directly from document evidence with zero hallucination.
                </p>
              </div>

              {/* Interactive Inquiries */}
              <div className="p-5 rounded-2xl bg-[#060814] border border-cyan-500/30 space-y-3 font-mono text-xs">
                <div className="flex flex-wrap gap-2">
                  {askQueries.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setAskQueryIndex(idx)}
                      className={`px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer ${
                        askQueryIndex === idx
                          ? 'bg-cyan-950 border-cyan-400 text-cyan-200'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {item.q}
                    </button>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-slate-200 font-sans">
                  <div className="text-[10px] font-mono text-cyan-400 uppercase font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>ReqVision AI Synthesis</span>
                  </div>
                  <p className="text-xs leading-relaxed text-white">
                    {currentAsk.a}
                  </p>
                  <div className="text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/80">
                    Chain: <span className="text-cyan-300">{currentAsk.target}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bento Card 3: DualPerspective™ OS (Business vs Engineering View) */}
            <div className="p-8 rounded-3xl bg-[#080C1E]/95 border border-white/[0.1] hover:border-indigo-500/40 transition-all shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-indigo-400 px-2.5 py-0.5 rounded-full bg-indigo-950 border border-indigo-800">
                    PERSPECTIVE ENGINE
                  </span>
                  <Eye className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-2xl font-black text-white">DualPerspective OS™</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                  One shared truth for executives and engineers. Switch between high-level business readiness and deep technical connection contracts with one click.
                </p>
              </div>

              {/* Live View Toggle */}
              <div className="space-y-3">
                <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800">
                  <button
                    onClick={() => setPerspectiveMode('business')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      perspectiveMode === 'business' 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Business View
                  </button>
                  <button
                    onClick={() => setPerspectiveMode('engineering')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      perspectiveMode === 'engineering' 
                        ? 'bg-cyan-600 text-white shadow-md' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Engineering View
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[#060814] border border-slate-800 space-y-2 text-xs font-mono">
                  {perspectiveMode === 'business' ? (
                    <div className="space-y-1.5 font-sans">
                      <div className="text-emerald-400 font-bold flex items-center gap-1.5 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Feature Implemented & Verified</span>
                      </div>
                      <p className="text-slate-300 text-xs leading-relaxed">
                        Catalog circulation rules are fully operational in downstream capabilities and confirmed across regression tests.
                      </p>
                      <span className="text-[10px] font-mono text-slate-400">Status: Safe for Production Release</span>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-cyan-400 font-bold">
                        <span>REQ-101 ➔ CAP-201</span>
                        <span className="text-emerald-400">MATCHED</span>
                      </div>
                      <div className="text-slate-400 text-[11px]">
                        CONTRACT: IMPLEMENTED_BY
                      </div>
                      <div className="text-slate-400 text-[10px] pt-1 border-t border-slate-800">
                        Evidence: Semantic Intent & Exact Lexical Overlap Confirmed
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Bento Card 4: Change Impact Blast Radius */}
            <div className="p-8 rounded-3xl bg-[#080C1E]/95 border border-white/[0.1] hover:border-purple-500/40 transition-all shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-purple-400 px-2.5 py-0.5 rounded-full bg-purple-950 border border-purple-800">
                    BLAST RADIUS ENGINE
                  </span>
                  <GitPullRequest className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-2xl font-black text-white">Change Impact Analysis™</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                  When specifications or requirements shift, calculates direct modifications and downstream cascading effects so you know what needs testing.
                </p>
              </div>

              {/* Impact Visualizer */}
              <div className="p-5 rounded-2xl bg-[#060814] border border-slate-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-bold">Change Request Ingested</span>
                  <span className="text-cyan-400 font-bold">Blast Radius: Confined</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Direct Spec</div>
                    <div className="text-white font-bold">REQ-004</div>
                    <div className="text-[10px] text-slate-400">Scale Parameters</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Downstream Code</div>
                    <div className="text-sky-400 font-bold">CAP-202</div>
                    <div className="text-[10px] text-slate-400">Lock Manager</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Test To Re-run</div>
                    <div className="text-emerald-400 font-bold">TC-402</div>
                    <div className="text-[10px] text-slate-400">Stress Suite</div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ── HOW IT WORKS: 3 CLEAN STEPS ───────────────────────────────────── */}
        <section id="how-it-works" className="py-20 scroll-mt-24">
          <div className="text-center mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
              <Compass className="w-3.5 h-3.5 text-cyan-400" /> THE WORKFLOW
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              How ReqVision AI Works
            </h2>
            <p className="text-slate-400 text-base max-w-xl mx-auto">
              From raw specification documents to a living, verifiable architecture in three steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Upload Your Documents',
                desc: 'Drop in your Business Requirements, System Specifications, User Stories, Test Plans, or Change Requests (.docx, .pdf, text).',
                icon: UploadCloud,
                color: 'text-cyan-400',
                border: 'border-cyan-500/30'
              },
              {
                step: '02',
                title: 'Autonomous AI Mapping',
                desc: 'The matching engine parses artifacts, understands semantic intent, and maps cross-document relationships without manual tagging.',
                icon: BrainCircuit,
                color: 'text-indigo-400',
                border: 'border-indigo-500/30'
              },
              {
                step: '03',
                title: 'Explore, Verify & Export',
                desc: 'Navigate the interactive graph, inspect untested gaps on the risk radar, simulate change impacts, and export audit reports.',
                icon: Sparkles,
                color: 'text-emerald-400',
                border: 'border-emerald-500/30'
              }
            ].map((step, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-3xl bg-[#080B1A]/90 border border-white/[0.08] hover:border-cyan-500/40 transition-all space-y-4 shadow-xl relative overflow-hidden group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black font-mono text-slate-600 group-hover:text-cyan-400 transition-colors">
                    {step.step}
                  </span>
                  <div className={`p-3 rounded-2xl bg-slate-950 border ${step.border}`}>
                    <step.icon className={`w-6 h-6 ${step.color}`} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white pt-2">
                  {step.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── LIVE INGESTION WORKBENCH ───────────────────────────────────────── */}
        <section className="pt-8 pb-24 scroll-mt-24" ref={demoRef}>
          <div className="text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold tracking-widest uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> TRY IT NOW
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Ingest & Analyze Your Documents
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
              Upload your own project files or pick one of our pre-packaged sample projects to explore instant multi-tier traceability.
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
        </section>

        {/* ── FREQUENTLY ASKED QUESTIONS ────────────────────────────────────── */}
        <section className="py-20 max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" /> COMMON QUESTIONS
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Clear answers about document formats, AI mapping accuracy, and platform capabilities.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-slate-950/80 border border-slate-800/80 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-900/40 transition-colors"
                  >
                    <span className="font-bold text-white text-sm sm:text-base">{faq.q}</span>
                    <span className={`p-1.5 rounded-lg bg-slate-900 text-slate-400 transition-transform font-mono text-xs shrink-0 ${isOpen ? 'rotate-180 text-cyan-400' : ''}`}>
                      ▼
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans border-t border-slate-800/50 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ── BOTTOM CTA BANNER ──────────────────────────────────────────────── */}
        <section className="py-16">
          <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-cyan-950/60 via-[#0B1020] to-indigo-950/60 border border-cyan-500/40 text-center space-y-6 shadow-[0_0_60px_rgba(6,182,212,0.2)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-32 bg-cyan-500/15 blur-3xl pointer-events-none" />
            <div className="space-y-2 max-w-2xl mx-auto">
              <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                Bring Clarity to Your Software Architecture.
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Connect requirements, stories, and tests in an interactive knowledge graph. Experience autonomous traceability in seconds.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <button
                onClick={scrollToDemo}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl font-mono text-sm font-bold shadow-[0_0_35px_rgba(6,182,212,0.4)] transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Upload Documents</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/dashboard"
                className="px-8 py-4 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white rounded-2xl font-mono text-sm font-bold transition-all backdrop-blur-xl"
              >
                Open Live Dashboard
              </Link>
            </div>
          </div>
        </section>

      </div>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">ReqVision<span className="text-cyan-400">AI</span></span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-md font-sans">
              Autonomous Software Engineering Intelligence platform delivering continuous multi-tier requirements traceability, test verification, and change impact analysis.
            </p>
          </div>
          <div className="flex flex-wrap md:justify-end gap-8 text-xs font-mono font-bold">
            <a href="https://github.com/PrathamMrana/ReqVision-AI--N" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Code className="w-4 h-4"/> GitHub Repository
            </a>
            <Link to="/dashboard" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <LayoutDashboard className="w-4 h-4"/> Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
