"""
backend/utils/forensic_trace.py

Reusable forensic diagnostic tool for ReqVision AI.

Answers:
  "Why did source X map to target Y?"
  "Why was target Z rejected?"

Shows the complete per-relationship pipeline trace:
  source representation → candidate pool → scores → gates → final decision

Usage (CLI):
  python -m utils.forensic_trace "source artifact text" "target artifact text" RELATIONSHIP_TYPE

Usage (API):
  from utils.forensic_trace import trace_relationship
  report = trace_relationship(source_text, target_text, relationship_type)
  print(report)

NO dataset-specific logic. Operates generically on artifact text.
"""

import json
import re
from typing import Optional

from utils.evidence_fusion import (
    extract_actions,
    extract_actors,
    extract_contexts,
    extract_entities,
    extract_history_subjects,
    extract_governance_state,
    classify_nfr,
    evaluate_action_alignment,
    evaluate_entity_alignment,
    evaluate_actor_alignment,
    evaluate_context_alignment,
    evaluate_behavioral_verification,
    evaluate_precise_change_impact,
    evaluate_candidate_relevance_gate,
    compute_capability_identity_score,
    SPECIALIZED_CAPABILITIES,
    INCOMPATIBLE_ACTION_PAIRS,
    NFR_PATTERNS,
)
from utils.negation_detector import (
    extract_policy_polarity,
    check_polarity_conflict,
    check_numeric_conflict,
    extract_numeric_constraints,
)


def _fmt(val) -> str:
    if isinstance(val, set):
        return "{" + ", ".join(sorted(val)) + "}" if val else "{}"
    if isinstance(val, float):
        return f"{val:.4f}"
    return str(val)


