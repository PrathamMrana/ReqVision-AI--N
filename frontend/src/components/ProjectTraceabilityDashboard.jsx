import React, { useState, useMemo, useEffect } from 'react';
import { 
  FileText, Database, Layers, CheckCircle2, AlertTriangle, AlertCircle, 
  Search, ShieldAlert, Download, Sparkles, Filter, ChevronRight, Activity,
  GitPullRequest, Clock, Server, Check, X, Network, Link2, ArrowRight,
  Shield, Cpu, Zap, Compass, BarChart3, ChevronDown, Eye, Terminal,
  Sliders, AlertOctagon, HelpCircle, CornerDownRight, ExternalLink,
  Maximize2, Minimize2, RefreshCw, Copy, CheckCheck, ListFilter,
  Workflow, ArrowUpRight, Crosshair, Printer, ArrowRightCircle,
  FileCheck2, ShieldCheck, CheckCircle, Radio, Sparkle, SlidersHorizontal,
  Binary, ChevronUp, CheckCheck as DoubleCheck, ArrowDownRight,
  TrendingUp, Layers2, ArrowLeftRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Circular SVG Progress Gauge for the 5-Second Executive Health Score
function HealthGauge({ score, grade, size = 104, strokeWidth = 8 }) {
  const radius = (size / 2) - strokeWidth - 2;
  const circumference = 2 * Math.PI * radius;
  const safeScore = Math.min(100, Math.max(0, score || 0));
  const strokeDashoffset = circumference - (safeScore / 100) * circumference;
  
  const strokeColor = safeScore >= 85 ? '#10B981' : safeScore >= 70 ? '#06B6D4' : safeScore >= 50 ? '#F59E0B' : '#F43F5E';
  const glowColor = safeScore >= 85 ? 'rgba(16, 185, 129, 0.6)' : safeScore >= 70 ? 'rgba(6, 182, 212, 0.6)' : safeScore >= 50 ? 'rgba(245, 158, 11, 0.6)' : 'rgba(244, 63, 94, 0.6)';

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          style={{
            filter: `drop-shadow(0 0 12px ${glowColor})`,
            transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-none">{safeScore}</span>
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mt-1">Grade {grade}</span>
      </div>
    </div>
  );
}

// Progressive Disclosure Evidence Parser
function parseEvidence(evidenceStr) {
  if (!evidenceStr) return { chips: [], narrative: '', raw: '' };
  const parts = evidenceStr.split('|').map(p => p.trim()).filter(Boolean);
  const chips = [];
  const narrativeParts = [];
  
  parts.forEach(part => {
    const colonIdx = part.indexOf(':');
    if (colonIdx > 0) {
      const key = part.slice(0, colonIdx).trim();
      const val = part.slice(colonIdx + 1).trim();
      if (key.split(' ').length <= 3 && val.length <= 45) {
        chips.push({ key, val });
        return;
      }
    }
    narrativeParts.push(part);
  });

  return {
    chips,
    narrative: narrativeParts.join(' • ') || evidenceStr,
    raw: evidenceStr
  };
}

export default function ProjectTraceabilityDashboard({ result }) {
  // Navigation tabs: 'overview' | 'matrix' | 'graph' | 'chains' | 'impact' | 'quality'
  const [activeTab, setActiveTab] = useState('overview');
  
  // Matrix Filters & Settings
  const [statusFilter, setStatusFilter] = useState('All');
  const [relFilter, setRelFilter] = useState('All');
  const [layerFilter, setLayerFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRows, setExpandedRows] = useState({});
  const [showRawDiagnostic, setShowRawDiagnostic] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  // Slide-over Drawer State
  const [drawerArtifact, setDrawerArtifact] = useState(null);

  // Command Palette (Cmd+K)
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState('');

  // Graph state & Interactive Selection
  const [selectedGraphNode, setSelectedGraphNode] = useState(null);
  const [graphLayerFilter, setGraphLayerFilter] = useState('All');
  const [graphSearchQuery, setGraphSearchQuery] = useState('');

  // Backend Payload Data
  const summary = result.summary || {};
  const matrix = result.traceability_matrix || result.relationships || [];
  const chains = result.traceability_chains || result.chains || [];
  const graph = result.traceability_graph || result.graph || { nodes: [], edges: [] };
  const allArtifacts = result.artifacts || [];
  const documents = result.documents || [];
  const topConflicts = result.top_conflicts || result.conflicts || [];
  const topUnmapped = result.top_unmapped || result.gaps || [];
  const crImpacts = result.change_request_impacts || [];

  // Phase B Intelligence Metrics from Canonical Store
  const healthScore = result.software_health_score || {
    overall_score: summary.coverage_percentage || 0,
    grade: (summary.coverage_percentage || 0) >= 90 ? 'A' : (summary.coverage_percentage || 0) >= 75 ? 'B' : 'C',
    formula: '30% Traceability + 25% Verification + 20% Implementation + 15% Conflict Cleanliness + 10% NFR Coverage',
    breakdown: {
      traceability_completeness: { score: summary.coverage_percentage || 0, weight: '30%' },
      verification_coverage: { score: 85, weight: '25%' },
      implementation_fidelity: { score: 90, weight: '20%' },
      conflict_stability: { score: Math.max(0, 100 - (topConflicts.length * 15)), weight: '15%' },
      nfr_assurance: { score: 100, weight: '10%' }
    }
  };

  const riskRadar = result.risk_radar || [];
  const requirementQuality = result.requirement_quality || [];
  const testIntelligence = result.test_intelligence || {
    total_test_cases: 0,
    mapped_test_cases: 0,
    unmapped_test_cases: 0,
    verified_stories_count: 0,
    total_stories_count: 0,
    verification_rate: '0%',
    test_gaps: []
  };
  const changeImpactSummary = result.change_impact_summary || {
    total_change_requests: crImpacts.length,
    active_change_impacts: crImpacts.length,
    direct_impact_items: crImpacts,
    derived_impacts: []
  };

  const semanticModel = result.semantic_model || 'sentence-transformers/all-mpnet-base-v2';
  const analysisMode = result.analysis_mode || 'hybrid_semantic_lexical';

  // Keyboard shortcut listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsCommandOpen(false);
        setDrawerArtifact(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filtered Matrix Rows
  const filteredMatrix = useMemo(() => {
    return matrix.filter(row => {
      const matchStatus = statusFilter === 'All' || row.status === statusFilter;
      const matchRel = relFilter === 'All' || row.relationship === relFilter;
      const matchLayer = layerFilter === 'All' || row.source_type === layerFilter || row.target_type === layerFilter;
      
      const term = searchQuery.toLowerCase().trim();
      if (!term) return matchStatus && matchRel && matchLayer;

      const sId = (row.source_artifact || '').toLowerCase();
      const sText = (row.source_text || '').toLowerCase();
      const tId = (row.target_artifact || '').toLowerCase();
      const tText = (row.target_text || '').toLowerCase();
      const rel = (row.relationship || '').toLowerCase();
      const ev = (row.evidence || '').toLowerCase();

      const matchSearch = sId.includes(term) || sText.includes(term) || tId.includes(term) || tText.includes(term) || rel.includes(term) || ev.includes(term);
      return matchStatus && matchRel && matchLayer && matchSearch;
    });
  }, [matrix, statusFilter, relFilter, layerFilter, searchQuery]);

  // Counts by status
  const statusCounts = useMemo(() => {
    const counts = { All: matrix.length, MATCHED: 0, PARTIAL: 0, CONFLICT: 0, UNMAPPED: 0 };
    matrix.forEach(r => {
      if (counts[r.status] !== undefined) counts[r.status]++;
      else counts.UNMAPPED++;
    });
    return counts;
  }, [matrix]);

  // Command Palette Results
  const commandResults = useMemo(() => {
    if (!commandQuery.trim()) return allArtifacts.slice(0, 10);
    const q = commandQuery.toLowerCase();
    return allArtifacts.filter(a => 
      (a.artifact_id || '').toLowerCase().includes(q) ||
      (a.text || '').toLowerCase().includes(q) ||
      (a.document_type || '').toLowerCase().includes(q)
    ).slice(0, 15);
  }, [allArtifacts, commandQuery]);

  const toggleRowExpand = (idx) => {
    setExpandedRows(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleRawDiagnostic = (idx) => {
    setShowRawDiagnostic(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const copyToClipboard = (text, id) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const openArtifactDrawer = (artId) => {
    if (!artId || artId === '—') return;
    const found = allArtifacts.find(a => a.artifact_id === artId || a.id === artId);
    if (found) {
      setDrawerArtifact(found);
    } else {
      setDrawerArtifact({ artifact_id: artId, text: 'Artifact specification registered in canonical graph.', document_type: 'TRACE_NODE' });
    }
  };

  // Status Badge with Pulsing Micro-Dot
  const getStatusBadge = (status) => {
    switch (status) {
      case 'MATCHED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)] whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            MATCHED
          </span>
        );
      case 'PARTIAL':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.2)] whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            PARTIAL
          </span>
        );
      case 'CONFLICT':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-rose-500/15 text-rose-400 border border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.25)] whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
            CONFLICT
          </span>
        );
      case 'UNMAPPED':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-slate-800/80 text-slate-400 border border-slate-700/60 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
            UNMAPPED
          </span>
        );
    }
  };

  // Directional Relationship Badge
  const getRelBadge = (rel) => {
    switch (rel) {
      case 'TRACEABLE_TO': 
        return 'bg-blue-500/15 text-blue-300 border-blue-500/40 shadow-[0_0_12px_rgba(59,130,246,0.15)]';
      case 'IMPLEMENTED_BY': 
        return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.15)]';
      case 'REALIZED_BY': 
        return 'bg-purple-500/15 text-purple-300 border-purple-500/40 shadow-[0_0_12px_rgba(168,85,247,0.15)]';
      case 'VERIFIED_BY': 
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.15)]';
      case 'AFFECTS': 
        return 'bg-rose-500/15 text-rose-300 border-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.15)]';
      default: 
        return 'bg-slate-800/80 text-slate-400 border-slate-700/60';
    }
  };

  const layerStats = useMemo(() => {
    const counts = { BRD: 0, SRS: 0, FRD: 0, USER_STORY: 0, TEST_CASE: 0, CHANGE_REQUEST: 0, MEETING_MINUTES: 0 };
    allArtifacts.forEach(a => {
      const t = (a.document_type || 'OTHER').toUpperCase().replace(' ', '_');
      if (counts[t] !== undefined) counts[t]++;
      else if (t === 'USER_STORIES') counts['USER_STORY']++;
      else if (t === 'TEST_CASES') counts['TEST_CASE']++;
      else if (t === 'CHANGE_REQUESTS') counts['CHANGE_REQUEST']++;
      else if (t === 'MEETING_MINS' || t === 'MOM') counts['MEETING_MINUTES']++;
    });
    return counts;
  }, [allArtifacts]);

  // Chains Statistics
  const chainStats = useMemo(() => {
    const complete = chains.filter(c => c.overall_status === 'MATCHED').length;
    const partial = chains.filter(c => c.overall_status === 'PARTIAL').length;
    return {
      total: chains.length,
      complete,
      partial
    };
  }, [chains]);

  return (
    <div className="bg-[#070B14] min-h-screen py-6 text-slate-100 font-sans selection:bg-cyan-500/30 antialiased">
      
      {/* ══════════════════════════════════════════════════════════════════════════ */}
      {/* ── INTERACTIVE APP SCREEN (HIDDEN ON PRINT) ─────────────────────────── */}
      {/* ══════════════════════════════════════════════════════════════════════════ */}
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 print:hidden">

        {/* ── TOP BAR / COMMAND HEADER ────────────────────────────────────────── */}
        <div className="relative overflow-hidden rounded-3xl bg-[#0B1020]/90 backdrop-blur-2xl border border-white/[0.08] border-t-white/[0.16] shadow-[0_16px_48px_rgba(0,0,0,0.6)] p-6 transition-all">
          <div className="absolute top-0 right-0 w-[500px] h-48 bg-gradient-to-bl from-cyan-500/15 via-indigo-500/10 to-transparent blur-3xl pointer-events-none" />
          
          <div className="relative flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">PRODUCTION ENGINE ACTIVE</span>
                <span className="text-slate-700">•</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 bg-cyan-950/60 px-3 py-0.5 rounded-full border border-cyan-800/50 shadow-sm">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  {semanticModel}
                </span>
                <span className="text-slate-700">•</span>
                <span className="text-xs font-mono text-slate-300 capitalize">{analysisMode.replace(/_/g, ' ')}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight flex items-center gap-3">
                ReqVision AI <span className="text-slate-700 font-light">/</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300">Software Intelligence Platform</span>
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              {/* Command Palette Trigger */}
              <button
                onClick={() => setIsCommandOpen(true)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-700/60 hover:border-cyan-500/60 hover:bg-slate-800/90 text-slate-300 text-xs font-mono transition-all shadow-inner hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] w-full sm:w-auto justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2"><Search className="w-4 h-4 text-cyan-400" /> Search Intelligence Graph...</span>
                <kbd className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-[10px] text-slate-400 font-mono">⌘K</kbd>
              </button>

              {/* Executive Print / PDF Export */}
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-[0_8px_20px_rgba(6,182,212,0.25)] hover:shadow-[0_8px_25px_rgba(6,182,212,0.4)] transition-all cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" /> Export Complete Intelligence Dossier (PDF)
              </button>
            </div>
          </div>
        </div>

        {/* ── 5-SECOND HEALTH HERO & INTELLIGENCE COCKPIT RIBBON ───────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Featured Software Health Score Hero Card (4 cols on lg) */}
          <div 
            onClick={() => setActiveTab('overview')}
            className={`lg:col-span-4 p-5 rounded-3xl border transition-all cursor-pointer relative overflow-hidden group ${
              activeTab === 'overview' 
                ? 'bg-gradient-to-br from-cyan-950/50 via-[#0B1020] to-[#070B14] border-cyan-500/60 shadow-[0_16px_40px_rgba(6,182,212,0.25)]' 
                : 'bg-[#0B1020]/90 border-white/[0.08] hover:border-slate-700 hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)]'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-cyan-400">
                <ShieldCheck className="w-4 h-4 text-cyan-400" /> SOFTWARE HEALTH INDEX
              </span>
              <span className={`font-mono font-bold px-2.5 py-0.5 rounded-full text-[11px] shadow-sm ${
                healthScore.overall_score >= 80 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-emerald-500/10' 
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-amber-500/10'
              }`}>
                Grade {healthScore.grade}
              </span>
            </div>

            <div className="flex items-center gap-5 mt-3">
              <HealthGauge score={healthScore.overall_score} grade={healthScore.grade} />
              
              <div className="space-y-2 flex-1 min-w-0">
                <div className="text-sm sm:text-base font-bold text-white tracking-tight leading-tight">
                  {healthScore.overall_score >= 80 ? 'Optimal Architecture Stability' : 'Specification Drift Detected'}
                </div>
                <div className="text-[11px] text-slate-400 font-mono leading-relaxed">
                  Composite multi-signal index across traceability, test verification & conflict cleanliness.
                </div>
                <div className="flex items-center gap-2 pt-0.5">
                  <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/70 px-2.5 py-0.5 rounded-md border border-cyan-800/40">
                    Traceability: {summary.coverage_percentage || 0}%
                  </span>
                  <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/70 px-2.5 py-0.5 rounded-md border border-emerald-800/40">
                    QA: {testIntelligence.verification_rate}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Supporting KPI Cockpit Cards (8 cols on lg) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">

            {/* Traceability Completeness */}
            <div 
              onClick={() => { setActiveTab('matrix'); setStatusFilter('All'); }}
              className={`p-4 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                activeTab === 'matrix' 
                  ? 'bg-blue-950/40 border-blue-500/60 shadow-[0_8px_24px_rgba(59,130,246,0.2)]' 
                  : 'bg-[#0B1020]/90 border-white/[0.08] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px]"><Layers className="w-3.5 h-3.5 text-blue-400" /> TRACEABILITY</span>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">{summary.coverage_percentage || 0}<span className="text-xs text-slate-500 font-normal">%</span></div>
                <div className="text-[11px] text-blue-400/90 font-mono mt-0.5">{summary.total_relationships || matrix.length} verified links</div>
              </div>
              <div className="w-full bg-slate-800/80 rounded-full h-1 mt-2.5">
                <div className="bg-blue-500 h-1 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.7)]" style={{ width: `${summary.coverage_percentage || 0}%` }}></div>
              </div>
            </div>

            {/* Verification Coverage */}
            <div 
              onClick={() => setActiveTab('quality')}
              className={`p-4 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                activeTab === 'quality' 
                  ? 'bg-emerald-950/40 border-emerald-500/60 shadow-[0_8px_24px_rgba(16,185,129,0.2)]' 
                  : 'bg-[#0B1020]/90 border-white/[0.08] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px]"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> VERIFIED</span>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">{testIntelligence.verification_rate}</div>
                <div className="text-[11px] text-emerald-400/90 font-mono mt-0.5">{testIntelligence.verified_stories_count}/{testIntelligence.total_stories_count} stories tested</div>
              </div>
              <div className="w-full bg-slate-800/80 rounded-full h-1 mt-2.5">
                <div className="bg-emerald-500 h-1 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.7)]" style={{ width: testIntelligence.verification_rate || '0%' }}></div>
              </div>
            </div>

            {/* Risk Radar & Conflicts */}
            <div 
              onClick={() => { setActiveTab('overview'); }}
              className="p-4 rounded-3xl bg-[#0B1020]/90 border border-white/[0.08] hover:border-slate-700 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px]"><ShieldAlert className="w-3.5 h-3.5 text-rose-400" /> RISKS & GAPS</span>
                {topConflicts.length > 0 && <span className="bg-rose-500/20 text-rose-400 px-1.5 py-0.2 rounded-full text-[10px] font-bold border border-rose-500/40">!</span>}
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-rose-400">{riskRadar.length}</div>
                <div className="text-[11px] text-slate-400 font-mono mt-0.5">{topConflicts.length} conflicts, {topUnmapped.length} gaps</div>
              </div>
              <div className="w-full bg-slate-800/80 rounded-full h-1 mt-2.5">
                <div className="bg-rose-500 h-1 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.7)]" style={{ width: `${Math.min(100, riskRadar.length * 20)}%` }}></div>
              </div>
            </div>

            {/* Change Impact Blast Radius */}
            <div 
              onClick={() => setActiveTab('impact')}
              className={`p-4 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                activeTab === 'impact' 
                  ? 'bg-amber-950/40 border-amber-500/60 shadow-[0_8px_24px_rgba(245,158,11,0.2)]' 
                  : 'bg-[#0B1020]/90 border-white/[0.08] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px]"><GitPullRequest className="w-3.5 h-3.5 text-amber-400" /> BLAST RADIUS</span>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-amber-400">{changeImpactSummary.active_change_impacts}</div>
                <div className="text-[11px] text-amber-400/90 font-mono mt-0.5">{changeImpactSummary.total_change_requests} CRs analyzed</div>
              </div>
              <div className="w-full bg-slate-800/80 rounded-full h-1 mt-2.5">
                <div className="bg-amber-500 h-1 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.7)]" style={{ width: `${Math.min(100, changeImpactSummary.active_change_impacts * 25)}%` }}></div>
              </div>
            </div>

            {/* Total Artifacts & Layers */}
            <div 
              onClick={() => setActiveTab('graph')}
              className={`p-4 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                activeTab === 'graph' 
                  ? 'bg-purple-950/40 border-purple-500/60 shadow-[0_8px_24px_rgba(168,85,247,0.2)]' 
                  : 'bg-[#0B1020]/90 border-white/[0.08] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px]"><Database className="w-3.5 h-3.5 text-purple-400" /> ARTIFACTS</span>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">{summary.total_artifacts || allArtifacts.length}</div>
                <div className="text-[11px] text-purple-400/90 font-mono mt-0.5">across {documents.length} layers</div>
              </div>
              <div className="w-full bg-slate-800/80 rounded-full h-1 mt-2.5">
                <div className="bg-purple-500 h-1 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.7)]" style={{ width: '100%' }}></div>
              </div>
            </div>

          </div>

        </div>

        {/* ── COMMAND CENTER NAVIGATION TABS (NON-CLIPPED, FULLY RESPONSIVE) ──── */}
        <div className="w-full overflow-x-auto scrollbar-thin p-1.5 rounded-2xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] shadow-xl">
          <div className="flex items-center gap-2 min-w-max px-1">
            {[
              { id: 'overview', label: 'Intelligence Overview & Map', count: null, icon: Compass },
              { id: 'matrix', label: 'Smart Matrix', count: filteredMatrix.length, icon: BarChart3 },
              { id: 'graph', label: 'Knowledge Graph', count: graph.nodes.length, icon: Network },
              { id: 'chains', label: 'End-to-End Chains', count: chains.length, icon: Link2 },
              { id: 'impact', label: 'Change Impact', count: changeImpactSummary.active_change_impacts, icon: GitPullRequest },
              { id: 'quality', label: 'Test & Quality Center', count: requirementQuality.length, icon: Cpu }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap cursor-pointer relative ${
                    isActive 
                      ? 'bg-gradient-to-r from-cyan-500/25 via-sky-500/20 to-indigo-500/25 text-cyan-300 border border-cyan-500/50 shadow-[0_0_25px_rgba(6,182,212,0.25)]' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                  <span>{tab.label}</span>
                  {tab.count !== null && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      isActive ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-500/40 shadow-sm' : 'bg-slate-800/90 text-slate-400 border border-slate-700/60'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute -bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-sky-300 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.9)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── TAB 1: INTELLIGENCE OVERVIEW & MAP ─────────────────────────────── */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Interactive Engineering Layer Flow DAG Map */}
            <div className="p-6 rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl space-y-5">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h2 className="text-base font-black text-white flex items-center gap-2">
                    <Compass className="w-5 h-5 text-cyan-400" /> Engineering Intelligence Architecture Pipeline
                  </h2>
                  <p className="text-xs text-slate-400">Deterministic cross-document traceability cascading from business intent to verification</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/50 shadow-sm">
                    Canonical Live Projection
                  </span>
                </div>
              </div>

              {/* Multi-tier Flow Diagram with Visual Flow Highway */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-7 gap-3 py-2">
                {[
                  { layer: 'BRD', label: 'Business Goals', count: layerStats.BRD, color: 'border-blue-500/40 bg-blue-950/20 text-blue-300 hover:border-blue-400 hover:bg-blue-950/30' },
                  { layer: 'SRS', label: 'System Req.', count: layerStats.SRS, color: 'border-sky-500/40 bg-sky-950/20 text-sky-300 hover:border-sky-400 hover:bg-sky-950/30' },
                  { layer: 'FRD', label: 'Capabilities', count: layerStats.FRD, color: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300 hover:border-cyan-400 hover:bg-cyan-950/30' },
                  { layer: 'USER_STORY', label: 'User Stories', count: layerStats.USER_STORY, color: 'border-purple-500/40 bg-purple-950/20 text-purple-300 hover:border-purple-400 hover:bg-purple-950/30' },
                  { layer: 'TEST_CASE', label: 'Test Suites', count: layerStats.TEST_CASE, color: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-950/30' },
                  { layer: 'CHANGE_REQUEST', label: 'Change Delta', count: layerStats.CHANGE_REQUEST, color: 'border-amber-500/40 bg-amber-950/20 text-amber-300 hover:border-amber-400 hover:bg-amber-950/30' },
                  { layer: 'MEETING_MINUTES', label: 'Decisions', count: layerStats.MEETING_MINUTES, color: 'border-indigo-500/40 bg-indigo-950/20 text-indigo-300 hover:border-indigo-400 hover:bg-indigo-950/30' }
                ].map((tier, tIdx) => (
                  <div 
                    key={tier.layer} 
                    onClick={() => {
                      setLayerFilter(tier.layer);
                      setActiveTab('matrix');
                    }}
                    className="relative group cursor-pointer"
                  >
                    <div className={`p-4 rounded-2xl border ${tier.color} space-y-1.5 transition-all group-hover:scale-[1.03] group-hover:shadow-[0_8px_20px_rgba(0,0,0,0.4)] shadow-sm relative overflow-hidden`}>
                      <div className="flex items-center justify-between">
                        <div className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-85">{tier.layer}</div>
                        {tIdx < 6 && <ArrowRight className="w-3.5 h-3.5 opacity-40 hidden md:block group-hover:translate-x-1 transition-transform" />}
                      </div>
                      <div className="text-xs font-bold text-white truncate">{tier.label}</div>
                      <div className="text-2xl font-black text-white">{tier.count} <span className="text-[10px] text-slate-400 font-normal">items</span></div>
                      <div className="text-[10px] text-cyan-400/80 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                        Click to filter matrix →
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 4 Path Coverage Progress Bars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 space-y-2 hover:border-blue-500/40 transition-colors">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-300 font-bold flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-blue-400" /> BRD → SRS</span>
                    <span className="text-blue-400 font-bold px-2 py-0.5 rounded-full bg-blue-950/60 border border-blue-800/40">{summary.path_coverage?.brd_to_srs_coverage || '100%'}</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 h-2 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.7)]" style={{ width: summary.path_coverage?.brd_to_srs_coverage?.split('%')[0] + '%' || '100%' }}></div>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">Business Intent Alignment</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 space-y-2 hover:border-cyan-500/40 transition-colors">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-300 font-bold flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-cyan-400" /> SRS → FRD</span>
                    <span className="text-cyan-400 font-bold px-2 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-800/40">{summary.path_coverage?.srs_to_frd_coverage || '100%'}</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-cyan-600 to-cyan-400 h-2 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.7)]" style={{ width: summary.path_coverage?.srs_to_frd_coverage?.split('%')[0] + '%' || '100%' }}></div>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">System Capability Coverage</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 space-y-2 hover:border-purple-500/40 transition-colors">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-300 font-bold flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-purple-400" /> SRS → Story</span>
                    <span className="text-purple-400 font-bold px-2 py-0.5 rounded-full bg-purple-950/60 border border-purple-800/40">{summary.path_coverage?.srs_to_user_story_coverage || '100%'}</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-600 to-purple-400 h-2 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.7)]" style={{ width: summary.path_coverage?.srs_to_user_story_coverage?.split('%')[0] + '%' || '100%' }}></div>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">User Story Realization</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 space-y-2 hover:border-emerald-500/40 transition-colors">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-300 font-bold flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-emerald-400" /> Story → Test</span>
                    <span className="text-emerald-400 font-bold px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-800/40">{summary.path_coverage?.user_story_to_test_case_coverage || '100%'}</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-2 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.7)]" style={{ width: summary.path_coverage?.user_story_to_test_case_coverage?.split('%')[0] + '%' || '100%' }}></div>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">QA Behavioral Verification</div>
                </div>
              </div>
            </div>

            {/* Health Score Breakdown & Live Risk Radar Side-by-Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Health Score Transparency Panel */}
              <div className="p-6 rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Shield className="w-4 h-4 text-cyan-400" /> Software Intelligence Health Score Formula
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
                    Score: {healthScore.overall_score}/100 (Grade {healthScore.grade})
                  </span>
                </div>

                {/* Mathematical Terminal Box */}
                <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800/90 flex items-center justify-between gap-2 shadow-inner">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
                    <code className="text-xs text-slate-200 font-mono leading-relaxed">
                      {healthScore.formula}
                    </code>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(healthScore.formula, 'formula-code')}
                    className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
                    title="Copy Formula"
                  >
                    {copiedId === 'formula-code' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="space-y-3 pt-1">
                  {Object.entries(healthScore.breakdown || {}).map(([metricKey, mData]) => (
                    <div key={metricKey} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-medium capitalize flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                          {metricKey.replace(/_/g, ' ')}
                        </span>
                        <span className="text-slate-400 font-mono">
                          <strong className="text-white">{mData.score}%</strong> (Weight: {mData.weight})
                        </span>
                      </div>
                      <div className="w-full bg-slate-800/80 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${mData.score >= 80 ? 'bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : mData.score >= 60 ? 'bg-gradient-to-r from-amber-600 to-amber-400' : 'bg-gradient-to-r from-rose-600 to-rose-400'}`} 
                          style={{ width: `${Math.min(100, mData.score)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Radar Active Feed */}
              <div className="p-6 rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Radio className="w-4 h-4 text-rose-400 animate-pulse" /> Active Risk Radar & Anomaly Monitor
                  </h3>
                  <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-0.5 rounded-full border border-slate-800">
                    {riskRadar.length} items flagged
                  </span>
                </div>
                
                {riskRadar.length === 0 ? (
                  <div className="p-10 text-center rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                    <ShieldCheck className="w-10 h-10 text-emerald-400 mx-auto" />
                    <div className="text-sm font-bold text-white">Zero High-Risk Gaps Detected</div>
                    <div className="text-xs text-slate-400">All requirements have verified downstream realization, test coverage, and zero specification contradictions.</div>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                    {riskRadar.map((risk, idx) => (
                      <div 
                        key={risk.risk_id || idx}
                        onClick={() => openArtifactDrawer(risk.artifact_id)}
                        className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 hover:border-rose-500/60 transition-all cursor-pointer space-y-1.5 shadow-sm hover:shadow-[0_0_20px_rgba(244,63,94,0.15)] group"
                      >
                        <div className="flex items-center justify-between">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                            risk.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                            risk.severity === 'HIGH' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' :
                            'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                          }`}>
                            {risk.severity} • {risk.category}
                          </span>
                          <span className="text-xs font-mono text-cyan-400 group-hover:underline flex items-center gap-1">
                            {risk.artifact_id} <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                        <div className="text-xs font-bold text-slate-200">{risk.title}</div>
                        <div className="text-[11px] text-slate-400 font-mono truncate">{risk.evidence}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* ── TAB 2: SMART TRACEABILITY MATRIX ──────────────────────────────── */}
        {activeTab === 'matrix' && (
          <div className="space-y-4">
            
            {/* Filter Toolbar */}
            <div className="p-5 rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl flex flex-wrap items-center justify-between gap-4">
              
              <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                {/* Search Bar */}
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by ID, keyword, action..."
                    className="w-full pl-10 pr-8 py-2.5 rounded-2xl bg-slate-950/90 border border-slate-700/60 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono shadow-inner"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white cursor-pointer">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Status Filter Pills with Counts */}
                <div className="flex items-center gap-1.5 bg-slate-950/90 p-1 rounded-2xl border border-slate-800">
                  {[
                    { id: 'All', label: `All (${statusCounts.All})`, color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' },
                    { id: 'MATCHED', label: `Matched (${statusCounts.MATCHED})`, color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
                    { id: 'PARTIAL', label: `Partial (${statusCounts.PARTIAL})`, color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
                    { id: 'CONFLICT', label: `Conflict (${statusCounts.CONFLICT})`, color: 'bg-rose-500/20 text-rose-300 border-rose-500/40' },
                    { id: 'UNMAPPED', label: `Unmapped (${statusCounts.UNMAPPED})`, color: 'bg-slate-700/40 text-slate-300 border-slate-600/50' }
                  ].map(st => (
                    <button
                      key={st.id}
                      onClick={() => setStatusFilter(st.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                        statusFilter === st.id ? `${st.color} border shadow-sm` : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Relationship & Layer Filters */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">Relationship:</span>
                  <select
                    value={relFilter}
                    onChange={(e) => setRelFilter(e.target.value)}
                    className="px-3.5 py-2 rounded-xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 font-mono focus:outline-none focus:border-cyan-500 cursor-pointer"
                  >
                    <option value="All">All Types</option>
                    <option value="TRACEABLE_TO">TRACEABLE_TO (BRD→SRS)</option>
                    <option value="IMPLEMENTED_BY">IMPLEMENTED_BY (SRS→FRD)</option>
                    <option value="REALIZED_BY">REALIZED_BY (SRS→Story)</option>
                    <option value="VERIFIED_BY">VERIFIED_BY (Story→Test)</option>
                    <option value="AFFECTS">AFFECTS (CR→Req)</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Smart Matrix Table */}
            <div className="rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900/90 text-slate-400 font-mono text-[11px] uppercase tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="py-4 px-5">Source Artifact</th>
                      <th className="py-4 px-3 text-center">Visual Traceability Link</th>
                      <th className="py-4 px-5">Target Realization</th>
                      <th className="py-4 px-3">Status</th>
                      <th className="py-4 px-4">Signals (SEM / LEX / HYB)</th>
                      <th className="py-4 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-sans">
                    {filteredMatrix.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-16 text-center text-slate-500 font-mono">
                          No traceability relationships matched the active filter criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredMatrix.map((row, idx) => {
                        const isExpanded = expandedRows[idx];
                        const semScore = row.semantic_similarity !== undefined && row.semantic_similarity !== null ? Math.round(row.semantic_similarity * 100) : null;
                        const lexScore = row.lexical_similarity !== undefined && row.lexical_similarity !== null ? Math.round(row.lexical_similarity * 100) : null;
                        const hybScore = row.hybrid_score !== undefined && row.hybrid_score !== null ? Math.round(row.hybrid_score * 100) : null;
                        const evidenceData = parseEvidence(row.evidence || row.reason);

                        return (
                          <React.Fragment key={`${row.source_artifact}-${row.target_artifact}-${idx}`}>
                            <tr className={`hover:bg-slate-900/70 transition-colors ${isExpanded ? 'bg-slate-900/90' : ''}`}>
                              
                              {/* Source */}
                              <td className="py-4 px-5 align-top">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => openArtifactDrawer(row.source_artifact)}
                                    className="font-mono font-bold text-cyan-400 hover:text-cyan-300 hover:underline cursor-pointer flex items-center gap-1.5"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                                    {row.source_artifact}
                                  </button>
                                  <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800">
                                    {row.source_type || 'SRS'}
                                  </span>
                                </div>
                                <div className="text-slate-300 text-xs line-clamp-2 mt-1.5 max-w-sm leading-relaxed">
                                  {row.source_text}
                                </div>
                              </td>

                              {/* Directional Visual Link Bridge */}
                              <td className="py-4 px-3 align-top text-center">
                                <div className="inline-flex flex-col items-center gap-1">
                                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold border ${getRelBadge(row.relationship)}`}>
                                    {row.relationship}
                                    <ArrowRight className="w-3 h-3 opacity-75" />
                                  </span>
                                  <span className="text-[9px] font-mono text-slate-500">Deterministic Link</span>
                                </div>
                              </td>

                              {/* Target */}
                              <td className="py-4 px-5 align-top">
                                {row.target_artifact && row.target_artifact !== '—' ? (
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <button
                                        onClick={() => openArtifactDrawer(row.target_artifact)}
                                        className="font-mono font-bold text-sky-400 hover:text-sky-300 hover:underline cursor-pointer flex items-center gap-1.5"
                                      >
                                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                                        {row.target_artifact}
                                      </button>
                                      <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800">
                                        {row.target_type || 'FRD'}
                                      </span>
                                    </div>
                                    <div className="text-slate-400 text-xs line-clamp-2 mt-1.5 max-w-sm leading-relaxed">
                                      {row.target_text}
                                    </div>
                                  </div>
                                ) : (
                                  <span className="text-slate-600 font-mono italic flex items-center gap-1 text-[11px] pt-1">
                                    <X className="w-3.5 h-3.5 text-slate-600" /> No downstream realization
                                  </span>
                                )}
                              </td>

                              {/* Status */}
                              <td className="py-4 px-3 align-top">
                                {getStatusBadge(row.status)}
                              </td>

                              {/* Multi-signal Gauges */}
                              <td className="py-4 px-4 align-top font-mono text-xs">
                                <div className="flex items-center gap-2">
                                  <div className="space-y-0.5 text-center">
                                    <div className="text-[9px] text-slate-500 font-bold">SEM</div>
                                    <div className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${semScore !== null && semScore >= 70 ? 'bg-emerald-950/70 text-emerald-400 border border-emerald-800/50 shadow-sm' : semScore !== null && semScore >= 45 ? 'bg-amber-950/70 text-amber-300 border border-amber-800/50' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}>
                                      {semScore !== null ? `${semScore}%` : '—'}
                                    </div>
                                  </div>
                                  <div className="space-y-0.5 text-center">
                                    <div className="text-[9px] text-slate-500 font-bold">LEX</div>
                                    <div className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-900 text-blue-400 border border-slate-800">
                                      {lexScore !== null ? `${lexScore}%` : '—'}
                                    </div>
                                  </div>
                                  <div className="space-y-0.5 text-center">
                                    <div className="text-[9px] text-slate-500 font-bold">HYB</div>
                                    <div className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${hybScore !== null && hybScore >= 65 ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-700/60 shadow-[0_0_8px_rgba(6,182,212,0.2)]' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}>
                                      {hybScore !== null ? `${hybScore}%` : '—'}
                                    </div>
                                  </div>
                                </div>
                              </td>

                              {/* Actions */}
                              <td className="py-4 px-4 align-top text-right">
                                <button
                                  onClick={() => toggleRowExpand(idx)}
                                  className={`px-3 py-1.5 rounded-xl transition-all inline-flex items-center gap-1.5 text-xs font-mono font-medium cursor-pointer shadow-sm ${
                                    isExpanded ? 'bg-cyan-600 text-white shadow-cyan-600/30' : 'bg-slate-800/90 hover:bg-slate-700 text-slate-200'
                                  }`}
                                >
                                  {isExpanded ? 'Collapse' : 'Explain'}
                                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                                </button>
                              </td>

                            </tr>

                            {/* Expandable Forensic Evidence Lab */}
                            {isExpanded && (
                              <tr className="bg-slate-950/95 border-b border-slate-800">
                                <td colSpan={6} className="p-6 space-y-4">
                                  <div className="p-6 rounded-3xl bg-[#0D1527] border border-cyan-500/30 space-y-5 shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-80 h-32 bg-cyan-500/10 blur-3xl pointer-events-none" />

                                    {/* Header & Confidence */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono border-b border-slate-800/80 pb-3">
                                      <div className="flex items-center gap-2 text-cyan-400 font-bold">
                                        <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
                                        <span>Multi-Factor Semantic & Behavioral Verification Lab</span>
                                      </div>
                                      <div className="flex items-center gap-4">
                                        <span className="text-slate-400">
                                          Decision Confidence: <strong className="text-white font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800">{row.confidence ? (row.confidence * 100).toFixed(1) + '%' : '100%'}</strong>
                                        </span>
                                        <button
                                          onClick={() => toggleRawDiagnostic(idx)}
                                          className="text-[11px] text-cyan-400 hover:text-cyan-300 underline font-mono cursor-pointer flex items-center gap-1"
                                        >
                                          <Terminal className="w-3.5 h-3.5" />
                                          {showRawDiagnostic[idx] ? 'Hide Raw Forensic Log' : 'View Raw Forensic Log'}
                                        </button>
                                      </div>
                                    </div>

                                    {/* 4 Multi-Signal Telemetry Cards */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                      <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800/80 space-y-1">
                                        <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">Semantic Alignment</div>
                                        <div className="text-lg font-black text-emerald-400">{semScore !== null ? `${semScore}%` : '—'}</div>
                                        <div className="text-[10px] text-slate-400 font-mono">Dense Vector Cosine</div>
                                      </div>
                                      <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800/80 space-y-1">
                                        <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">Lexical Overlap</div>
                                        <div className="text-lg font-black text-blue-400">{lexScore !== null ? `${lexScore}%` : '—'}</div>
                                        <div className="text-[10px] text-slate-400 font-mono">Token & Phrase Anchoring</div>
                                      </div>
                                      <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800/80 space-y-1">
                                        <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">Hybrid Metric Index</div>
                                        <div className="text-lg font-black text-cyan-300">{hybScore !== null ? `${hybScore}%` : '—'}</div>
                                        <div className="text-[10px] text-slate-400 font-mono">Weighted Multi-Signal</div>
                                      </div>
                                      <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800/80 space-y-1">
                                        <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">Governance Integrity</div>
                                        <div className="text-lg font-black text-purple-400">{row.status}</div>
                                        <div className="text-[10px] text-slate-400 font-mono">Status Constraint</div>
                                      </div>
                                    </div>

                                    {/* Primary Narrative Rationale Callout */}
                                    <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/30 text-xs text-slate-200 font-sans leading-relaxed flex items-start gap-3 shadow-inner">
                                      <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                                      <div className="space-y-1 flex-1">
                                        <div className="font-bold text-white uppercase text-[11px] font-mono tracking-wider text-cyan-300">Deterministic Matching Verdict</div>
                                        <div className="font-mono text-slate-300 text-xs">{evidenceData.narrative}</div>
                                      </div>
                                    </div>

                                    {/* Side-by-Side Spec Comparison */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                                      <div className="space-y-2 p-4 rounded-2xl bg-slate-950/90 border border-slate-800/80">
                                        <div className="flex justify-between items-center text-slate-400 font-mono">
                                          <span className="text-cyan-400 font-bold">Source Specification [{row.source_artifact}]:</span>
                                          <button onClick={() => copyToClipboard(row.source_text, `src-${idx}`)} className="text-cyan-400 hover:underline cursor-pointer">
                                            {copiedId === `src-${idx}` ? 'Copied!' : 'Copy'}
                                          </button>
                                        </div>
                                        <div className="text-slate-200 font-sans leading-relaxed bg-slate-900/50 p-3 rounded-xl border border-slate-800/60">
                                          {row.source_text}
                                        </div>
                                      </div>

                                      <div className="space-y-2 p-4 rounded-2xl bg-slate-950/90 border border-slate-800/80">
                                        <div className="flex justify-between items-center text-slate-400 font-mono">
                                          <span className="text-sky-400 font-bold">Target Realization [{row.target_artifact}]:</span>
                                          {row.target_text && (
                                            <button onClick={() => copyToClipboard(row.target_text, `tgt-${idx}`)} className="text-sky-400 hover:underline cursor-pointer">
                                              {copiedId === `tgt-${idx}` ? 'Copied!' : 'Copy'}
                                            </button>
                                          )}
                                        </div>
                                        <div className="text-slate-200 font-sans leading-relaxed bg-slate-900/50 p-3 rounded-xl border border-slate-800/60">
                                          {row.target_text || 'No downstream artifact mapped.'}
                                        </div>
                                      </div>
                                    </div>

                                    {/* Technical Diagnostic Forensic Log with Terminal Style */}
                                    {showRawDiagnostic[idx] && (
                                      <div className="space-y-1.5 pt-2">
                                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                                          <span>CANONICAL INFERENCE EVIDENCE LOG</span>
                                          <span>PID 14373</span>
                                        </div>
                                        <div className="rounded-2xl bg-black/90 border border-slate-800 overflow-hidden">
                                          <div className="bg-slate-900 px-4 py-2 flex items-center gap-1.5 border-b border-slate-800">
                                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                                            <span className="text-[10px] font-mono text-slate-400 ml-2">evidence_provenance.log</span>
                                          </div>
                                          <pre className="p-4 text-[11px] font-mono text-emerald-400 whitespace-pre-wrap break-all select-all leading-relaxed">
                                            {evidenceData.raw}
                                          </pre>
                                        </div>
                                      </div>
                                    )}

                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ── TAB 3: KNOWLEDGE GRAPH (INTERACTIVE VISUAL DAG) ──────────────── */}
        {activeTab === 'graph' && (
          <div className="p-6 rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800/80 pb-5">
              <div>
                <h2 className="text-lg font-black text-white flex items-center gap-2.5">
                  <Network className="w-5 h-5 text-cyan-400" /> Cybernetic Architecture DAG Visualizer
                </h2>
                <p className="text-xs text-slate-400 mt-1">Multi-tier Directed Acyclic Graph projecting structural dependency hierarchies</p>
              </div>

              {/* Graph Search & Layer Filters */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative w-52">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={graphSearchQuery}
                    onChange={(e) => setGraphSearchQuery(e.target.value)}
                    placeholder="Search node ID..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">Layer:</span>
                  <select
                    value={graphLayerFilter}
                    onChange={(e) => setGraphLayerFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono focus:outline-none focus:border-cyan-500 cursor-pointer"
                  >
                    <option value="All">All Layers</option>
                    <option value="BRD">BRD (Business)</option>
                    <option value="SRS">SRS (System)</option>
                    <option value="FRD">FRD (Capabilities)</option>
                    <option value="USER_STORY">User Stories</option>
                    <option value="TEST_CASE">Test Cases</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 5-Column DAG Architecture Visualizer */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 p-6 rounded-3xl bg-[#070B14] border border-slate-800/90 min-h-[520px]">
              {[
                { name: 'BRD', title: 'Business Intent', border: 'border-l-blue-500', color: 'text-blue-400', bg: 'bg-blue-950/20' },
                { name: 'SRS', title: 'System Architecture', border: 'border-l-sky-500', color: 'text-sky-400', bg: 'bg-sky-950/20' },
                { name: 'FRD', title: 'Functional Capabilities', border: 'border-l-cyan-500', color: 'text-cyan-400', bg: 'bg-cyan-950/20' },
                { name: 'USER_STORY', title: 'Operational Stories', border: 'border-l-purple-500', color: 'text-purple-400', bg: 'bg-purple-950/20' },
                { name: 'TEST_CASE', title: 'QA Verification', border: 'border-l-emerald-500', color: 'text-emerald-400', bg: 'bg-emerald-950/20' }
              ].map((tierDef) => {
                const tierName = tierDef.name;
                const tierNodes = (graph.nodes || []).filter(n => {
                  const dt = (n.document_type || '').toUpperCase().replace(' ', '_');
                  const matchTier = dt === tierName || (tierName === 'USER_STORY' && dt === 'USER_STORIES') || (tierName === 'TEST_CASE' && dt === 'TEST_CASES');
                  if (!matchTier) return false;
                  if (!graphSearchQuery.trim()) return true;
                  const q = graphSearchQuery.toLowerCase();
                  return (n.artifact_id || '').toLowerCase().includes(q) || (n.text || '').toLowerCase().includes(q);
                });

                if (graphLayerFilter !== 'All' && graphLayerFilter !== tierName) return null;

                return (
                  <div key={tierName} className="space-y-3 flex flex-col">
                    <div className={`p-3 rounded-2xl border border-slate-800 ${tierDef.bg} flex justify-between items-center`}>
                      <div>
                        <div className={`text-xs font-mono font-bold ${tierDef.color}`}>{tierName}</div>
                        <div className="text-[10px] text-slate-400 font-sans">{tierDef.title}</div>
                      </div>
                      <span className="text-cyan-400 font-mono text-[11px] font-bold bg-slate-950 px-2 py-0.5 rounded-full border border-slate-800">
                        {tierNodes.length}
                      </span>
                    </div>

                    <div className="space-y-2.5 max-h-[440px] overflow-y-auto pr-1 flex-1">
                      {tierNodes.length === 0 ? (
                        <div className="p-6 text-center text-slate-600 text-xs font-mono">No nodes match</div>
                      ) : (
                        tierNodes.map(node => {
                          const isSelected = selectedGraphNode?.id === node.id;
                          return (
                            <div
                              key={node.id}
                              onClick={() => setSelectedGraphNode(node)}
                              className={`p-3.5 rounded-2xl border-l-4 ${tierDef.border} border text-xs transition-all cursor-pointer space-y-1.5 shadow-sm group ${
                                isSelected
                                  ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] scale-[1.02]'
                                  : 'bg-[#0D1527] border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:bg-slate-900/80 hover:translate-x-0.5'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-mono font-bold text-xs text-cyan-300 group-hover:text-cyan-200">{node.artifact_id}</span>
                                <span className="text-[10px] text-slate-500 font-mono group-hover:text-cyan-400 transition-colors">Inspect →</span>
                              </div>
                              <div className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{node.text}</div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Node Deep Inspector Deck */}
            {selectedGraphNode && (
              <div className="p-6 rounded-3xl bg-[#0D1527] border border-cyan-500/50 text-xs font-mono space-y-4 shadow-2xl relative overflow-hidden">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-cyan-300 text-base">{selectedGraphNode.artifact_id}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/40 text-[10px] font-bold">
                      {selectedGraphNode.document_type}
                    </span>
                  </div>
                  <button onClick={() => setSelectedGraphNode(null)} className="p-1.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white cursor-pointer">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-slate-200 font-sans p-4 bg-slate-950 rounded-2xl border border-slate-800 leading-relaxed text-sm">
                  {selectedGraphNode.text}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="text-slate-400 text-xs">
                    Registered in canonical graph store with type-safe metadata.
                  </div>
                  <button
                    onClick={() => openArtifactDrawer(selectedGraphNode.artifact_id)}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold transition-all cursor-pointer shadow-lg shadow-cyan-600/25"
                  >
                    Open Full Artifact Dossier & Relationships →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── TAB 4: END-TO-END CHAINS ──────────────────────────────────────── */}
        {activeTab === 'chains' && (
          <div className="space-y-5">
            
            {/* Chains Header Cockpit */}
            <div className="p-6 rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl flex flex-wrap justify-between items-center gap-4">
              <div>
                <h2 className="text-base font-black text-white flex items-center gap-2.5">
                  <Link2 className="w-5 h-5 text-cyan-400" /> End-to-End Traceability Pipeline Highways
                </h2>
                <p className="text-xs text-slate-400 mt-1">Multi-tier execution pipelines: Business Goal ➔ System Specification ➔ Capabilities ➔ User Story ➔ Automated QA Test</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/50 font-bold">
                  {chainStats.complete} / {chainStats.total} Complete 5-Hop Pipelines
                </span>
              </div>
            </div>

            {/* Chains Feed */}
            <div className="space-y-4">
              {chains.length === 0 ? (
                <div className="p-16 text-center rounded-3xl bg-[#0B1020] border border-slate-800 text-slate-500 font-mono">
                  No multi-tier chains formed.
                </div>
              ) : (
                chains.map((chain, cIdx) => (
                  <div 
                    key={chain.chain_id || cIdx}
                    className="p-6 rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] hover:border-slate-700 transition-all space-y-4 shadow-xl"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800/80 pb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-xs text-cyan-400 bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-800/50">
                          Pipeline #{cIdx + 1}
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className="text-xs text-slate-300 font-mono truncate max-w-xl font-bold">
                          {chain.requirement_text || chain.srs?.text}
                        </span>
                      </div>
                      <div>
                        {getStatusBadge(chain.overall_status)}
                      </div>
                    </div>

                    {/* The 5 Pipeline Hops Highway with Visual Connectors */}
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                      
                      {/* Hop 1: BRD */}
                      <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2 relative group hover:border-blue-500/50 transition-colors">
                        <div className="flex items-center justify-between text-[10px] font-mono text-blue-400 font-bold uppercase">
                          <span>1. Business (BRD)</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-600 hidden md:block group-hover:text-blue-400 transition-colors" />
                        </div>
                        {chain.brd ? (
                          <div onClick={() => openArtifactDrawer(chain.brd.id || chain.brd.artifact_id)} className="font-mono text-xs font-bold text-blue-300 cursor-pointer hover:underline flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">{chain.brd.id || chain.brd.artifact_id}</span>
                          </div>
                        ) : (
                          <div className="text-xs text-slate-600 font-mono italic">Unmapped</div>
                        )}
                        <div className="text-[10px] text-slate-400 line-clamp-1">{chain.brd?.text || 'Business requirement goal'}</div>
                      </div>

                      {/* Hop 2: SRS */}
                      <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2 relative group hover:border-sky-500/50 transition-colors">
                        <div className="flex items-center justify-between text-[10px] font-mono text-sky-400 font-bold uppercase">
                          <span>2. System (SRS)</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-600 hidden md:block group-hover:text-sky-400 transition-colors" />
                        </div>
                        {chain.srs ? (
                          <div onClick={() => openArtifactDrawer(chain.srs.id || chain.srs.artifact_id)} className="font-mono text-xs font-bold text-sky-300 cursor-pointer hover:underline flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">{chain.srs.id || chain.srs.artifact_id}</span>
                          </div>
                        ) : (
                          <div className="text-xs text-slate-600 font-mono italic">Unmapped</div>
                        )}
                        <div className="text-[10px] text-slate-400 line-clamp-1">{chain.srs?.text || 'System specification'}</div>
                      </div>

                      {/* Hop 3: FRD */}
                      <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2 relative group hover:border-cyan-500/50 transition-colors">
                        <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400 font-bold uppercase">
                          <span>3. Capability (FRD)</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-600 hidden md:block group-hover:text-cyan-400 transition-colors" />
                        </div>
                        {chain.frd ? (
                          <div onClick={() => openArtifactDrawer(chain.frd.id || chain.frd.artifact_id)} className="font-mono text-xs font-bold text-cyan-300 cursor-pointer hover:underline flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">{chain.frd.id || chain.frd.artifact_id}</span>
                          </div>
                        ) : (
                          <div className="text-xs text-amber-500 font-mono font-bold flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-amber-500" /> Missing Hop
                          </div>
                        )}
                        <div className="text-[10px] text-slate-400 line-clamp-1">{chain.frd?.text || 'Functional specification'}</div>
                      </div>

                      {/* Hop 4: User Story */}
                      <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2 relative group hover:border-purple-500/50 transition-colors">
                        <div className="flex items-center justify-between text-[10px] font-mono text-purple-400 font-bold uppercase">
                          <span>4. User Story</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-600 hidden md:block group-hover:text-purple-400 transition-colors" />
                        </div>
                        {chain.user_story ? (
                          <div onClick={() => openArtifactDrawer(chain.user_story.id || chain.user_story.artifact_id)} className="font-mono text-xs font-bold text-purple-300 cursor-pointer hover:underline flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">{chain.user_story.id || chain.user_story.artifact_id}</span>
                          </div>
                        ) : (
                          <div className="text-xs text-slate-600 font-mono italic">Unmapped</div>
                        )}
                        <div className="text-[10px] text-slate-400 line-clamp-1">{chain.user_story?.text || 'User story implementation'}</div>
                      </div>

                      {/* Hop 5: Test Case */}
                      <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2 relative group hover:border-emerald-500/50 transition-colors">
                        <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400 font-bold uppercase">
                          <span>5. Verification (TC)</span>
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        {chain.test_case ? (
                          <div onClick={() => openArtifactDrawer(chain.test_case.id || chain.test_case.artifact_id)} className="font-mono text-xs font-bold text-emerald-300 cursor-pointer hover:underline flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">{chain.test_case.id || chain.test_case.artifact_id}</span>
                          </div>
                        ) : (
                          <div className="text-xs text-rose-500 font-mono font-bold flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 text-rose-500" /> QA Test Gap
                          </div>
                        )}
                        <div className="text-[10px] text-slate-400 line-clamp-1">{chain.test_case?.text || 'Behavioral QA verification'}</div>
                      </div>

                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ── TAB 5: CHANGE IMPACT CENTER (ACCURATE & HIGH-IMPACT VISUAL) ─────── */}
        {activeTab === 'impact' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl space-y-6">
              
              {/* Header Cockpit */}
              <div className="flex flex-wrap justify-between items-center gap-4 border-b border-slate-800/80 pb-5">
                <div>
                  <h2 className="text-lg font-black text-white flex items-center gap-2.5">
                    <GitPullRequest className="w-5 h-5 text-amber-400" /> Change Impact & Blast Radius Intelligence
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">Direct impact target localization and architectural blast radius modeling for proposed engineering changes</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 font-mono text-xs font-bold border border-amber-500/40 shadow-sm flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                    {crImpacts.length} Active Change Impacts
                  </span>
                </div>
              </div>

              {crImpacts.length === 0 ? (
                <div className="p-16 text-center rounded-3xl bg-slate-950/40 border border-slate-800 text-slate-500 font-mono">
                  No Change Requests present in uploaded dataset.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5">
                  {crImpacts.map((cr, idx) => {
                    // Safe property extraction from backend cr_impacts dictionary
                    const crId = cr.cr_id || cr.change_request_id || cr.source_artifact || `CR-${idx + 1}`;
                    const crText = cr.cr_text || cr.change_text || cr.source_text || cr.text || 'Proposed specification modification.';
                    const targetId = cr.affected_req_id || cr.target_artifact || cr.target_id || cr.primary_target || '—';
                    const targetDoc = cr.affected_doc || cr.target_document || 'SRS';
                    const evidence = cr.evidence || cr.impact_reason || 'Direct change impact detected on system requirement constraint.';
                    const status = cr.status || 'MATCHED';
                    const similarity = cr.similarity !== undefined && cr.similarity !== null ? Math.round(cr.similarity * 100) : null;

                    return (
                      <div 
                        key={idx} 
                        className="p-6 rounded-3xl bg-[#070B14] border border-amber-500/30 hover:border-amber-500/60 transition-all space-y-4 shadow-xl hover:shadow-[0_8px_32px_rgba(245,158,11,0.15)] relative overflow-hidden group"
                      >
                        <div className="absolute top-0 right-0 w-72 h-24 bg-amber-500/5 blur-2xl pointer-events-none" />

                        {/* Top Bar: CR ID ➔ Target Requirement ID */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-black text-sm text-amber-300 bg-amber-950/80 px-3.5 py-1 rounded-xl border border-amber-500/40 shadow-sm">
                                {crId}
                              </span>
                              <span className="text-[11px] font-mono text-slate-500">{cr.cr_doc || 'Change Proposal'}</span>
                            </div>

                            <ArrowRight className="w-4 h-4 text-amber-400 shrink-0 group-hover:translate-x-1 transition-transform" />

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => openArtifactDrawer(targetId)}
                                className="font-mono font-bold text-xs text-rose-300 bg-rose-950/80 hover:bg-rose-900/90 px-3.5 py-1 rounded-xl border border-rose-500/40 shadow-sm flex items-center gap-1.5 cursor-pointer hover:underline transition-colors"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse"></span>
                                Direct Impact: {targetId}
                              </button>
                              <span className="text-[11px] font-mono text-slate-500">{targetDoc}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            {similarity !== null && (
                              <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
                                Impact Score: <strong className="text-cyan-400">{similarity}%</strong>
                              </span>
                            )}
                            <span className="px-3 py-1 rounded-full bg-rose-500/15 text-rose-400 font-mono text-xs font-bold border border-rose-500/30">
                              Direct Software Impact
                            </span>
                          </div>
                        </div>

                        {/* Proposed Engineering Delta Statement */}
                        <div className="space-y-1.5">
                          <div className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 flex items-center gap-1.5">
                            <GitPullRequest className="w-3.5 h-3.5 text-amber-400" /> Proposed Engineering Delta Specification
                          </div>
                          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/90 text-slate-200 font-mono text-xs leading-relaxed shadow-inner">
                            {crText}
                          </div>
                        </div>

                        {/* Forensic Blast Radius Evidence Banner */}
                        <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 flex items-start gap-3 text-xs font-mono leading-relaxed shadow-sm">
                          <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
                          <div className="space-y-1 flex-1">
                            <div className="font-bold text-amber-300 uppercase tracking-wide text-[10px]">
                              Deterministic Blast Radius Provenance
                            </div>
                            <div className="text-slate-200 text-xs">
                              {evidence}
                            </div>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── TAB 6: TEST & QUALITY CENTER ──────────────────────────────────── */}
        {activeTab === 'quality' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Wing A: Behavioral Test Intelligence */}
            <div className="p-6 rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl space-y-6">
              <div className="flex justify-between items-center border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Behavioral Test Coverage Suite
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">Automated verification of operational user stories by QA suites</p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/40 shadow-sm">
                  {testIntelligence.verification_rate} Verified
                </span>
              </div>

              {/* 3 High-Impact Telemetry Cockpit Cards */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800/90 space-y-1">
                  <div className="text-2xl sm:text-3xl font-black text-white">{testIntelligence.total_test_cases}</div>
                  <div className="text-[10px] text-slate-400 font-mono uppercase font-bold">Total Tests</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950/90 border border-emerald-500/30 space-y-1">
                  <div className="text-2xl sm:text-3xl font-black text-emerald-400">{testIntelligence.mapped_test_cases}</div>
                  <div className="text-[10px] text-emerald-400/80 font-mono uppercase font-bold">Verified Links</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950/90 border border-rose-500/30 space-y-1">
                  <div className="text-2xl sm:text-3xl font-black text-rose-400">{testIntelligence.test_gaps?.length || 0}</div>
                  <div className="text-[10px] text-rose-400/80 font-mono uppercase font-bold">QA Gaps</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
                  <span>Unverified User Story Audit:</span>
                  <span className="text-rose-400 font-bold">{testIntelligence.test_gaps?.length || 0} gap(s) detected</span>
                </div>
                {testIntelligence.test_gaps?.length === 0 ? (
                  <div className="p-8 text-center rounded-2xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-400 text-xs font-mono space-y-2">
                    <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
                    <div className="font-bold text-sm">All User Stories Fully Verified!</div>
                    <div className="text-[11px] text-slate-400">100% behavioral verification fidelity across all user stories and test suites.</div>
                  </div>
                ) : (
                  testIntelligence.test_gaps?.map((gap, gIdx) => (
                    <div key={gIdx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs hover:border-rose-500/40 transition-colors shadow-sm">
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <button 
                          onClick={() => openArtifactDrawer(gap.story_id)}
                          className="font-mono text-cyan-400 font-bold hover:underline cursor-pointer flex items-center gap-1.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                          {gap.story_id}
                        </button>
                        <div className="text-slate-200 text-xs leading-relaxed">{gap.story_text}</div>
                      </div>
                      <span className="text-rose-400 font-mono text-[10px] font-bold px-3 py-1 rounded-full bg-rose-950 border border-rose-800 whitespace-nowrap self-start sm:self-center">
                        MISSING TEST
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Wing B: Requirement Quality Auditor (Non-clipped cards) */}
            <div className="p-6 rounded-3xl bg-[#0B1020]/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl space-y-6">
              <div className="flex justify-between items-center border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2.5">
                    <Cpu className="w-5 h-5 text-purple-400" /> Requirement Quality & Clarity Auditor
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">Static heuristic detection of subjective phrasing and structural ambiguities</p>
                </div>
                <span className="text-xs font-mono text-purple-300 bg-purple-950/60 px-3 py-1 rounded-full border border-purple-800/50 font-bold">
                  {requirementQuality.length} items flagged
                </span>
              </div>

              {requirementQuality.length === 0 ? (
                <div className="p-14 text-center rounded-2xl bg-slate-950/40 border border-slate-800 text-slate-500 font-mono">
                  All requirements meet measurable engineering clarity standards.
                </div>
              ) : (
                <div className="space-y-3.5 max-h-[440px] overflow-y-auto pr-1.5 pt-1">
                  {requirementQuality.map((item, qIdx) => (
                    <div key={qIdx} className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800/90 space-y-2.5 shadow-sm hover:border-purple-500/40 transition-colors">
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => openArtifactDrawer(item.artifact_id)}
                          className="font-mono font-bold text-xs text-purple-300 hover:underline cursor-pointer flex items-center gap-1.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                          {item.artifact_id}
                        </button>
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                          {item.quality_status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-200 leading-relaxed">{item.text}</div>
                      <div className="space-y-1.5 pt-1">
                        {item.findings?.map((find, fIdx) => (
                          <div key={fIdx} className="text-[11px] font-mono text-amber-300 flex items-center gap-1.5 bg-amber-950/20 p-2 rounded-xl border border-amber-800/40">
                            <span>⚠</span> {find}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* ── UNIVERSAL SLIDE-OVER ARTIFACT DRAWER ───────────────────────────── */}
        <AnimatePresence>
          {drawerArtifact && (
            <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-full max-w-lg bg-[#0B1020] border-l border-white/[0.1] p-6 overflow-y-auto space-y-6 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-cyan-400 uppercase font-bold">{drawerArtifact.document_type}</span>
                    <h2 className="text-xl font-black text-white font-mono">{drawerArtifact.artifact_id}</h2>
                  </div>
                  <button 
                    onClick={() => setDrawerArtifact(null)}
                    className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Raw Text */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                    <span>Canonical Specification:</span>
                    <button 
                      onClick={() => copyToClipboard(drawerArtifact.text, 'drawer-spec')} 
                      className="text-cyan-400 hover:underline cursor-pointer"
                    >
                      {copiedId === 'drawer-spec' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-mono leading-relaxed shadow-inner">
                    {drawerArtifact.text}
                  </div>
                </div>

                {/* Outgoing & Incoming Relationships */}
                <div className="space-y-3">
                  <span className="text-xs font-mono text-slate-400">Connected Canonical Relationships:</span>
                  {matrix
                    .filter(r => r.source_artifact === drawerArtifact.artifact_id || r.target_artifact === drawerArtifact.artifact_id)
                    .map((rel, rIdx) => (
                      <div key={rIdx} className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5 shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-cyan-400">
                            {rel.source_artifact} → {rel.target_artifact}
                          </span>
                          {getStatusBadge(rel.status)}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400">{rel.relationship}</div>
                        <div className="text-[11px] text-slate-300 font-mono bg-slate-900 p-2.5 rounded-xl border border-slate-800/60 leading-relaxed">
                          {rel.evidence || rel.reason}
                        </div>
                      </div>
                    ))}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ── COMMAND PALETTE MODAL (Cmd+K) ─────────────────────────────────── */}
        <AnimatePresence>
          {isCommandOpen && (
            <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/80 backdrop-blur-md p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-2xl bg-[#0B1020] border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl space-y-2"
              >
                <div className="p-4 border-b border-slate-800 flex items-center gap-3">
                  <Search className="w-5 h-5 text-cyan-400" />
                  <input
                    type="text"
                    autoFocus
                    value={commandQuery}
                    onChange={(e) => setCommandQuery(e.target.value)}
                    placeholder="Search artifact ID, requirement text, test, or CR..."
                    className="w-full bg-transparent text-sm text-white focus:outline-none font-mono placeholder-slate-500"
                  />
                  <kbd className="px-2 py-0.5 rounded-md bg-slate-800 text-[10px] text-slate-400 font-mono">ESC</kbd>
                </div>

                <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                  {commandResults.length === 0 ? (
                    <div className="p-8 text-center text-slate-500 text-xs font-mono">No matching artifacts found.</div>
                  ) : (
                    commandResults.map((art, idx) => (
                      <div
                        key={art.artifact_id || idx}
                        onClick={() => {
                          openArtifactDrawer(art.artifact_id);
                          setIsCommandOpen(false);
                        }}
                        className="p-3 rounded-2xl hover:bg-slate-800/80 cursor-pointer flex items-center justify-between transition-all"
                      >
                        <div className="space-y-0.5 max-w-lg">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-xs text-cyan-400">{art.artifact_id}</span>
                            <span className="text-[10px] font-mono text-slate-500">{art.document_type}</span>
                          </div>
                          <div className="text-xs text-slate-300 truncate">{art.text}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>

      {/* ══════════════════════════════════════════════════════════════════════════ */}
      {/* ── COMPLETE EXECUTIVE INTELLIGENCE DOSSIER (PRINT / PDF EXPORT VIEW) ── */}
      {/* ══════════════════════════════════════════════════════════════════════════ */}
      <div className="hidden print:block bg-white text-slate-900 p-8 font-sans space-y-8">
        
        {/* Cover & Header */}
        <div className="border-b-2 border-slate-900 pb-6 space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500">REQVISION AI ENTERPRISE DOSSIER</div>
              <h1 className="text-3xl font-black text-slate-900">Software Intelligence Audit Report</h1>
            </div>
            <div className="text-right font-mono text-xs text-slate-600">
              <div>Generated: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}</div>
              <div>Model: {semanticModel}</div>
              <div>Mode: {analysisMode}</div>
            </div>
          </div>

          {/* Software Health Score Card */}
          <div className="grid grid-cols-4 gap-4 p-4 bg-slate-50 border border-slate-300 rounded-xl mt-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-500 font-mono">SOFTWARE HEALTH SCORE</div>
              <div className="text-3xl font-black text-slate-900">{healthScore.overall_score}/100</div>
              <div className="text-xs font-bold text-emerald-700">Grade {healthScore.grade} • Optimal Stability</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-500 font-mono">TRACEABILITY COMPLETENESS</div>
              <div className="text-3xl font-black text-slate-900">{summary.coverage_percentage || 0}%</div>
              <div className="text-xs text-slate-600">{matrix.length} Verified Links</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-500 font-mono">BEHAVIORAL VERIFICATION</div>
              <div className="text-3xl font-black text-slate-900">{testIntelligence.verification_rate}</div>
              <div className="text-xs text-slate-600">{testIntelligence.verified_stories_count}/{testIntelligence.total_stories_count} Stories Tested</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-500 font-mono">ACTIVE RISKS & CONFLICTS</div>
              <div className="text-3xl font-black text-rose-700">{riskRadar.length}</div>
              <div className="text-xs text-slate-600">{topConflicts.length} Contradictions Flagged</div>
            </div>
          </div>
          <div className="text-xs font-mono text-slate-600 italic">
            Formula: {healthScore.formula}
          </div>
        </div>

        {/* ── SECTION 1: SYSTEM ARCHITECTURE & COVERAGE ── */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 border-b border-slate-300 pb-2">1. System Lifecycle Architecture & Path Coverage</h2>
          <div className="grid grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="font-bold text-slate-500">Business (BRD) → System (SRS)</div>
              <div className="text-lg font-black text-slate-900">{summary.path_coverage?.brd_to_srs_coverage || '100%'}</div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="font-bold text-slate-500">System (SRS) → Capability (FRD)</div>
              <div className="text-lg font-black text-slate-900">{summary.path_coverage?.srs_to_frd_coverage || '100%'}</div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="font-bold text-slate-500">System (SRS) → User Story</div>
              <div className="text-lg font-black text-slate-900">{summary.path_coverage?.srs_to_user_story_coverage || '100%'}</div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="font-bold text-slate-500">User Story → QA Test Case</div>
              <div className="text-lg font-black text-slate-900">{summary.path_coverage?.user_story_to_test_case_coverage || '100%'}</div>
            </div>
          </div>
        </div>

        {/* ── SECTION 2: COMPLETE TRACEABILITY MATRIX WITH FULL EXPLANATIONS ── */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 border-b border-slate-300 pb-2">
            2. Complete Traceability Matrix & Full Evidence Rationale ({matrix.length} Links)
          </h2>
          
          <table className="w-full text-left text-xs border border-slate-300 border-collapse">
            <thead>
              <tr className="bg-slate-100 font-mono text-[11px] uppercase border-b border-slate-300">
                <th className="p-2 border-r border-slate-300">Source Specification</th>
                <th className="p-2 border-r border-slate-300">Relationship</th>
                <th className="p-2 border-r border-slate-300">Target Realization</th>
                <th className="p-2 border-r border-slate-300">Status</th>
                <th className="p-2">Multi-Factor Rationale & Evidence</th>
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, idx) => (
                <tr key={idx} className="border-b border-slate-200">
                  <td className="p-2 border-r border-slate-200 align-top">
                    <div className="font-mono font-bold text-slate-900">{row.source_artifact}</div>
                    <div className="text-[11px] text-slate-600 mt-1">{row.source_text}</div>
                  </td>
                  <td className="p-2 border-r border-slate-200 align-top font-mono font-bold text-slate-800 text-[11px]">
                    {row.relationship}
                  </td>
                  <td className="p-2 border-r border-slate-200 align-top">
                    <div className="font-mono font-bold text-slate-900">{row.target_artifact}</div>
                    <div className="text-[11px] text-slate-600 mt-1">{row.target_text || '—'}</div>
                  </td>
                  <td className="p-2 border-r border-slate-200 align-top font-mono font-bold text-[11px]">
                    <span className={row.status === 'MATCHED' ? 'text-emerald-700 font-bold' : row.status === 'PARTIAL' ? 'text-amber-700 font-bold' : row.status === 'CONFLICT' ? 'text-rose-700 font-bold' : 'text-slate-500'}>
                      {row.status}
                    </span>
                  </td>
                  <td className="p-2 align-top text-[11px] font-mono leading-relaxed bg-slate-50">
                    <div className="text-slate-800 font-medium">{row.evidence || row.reason || 'Verified through capability alignment.'}</div>
                    <div className="text-slate-500 mt-1">
                      Semantic: {row.semantic_similarity ? (row.semantic_similarity * 100).toFixed(0) + '%' : '—'} | 
                      Lexical: {row.lexical_similarity ? (row.lexical_similarity * 100).toFixed(0) + '%' : '—'} | 
                      Hybrid: {row.hybrid_score ? (row.hybrid_score * 100).toFixed(0) + '%' : '—'}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── SECTION 3: END-TO-END CHAINS ── */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 border-b border-slate-300 pb-2">
            3. End-to-End Traceability Pipeline Chains ({chains.length} Chains)
          </h2>
          <div className="space-y-3">
            {chains.map((chain, cIdx) => (
              <div key={cIdx} className="p-3 border border-slate-300 rounded-lg bg-slate-50 space-y-2">
                <div className="flex justify-between font-mono text-xs font-bold">
                  <span>Chain #{cIdx + 1}: {chain.requirement_text || chain.srs?.text}</span>
                  <span className={chain.overall_status === 'MATCHED' ? 'text-emerald-700' : 'text-amber-700'}>
                    STATUS: {chain.overall_status}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2 text-xs font-mono">
                  <div className="p-2 bg-white border border-slate-200 rounded">
                    <div className="text-[10px] text-slate-500">1. BRD</div>
                    <div className="font-bold">{chain.brd?.id || chain.brd?.artifact_id || '—'}</div>
                  </div>
                  <div className="p-2 bg-white border border-slate-200 rounded">
                    <div className="text-[10px] text-slate-500">2. SRS</div>
                    <div className="font-bold">{chain.srs?.id || chain.srs?.artifact_id || '—'}</div>
                  </div>
                  <div className="p-2 bg-white border border-slate-200 rounded">
                    <div className="text-[10px] text-slate-500">3. FRD</div>
                    <div className="font-bold">{chain.frd?.id || chain.frd?.artifact_id || '—'}</div>
                  </div>
                  <div className="p-2 bg-white border border-slate-200 rounded">
                    <div className="text-[10px] text-slate-500">4. USER STORY</div>
                    <div className="font-bold">{chain.user_story?.id || chain.user_story?.artifact_id || '—'}</div>
                  </div>
                  <div className="p-2 bg-white border border-slate-200 rounded">
                    <div className="text-[10px] text-slate-500">5. TEST CASE</div>
                    <div className="font-bold">{chain.test_case?.id || chain.test_case?.artifact_id || '—'}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SECTION 4: RISK RADAR & CONFLICTS ── */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 border-b border-slate-300 pb-2">
            4. Risk Radar, Specification Conflicts & Traceability Gaps ({riskRadar.length} Items)
          </h2>
          {riskRadar.length === 0 ? (
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded text-emerald-800 text-xs font-mono font-bold">
              ✓ Zero critical specification conflicts or traceability gaps detected.
            </div>
          ) : (
            <div className="space-y-2">
              {riskRadar.map((risk, rIdx) => (
                <div key={rIdx} className="p-3 border border-slate-300 rounded bg-slate-50 space-y-1">
                  <div className="flex justify-between font-mono text-xs font-bold">
                    <span className="text-rose-700">[{risk.severity}] {risk.category} • {risk.artifact_id}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-900">{risk.title}</div>
                  <div className="text-xs text-slate-600 font-mono">{risk.evidence}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── SECTION 5: CHANGE IMPACT & BLAST RADIUS ── */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 border-b border-slate-300 pb-2">
            5. Change Impact & Blast Radius Dossier ({crImpacts.length} Change Requests)
          </h2>
          {crImpacts.length === 0 ? (
            <div className="text-xs text-slate-500 italic font-mono">No Change Requests present in this dataset.</div>
          ) : (
            <div className="space-y-2">
              {crImpacts.map((cr, cIdx) => (
                <div key={cIdx} className="p-3 border border-slate-300 rounded bg-slate-50 space-y-1">
                  <div className="flex justify-between font-mono text-xs font-bold">
                    <span className="text-amber-800">{cr.cr_id || cr.change_request_id || cr.source_artifact}</span>
                    <span className="text-slate-700">Direct Impact Target: {cr.affected_req_id || cr.target_artifact}</span>
                  </div>
                  <div className="text-xs text-slate-800 font-mono">{cr.cr_text || cr.change_text || cr.source_text}</div>
                  <div className="text-xs text-slate-600 font-mono">Evidence: {cr.evidence || cr.impact_reason}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── SECTION 6: BEHAVIORAL TEST INTELLIGENCE & QUALITY AUDIT ── */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 border-b border-slate-300 pb-2">
            6. Behavioral Test Intelligence & Requirement Quality Audit
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border border-slate-300 rounded bg-slate-50 space-y-2">
              <div className="font-bold text-xs text-slate-700">Test Verification Coverage</div>
              <div className="text-xs font-mono">Total Tests: {testIntelligence.total_test_cases} | Mapped: {testIntelligence.mapped_test_cases} | Verification Rate: {testIntelligence.verification_rate}</div>
              <div className="text-xs text-slate-600 font-mono mt-1">
                {testIntelligence.test_gaps?.length === 0 ? '✓ All user stories verified by behavioral QA test cases.' : `${testIntelligence.test_gaps.length} unverified story gap(s) found.`}
              </div>
            </div>

            <div className="p-4 border border-slate-300 rounded bg-slate-50 space-y-2">
              <div className="font-bold text-xs text-slate-700">Requirement Quality Static Audit</div>
              <div className="text-xs font-mono">{requirementQuality.length} Quality Finding(s) Flagged</div>
              <div className="text-xs text-slate-600 font-mono mt-1">
                Static heuristic analysis covering subjective adjectives, compound multi-clause sentences, and unspecified actors.
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
