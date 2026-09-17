import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BrainCircuit, Sparkles, ArrowRight, Eye, Layers, Network, 
  AlertTriangle, GitPullRequest, MessageSquare, FileText, CheckCircle2, 
  HelpCircle, Code, LayoutDashboard, Database, Search, Zap, Check, 
  ChevronRight, UploadCloud, ShieldCheck, Compass, Cpu, Server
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
  const [activeTab, setActiveTab] = useState('graph');
  const [openFaq, setOpenFaq] = useState(null);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Real core features of the ReqVision AI platform
  const features = [
    {
      id: 'graph',
      title: 'Interactive Knowledge Graph',
      tag: 'VISUAL EXPLORER',
      icon: Network,
      color: 'from-cyan-500 to-blue-600',
      textColor: 'text-cyan-400',
      borderColor: 'border-cyan-500/40',
      glowColor: 'bg-cyan-500/10',
      headline: 'See How Every Requirement Connects End-to-End',
      description: 'Move beyond static spreadsheets. ReqVision transforms your disconnected documents into a dynamic, multi-tier graph where business goals, software specifications, capabilities, user stories, and test cases link together clearly.',
      highlights: [
        'Explore multi-tier relationships with interactive drag and zoom',
        'Filter by document layer or relationship status with one click',
        'Inspect the exact text and evidence connecting any two nodes'
      ],
      previewBadge: 'Living Topology'
    },
    {
      id: 'radar',
      title: 'Silent Gap Radar',
      tag: 'TEST INTELLIGENCE',
      icon: AlertTriangle,
      color: 'from-amber-500 to-rose-600',
      textColor: 'text-amber-400',
      borderColor: 'border-amber-500/40',
      glowColor: 'bg-amber-500/10',
      headline: 'Spot Untested Requirements Before You Ship',
      description: 'Never let a critical requirement slip into production without verification. The Risk Radar automatically surfaces user stories and capabilities that have no mapped test cases, alerting you to blind spots early in the development cycle.',
      highlights: [
        'Instantly flags unverified stories and missing test procedures',
        'Distinguishes verified implementations from untested code',
        'Prioritizes risk areas so QA teams know exactly what to test first'
      ],
      previewBadge: 'Gap Prevention'
    },
    {
      id: 'impact',
      title: 'Change Impact Analysis',
      tag: 'BLAST RADIUS',
      icon: GitPullRequest,
      color: 'from-purple-500 to-indigo-600',
      textColor: 'text-purple-400',
      borderColor: 'border-purple-500/40',
      glowColor: 'bg-purple-500/10',
      headline: 'Know Exactly What Breaks When Specifications Change',
      description: 'When a new Change Request is proposed, ReqVision analyzes direct modifications and traces their downstream impact through requirements, capabilities, and tests, showing you the full blast radius before making a single code commit.',
      highlights: [
        'Maps direct impacts and downstream cascading dependencies',
        'Shows which automated tests need to be updated or re-run',
        'Eliminates unexpected regressions caused by specification shifts'
      ],
      previewBadge: 'Blast Radius'
    },
    {
      id: 'ask',
      title: 'Ask ReqVision',
      tag: 'NATURAL LANGUAGE',
      icon: MessageSquare,
      color: 'from-sky-500 to-teal-600',
      textColor: 'text-sky-400',
      borderColor: 'border-sky-500/40',
      glowColor: 'bg-sky-500/10',
      headline: 'Query Your Entire Architecture in Plain English',
      description: 'Ask questions about your software architecture directly. Ask ReqVision synthesizes answers backed by canonical document evidence, showing you the exact relationship hops and reasoning behind every answer without hallucination.',
      highlights: [
        'Ask about requirement coverage, test gaps, and change impacts',
        'Step-by-step evidence hops showing why connections exist',
        'Direct deep links to inspect the underlying source artifacts'
      ],
      previewBadge: 'Smart Assistant'
    },
    {
      id: 'matrix',
      title: 'Traceability Matrix & Dossier',
      tag: 'COMPLIANCE & AUDIT',
      icon: FileText,
      color: 'from-emerald-500 to-cyan-600',
      textColor: 'text-emerald-400',
      borderColor: 'border-emerald-500/40',
      glowColor: 'bg-emerald-500/10',
      headline: 'Full Traceability Matrix and Instant Audit Reports',
      description: 'Review full-spectrum traceability in an interactive grid view. Filter by matched, partial, or unmapped links, compare confidence scores, and export complete audit-ready reports whenever you need them.',
      highlights: [
        'Unified grid view across all requirements, stories, and tests',
        'Quick filters for matched, partial, and unmapped artifacts',
        'Export comprehensive audit dossiers with a single click'
      ],
      previewBadge: 'Audit Ready'
    }
  ];

  const activeFeature = features.find(f => f.id === activeTab) || features[0];

  // How It Works Steps
  const workflowSteps = [
    {
      step: '01',
      title: 'Upload Your Documents',
      desc: 'Drop in your Business Requirements, System Specifications, User Stories, Test Plans, or Change Requests. ReqVision supports Word (.docx), PDF, and text formats.',
      icon: UploadCloud,
      color: 'text-cyan-400',
      border: 'border-cyan-500/30'
    },
    {
      step: '02',
      title: 'Autonomous AI Mapping',
      desc: 'The intelligent matching engine reads and extracts artifacts across all documents, discovering semantic intent and cross-document relationships automatically.',
      icon: BrainCircuit,
      color: 'text-indigo-400',
      border: 'border-indigo-500/30'
    },
    {
      step: '03',
      title: 'Explore, Verify & Export',
      desc: 'Navigate the interactive graph, inspect untested gaps on the risk radar, simulate change impacts, and export comprehensive audit documentation with ease.',
      icon: Sparkles,
      color: 'text-emerald-400',
      border: 'border-emerald-500/30'
    }
  ];

  // Clear, real FAQs
  const faqs = [
    {
      q: 'What types of documents can I analyze with ReqVision AI?',
      a: 'You can upload standard Microsoft Word documents (.docx), PDFs, Markdown, and text files. ReqVision AI automatically classifies Business Requirements (BRD), System Specifications (SRS), Functional Requirements (FRD), Agile User Stories, Automated Test Specifications, and Change Requests.'
    },
    {
      q: 'How does ReqVision find connections between different documents?',
      a: 'ReqVision uses a hybrid intelligence engine that blends dense semantic AI with exact lexical matching. It understands natural language variations (like different phrasing for the same feature) while ensuring that technical terms and constraints align precisely.'
    },
    {
      q: 'What is the Silent Gap Radar and how does it help QA teams?',
      a: 'The Silent Gap Radar scans your requirements and user stories to find any items that lack corresponding test cases. This alerts your QA and engineering leads before a feature goes to production, so you can write the missing tests ahead of time.'
    },
    {
      q: 'How does Change Impact Analysis work?',
      a: 'When you upload a Change Request, ReqVision identifies which specifications are directly modified and traces how that change ripples into downstream capabilities, user workflows, and automated tests. This gives you a clear picture of the blast radius before code changes begin.'
    },
    {
      q: 'Does ReqVision invent or hallucinate relationships?',
      a: 'No. When evidence between two artifacts is insufficient or conflicting, ReqVision deliberately marks them as unmapped or partial. It only creates confirmed relationships when there is strong, verifiable semantic and structural evidence.'
    },
    {
      q: 'Can I export the traceability results for audits?',
      a: 'Yes. You can review the full traceability matrix inside the dashboard and export comprehensive, beautifully formatted audit dossiers containing all relationships, coverage indicators, and gap analyses.'
    }
  ];

  return (
    <div className="relative min-h-screen bg-transparent overflow-hidden font-sans text-slate-100 selection:bg-cyan-500/30 selection:text-white">
      <ParticleVortex />

      {/* ── TOP NAVIGATION ─────────────────────────────────────────────────── */}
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
                <span className="px-2 py-0.5 rounded-full bg-cyan-950/90 border border-cyan-500/40 text-[10px] font-mono font-bold text-cyan-300">AI Platform</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Software Traceability Intelligence</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-xs font-mono font-bold text-slate-300">
            <a href="#features" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-cyan-400" /> Features
            </a>
            <a href="#how-it-works" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-sky-400" /> How It Works
            </a>
            <a href="#workbench" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <UploadCloud className="w-3.5 h-3.5 text-indigo-400" /> Ingestion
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
            </a>

            <button 
              onClick={scrollToDemo} 
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-xl text-xs font-mono font-bold shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] transition-all cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
              <span>Get Started</span>
            </button>
          </div>

        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── HERO SECTION ──────────────────────────────────────────────────── */}
        <section className="pt-20 pb-16 lg:pt-28 lg:pb-24 flex flex-col justify-center items-center text-center max-w-5xl mx-auto relative">
          
          {/* Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />

          {/* Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-950/90 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold tracking-wider uppercase mb-8 shadow-[0_0_25px_rgba(6,182,212,0.25)] backdrop-blur-2xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span>NEXT-GENERATION SOFTWARE TRACEABILITY</span>
          </motion.div>
          
          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-5xl sm:text-7xl lg:text-[84px] font-black tracking-[-0.04em] text-white leading-[1.04]"
          >
            Turn Software Specs Into a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 drop-shadow-[0_0_50px_rgba(6,182,212,0.4)]">
              Living Knowledge Graph.
            </span>
          </motion.h1>
          
          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-7 text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-normal font-sans"
          >
            Upload your requirements, user stories, test specifications, and change requests. ReqVision AI automatically discovers cross-document links, pinpoints untested blind spots, and visualizes change impacts in an interactive graph.
          </motion.p>

          {/* Hero CTAs */}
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
              <span>Upload Your Documents</span>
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

          {/* Core Feature Badges */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-12 flex flex-wrap justify-center items-center gap-3 sm:gap-4 text-xs font-mono text-slate-300"
          >
            {[
              { label: 'Multi-Document Ingestion', icon: UploadCloud },
              { label: 'AI Relationship Mapping', icon: BrainCircuit },
              { label: 'Interactive 3D Graph', icon: Network },
              { label: 'Silent Test Gap Radar', icon: AlertTriangle },
              { label: 'Change Blast Radius', icon: GitPullRequest },
              { label: 'One-Click Audit Dossier', icon: FileText }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-950/70 border border-white/[0.08] backdrop-blur-md shadow-sm hover:border-cyan-500/40 transition-colors"
              >
                <item.icon className="w-3.5 h-3.5 text-cyan-400" />
                <span>{item.label}</span>
              </div>
            ))}
          </motion.div>

        </section>

        {/* ── INTERACTIVE FEATURE SPOTLIGHT ─────────────────────────────────── */}
        <section id="features" className="py-16 scroll-mt-24">
          
          <div className="text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-widest">
              <Zap className="w-3.5 h-3.5 text-cyan-400" /> PLATFORM CAPABILITIES
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Everything You Need for Software Traceability
            </h2>
            <p className="text-slate-400 text-base max-w-2xl mx-auto">
              Click through the modules below to see how ReqVision AI brings clarity to complex software specifications.
            </p>
          </div>

          {/* Interactive Feature Tabs */}
          <div className="rounded-3xl border border-white/[0.1] bg-[#090D1E]/95 backdrop-blur-2xl shadow-2xl p-6 sm:p-8 space-y-8">
            
            {/* Tab Pill Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-800 pb-6">
              {features.map((feat) => {
                const isActive = feat.id === activeTab;
                const IconComponent = feat.icon;
                return (
                  <button
                    key={feat.id}
                    onClick={() => setActiveTab(feat.id)}
                    className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                      isActive 
                        ? 'bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)]' 
                        : 'bg-slate-950/70 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{feat.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Tab Content Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                {/* Left: Description & Highlights */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className={`text-[10px] font-mono uppercase font-bold px-2.5 py-1 rounded-full border ${activeFeature.borderColor} ${activeFeature.textColor} bg-black/40`}>
                      {activeFeature.tag}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                      {activeFeature.headline}
                    </h3>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                      {activeFeature.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {activeFeature.highlights.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${activeFeature.textColor}`} />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      to="/dashboard"
                      className="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <span>Explore this in the Dashboard</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right: Visual Feature Card Mockup */}
                <div className={`p-6 sm:p-8 rounded-3xl border ${activeFeature.borderColor} ${activeFeature.glowColor} bg-[#060814]/90 space-y-5 shadow-inner relative overflow-hidden`}>
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                        <activeFeature.icon className={`w-5 h-5 ${activeFeature.textColor}`} />
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">{activeFeature.title}</div>
                        <div className="text-[10px] font-mono text-slate-400">ReqVision Core Module</div>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border ${activeFeature.borderColor} ${activeFeature.textColor} bg-black/50`}>
                      {activeFeature.previewBadge}
                    </span>
                  </div>

                  {/* Dynamic Preview Graphic per feature */}
                  {activeFeature.id === 'graph' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                          <span className="text-white font-bold">Business Requirement</span>
                        </div>
                        <span className="text-cyan-400">➔ Specified By</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between ml-4">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                          <span className="text-white font-bold">System Specification</span>
                        </div>
                        <span className="text-indigo-400">➔ Implemented By</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between ml-8">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                          <span className="text-white font-bold">Automated Test Case</span>
                        </div>
                        <span className="text-emerald-400">✓ Fully Verified</span>
                      </div>
                    </div>
                  )}

                  {activeFeature.id === 'radar' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 space-y-2">
                        <div className="flex items-center justify-between text-rose-300 font-bold">
                          <span className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping"></span>
                            Unverified User Story Alert
                          </span>
                          <span className="text-[10px] bg-rose-900/60 px-2 py-0.5 rounded text-rose-200">NEEDS TEST</span>
                        </div>
                        <p className="text-slate-300 font-sans text-xs">
                          Requirement exists in specifications and capability code, but has zero mapped automated tests.
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-slate-400">
                        <span>Status: Flagged for QA Review</span>
                        <span className="text-amber-400 font-bold">Action Recommended</span>
                      </div>
                    </div>
                  )}

                  {activeFeature.id === 'impact' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                        <span className="text-purple-300 font-bold">Change Request Ingested</span>
                        <span className="text-slate-400">Specification Update</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-500/40 space-y-1">
                        <div className="text-purple-300 font-bold">Direct Modification (AFFECTS)</div>
                        <div className="text-slate-300 text-xs font-sans">Identifies the exact requirement constraints altered.</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                        <div className="text-cyan-300 font-bold">Downstream Tests to Re-run</div>
                        <div className="text-slate-300 text-xs font-sans">Directs QA to the exact automated suites requiring validation.</div>
                      </div>
                    </div>
                  )}

                  {activeFeature.id === 'ask' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 flex items-center gap-2">
                        <Search className="w-3.5 h-3.5 text-sky-400" />
                        <span>"Why is this requirement flagged as unverified?"</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-sky-950/30 border border-sky-500/40 space-y-2">
                        <div className="text-sky-300 font-bold flex items-center gap-2">
                          <Sparkles className="w-3 h-3" />
                          <span>ReqVision Answer:</span>
                        </div>
                        <p className="text-slate-200 text-xs font-sans leading-relaxed">
                          The requirement is specified in SRS and implemented in capability services, but no corresponding test procedure was found in the uploaded test suites.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeFeature.id === 'matrix' && (
                    <div className="space-y-2 font-mono text-xs">
                      <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-400 uppercase font-bold p-2 bg-slate-950 rounded-lg">
                        <span>Source Req</span>
                        <span>Mapped Target</span>
                        <span>Status</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 items-center">
                        <span className="text-white font-bold">Catalog Search</span>
                        <span className="text-cyan-300">Checkout Service</span>
                        <span className="text-emerald-400 font-bold">MATCHED</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 items-center">
                        <span className="text-white font-bold">Token Expiry</span>
                        <span className="text-indigo-300">Auth Test Suite</span>
                        <span className="text-emerald-400 font-bold">VERIFIED</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 items-center">
                        <span className="text-white font-bold">Snapshot Diff</span>
                        <span className="text-slate-500">—</span>
                        <span className="text-amber-400 font-bold">UNMAPPED</span>
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            </AnimatePresence>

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
              From raw specification documents to a living, verifiable architecture in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workflowSteps.map((step, idx) => (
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
        <section id="workbench" className="pt-8 pb-24 scroll-mt-24" ref={demoRef}>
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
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