def trace_relationship(
    source_text: str,
    target_text: str,
    relationship_type: str = "TRACEABLE_TO",
    semantic_sim: Optional[float] = None,
    lexical_sim: float = 0.0,
    shared_intents: Optional[set] = None,
) -> str:
    """
    Produces a human-readable forensic trace for a single source→target pair.

    Parameters:
        source_text      : Full text of the source artifact
        target_text      : Full text of the target artifact
        relationship_type: TRACEABLE_TO | IMPLEMENTED_BY | REALIZED_BY |
                           VERIFIED_BY | AFFECTS | RELATED_TO
        semantic_sim     : Semantic similarity score (None if engine unavailable)
        lexical_sim      : Lexical similarity score
        shared_intents   : Shared intent categories (set), or None
    """
    si = shared_intents or set()
    sem = semantic_sim if semantic_sim is not None else lexical_sim

    lines = []
    lines.append("=" * 72)
    lines.append("REQVISION AI — FORENSIC RELATIONSHIP TRACE")
    lines.append(f"Relationship Type : {relationship_type}")
    lines.append("=" * 72)

    # ── Source representation ──────────────────────────────────────────────
    lines.append("\n[SOURCE ARTIFACT]")
    lines.append(f"  Text    : {source_text[:200]}{'...' if len(source_text) > 200 else ''}")
    src_actions  = extract_actions(source_text)
    src_actors   = extract_actors(source_text)
    src_contexts = extract_contexts(source_text)
    src_entities = extract_entities(source_text)
    src_history  = extract_history_subjects(source_text)
    src_gov, src_gov_desc = extract_governance_state(source_text)
    src_nfr      = classify_nfr(source_text)
    src_polarity = extract_policy_polarity(source_text)
    src_nums     = extract_numeric_constraints(source_text)
    lines.append(f"  Actions       : {_fmt(src_actions)}")
    lines.append(f"  Actors        : {_fmt(src_actors)}")
    lines.append(f"  Contexts      : {_fmt(src_contexts)}")
    lines.append(f"  Entities      : {_fmt(src_entities)}")
    lines.append(f"  History Subs  : {_fmt(src_history)}")
    lines.append(f"  NFR Type      : {src_nfr}")
    lines.append(f"  Polarity      : {src_polarity}")
    lines.append(f"  Gov State     : {src_gov} — {src_gov_desc}")
    lines.append(f"  Numerics      : {src_nums}")

    # ── Target representation ──────────────────────────────────────────────
    lines.append("\n[TARGET ARTIFACT]")
    lines.append(f"  Text    : {target_text[:200]}{'...' if len(target_text) > 200 else ''}")
    tgt_actions  = extract_actions(target_text)
    tgt_actors   = extract_actors(target_text)
    tgt_contexts = extract_contexts(target_text)
    tgt_entities = extract_entities(target_text)
    tgt_history  = extract_history_subjects(target_text)
    tgt_gov, tgt_gov_desc = extract_governance_state(target_text)
    tgt_nfr      = classify_nfr(target_text)
    tgt_polarity = extract_policy_polarity(target_text)
    tgt_nums     = extract_numeric_constraints(target_text)
    lines.append(f"  Actions       : {_fmt(tgt_actions)}")
    lines.append(f"  Actors        : {_fmt(tgt_actors)}")
    lines.append(f"  Contexts      : {_fmt(tgt_contexts)}")
    lines.append(f"  Entities      : {_fmt(tgt_entities)}")
    lines.append(f"  History Subs  : {_fmt(tgt_history)}")
    lines.append(f"  NFR Type      : {tgt_nfr}")
    lines.append(f"  Polarity      : {tgt_polarity}")
    lines.append(f"  Gov State     : {tgt_gov} — {tgt_gov_desc}")
    lines.append(f"  Numerics      : {tgt_nums}")

    # ── Scores ────────────────────────────────────────────────────────────
    lines.append("\n[SIMILARITY SCORES]")
    lines.append(f"  Semantic sim  : {_fmt(semantic_sim) if semantic_sim is not None else 'N/A (engine unavailable)'}")
    lines.append(f"  Lexical sim   : {_fmt(lexical_sim)}")
    lines.append(f"  Hybrid proxy  : {_fmt(sem)}")
    lines.append(f"  Shared intents: {_fmt(si)}")

    # ── Gate evaluations ──────────────────────────────────────────────────
    lines.append("\n[GATE EVALUATIONS]")

    action_score, action_reason = evaluate_action_alignment(source_text, target_text)
    lines.append(f"  Action alignment    : {_fmt(action_score)} — {action_reason}")

    entity_score, entity_reason = evaluate_entity_alignment(source_text, target_text)
    lines.append(f"  Entity alignment    : {_fmt(entity_score)} — {entity_reason}")

    actor_score, actor_reason = evaluate_actor_alignment(source_text, target_text)
    lines.append(f"  Actor alignment     : {_fmt(actor_score)} — {actor_reason}")

    context_score, context_reason = evaluate_context_alignment(source_text, target_text)
    lines.append(f"  Context alignment   : {_fmt(context_score)} — {context_reason}")

    polarity_conflict, polarity_reason = check_polarity_conflict(source_text, target_text)
    lines.append(f"  Polarity conflict   : {polarity_conflict} — {polarity_reason}")

    num_result, num_reason = check_numeric_conflict(source_text, target_text)
    lines.append(f"  Numeric conflict    : {num_result} — {num_reason}")

    # Relationship-specific proof
    if relationship_type == "VERIFIED_BY":
        bv_score, bv_reason, bv_partial = evaluate_behavioral_verification(source_text, target_text)
        lines.append(f"  Behavioral verif    : {_fmt(bv_score)} (partial={bv_partial}) — {bv_reason}")

    if relationship_type == "AFFECTS":
        imp_ok, imp_score, imp_reason = evaluate_precise_change_impact(source_text, target_text)
        lines.append(f"  Change impact       : ok={imp_ok}, score={_fmt(imp_score)} — {imp_reason}")

    # ── Incompatible action pairs check ───────────────────────────────────
    lines.append("\n[INCOMPATIBLE PAIR CHECK]")
    primary_a = src_actions - {"history"}
    primary_b = tgt_actions - {"history"}
    triggered = []
    for g1, g2 in INCOMPATIBLE_ACTION_PAIRS:
        if (primary_a & g1 and primary_b & g2) or (primary_a & g2 and primary_b & g1):
            triggered.append(f"  {sorted(g1)} ✗ {sorted(g2)}")
    if triggered:
        lines.append("  TRIGGERED incompatible pairs:")
        lines.extend(triggered)
    else:
        lines.append("  No incompatible action pairs triggered")

    # ── History subtype compatibility ─────────────────────────────────────
    lines.append("\n[HISTORY SUBTYPE COMPATIBILITY]")
    if src_history and tgt_history:
        overlap = src_history & tgt_history
        if overlap:
            lines.append(f"  COMPATIBLE history subjects: {_fmt(overlap)}")
        else:
            lines.append(f"  INCOMPATIBLE: source={_fmt(src_history)} vs target={_fmt(tgt_history)}")
    else:
        lines.append(f"  Source: {_fmt(src_history)}  |  Target: {_fmt(tgt_history)}")

    # ── Candidate relevance gate ───────────────────────────────────────────
    lines.append("\n[CANDIDATE RELEVANCE GATE]")
    gate_pass, gate_reason = evaluate_candidate_relevance_gate(
        source_text, target_text, semantic_sim, lexical_sim, si, relationship_type
    )
    lines.append(f"  Gate result : {'PASS ✅' if gate_pass else 'REJECT ❌'}")
    lines.append(f"  Gate reason : {gate_reason}")

    # ── Capability identity estimate ───────────────────────────────────────
    if gate_pass:
        cap_score, is_exact = compute_capability_identity_score(
            action_score, entity_score, context_score, actor_score, sem, si
        )
        lines.append("\n[CAPABILITY IDENTITY SCORE]")
        lines.append(f"  Score       : {_fmt(cap_score)}")
        lines.append(f"  Is exact    : {is_exact}")

    # ── Governance state final check ───────────────────────────────────────
    lines.append("\n[GOVERNANCE FINAL CHECK]")
    if src_gov in ("PENDING", "REQUEST", "UNRESOLVED"):
        lines.append(f"  ⚠ Source governance state {src_gov} → relationship capped at PARTIAL (cannot be MATCHED)")
    else:
        lines.append(f"  Source gov state: {src_gov} — no cap applied")

    # ── Verdict ───────────────────────────────────────────────────────────
    lines.append("\n[VERDICT]")
    if not gate_pass:
        lines.append("  Decision : REJECTED → UNMAPPED (failed candidate relevance gate)")
    elif src_gov in ("PENDING", "REQUEST", "UNRESOLVED"):
        lines.append("  Decision : PARTIAL (governance cap)")
    elif is_exact and action_score >= 0.70:
        lines.append("  Decision : likely MATCHED (strong capability identity)")
    elif sem >= 0.45 and cap_score >= 0.35:
        lines.append("  Decision : likely MATCHED or PARTIAL (depends on composite threshold)")
    else:
        lines.append("  Decision : likely PARTIAL or UNMAPPED (insufficient evidence)")

    lines.append("=" * 72)
    return "\n".join(lines)


