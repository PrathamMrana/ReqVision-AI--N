import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Database, Search, Target, ShieldAlert, CheckCircle2, ArrowRight, Zap, 
  Activity, Clock, FileText, BarChart3, LayoutDashboard, FileOutput, Server, Code, XCircle, BrainCircuit,
  Sparkles, ShieldCheck, Eye, Compass, GitPullRequest, HelpCircle, Layers, Check, MessageSquare, Play,
  Briefcase, Code2, AlertTriangle, AlertOctagon, Terminal, ArrowUpRight, Cpu, Radio, Network, CheckCircle,
  Copy, Sliders, Shield, Scale, ChevronRight, Lock, RefreshCw, FileCheck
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
  
  // Interactive Simulation State
  const [activeScenario, setActiveScenario] = useState('golden'); // 'golden' | 'gap' | 'blast'
  const [selectedHop, setSelectedHop] = useState(0);
  const [showJsonInspector, setShowJsonInspector] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);

  // Bento & Module States
  const [viewModePreview, setViewModePreview] = useState('business'); // 'business' | 'engineering'
  const [askSampleIndex, setAskSampleIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  // Interactive ROI Calculator State
  const [reqCount, setReqCount] = useState(350);
  const [teamSize, setTeamSize] = useState(25);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyCliCommand = () => {
    navigator.clipboard.writeText('npx reqvision audit --strict --output=audit-dossier.pdf');
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  // 3 Rich Interactive Scenarios for the Mesh Simulator
  const scenarios = {
    golden: {
      name: "100% Verified Golden Path",
      tag: "NOMINAL PRODUCTION TRACE",
      status: "VERIFIED",
      healthScore: 95.3,
      grade: "Grade A",
      alertBadge: "Zero Discrepancies Detected",
      hops: [
        {
          id: "BRD",
          step: "01",
          layer: "BUSINESS INTENT",
          artifactId: "BR-001",
          title: "Unified Catalog & Circulation Management",
          text: "The enterprise platform shall provide a unified catalog for searching, borrowing, and renewing digital assets with real-time fine calculation and SSO authorization.",
          status: "ROOT_CONFIRMED",
          statusColor: "text-cyan-400 border-cyan-500/40 bg-cyan-950/80",
          targetId: "REQ-101",
          relation: "SPECIFIED_BY",
          scores: { sem: "91%", lex: "84%", hyb: "93%" },
          evidence: "Direct semantic intent alignment established between business goal and software specifications.",
          meta: { domain: "Circulation", securityTier: "Restricted", actors: ["Member", "Staff"] }
        },
        {
          id: "SRS",
          step: "02",
          layer: "SYSTEM REQUIREMENT",
          artifactId: "REQ-101",
          title: "OAuth 2.0 & JWT Session Authentication",
          text: "The system shall authenticate enterprise users via OAuth 2.0 and cryptographically sign JWT session tokens expiring in 3600 seconds with SSL encryption.",
          status: "MATCHED",
          statusColor: "text-emerald-400 border-emerald-500/40 bg-emerald-950/80",
          targetId: "CAP-201",
          relation: "IMPLEMENTED_BY",
          scores: { sem: "88%", lex: "79%", hyb: "90%" },
          evidence: "Technical capability CAP-201 satisfies OAuth protocol constraints and token lifecycle requirements.",
          meta: { protocol: "RFC-6749", ttl: "3600s", cipher: "AES-256-GCM" }
        },
        {
          id: "FRD",
          step: "03",
          layer: "TECHNICAL CAPABILITY",
          artifactId: "CAP-201",
          title: "Checkout Validation & Quota Engine",
          text: "Automated checkout validation engine verifying user membership tiers, active loan quotas, and fine balance before granting asset access.",
          status: "MATCHED",
          statusColor: "text-sky-400 border-sky-500/40 bg-sky-950/80",
          targetId: "US-301",
          relation: "REALIZED_BY",
          scores: { sem: "86%", lex: "74%", hyb: "88%" },
          evidence: "Downstream user story US-301 operationalizes checkout validation workflow in agile sprint backlog.",
          meta: { throughput: "2,500 req/sec", latency: "<45ms", failureMode: "Fail-Closed" }
        },
        {
          id: "STORY",
          step: "04",
          layer: "AGILE USER STORY",
          artifactId: "US-301",
          title: "Self-Service Search & Loan Renewal",
          text: "As a Registered Member, I want to search assets by ISBN or title and renew active loans online so that I avoid overdue penalties.",
          status: "MATCHED",
          statusColor: "text-indigo-400 border-indigo-500/40 bg-indigo-950/80",
          targetId: "TC-401",
          relation: "VERIFIED_BY",
          scores: { sem: "92%", lex: "81%", hyb: "94%" },
          evidence: "Automated test procedure TC-401 validates positive and negative checkout paths with sub-200ms assertions.",
          meta: { epic: "Circulation-v2", sprint: "Sprint 42", acceptance: "3/3 Met" }
        },
        {
          id: "TEST",
          step: "05",
          layer: "QA AUTOMATION SUITE",
          artifactId: "TC-401",
          title: "Automated Circulation & Token Expiry Test",
          text: "Verify user loan checkout rejection when outstanding fines exceed $10.00 and assert JWT token expiration headers in CI/CD pipeline.",
          status: "VERIFIED",
          statusColor: "text-emerald-400 border-emerald-500/40 bg-emerald-950/80",
          targetId: "CR-501",
          relation: "PROTECTED_BY",
          scores: { sem: "94%", lex: "86%", hyb: "95%" },
          evidence: "End-to-end automated verification confirmed across CI/CD execution runs with 100% branch coverage.",
          meta: { runner: "PyTest / Jest", executions: "1,240 runs", duration: "184ms" }
        }
      ]
    },
    gap: {
      name: "Silent QA Blindspot Intercepted",
      tag: "RISK RADAR SURVEILLANCE",
      status: "CRITICAL_GAP",
      healthScore: 81.4,
      grade: "Grade B-",
      alertBadge: "Unverified User Story US-313 Flagged",
      hops: [
        {
          id: "BRD",
          step: "01",
          layer: "BUSINESS INTENT",
          artifactId: "BR-003",
          title: "Regulatory Configuration Audit Trail",
          text: "System shall maintain an immutable audit log of all system configuration modifications for ISO compliance.",
          status: "ROOT_CONFIRMED",
          statusColor: "text-cyan-400 border-cyan-500/40 bg-cyan-950/80",
          targetId: "REQ-013",
          relation: "SPECIFIED_BY",
          scores: { sem: "89%", lex: "82%", hyb: "91%" },
          evidence: "Regulatory mandate mapped to technical snapshot retention specification.",
          meta: { compliance: "ISO 27001", retention: "7 Years" }
        },
        {
          id: "SRS",
          step: "02",
          layer: "SYSTEM REQUIREMENT",
          artifactId: "REQ-013",
          title: "Historical Snapshot Query API",
          text: "Provide indexed search across historical configuration snapshots with cryptographic hash verification.",
          status: "MATCHED",
          statusColor: "text-emerald-400 border-emerald-500/40 bg-emerald-950/80",
          targetId: "CAP-213",
          relation: "IMPLEMENTED_BY",
          scores: { sem: "87%", lex: "78%", hyb: "89%" },
          evidence: "Implementation capability CAP-213 exists in backend repository.",
          meta: { indexing: "Elastic", hash: "SHA-256" }
        },
        {
          id: "FRD",
          step: "03",
          layer: "TECHNICAL CAPABILITY",
          artifactId: "CAP-213",
          title: "Configuration Snapshot Indexer",
          text: "Dedicated service worker recording differential state transitions on every infrastructure deployment.",
          status: "MATCHED",
          statusColor: "text-sky-400 border-sky-500/40 bg-sky-950/80",
          targetId: "US-313",
          relation: "REALIZED_BY",
          scores: { sem: "84%", lex: "71%", hyb: "86%" },
          evidence: "User Story US-313 assigned to sprint team for UI search controls.",
          meta: { service: "AuditWorker", queue: "RabbitMQ" }
        },
        {
          id: "STORY",
          step: "04",
          layer: "AGILE USER STORY",
          artifactId: "US-313",
          title: "Admin Snapshot Search & Diff Viewer",
          text: "As a Compliance Officer, I want to query historical configuration diffs by date and author to verify audit records.",
          status: "UNVERIFIED_GAP",
          statusColor: "text-rose-400 border-rose-500/50 bg-rose-950/90",
          targetId: "NONE (UNMAPPED)",
          relation: "UNVERIFIED",
          scores: { sem: "0%", lex: "0%", hyb: "0%" },
          evidence: "CRITICAL: Zero automated test cases or QA verification procedures exist for this requirement.",
          meta: { risk: "High", auditImpact: "SOC 2 Audit Failure Risk" }
        },
        {
          id: "TEST",
          step: "05",
          layer: "QA AUTOMATION SUITE",
          artifactId: "TEST-GAP",
          title: "Missing Verification Procedure",
          text: "No test specification exists in the canonical repository verifying snapshot integrity or query authorization.",
          status: "MISSING_TEST",
          statusColor: "text-amber-400 border-amber-500/50 bg-amber-950/80",
          targetId: "NONE",
          relation: "GAP_EXPOSED",
          scores: { sem: "—", lex: "—", hyb: "0.00" },
          evidence: "ReqVision AI Risk Radar intercepted this gap before production deployment.",
          meta: { action: "Generate Test Scaffold", priority: "P0 Blocker" }
        }
      ]
    },
    blast: {
      name: "Change Request Blast Radius Simulation",
      tag: "DETERMINISTIC BLAST RADIUS",
      status: "IMPACT_ISOLATED",
      healthScore: 92.8,
      grade: "Grade A-",
      alertBadge: "CR-502 Blast Radius: Confined to 3 Nodes",
      hops: [
        {
          id: "CR",
          step: "01",
          layer: "CHANGE REQUEST",
          artifactId: "CR-502",
          title: "Increase Cluster Concurrency to 2,000 Nodes",
          text: "Scale maximum supported concurrent loan transactions from 500 to 2,000 requests/second under peak load.",
          status: "PROPOSED_CHANGE",
          statusColor: "text-amber-400 border-amber-500/40 bg-amber-950/80",
          targetId: "REQ-004",
          relation: "DIRECT_AFFECTS",
          scores: { sem: "92%", lex: "88%", hyb: "95%" },
          evidence: "Direct modification detected on performance threshold parameters in REQ-004.",
          meta: { delta: "+300% Capacity", origin: "Architecture Review Board" }
        },
        {
          id: "SRS",
          step: "02",
          layer: "SYSTEM REQUIREMENT",
          artifactId: "REQ-004",
          title: "Throughput & Connection Pool Parameters",
          text: "Database connection pool and microservice queue workers configured for high-concurrency throughput.",
          status: "AFFECTED_TARGET",
          statusColor: "text-rose-400 border-rose-500/40 bg-rose-950/80",
          targetId: "CAP-202",
          relation: "AFFECTS_CAPABILITY",
          scores: { sem: "89%", lex: "85%", hyb: "91%" },
          evidence: "Direct impact: requires reconfiguration of pool sizes and socket timeouts.",
          meta: { oldVal: "500 req/s", newVal: "2,000 req/s", type: "Quantitative NFR" }
        },
        {
          id: "FRD",
          step: "03",
          layer: "TECHNICAL CAPABILITY",
          artifactId: "CAP-202",
          title: "Distributed Lock & Queue Manager",
          text: "Redis-backed distributed lock manager orchestrating concurrent loan write locks across cluster instances.",
          status: "DERIVED_IMPACT",
          statusColor: "text-sky-400 border-sky-500/40 bg-sky-950/80",
          targetId: "US-304",
          relation: "DERIVED_PROPAGATION",
          scores: { sem: "85%", lex: "76%", hyb: "87%" },
          evidence: "Derived impact: Lock timeout must be decreased to prevent thread starvation at 2,000 req/s.",
          meta: { component: "RedisLockManager", poolSize: "128 -> 512" }
        },
        {
          id: "STORY",
          step: "04",
          layer: "AGILE USER STORY",
          artifactId: "US-304",
          title: "High-Volume Batch Asset Reservation",
          text: "As an Institutional Member, I want to reserve up to 50 assets concurrently without lock timeouts or connection resets.",
          status: "VALIDATED_PROPAGATION",
          statusColor: "text-indigo-400 border-indigo-500/40 bg-indigo-950/80",
          targetId: "TC-402",
          relation: "VERIFIED_BY",
          scores: { sem: "87%", lex: "79%", hyb: "89%" },
          evidence: "User workflow directly exercises the modified distributed locking boundaries.",
          meta: { sprint: "Sprint 43", risk: "Medium (Isolated)" }
        },
        {
          id: "TEST",
          step: "05",
          layer: "QA AUTOMATION SUITE",
          artifactId: "TC-402",
          title: "2,000 TPS Distributed Load Stress Suite",
          text: "Simulate 2,000 concurrent loan checkouts in Locust/k6 and assert 99th percentile response time remains under 200ms.",
          status: "REGRESSION_GUARD",
          statusColor: "text-emerald-400 border-emerald-500/40 bg-emerald-950/80",
          targetId: "DEPLOY_SAFE",
          relation: "CONTAINED",
          scores: { sem: "93%", lex: "84%", hyb: "94%" },
          evidence: "Blast radius mathematically contained: ZERO cross-tenant regression detected in Catalog or Auth subsystems.",
          meta: { tool: "k6 / Grafana", assertions: "p99 < 200ms, ErrorRate < 0.01%" }
        }
      ]
    }
  };

  const currentScenarioData = scenarios[activeScenario];
  const activeHop = currentScenarioData.hops[selectedHop] || currentScenarioData.hops[0];

  // Ask ReqVision™ Real Interactive Queries
  const askQueries = [
    {
      q: "Why is US-313 flagged as an unverified gap?",
      badge: "QA SURVEILLANCE",
      a: "US-313 ('Configuration snapshot search') has an active implementation capability in CAP-213, but zero automated test procedures currently verify this behavior in canonical test evidence. The mathematical verification confidence is 0.00.",
      hops: ["Requirement: SPECIFIED (REQ-013)", "Capability: IMPLEMENTED (CAP-213)", "QA Test: UNMAPPED (MISSING)"],
      impact: "Surfaced as High-Priority QA gap on the executive risk radar. Flagged to prevent release drift."
    },
    {
      q: "What is the blast radius of Change Request CR-502?",
      badge: "BLAST RADIUS",
      a: "CR-502 directly modifies REQ-004 (Concurrency Scale to 2,000 Nodes). Blast radius propagation is mathematically confined to CAP-202 (Lock Manager) and TC-402 (Load Test), with zero regression in authentication or catalog subsystems.",
      hops: ["CR-502: PROPOSED", "REQ-004: DIRECT IMPACT (AFFECTS)", "CAP-202: DERIVED PROPAGATION", "TC-402: RE-VERIFY"],
      impact: "Deterministic blast radius score: ISOLATED (Safe to merge with targeted stress test execution)."
    },
    {
      q: "Are there any unresolved architectural decisions?",
      badge: "GOVERNANCE INTELLIGENCE",
      a: "Decision DEC-603 ('HSM Key Rotation Schedule') is currently marked PENDING in Steering Committee minutes. It is strictly prevented from becoming a confirmed implementation relationship until ratified.",
      hops: ["Steering Committee MOM: PENDING", "Target Specification: PENDING_CONFIRMATION"],
      impact: "Governance gate active: Protected from premature engineering sign-off or unverified merge."
    }
  ];

  const currentAsk = askQueries[askSampleIndex];

  // Enterprise FAQs
  const enterpriseFaqs = [
    {
      tag: "DETERMINISTIC ACCURACY",
      q: "How does ReqVision AI differ from traditional JIRA, Jama, or Excel Traceability Matrices?",
      a: "Traditional ALM tools (JIRA, Confluence, Jama, DOORS) rely on manual human linkage—meaning links are forgotten, outdated, or fabricated to satisfy audit checklists. ReqVision AI autonomously extracts semantic intent, capability signatures, and behavioral expectations directly from raw documents, mathematically proving whether a requirement is truly implemented and verified with zero manual tagging."
    },
    {
      tag: "ZERO HALLUCINATION",
      q: "Does ReqVision AI hallucinate connections like generic LLM wrappers?",
      a: "No. ReqVision AI is powered by a frozen, deterministic accuracy engine built on sentence-transformers/all-mpnet-base-v2 combined with exact lexical verification and hard dimensional gates. If behavioral or semantic evidence is insufficient, ReqVision AI returns UNMAPPED rather than hallucinating a plausible-sounding match. Strict negative evidence gates prevent cross-dimension contamination."
    },
    {
      tag: "SECURITY & PRIVACY",
      q: "Can ReqVision AI run completely on-premises or in an air-gapped environment?",
      a: "Yes. All embedding computation, graph generation, lexical matching, and blast radius propagation execute entirely in-process on your local infrastructure. Zero proprietary specifications, test cases, or meeting decisions are ever dispatched to external cloud APIs or third-party AI vendors."
    },
    {
      tag: "COMPLIANCE & AUDIT",
      q: "What document formats and engineering artifacts are supported?",
      a: "ReqVision AI ingests standard Microsoft Word (.docx), PDF, Markdown, and structured text specifications. It automatically classifies and models Business Requirements (BRD), System Specifications (SRS), Functional Requirements (FRD), User Stories, Automated Test Specifications, Change Requests (CR), and Steering Committee Meeting Minutes (MOM)."
    },
    {
      tag: "MATHEMATICAL FORMULA",
      q: "How is the 5-Pillar Software Health Score calculated?",
      a: "The Software Health Score is a mathematically rigorous index composed of: 30% Multi-Tier Traceability Completeness + 25% Automated Verification Coverage + 20% Downstream Implementation Fidelity + 15% Architectural Conflict Stability + 10% NFR Assurance. A single unmapped gap or specification contradiction transparently impacts the score."
    }
  ];

  // Dynamic ROI Calculations
  const calculatedHoursSaved = Math.round((reqCount * 0.8) + (teamSize * 14));
  const calculatedGapsCaught = Math.max(1, Math.round(reqCount * 0.042));
  const calculatedDollarSavings = Math.round(calculatedHoursSaved * 125).toLocaleString();

  return (
    <div className="relative min-h-screen bg-transparent overflow-hidden font-sans text-slate-100 selection:bg-cyan-500/30 selection:text-white">
      <ParticleVortex />

      {/* ── TOP GLASS NAVIGATION ────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-[#05050A]/85 border-b border-white/[0.08] transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-500 to-indigo-600 p-0.5 shadow-[0_0_25px_rgba(6,182,212,0.5)]">
              <div className="w-full h-full bg-[#080C1A] rounded-[14px] flex items-center justify-center">
                <BrainCircuit className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-white tracking-tight">ReqVision<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">AI</span></span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-950/90 border border-cyan-500/40 text-[10px] font-mono font-bold text-cyan-300">v2.4 Enterprise</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-semibold">Deterministic Engine Active</span>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center gap-8 text-xs font-mono font-bold text-slate-300">
            <a href="#simulator" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-cyan-400" /> Topology Simulator
            </a>
            <a href="#capabilities" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-sky-400" /> Architecture Modules
            </a>
            <a href="#roi-engine" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-indigo-400" /> Value Calculator
            </a>
            <Link to="/dashboard" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-400" /> Live Matrix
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
              <span className="px-1.5 py-0.2 rounded bg-slate-800 text-[10px] text-cyan-300">⭐ OSS</span>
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
        
        {/* ── HERO SECTION ──────────────────────────────────────────────────── */}
        <section className="pt-20 pb-16 lg:pt-28 lg:pb-24 flex flex-col justify-center items-center text-center max-w-5xl mx-auto relative">
          
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />

          {/* Eyebrow Beacon Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-950/90 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold tracking-wider uppercase mb-8 shadow-[0_0_30px_rgba(6,182,212,0.25)] backdrop-blur-2xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span>ENTERPRISE SOFTWARE TRACEABILITY OPERATING SYSTEM</span>
            <span className="text-slate-700 hidden sm:inline">•</span>
            <span className="text-slate-400 hidden sm:inline">ZERO-DRIFT GUARANTEE</span>
          </motion.div>
          
          {/* Dramatic Magnetic Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-5xl sm:text-7xl lg:text-[86px] font-black tracking-[-0.04em] text-white leading-[1.03]"
          >
            Where Specifications <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 drop-shadow-[0_0_50px_rgba(6,182,212,0.4)]">
              Meet Verification.
            </span>
          </motion.h1>
          
          {/* High-Conviction Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-7 text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-normal font-sans"
          >
            ReqVision AI autonomously reconstructs the living, multi-tier knowledge graph from high-level PRDs down to code capabilities, automated tests, and steering committee decisions. Expose silent QA gaps and calculate change blast radius with mathematical certainty.
          </motion.p>

          {/* Hero Action CTAs */}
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

          {/* Quick CLI Execution Snippet */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-6 flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs text-slate-300 shadow-inner"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-500">$</span>
            <span>npx reqvision audit --strict --output=audit-dossier.pdf</span>
            <button
              onClick={copyCliCommand}
              className="ml-2 px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-[10px] text-cyan-300 border border-slate-700 cursor-pointer flex items-center gap-1 transition-all"
            >
              {copiedCli ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedCli ? 'Copied!' : 'Copy'}</span>
            </button>
          </motion.div>

          {/* Key Enterprise Metrics Ribbon */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl"
          >
            {[
              { label: "Graph Inference Latency", val: "< 400ms", sub: "In-process vector execution", icon: Zap },
              { label: "Deterministic Parity", val: "100%", sub: "Zero AI hallucinations", icon: ShieldCheck },
              { label: "Multi-Tier Traversal", val: "6 Tiers", sub: "PRD ➔ Spec ➔ Code ➔ Test", icon: Layers },
              { label: "Compliance Dossier", val: "43 Pages", sub: "Mathematically proven audit", icon: FileCheck },
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-950/70 border border-white/[0.08] backdrop-blur-xl text-left space-y-1">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-[10px] font-mono uppercase font-bold tracking-wider">{stat.label}</span>
                  <stat.icon className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-2xl font-black text-white font-mono tracking-tight">{stat.val}</div>
                <div className="text-[11px] text-slate-400 font-sans">{stat.sub}</div>
              </div>
            ))}
          </motion.div>

        </section>

        {/* ── HIGH-ASSURANCE INDUSTRY STANDARDS MARQUEE ─────────────────────── */}
        <section className="py-8 border-y border-white/[0.06] my-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2 shrink-0">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>Architected For High-Assurance Engineering:</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Aerospace DO-178C / DO-254</span>
              </div>
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                <span>Automotive ISO 26262 ASIL-D</span>
              </div>
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Medical FDA 21 CFR Part 11</span>
              </div>
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                <span>FinTech SOC 2 Type II</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── INTERACTIVE TOPOLOGY COCKPIT & SIMULATOR ──────────────────────── */}
        <section id="simulator" className="py-16 scroll-mt-24">
          
          <div className="rounded-3xl border border-white/[0.12] bg-[#090D1E]/95 backdrop-blur-3xl shadow-[0_30px_100px_rgba(0,0,0,0.9)] overflow-hidden">
            
            {/* Top Cockpit Bar with Live Scenario Switchers */}
            <div className="p-6 bg-slate-950/90 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400">
                  <Activity className="w-4 h-4 animate-spin text-cyan-400" />
                  <span>LIVE TRACEABILITY MESH COCKPIT (INTERACTIVE SIMULATOR)</span>
                </div>
                <h3 className="text-xl font-black text-white">
                  Inspect End-to-End Inference In Real-Time
                </h3>
              </div>

              {/* Scenario Toggles */}
              <div className="flex flex-wrap items-center p-1 rounded-2xl bg-slate-900 border border-slate-800 gap-1">
                {[
                  { id: 'golden', label: '1. Nominal Golden Path', badge: '95.3%' },
                  { id: 'gap', label: '2. Silent QA Blindspot', badge: 'Alert' },
                  { id: 'blast', label: '3. Blast Radius Cascade', badge: 'CR-502' }
                ].map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => {
                      setActiveScenario(sc.id);
                      setSelectedHop(0);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
                      activeScenario === sc.id
                        ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <span>{sc.label}</span>
                    <span className={`px-1.5 py-0.2 rounded text-[10px] ${activeScenario === sc.id ? 'bg-black/30 text-cyan-200' : 'bg-slate-800 text-slate-400'}`}>
                      {sc.badge}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Scenario Telemetry Header Banner */}
            <div className="px-6 py-3 bg-[#060914] border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="text-slate-400">Active Pipeline:</span>
                <span className="text-white font-bold">{currentScenarioData.name}</span>
                <span className="text-slate-700">•</span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-800 text-[10px] text-cyan-300 font-bold">
                  {currentScenarioData.tag}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">Software Health Score:</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-950 border border-emerald-600/50 text-emerald-300 font-bold">
                    {currentScenarioData.healthScore} / 100 ({currentScenarioData.grade})
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <span className="text-slate-400">Gate:</span>
                  <span className="text-cyan-300 font-bold">{currentScenarioData.alertBadge}</span>
                </div>
              </div>
            </div>

            {/* Interactive Node Path Bar */}
            <div className="p-6 sm:p-8 space-y-6">
              
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-slate-400 uppercase font-bold tracking-wider flex items-center justify-between">
                  <span>Click any hop in the multi-tier graph to inspect live mathematical vectors:</span>
                  <span className="text-cyan-400 hidden sm:inline">Hop {selectedHop + 1} of 5 Active</span>
                </div>

                {/* 5-Hop Step Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {currentScenarioData.hops.map((hop, idx) => {
                    const isSelected = selectedHop === idx;
                    const isGapNode = hop.status === 'UNVERIFIED_GAP' || hop.status === 'MISSING_TEST';
                    return (
                      <button
                        key={hop.id}
                        onClick={() => setSelectedHop(idx)}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                          isSelected 
                            ? isGapNode
                              ? 'bg-rose-950/80 border-rose-400 shadow-[0_0_25px_rgba(244,63,94,0.4)]'
                              : 'bg-cyan-950/80 border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.4)]'
                            : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                          <span className={isSelected ? (isGapNode ? 'text-rose-300 font-bold' : 'text-cyan-300 font-bold') : 'text-slate-500'}>
                            STAGE {hop.step}
                          </span>
                          <span className={`px-1.5 py-0.2 rounded font-bold ${
                            isSelected 
                              ? isGapNode ? 'bg-rose-900 text-rose-200' : 'bg-cyan-900 text-cyan-200'
                              : 'bg-slate-900 text-slate-500'
                          }`}>
                            {hop.id}
                          </span>
                        </div>
                        <div className="text-xs font-mono font-bold text-white truncate">
                          {hop.artifactId}
                        </div>
                        <div className="text-[11px] text-slate-400 font-sans truncate mt-0.5">
                          {hop.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Hop Deep-Dive Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeScenario}-${activeHop.artifactId}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-6 sm:p-8 rounded-3xl bg-[#070A17] border border-cyan-500/30 space-y-6 shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-96 h-40 bg-cyan-500/10 blur-3xl pointer-events-none" />

                  {/* Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800">
                          {activeHop.layer}
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className="text-xs font-mono text-slate-400">STAGE {activeHop.step} TRACE PROVENANCE</span>
                      </div>
                      <h3 className="text-2xl font-black text-white font-mono flex items-center gap-2">
                        <span>{activeHop.artifactId}</span>
                        <span className="text-slate-600 font-light">/</span>
                        <span className="text-slate-200 font-sans font-bold text-lg">{activeHop.title}</span>
                      </h3>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setShowJsonInspector(!showJsonInspector)}
                        className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{showJsonInspector ? 'Hide JSON Contract' : 'Inspect JSON Contract'}</span>
                      </button>

                      <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${activeHop.statusColor}`}>
                        {activeHop.status}
                      </span>
                    </div>
                  </div>

                  {/* Raw Specification Text Box */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/90 border border-slate-800/80 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase text-slate-400 font-bold flex items-center justify-between">
                      <span>Canonical Specification Text:</span>
                      <span className="text-slate-500 font-normal">Deterministic Extraction Hash Verified</span>
                    </div>
                    <div className="text-sm text-slate-200 font-sans leading-relaxed font-normal">
                      "{activeHop.text}"
                    </div>
                  </div>

                  {/* Mathematical Similarity & Vector Scores */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-xs">
                    <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                      <div className="text-[10px] text-slate-500 uppercase font-bold">Contract Edge Target</div>
                      <div className="text-cyan-300 font-bold flex items-center gap-1.5">
                        <span>{activeHop.relation}</span>
                        <ArrowRight className="w-3 h-3 text-cyan-400" />
                        <span>{activeHop.targetId}</span>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                      <div className="text-[10px] text-slate-500 uppercase font-bold">Dense Cosine Similarity</div>
                      <div className="text-emerald-400 font-bold">{activeHop.scores.sem} (all-mpnet-base)</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                      <div className="text-[10px] text-slate-500 uppercase font-bold">Lexical Token Overlap</div>
                      <div className="text-sky-400 font-bold">{activeHop.scores.lex} Exact Match</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900/80 border border-cyan-800/50 space-y-1 bg-cyan-950/20">
                      <div className="text-[10px] text-cyan-400 uppercase font-bold">Hybrid Decision Score</div>
                      <div className="text-cyan-300 font-black text-sm">{activeHop.scores.hyb} CONFIDENCE</div>
                    </div>
                  </div>

                  {/* JSON Contract Inspector Drawer */}
                  {showJsonInspector && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-4 rounded-2xl bg-[#04060E] border border-cyan-500/40 font-mono text-xs text-cyan-300 space-y-2"
                    >
                      <div className="text-[10px] text-slate-400 uppercase font-bold">Canonical JSON Artifact Representation:</div>
                      <pre className="overflow-x-auto text-[11px] text-slate-300 leading-normal p-2 rounded bg-black/40">
{JSON.stringify({
  artifact_id: activeHop.artifactId,
  layer: activeHop.layer,
  relation_contract: activeHop.relation,
  target_ref: activeHop.targetId,
  scoring: activeHop.scores,
  metadata: activeHop.meta,
  deterministic_gate: "PASS"
}, null, 2)}
                      </pre>
                    </motion.div>
                  )}

                  {/* Provenance Narrative Footer */}
                  <div className="flex items-center gap-3 text-xs text-slate-300 font-mono bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Provenance Grounding: {activeHop.evidence}</span>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>
          </div>
        </section>

        {/* ── BENTO GRID: 5 SIGNATURE PRODUCT CAPABILITIES ─────────────────── */}
        <section id="capabilities" className="py-20 scroll-mt-24">
          
          <div className="text-center mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-widest">
              <Zap className="w-3.5 h-3.5 text-cyan-400" /> ENTERPRISE PRODUCT SUITE
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Architectural Intelligence Modules
            </h2>
            <p className="text-slate-400 text-base max-w-2xl mx-auto">
              Engineered to replace fragmented tracking tools with an integrated, mathematical truth layer.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Bento 1: Ask ReqVision™ (Wide - Col Span 2) */}
            <div className="lg:col-span-2 p-8 rounded-3xl bg-[#090D1E]/95 border border-white/[0.1] flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden group hover:border-cyan-500/40 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-cyan-400 px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-800">
                    MODULE 01 • NATURAL LANGUAGE SEARCH
                  </span>
                  <MessageSquare className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">Ask ReqVision™</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-sans max-w-xl">
                  Query your living software topology in plain English. Instant answers backed by canonical evidence hops, supporting artifacts, and strict zero-hallucination contracts.
                </p>
              </div>

              {/* Interactive Query Simulator Box */}
              <div className="p-5 rounded-2xl bg-[#060814] border border-cyan-500/30 space-y-3 font-mono text-xs">
                <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                  <span>Suggested inquiries (Click to test):</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {askQueries.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setAskSampleIndex(idx)}
                      className={`px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer text-left ${
                        askSampleIndex === idx
                          ? 'bg-cyan-950 border-cyan-400 text-cyan-200'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="text-slate-500 mr-1.5">[{item.badge}]</span>
                      <span>{item.q}</span>
                    </button>
                  ))}
                </div>

                {/* Synthesized Answer Output */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 text-slate-200 font-sans">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-400 uppercase font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Deterministic Graph Synthesis</span>
                  </div>
                  <p className="text-xs leading-relaxed font-medium text-white">
                    {currentAsk.a}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80 font-mono text-[10px]">
                    <span className="text-slate-400">Canonical Hops:</span>
                    {currentAsk.hops.map((hop, hIdx) => (
                      <span key={hIdx} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                        {hop}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bento 2: DualPerspective OS™ (Col Span 1) */}
            <div className="p-8 rounded-3xl bg-[#090D1E]/95 border border-white/[0.1] flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden group hover:border-indigo-500/40 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-indigo-400 px-2.5 py-0.5 rounded-full bg-indigo-950 border border-indigo-800">
                    MODULE 02 • PERSPECTIVE ENGINE
                  </span>
                  <Briefcase className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-2xl font-black text-white">DualPerspective OS™</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                  One shared truth for C-suite leaders and lead architects. Instant interactive toggle between Business and Engineering views.
                </p>
              </div>

              {/* Live Toggle Simulator */}
              <div className="space-y-3">
                <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800">
                  <button
                    onClick={() => setViewModePreview('business')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      viewModePreview === 'business' 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Business View
                  </button>
                  <button
                    onClick={() => setViewModePreview('engineering')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      viewModePreview === 'engineering' 
                        ? 'bg-cyan-600 text-white shadow-md' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Engineering View
                  </button>
                </div>

                {/* Perspective Preview Card */}
                <div className="p-4 rounded-xl bg-[#060814] border border-slate-800 space-y-2 text-xs font-mono">
                  {viewModePreview === 'business' ? (
                    <div className="space-y-1.5 font-sans">
                      <div className="text-emerald-400 font-bold flex items-center gap-1.5 text-xs">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Executive Traceability Sign-Off</span>
                      </div>
                      <p className="text-slate-300 text-xs leading-relaxed">
                        Catalog circulation rules are actively implemented in sprint capabilities and verified across 1,240 CI test executions.
                      </p>
                      <span className="inline-block text-[10px] font-mono text-slate-500">Risk Assessment: Low Risk (Safe For Audit)</span>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-cyan-400 font-bold">
                        <span>REQ-101 ➔ CAP-201</span>
                        <span className="text-emerald-400">CONFIRMED</span>
                      </div>
                      <div className="text-slate-400 text-[11px]">
                        CONTRACT: IMPLEMENTED_BY
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-slate-300 pt-1 border-t border-slate-800">
                        <span>SEM: 88%</span>
                        <span>LEX: 79%</span>
                        <span className="text-cyan-300 font-bold">HYB: 90%</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bento 3: Silent Gap Radar™ (Col Span 1) */}
            <div className="p-8 rounded-3xl bg-[#090D1E]/95 border border-white/[0.1] flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-amber-400 px-2.5 py-0.5 rounded-full bg-amber-950 border border-amber-800">
                    MODULE 03 • BLINDSPOT RADAR
                  </span>
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-2xl font-black text-white">Silent Gap Radar™</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                  Flags requirements that exist in code but lack behavioral automated tests, preventing unverified software releases before deployment.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/40 space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between text-amber-300 font-bold">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                    US-313 Gap Intercept
                  </span>
                  <span className="text-[10px] bg-amber-950 px-1.5 py-0.5 rounded border border-amber-800">UNVERIFIED STORY</span>
                </div>
                <p className="text-slate-300 font-sans text-xs">
                  Configuration search exists in capabilities, but zero test procedures verify this in CI/CD suites.
                </p>
              </div>
            </div>

            {/* Bento 4: Deterministic Blast Radius Engine™ (Wide - Col Span 2) */}
            <div className="lg:col-span-2 p-8 rounded-3xl bg-[#090D1E]/95 border border-white/[0.1] flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden group hover:border-cyan-500/40 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-cyan-400 px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-800">
                    MODULE 04 • CHANGE IMPACT AUDIT
                  </span>
                  <Target className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">Blast Radius Engine™</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-sans max-w-xl">
                  When a Change Request (CR) or architecture refactor is submitted, calculates exact direct modifications (AFFECTS) and downstream blast radius propagation with mathematical precision.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#060814] border border-slate-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-bold">CR-502 (Cluster Auto-Scaling 2,000 Nodes)</span>
                  <span className="text-cyan-400 font-bold">Blast Radius: Confined</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Direct Modification</div>
                    <div className="text-white font-bold">REQ-004</div>
                    <div className="text-[10px] text-slate-400">Scale Parameters</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Derived Capability</div>
                    <div className="text-sky-400 font-bold">CAP-202</div>
                    <div className="text-[10px] text-slate-400">Lock Manager</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Target Test Suite</div>
                    <div className="text-emerald-400 font-bold">TC-402</div>
                    <div className="text-[10px] text-slate-400">Load Concurrency Test</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ── INTERACTIVE ROI & COMPLIANCE VALUE ESTIMATOR ───────────────────── */}
        <section id="roi-engine" className="py-16 scroll-mt-24">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#080C1E]/90 border border-white/[0.1] shadow-2xl space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950 border border-indigo-800 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider">
                  <Scale className="w-3.5 h-3.5" /> ROI & EFFICIENCY MODELER
                </div>
                <h3 className="text-3xl font-black text-white">
                  Estimate Your Engineering Time & Compliance Savings
                </h3>
                <p className="text-slate-400 text-sm max-w-xl">
                  Adjust your active specifications and engineering headcount to calculate immediate annual audit and QA efficiency dividends.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 text-right space-y-0.5">
                <div className="text-xs font-mono text-cyan-300 uppercase font-bold">Projected Annual Savings</div>
                <div className="text-3xl sm:text-4xl font-black text-white font-mono">${calculatedDollarSavings}</div>
                <div className="text-[11px] text-slate-400 font-sans">Based on $125/hr blended engineering rate</div>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-800">
              
              {/* Slider 1 */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300 font-bold">Active System Requirements & Specifications:</span>
                  <span className="text-cyan-400 font-black text-sm">{reqCount} Requirements</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="2000"
                  step="25"
                  value={reqCount}
                  onChange={(e) => setReqCount(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>50 (Startup)</span>
                  <span>1,000 (Mid-Market)</span>
                  <span>2,000+ (Enterprise)</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300 font-bold">Software Engineers & QA Architects:</span>
                  <span className="text-indigo-400 font-black text-sm">{teamSize} Engineers</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="150"
                  step="5"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full accent-indigo-400 cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>5 Engineers</span>
                  <span>75 Engineers</span>
                  <span>150+ Engineers</span>
                </div>
              </div>

            </div>

            {/* Calculated Output Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono uppercase text-slate-400">Manual Audit Prep Saved</div>
                <div className="text-2xl font-black text-white font-mono">{calculatedHoursSaved} Hours</div>
                <div className="text-[11px] text-slate-400">Replaces manual Excel spreadsheet cross-checks</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/80 border border-amber-500/30 space-y-1 bg-amber-950/20">
                <div className="text-[10px] font-mono uppercase text-amber-400">Silent QA Gaps Prevented</div>
                <div className="text-2xl font-black text-amber-300 font-mono">~{calculatedGapsCaught} Gaps</div>
                <div className="text-[11px] text-slate-400">Intercepted before reaching production staging</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/80 border border-emerald-500/30 space-y-1 bg-emerald-950/20">
                <div className="text-[10px] font-mono uppercase text-emerald-400">Audit Sign-Off Speedup</div>
                <div className="text-2xl font-black text-emerald-300 font-mono">14x Faster</div>
                <div className="text-[11px] text-slate-400">Single-click 43-page compliance dossier export</div>
              </div>
            </div>

          </div>
        </section>

        {/* ── WORKBENCH INGESTION SECTION ───────────────────────────────────── */}
        <section className="pt-8 pb-24 scroll-mt-24" ref={demoRef}>
          <div className="text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold tracking-widest uppercase shadow-sm">
              <Zap className="w-3.5 h-3.5 text-amber-400" /> LIVE INGESTION WORKBENCH
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Execute Full Multi-Tier Traceability Audit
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
        </section>

        {/* ── THE CONTRAST: LEGACY CHAOS VS REQVISION AI ────────────────────── */}
        <section className="py-20 max-w-5xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              The Traceability Reality
            </h2>
            <p className="text-slate-400 text-base max-w-xl mx-auto">
              How modern engineering organizations replace weeks of manual spreadsheet wrangling with deterministic intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left Column: Broken Legacy */}
            <div className="p-8 rounded-3xl bg-slate-950/80 border border-rose-950/60 space-y-6 relative overflow-hidden">
              <div className="flex items-center gap-3 border-b border-slate-900 pb-4">
                <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
                <div>
                  <h4 className="text-lg font-black text-white">The Legacy Manual Stack</h4>
                  <p className="text-xs text-rose-400/80 font-mono">Manual RTMs, JIRA Checklists & Spreadsheets</p>
                </div>
              </div>

              <div className="space-y-4 font-sans text-xs sm:text-sm text-slate-400">
                <div className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold text-base mt-[-2px]">✕</span>
                  <span><strong>Static Excel RTMs:</strong> Outdated the moment they are saved. Requires full manual review on every sprint ticket.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold text-base mt-[-2px]">✕</span>
                  <span><strong>Silent Test Gaps:</strong> Features get merged and user stories closed without automated verification verifying original constraints.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold text-base mt-[-2px]">✕</span>
                  <span><strong>Change Request Blindness:</strong> A 2-line config change causes unexpected downstream regressions in unrelated subsystems.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold text-base mt-[-2px]">✕</span>
                  <span><strong>Audit Panic:</strong> Teams waste 4 to 6 weeks before ISO 26262, DO-178C, or SOC2 audits manually reconstructing evidence.</span>
                </div>
              </div>
            </div>

            {/* Right Column: ReqVision AI */}
            <div className="p-8 rounded-3xl bg-[#090D1E]/95 border border-cyan-500/40 space-y-6 relative overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.15)]">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <CheckCircle2 className="w-6 h-6 text-cyan-400 shrink-0" />
                <div>
                  <h4 className="text-lg font-black text-white">ReqVision Software Intelligence</h4>
                  <p className="text-xs text-cyan-400 font-mono">Autonomous 6-Tier Mathematical Topology</p>
                </div>
              </div>

              <div className="space-y-4 font-sans text-xs sm:text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <span className="text-cyan-400 font-bold text-base mt-[-2px]">✓</span>
                  <span><strong>Living Canonical Graph:</strong> Continuously reconstructs the full multi-tier topology in under 400ms.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cyan-400 font-bold text-base mt-[-2px]">✓</span>
                  <span><strong>Autonomous Gap Surveillance:</strong> Proactively surfaces unverified user stories before they reach staging or production.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cyan-400 font-bold text-base mt-[-2px]">✓</span>
                  <span><strong>Deterministic Blast Radius:</strong> Maps direct AFFECTS constraints and downstream propagation with zero AI hallucination.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cyan-400 font-bold text-base mt-[-2px]">✓</span>
                  <span><strong>Single-Click Compliance Dossier:</strong> Instant 43-page executive audit report export with 100% mathematical parity.</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ── FREQUENTLY ASKED QUESTIONS ────────────────────────────────────── */}
        <section className="py-20 max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" /> ARCHITECTURAL INQUIRIES
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Precision gates, accuracy benchmarks, security, and on-premise execution details.
            </p>
          </div>

          <div className="space-y-4">
            {enterpriseFaqs.map((faq, idx) => {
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
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold block">{faq.tag}</span>
                      <span className="font-bold text-white text-sm sm:text-base">{faq.q}</span>
                    </div>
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
                Audit Your Software Architecture Now.
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Experience autonomous multi-tier requirements traceability, behavioral test verification, and change impact blast radius modeling in seconds.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <button
                onClick={scrollToDemo}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl font-mono text-sm font-bold shadow-[0_0_35px_rgba(6,182,212,0.4)] transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Launch Ingestion Workbench</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/dashboard"
                className="px-8 py-4 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white rounded-2xl font-mono text-sm font-bold transition-all backdrop-blur-xl"
              >
                View Live Dashboard
              </Link>
            </div>
          </div>
        </section>

      </div>

      {/* Enterprise SaaS Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800/80">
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
