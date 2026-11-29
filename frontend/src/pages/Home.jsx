import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BrainCircuit, Sparkles, ArrowRight, Eye, Layers, Network, 
  AlertTriangle, GitPullRequest, MessageSquare, FileText, CheckCircle2, 
  HelpCircle, Code, LayoutDashboard, Database, Search, Zap, Check, 
  ChevronRight, UploadCloud, ShieldCheck, Compass, Cpu, Server,
  Radio, Play, RefreshCw, Terminal, Sliders, Shield, AlertCircle, Activity,
  ExternalLink, FolderGit2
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
  const [galleryTab, setGalleryTab] = useState(0);

  const galleryItems = [
    {
      id: "dashboard",
      title: "Executive Architecture Dashboard",
      subtitle: "5-Pillar Software Health Score, Quantitative Coverage & Risk Radar",
      badge: "LIVE ARCHITECTURE VIEW",
      image: "/images/dashboard_overview.png",
      description: "Provides high-altitude visibility into project health, multi-tier traceability completeness, automated test coverage, and architectural conflict stability in a unified cockpit.",
      tags: ["5-Pillar Score", "Test Intelligence", "Coverage Radars", "DualPerspective OS"]
    },
    {
      id: "matrix",
      title: "Interactive Traceability Matrix",
      subtitle: "Multi-Tier Relational Proof, Vector Similarity Scores & Forensic Evidence",
      badge: "CANONICAL MATRIX",
      image: "/images/traceability_matrix.png",
      description: "Inspect the exact mathematical vector cosine score, lexical overlap, and intent alignment connecting any business requirement to code capabilities and test cases.",
      tags: ["all-mpnet-base-v2", "768-D Vectors", "Forensic Drawers", "Strict Filters"]
    },
    {
      id: "analytics",
      title: "Requirement Drift & Scope Impact Analytics",
      subtitle: "Detect Additions, Removals, Ambiguity Ratings & Module Risk Factors",
      badge: "VOLATILITY RADAR",
      image: "/images/impact_analytics.png",
      description: "Identifies scope creep and ambiguity before code implementation begins. Classifies requirements into 15+ functional modules with automated quality scores.",
      tags: ["Scope Drift", "Ambiguity Scoring", "Module Intelligence", "Risk Radar"]
    },
    {
      id: "dossier",
      title: "43-Page Audit Compliance Dossier",
      subtitle: "Defense-Grade Executive PDF Report with 100% Mathematical Parity",
      badge: "AUDIT DOSSIER",
      image: "/images/compliance_report.png",
      description: "Export comprehensive, audit-ready compliance documentation in one click. Contains full mathematical score composition, risk radar breakdowns, and trace evidence for ISO and SOC 2 audits.",
      tags: ["ReportLab Engine", "ISO 26262", "DO-178C Ready", "1-Click Export"]
    }
  ];

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Pipeline Data Scenarios with Rich Layered Color Identity
  const pipelineScenarios = {
    nominal: {
      title: "End-to-End Verified Chain",
      badge: "100% VERIFIED",
      badgeColor: "bg-emerald-950/80 text-emerald-300 border-emerald-500/40",
      description: "Business goals connect to specifications, capabilities, and automated tests with complete verification.",
      nodes: [
        {
          id: "PRD",
          layer: "Business Intent",
          title: "Asset Circulation Management",
          code: "BR-001",
          desc: "Self-service catalog search, loans, and automated renewals with zero manual intervention.",
          status: "ROOT_DEFINED",
          statusColor: "text-violet-300 bg-violet-950/80 border-violet-500/40",
          activeRing: "border-violet-400 shadow-[0_0_25px_rgba(139,92,246,0.35)]",
          details: "Establishes customer-facing business requirement for self-service loan workflows."
        },
        {
          id: "SRS",
          layer: "System Specification",
          title: "OAuth 2.0 & Token Quota API",
          code: "REQ-101",
          desc: "Verify active loan quotas and authenticate requests via JWT tokens before checkout.",
          status: "SPECIFIED",
          statusColor: "text-indigo-300 bg-indigo-950/80 border-indigo-500/40",
          activeRing: "border-indigo-400 shadow-[0_0_25px_rgba(99,102,241,0.35)]",
          details: "Defines the exact technical specification, token expiration, and permission boundaries."
        },
        {
          id: "CODE",
          layer: "Software Capability",
          title: "Checkout Validation Service",
          code: "CAP-201",
          desc: "Backend service worker validating user membership tiers, active loans, and fine balance.",
          status: "IMPLEMENTED",
          statusColor: "text-sky-300 bg-sky-950/80 border-sky-500/40",
          activeRing: "border-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.35)]",
          details: "Implements the core business logic and database transaction validation."
        },
        {
          id: "TEST",
          layer: "Automated Verification",
          title: "Checkout & Expiry Regression Suite",
          code: "TC-401",
          desc: "Automated CI/CD suite asserting loan rejection on overdue fines and valid token handling.",
          status: "VERIFIED",
          statusColor: "text-emerald-300 bg-emerald-950/80 border-emerald-500/40",
          activeRing: "border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.35)]",
          details: "Automated test passes in CI/CD, providing mathematical proof of verification."
        }
      ]
    },
    gap: {
      title: "Silent Test Gap Intercepted",
      badge: "QA BLINDSPOT CAUGHT",
      badgeColor: "bg-amber-950/80 text-amber-300 border-amber-500/40",
      description: "The Risk Radar surfaces a user story that exists in code capabilities but has ZERO mapped automated tests in CI/CD.",
      nodes: [
        {
          id: "PRD",
          layer: "Business Intent",
          title: "Regulatory Configuration Log",
          code: "BR-003",
          desc: "Audit trail recording all administrative configuration updates for compliance reporting.",
          status: "ROOT_DEFINED",
          statusColor: "text-violet-300 bg-violet-950/80 border-violet-500/40",
          activeRing: "border-violet-400 shadow-[0_0_25px_rgba(139,92,246,0.35)]",
          details: "Mandates an immutable audit trail for administrative changes."
        },
        {
          id: "SRS",
          layer: "System Specification",
          title: "Snapshot Search & Diff API",
          code: "REQ-013",
          desc: "API endpoints to query historical snapshot diffs and verify cryptographic hashes.",
          status: "SPECIFIED",
          statusColor: "text-indigo-300 bg-indigo-950/80 border-indigo-500/40",
          activeRing: "border-indigo-400 shadow-[0_0_25px_rgba(99,102,241,0.35)]",
          details: "Specifies search parameters, date range filtering, and diff formats."
        },
        {
          id: "CODE",
          layer: "Software Capability",
          title: "Snapshot Indexing Worker",
          code: "CAP-213",
          desc: "Background service recording differential state transitions on infrastructure deploys.",
          status: "IMPLEMENTED",
          statusColor: "text-sky-300 bg-sky-950/80 border-sky-500/40",
          activeRing: "border-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.35)]",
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
          activeRing: "border-rose-400 shadow-[0_0_25px_rgba(244,63,94,0.4)]",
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
          status: "PROPOSED",
          statusColor: "text-amber-400 bg-amber-950/80 border-amber-500/40",
          activeRing: "border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.35)]",
          details: "Proposed modification altering existing system scale and capacity parameters."
        },
        {
          id: "SRS",
          layer: "Direct Modification",
          title: "Throughput & Pool Config",
          code: "REQ-004",
          desc: "Direct modification: connection pool sizes and socket timeouts must be adjusted.",
          status: "DIRECT IMPACT",
          statusColor: "text-purple-400 bg-purple-950/80 border-purple-500/40",
          activeRing: "border-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.35)]",
          details: "Direct impact on concurrency thresholds and database pool sizing."
        },
        {
          id: "CODE",
          layer: "Derived Propagation",
          title: "Distributed Lock Manager",
          code: "CAP-202",
          desc: "Derived impact: lock acquisition timeouts must be reduced to prevent thread exhaustion.",
          status: "DERIVED",
          statusColor: "text-indigo-400 bg-indigo-950/80 border-indigo-500/40",
          activeRing: "border-indigo-400 shadow-[0_0_25px_rgba(99,102,241,0.35)]",
          details: "Downstream subsystem requiring configuration update."
        },
        {
          id: "TEST",
          layer: "Re-Verification Target",
          title: "High-Concurrency Stress Test",
          code: "TC-402",
          desc: "Target test to re-run: stress load suite to validate stability at 2,000 req/sec.",
          status: "TARGET TEST",
          statusColor: "text-emerald-400 bg-emerald-950/80 border-emerald-500/40",
          activeRing: "border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.35)]",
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
    <div className="relative min-h-screen bg-transparent overflow-hidden font-sans text-slate-100 selection:bg-violet-500/30 selection:text-white">
      <ParticleVortex />

      {/* ── TOP GLASS NAVIGATION ────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-[#05050A]/85 border-b border-white/[0.08] transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 p-0.5 shadow-[0_0_25px_rgba(124,58,237,0.4)]">
              <div className="w-full h-full bg-[#090C16] rounded-[14px] flex items-center justify-center">
                <BrainCircuit className="w-5 h-5 text-violet-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-white tracking-tight">ReqVision<span className="text-violet-400">AI</span></span>
                <span className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-mono font-bold text-zinc-300">v2.4</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Software Architecture Intelligence</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-xs font-mono font-bold text-zinc-300">
            <a href="#pipeline" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-violet-400" /> Live Pipeline
            </a>
            <a href="#capabilities" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-indigo-400" /> Core Modules
            </a>
            <a href="#how-it-works" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-emerald-400" /> How It Works
            </a>
            <a href="#gallery" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-sky-400" /> System Gallery
            </a>
            <Link to="/dashboard" className="hover:text-white transition-colors flex items-center gap-1.5">
              <LayoutDashboard className="w-3.5 h-3.5 text-zinc-400" /> Dashboard
            </Link>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <a 
              href="https://github.com/PrathamMrana/ReqVision-AI--N" 
              target="_blank" 
              rel="noreferrer" 
              className="hidden sm:flex text-xs font-mono font-bold text-zinc-300 hover:text-white transition-colors items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 shadow-sm"
            >
              <Code className="w-3.5 h-3.5 text-zinc-400"/>
              <span>GitHub</span>
            </a>

            <button 
              onClick={scrollToDemo} 
              className="px-5 py-2.5 bg-white text-zinc-950 hover:bg-zinc-200 rounded-xl text-xs font-mono font-bold shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.35)] transition-all cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-zinc-900" />
              <span>Launch Ingestion</span>
            </button>
          </div>

        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── HERO SECTION: BREATHTAKING, CINEMATIC & LUXURIOUS ─────────────── */}
        <section className="pt-20 pb-16 lg:pt-28 lg:pb-24 flex flex-col justify-center items-center text-center max-w-5xl mx-auto relative">
          
          {/* Ambient Lighting & Atmosphere Mesh */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-violet-600/20 via-indigo-600/10 to-transparent blur-[160px] pointer-events-none -z-10 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-600/15 blur-[140px] pointer-events-none -z-10 rounded-full" />
          
          {/* Subtle Cyber Grid Mask */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

          {/* Eyebrow Keynote Capsule */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-zinc-950/90 border border-violet-500/30 text-zinc-200 text-xs font-mono font-bold tracking-wider uppercase mb-8 shadow-[0_0_35px_rgba(139,92,246,0.25)] backdrop-blur-2xl hover:border-violet-400/60 transition-all cursor-default"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            <span>NEXT-GENERATION TRACEABILITY OS</span>
            <span className="text-zinc-700 hidden sm:inline">•</span>
            <span className="text-violet-300 hidden sm:inline flex items-center gap-1 font-semibold">
              <span>ZERO ARCHITECTURAL DRIFT</span>
              <Sparkles className="w-3 h-3 text-violet-400" />
            </span>
          </motion.div>
          
          {/* Dramatic Magnetic Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-5xl sm:text-7xl lg:text-[92px] font-black tracking-[-0.04em] text-white leading-[1.02] drop-shadow-[0_10px_35px_rgba(0,0,0,0.8)]"
          >
            Trace Every Thought. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-violet-300 drop-shadow-[0_0_50px_rgba(139,92,246,0.4)]">
              Verify Every Line.
            </span>
          </motion.h1>
          
          {/* Magnetic Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-8 text-base sm:text-lg md:text-xl text-zinc-300 leading-relaxed max-w-3xl mx-auto font-normal font-sans"
          >
            ReqVision AI weaves your scattered PRDs, specs, user stories, and test suites into a living, intelligent neural web. Instant cross-document traceability. Zero blind spots.
          </motion.p>

          {/* Action CTAs with Keynote Luxury Polish */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <button 
              onClick={scrollToDemo} 
              className="w-full sm:w-auto px-9 py-4 bg-white text-zinc-950 hover:bg-zinc-100 rounded-2xl font-mono text-sm font-black shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition-all flex items-center justify-center gap-3 cursor-pointer group"
            >
              <span>Launch Ingestion Workbench</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-zinc-950" />
            </button>
            <Link 
              to="/dashboard" 
              className="w-full sm:w-auto px-8 py-4 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-800 hover:border-violet-500/40 rounded-2xl font-mono text-sm font-bold transition-all flex items-center justify-center gap-2.5 backdrop-blur-xl shadow-lg group"
            >
              <Eye className="w-4 h-4 text-violet-400 group-hover:scale-110 transition-transform" />
              <span>Explore Live Dashboard</span>
            </Link>
          </motion.div>

          {/* ── HERO VISUAL CENTERPIECE: HOLOGRAPHIC TRACE CAPSULE ── */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="mt-14 w-full max-w-4xl p-4 sm:p-5 rounded-3xl bg-[#080B14]/90 border border-white/[0.12] backdrop-blur-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden group"
          >
            {/* Subtle Inner Glow Highlight */}
            <div className="absolute top-0 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />

            <div className="flex items-center justify-between px-2 pb-3 border-b border-zinc-800/80 text-[11px] font-mono">
              <div className="flex items-center gap-2 text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="font-bold uppercase tracking-wider text-white">AUTONOMOUS MULTI-TIER RECONSTRUCTION</span>
              </div>
              <span className="text-zinc-500 hidden sm:inline">Living Topology Active</span>
            </div>

            {/* 4 Interactive Floating Nodes with SVG Connector Lines */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              {[
                { label: "PRD / Goal", name: "Unified Catalog", code: "BR-001", color: "text-violet-400", border: "border-violet-500/30", bg: "bg-violet-950/40", status: "Origin" },
                { label: "SRS / Spec", name: "OAuth 2.0 Auth", code: "REQ-101", color: "text-indigo-400", border: "border-indigo-500/30", bg: "bg-indigo-950/40", status: "Specified" },
                { label: "Code Logic", name: "Checkout Service", code: "CAP-201", color: "text-sky-400", border: "border-sky-500/30", bg: "bg-sky-950/40", status: "Implemented" },
                { label: "QA Pipeline", name: "Regression Suite", code: "TC-401", color: "text-emerald-400", border: "border-emerald-500/30", bg: "bg-emerald-950/40", status: "100% Verified" }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl ${item.bg} border ${item.border} text-left space-y-1 hover:border-white/40 transition-all relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-zinc-400 font-bold uppercase">{item.label}</span>
                    <span className={`${item.color} font-bold`}>{item.code}</span>
                  </div>
                  <div className="text-xs font-bold text-white truncate">{item.name}</div>
                  <div className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
                    <CheckCircle2 className={`w-3 h-3 ${item.color}`} />
                    <span>{item.status}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating Telemetry Strip */}
            <div className="mt-3 pt-3 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-violet-400" />
                <span>Sub-400ms Inference</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Hallucinations</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Network className="w-3.5 h-3.5 text-sky-400" />
                <span>Dynamic Neural Mesh</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-400" />
                <span>Audit-Ready Reports</span>
              </div>
            </div>

          </motion.div>

        </section>

        {/* ── HERO CENTERPIECE: INTERACTIVE LIVE TRACEABILITY PIPELINE ───────── */}
        <section id="pipeline" className="py-12 scroll-mt-24">
          
          <div className="rounded-3xl border border-white/[0.1] bg-[#0A0D18]/95 backdrop-blur-3xl shadow-[0_30px_100px_rgba(0,0,0,0.85)] overflow-hidden">
            
            {/* Top Control Bar */}
            <div className="p-6 bg-zinc-950/90 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-violet-400">
                  <Activity className="w-4 h-4 animate-spin text-violet-400" />
                  <span>LIVE TRACEABILITY PIPELINE SIMULATOR</span>
                </div>
                <h3 className="text-xl font-black text-white">
                  Watch Requirements Flow Through The Verification Chain
                </h3>
              </div>

              {/* Scenario Toggles */}
              <div className="flex flex-wrap items-center p-1 rounded-2xl bg-zinc-900 border border-zinc-800 gap-1">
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
                          ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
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
            <div className="px-6 py-3 bg-[#060810] border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="text-zinc-400">Current Flow:</span>
                <span className="text-white font-bold">{activePipeline.title}</span>
                <span className="text-zinc-700 hidden sm:inline">•</span>
                <span className="text-zinc-300 hidden sm:inline font-sans">{activePipeline.description}</span>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${activePipeline.badgeColor}`}>
                {activePipeline.badge}
              </span>
            </div>

            {/* Visual 4-Node Pipeline Flowchart with Distinct Spectrum Colors */}
            <div className="p-6 sm:p-8 space-y-6">
              
              <div className="text-[11px] font-mono text-zinc-400 uppercase font-bold tracking-wider flex items-center justify-between">
                <span>Click any node in the chain to inspect connection details:</span>
                <span className="text-violet-400">Node {selectedNode + 1} of 4 Selected</span>
              </div>

              {/* 4 Interactive Nodes Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
                {activePipeline.nodes.map((node, idx) => {
                  const isSelected = selectedNode === idx;
                  return (
                    <div key={node.id} className="relative">
                      <button
                        onClick={() => setSelectedNode(idx)}
                        className={`w-full p-5 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden h-full flex flex-col justify-between space-y-3 ${
                          isSelected
                            ? `${node.activeRing} bg-zinc-950`
                            : 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-[10px] font-mono uppercase font-bold text-zinc-500">
                            LAYER 0{idx + 1}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${node.statusColor}`}>
                            {node.status}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <div className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                            <span>{node.code}</span>
                            <span className="text-zinc-600">/</span>
                            <span className="text-zinc-300 font-sans font-bold">{node.layer}</span>
                          </div>
                          <div className="text-sm font-bold text-white leading-snug">
                            {node.title}
                          </div>
                        </div>

                        <p className="text-xs text-zinc-400 font-sans leading-relaxed line-clamp-2">
                          {node.desc}
                        </p>
                      </button>

                      {/* Arrow Connector between nodes (desktop only) */}
                      {idx < 3 && (
                        <div className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-zinc-900 border border-zinc-700 items-center justify-center text-zinc-400 text-xs shadow-md">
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
                  className="p-6 sm:p-8 rounded-3xl bg-[#080B14] border border-white/[0.1] space-y-4 shadow-2xl relative overflow-hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded border ${activeNode.statusColor}`}>
                          {activeNode.layer}
                        </span>
                        <span className="text-zinc-600">•</span>
                        <span className="text-xs font-mono text-zinc-400">{activeNode.code}</span>
                      </div>
                      <h4 className="text-xl font-black text-white">{activeNode.title}</h4>
                    </div>

                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${activeNode.statusColor}`}>
                      {activeNode.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                    <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-1">
                      <div className="text-[10px] font-mono uppercase text-zinc-400 font-bold">Requirement Specification:</div>
                      <p className="text-zinc-200 leading-relaxed">
                        "{activeNode.desc}"
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-1">
                      <div className="text-[10px] font-mono uppercase text-zinc-400 font-bold">AI Traceability Context:</div>
                      <p className="text-zinc-300 leading-relaxed">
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono font-bold uppercase tracking-widest">
              <Zap className="w-3.5 h-3.5 text-violet-400" /> PLATFORM CAPABILITIES
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Built for Modern Software Engineering
            </h2>
            <p className="text-zinc-400 text-base max-w-2xl mx-auto">
              Explore the four core intelligence engines that power continuous software traceability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Bento Card 1: Silent Gap Radar */}
            <div className="p-8 rounded-3xl bg-[#0A0D18]/95 border border-white/[0.08] hover:border-amber-500/40 transition-all shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-amber-400 px-2.5 py-0.5 rounded-full bg-amber-950/80 border border-amber-800/80">
                    RADAR SURVEILLANCE
                  </span>
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-2xl font-black text-white">Silent Gap Radar™</h3>
                <p className="text-zinc-300 text-sm leading-relaxed font-sans">
                  Surfaces features and user stories that exist in code but have zero automated tests. Eliminates blind spots before they reach production.
                </p>
              </div>

              {/* Visual Radar Mockup */}
              <div className="p-6 rounded-2xl bg-[#060810] border border-amber-500/20 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-amber-300 font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                    Live Test Gap Surveillance
                  </span>
                  <span className="text-[10px] bg-amber-950 px-2 py-0.5 rounded text-amber-200 border border-amber-800">
                    1 GAP FLAGGED
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <div className="text-white font-bold">Snapshot Diff & Query</div>
                    <div className="text-zinc-400 text-[11px]">Implemented in CAP-213</div>
                  </div>
                  <span className="px-2 py-1 rounded bg-rose-950/80 border border-rose-500/50 text-rose-300 font-mono text-[10px] font-bold">
                    MISSING TEST
                  </span>
                </div>
              </div>

            </div>

            {/* Bento Card 2: Ask ReqVision (Natural Language Engine) */}
            <div className="p-8 rounded-3xl bg-[#0A0D18]/95 border border-white/[0.08] hover:border-violet-500/40 transition-all shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-violet-400 px-2.5 py-0.5 rounded-full bg-violet-950/80 border border-violet-800/80">
                    ARCHITECTURE SEARCH
                  </span>
                  <MessageSquare className="w-5 h-5 text-violet-400" />
                </div>
                <h3 className="text-2xl font-black text-white">Ask ReqVision™</h3>
                <p className="text-zinc-300 text-sm leading-relaxed font-sans">
                  Query your architecture in natural language. Instant answers synthesized directly from document evidence with zero hallucination.
                </p>
              </div>

              {/* Interactive Inquiries */}
              <div className="p-5 rounded-2xl bg-[#060810] border border-violet-500/20 space-y-3 font-mono text-xs">
                <div className="flex flex-wrap gap-2">
                  {askQueries.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setAskQueryIndex(idx)}
                      className={`px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer ${
                        askQueryIndex === idx
                          ? 'bg-violet-950 border-violet-400 text-violet-200'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {item.q}
                    </button>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-zinc-200 font-sans">
                  <div className="text-[10px] font-mono text-violet-400 uppercase font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                    <span>ReqVision AI Synthesis</span>
                  </div>
                  <p className="text-xs leading-relaxed text-white">
                    {currentAsk.a}
                  </p>
                  <div className="text-[10px] font-mono text-zinc-400 pt-1 border-t border-zinc-800/80">
                    Chain: <span className="text-violet-300">{currentAsk.target}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bento Card 3: DualPerspective™ OS (Business vs Engineering View) */}
            <div className="p-8 rounded-3xl bg-[#0A0D18]/95 border border-white/[0.08] hover:border-indigo-500/40 transition-all shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-indigo-400 px-2.5 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-800/80">
                    PERSPECTIVE ENGINE
                  </span>
                  <Eye className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-2xl font-black text-white">DualPerspective OS™</h3>
                <p className="text-zinc-300 text-sm leading-relaxed font-sans">
                  One shared truth for executives and engineers. Switch between high-level business readiness and deep technical connection contracts with one click.
                </p>
              </div>

              {/* Live View Toggle */}
              <div className="space-y-3">
                <div className="flex items-center p-1 rounded-xl bg-zinc-950 border border-zinc-800">
                  <button
                    onClick={() => setPerspectiveMode('business')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      perspectiveMode === 'business' 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Business View
                  </button>
                  <button
                    onClick={() => setPerspectiveMode('engineering')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      perspectiveMode === 'engineering' 
                        ? 'bg-indigo-600 text-white shadow-md' 
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Engineering View
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[#060810] border border-zinc-800 space-y-2 text-xs font-mono">
                  {perspectiveMode === 'business' ? (
                    <div className="space-y-1.5 font-sans">
                      <div className="text-emerald-400 font-bold flex items-center gap-1.5 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Feature Implemented & Verified</span>
                      </div>
                      <p className="text-zinc-300 text-xs leading-relaxed">
                        Catalog circulation rules are fully operational in downstream capabilities and confirmed across regression tests.
                      </p>
                      <span className="text-[10px] font-mono text-zinc-500">Status: Safe for Production Release</span>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-indigo-400 font-bold">
                        <span>REQ-101 ➔ CAP-201</span>
                        <span className="text-emerald-400">MATCHED</span>
                      </div>
                      <div className="text-zinc-400 text-[11px]">
                        CONTRACT: IMPLEMENTED_BY
                      </div>
                      <div className="text-zinc-500 text-[10px] pt-1 border-t border-zinc-800">
                        Evidence: Semantic Intent & Exact Lexical Overlap Confirmed
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Bento Card 4: Change Impact Blast Radius */}
            <div className="p-8 rounded-3xl bg-[#0A0D18]/95 border border-white/[0.08] hover:border-purple-500/40 transition-all shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-purple-400 px-2.5 py-0.5 rounded-full bg-purple-950/80 border border-purple-800/80">
                    BLAST RADIUS ENGINE
                  </span>
                  <GitPullRequest className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-2xl font-black text-white">Change Impact Analysis™</h3>
                <p className="text-zinc-300 text-sm leading-relaxed font-sans">
                  When specifications or requirements shift, calculates direct modifications and downstream cascading effects so you know what needs testing.
                </p>
              </div>

              {/* Impact Visualizer */}
              <div className="p-5 rounded-2xl bg-[#060810] border border-zinc-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-bold">Change Request Ingested</span>
                  <span className="text-purple-400 font-bold">Blast Radius: Confined</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                    <div className="text-[10px] text-zinc-500 uppercase font-bold">Direct Spec</div>
                    <div className="text-white font-bold">REQ-004</div>
                    <div className="text-[10px] text-zinc-400">Scale Parameters</div>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                    <div className="text-[10px] text-zinc-500 uppercase font-bold">Downstream Code</div>
                    <div className="text-indigo-400 font-bold">CAP-202</div>
                    <div className="text-[10px] text-zinc-400">Lock Manager</div>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                    <div className="text-[10px] text-zinc-500 uppercase font-bold">Test To Re-run</div>
                    <div className="text-emerald-400 font-bold">TC-402</div>
                    <div className="text-[10px] text-zinc-400">Stress Suite</div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ── HOW IT WORKS: 3 CLEAN STEPS ───────────────────────────────────── */}
        <section id="how-it-works" className="py-20 scroll-mt-24">
          <div className="text-center mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
              <Compass className="w-3.5 h-3.5 text-violet-400" /> THE WORKFLOW
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              How ReqVision AI Works
            </h2>
            <p className="text-zinc-400 text-base max-w-xl mx-auto">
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
                color: 'text-violet-400',
                border: 'border-violet-500/30'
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
                className="p-8 rounded-3xl bg-[#0A0D18]/90 border border-white/[0.08] hover:border-white/[0.2] transition-all space-y-4 shadow-xl relative overflow-hidden group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black font-mono text-zinc-600 group-hover:text-white transition-colors">
                    {step.step}
                  </span>
                  <div className={`p-3 rounded-2xl bg-zinc-950 border ${step.border}`}>
                    <step.icon className={`w-6 h-6 ${step.color}`} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white pt-2">
                  {step.title}
                </h3>
                <p className="text-zinc-300 text-sm leading-relaxed font-sans">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── LIVE INGESTION WORKBENCH ───────────────────────────────────────── */}
        <section className="pt-8 pb-24 scroll-mt-24" ref={demoRef}>
          <div className="text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono font-bold tracking-widest uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" /> TRY IT NOW
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Ingest & Analyze Your Documents
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-base sm:text-lg">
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

        {/* ── SYSTEM GALLERY & ARCHITECTURAL PROOF ─────────────────────────── */}
        <section id="gallery" className="py-20 scroll-mt-24">
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono font-bold tracking-widest uppercase shadow-sm">
              <Layers className="w-3.5 h-3.5 text-sky-400" /> SYSTEM GALLERY & PROOF
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Production Architecture in Action
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-base sm:text-lg">
              Explore the core interfaces that replace manual spreadsheet RTMs with deterministic mathematical intelligence.
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.1] bg-[#0A0D18]/95 backdrop-blur-3xl shadow-2xl p-6 sm:p-8 space-y-8">
            {/* Gallery Tabs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 border-b border-zinc-800/80 pb-6">
              {galleryItems.map((item, idx) => {
                const isActive = galleryTab === idx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setGalleryTab(idx)}
                    className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer font-mono text-xs border ${
                      isActive
                        ? 'bg-zinc-900 border-violet-500/50 text-white shadow-lg shadow-violet-950/40'
                        : 'bg-zinc-950/60 border-zinc-800/60 text-zinc-400 hover:text-white hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className={isActive ? 'text-violet-400 font-bold' : 'text-zinc-500'}>
                        VIEW 0{idx + 1}
                      </span>
                    </div>
                    <div className="font-bold truncate text-white">{item.title}</div>
                  </button>
                );
              })}
            </div>

            {/* Active Gallery Showcase */}
            <div className="space-y-6">
              {/* Browser Window Mockup */}
              <div className="rounded-2xl border border-white/[0.12] bg-[#05060B] overflow-hidden shadow-2xl">
                {/* Window Chrome Header */}
                <div className="px-4 py-3 bg-zinc-950 border-b border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                    <span className="ml-3 text-[11px] font-mono text-zinc-400 hidden sm:inline">
                      reqvision://interface/{galleryItems[galleryTab].id}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-violet-400 px-2 py-0.5 rounded bg-violet-950/60 border border-violet-800/60">
                    {galleryItems[galleryTab].badge}
                  </span>
                </div>

                {/* Actual Full Screenshot */}
                <div className="relative bg-zinc-950/80 flex items-center justify-center p-2 sm:p-4 group">
                  <img
                    src={galleryItems[galleryTab].image}
                    alt={galleryItems[galleryTab].title}
                    className="w-full h-auto rounded-xl border border-zinc-800 shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
              </div>

              {/* Description & Action Bar */}
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <span>{galleryItems[galleryTab].title}</span>
                  </h3>
                  <p className="text-zinc-300 text-sm leading-relaxed font-sans">
                    {galleryItems[galleryTab].description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px]">
                    {galleryItems[galleryTab].tags.map((t, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    to="/dashboard"
                    className="px-5 py-2.5 bg-white text-zinc-950 hover:bg-zinc-200 rounded-xl font-mono text-xs font-bold transition-all shadow-md flex items-center gap-2"
                  >
                    <span>Open Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-950" />
                  </Link>
                  <a
                    href="https://github.com/PrathamMrana/ReqVision-AI--N"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2"
                  >
                    <Code className="w-3.5 h-3.5 text-zinc-400" />
                    <span>GitHub Code</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FREQUENTLY ASKED QUESTIONS ────────────────────────────────────── */}
        <section className="py-20 max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
              <HelpCircle className="w-3.5 h-3.5 text-violet-400" /> COMMON QUESTIONS
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Clear answers about document formats, AI mapping accuracy, and platform capabilities.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-zinc-950/80 border border-zinc-800/80 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-zinc-900/40 transition-colors"
                  >
                    <span className="font-bold text-white text-sm sm:text-base">{faq.q}</span>
                    <span className={`p-1.5 rounded-lg bg-zinc-900 text-zinc-400 transition-transform font-mono text-xs shrink-0 ${isOpen ? 'rotate-180 text-violet-400' : ''}`}>
                      ▼
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans border-t border-zinc-800/50 pt-4">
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
          <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-violet-950/40 via-[#0B0E1A] to-indigo-950/40 border border-white/[0.1] text-center space-y-6 shadow-[0_0_60px_rgba(124,58,237,0.15)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-32 bg-violet-500/10 blur-3xl pointer-events-none" />
            <div className="space-y-2 max-w-2xl mx-auto">
              <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                Bring Clarity to Your Software Architecture.
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Connect requirements, stories, and tests in an interactive knowledge graph. Experience autonomous traceability in seconds.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <button
                onClick={scrollToDemo}
                className="px-8 py-4 bg-white text-zinc-950 hover:bg-zinc-200 rounded-2xl font-mono text-sm font-bold shadow-[0_0_35px_rgba(255,255,255,0.25)] transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Upload Documents</span>
                <ArrowRight className="w-4 h-4 text-zinc-950" />
              </button>
              <Link
                to="/dashboard"
                className="px-8 py-4 bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 text-white rounded-2xl font-mono text-sm font-bold transition-all backdrop-blur-xl"
              >
                Open Live Dashboard
              </Link>
            </div>
          </div>
        </section>

      </div>

      {/* Footer */}
      <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-violet-400">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">ReqVision<span className="text-violet-400">AI</span></span>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed max-w-md font-sans">
              Autonomous Software Engineering Intelligence platform delivering continuous multi-tier requirements traceability, test verification, and change impact analysis.
            </p>
          </div>
          <div className="flex flex-wrap md:justify-end gap-8 text-xs font-mono font-bold">
            <a href="https://github.com/PrathamMrana/ReqVision-AI--N" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Code className="w-4 h-4"/> GitHub Repository
            </a>
            <Link to="/dashboard" className="hover:text-white transition-colors flex items-center gap-1.5">
              <LayoutDashboard className="w-4 h-4"/> Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