def trace_candidate_pool(source_text: str, candidates: list, relationship_type: str = "TRACEABLE_TO") -> str:
    """
    Traces why each candidate in a pool was accepted or rejected for a source artifact.

    Parameters:
        source_text      : Full text of the source artifact
        candidates       : List of dicts with at least {'artifact_id': ..., 'text': ...}
        relationship_type: Relationship type being evaluated
    """
    lines = ["=" * 72, "REQVISION AI — CANDIDATE POOL TRACE", "=" * 72]
    lines.append(f"Source: {source_text[:120]}...")
    lines.append(f"Relationship type: {relationship_type}")
    lines.append(f"Total candidates: {len(candidates)}\n")

    for i, cand in enumerate(candidates):
        cand_id   = cand.get("artifact_id", f"CAND-{i+1}")
        cand_text = cand.get("text", "")
        gate_pass, gate_reason = evaluate_candidate_relevance_gate(
            source_text, cand_text, None, 0.0, set(), relationship_type
        )
        action_score, action_reason = evaluate_action_alignment(source_text, cand_text)
        status = "PASS ✅" if gate_pass else "REJECT ❌"
        lines.append(f"  [{cand_id}] {status}")
        lines.append(f"    Gate  : {gate_reason}")
        lines.append(f"    Action: {_fmt(action_score)} — {action_reason}")
        lines.append("")

    lines.append("=" * 72)
    return "\n".join(lines)


if __name__ == "__main__":
    import sys
    if len(sys.argv) < 3:
        print("Usage: python -m utils.forensic_trace \"<source_text>\" \"<target_text>\" [RELATIONSHIP_TYPE]")
        sys.exit(1)
    src  = sys.argv[1]
    tgt  = sys.argv[2]
    rtype = sys.argv[3] if len(sys.argv) > 3 else "TRACEABLE_TO"
    print(trace_relationship(src, tgt, rtype))
