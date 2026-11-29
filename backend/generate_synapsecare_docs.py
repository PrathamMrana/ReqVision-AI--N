"""
backend/generate_synapsecare_docs.py

Generates the 7 SynapseCare (Clinical AI Decision Support) blind validation documents.
Domain: Clinical AI Decision Support, ICU risk scoring, clinical protocols, physician workflows.

Contains exact adversarial failure class fixtures:
1. Conflation: Responsiveness vs Latency (200ms) vs Throughput (500 events/sec) vs Concurrency (300 sessions)
2. History Subtypes: Clinical rule-change audit history vs Configuration snapshots vs Execution audit
3. Behavioral verification: Rule-change history search (US) vs Approval test (TC) vs History search test (TC)
4. NFR contamination: Latency/Throughput NFRs vs functional user stories
5. REALIZED_BY precision: User stories reflecting specific behavior
6. VERIFIED_BY precision: Tests verifying specific behavioral actions
7. AFFECTS precision: Latency change request affecting latency requirement ONLY
8. Quantitative direction: 300 -> 500 concurrent sessions, 200ms -> 100ms latency
9. Quantitative dimensions: ms vs events/sec vs concurrent sessions
10. Governance states: PENDING, PROPOSED, UNRESOLVED, APPROVED
11. Ambiguous intent: "improve overall system performance" without metrics
12. Missing evidence: Predictive deterioration ICU scoring (no current target)
13. Chain truth & Canonical parity
"""

import os
from docx import Document

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "tests", "synapsecare_docs")
os.makedirs(OUTPUT_DIR, exist_ok=True)


def create_doc(title, content_lines):
    doc = Document()
    doc.add_heading(title, level=0)
    for line in content_lines:
        doc.add_paragraph(line)
    return doc


def main():
    # 01 BRD
    brd = create_doc("Business Requirements Document — SynapseCare Clinical AI Platform", [
        "BRD-001: The clinical AI platform shall provide real-time clinical decision support to attending physicians during patient consultations.",
        "BRD-002: The system shall maintain an immutable audit trail of all clinical rule changes including previous rule value, new rule value, modifying actor, and timestamp.",
        "BRD-003: The system shall respond within 200ms for all diagnostic queries at p95 to ensure clinical responsiveness.",
        "BRD-004: The diagnostic pipeline shall sustain a throughput of 500 diagnostic events per second under peak clinical load.",
        "BRD-005: The system shall support a minimum capacity of 300 concurrent physician user sessions simultaneously without service degradation.",
        "BRD-006: The platform engineering team shall improve overall system performance and make operations faster across all clinical wards.",
        "BRD-007: The ingestion service shall detect and prevent duplicate patient record submissions to eliminate double-counting in clinical analytics.",
        "BRD-008: Pending formal approval from medical governance board: the platform may incorporate experimental AI-generated treatment suggestions.",
    ])
    brd.save(os.path.join(OUTPUT_DIR, "01_BRD_SynapseCare.docx"))

    # 02 SRS
    srs = create_doc("Software Requirements Specification — SynapseCare Platform", [
        "REQ-101: The user interface shall display patient risk scores and risk category calculated by the AI diagnostic engine to attending physicians.",
        "REQ-102: The audit subsystem shall record a complete history of all clinical rule changes including actor identity, previous rule value, and new rule value for regulatory audit compliance.",
        "REQ-103: The system shall maintain p95 API response time under 200ms for all diagnostic query endpoints.",
        "REQ-104: The diagnostic stream ingestion service shall sustain 500 diagnostic events per second throughput under peak hospital load.",
        "REQ-105: The session management service shall support a minimum capacity of 300 concurrent physician user sessions without performance degradation.",
        "REQ-106: The record ingestion service shall detect and reject duplicate patient record submissions, discarding repeated records.",
        "REQ-107: The access control subsystem shall enforce role-based access control, preventing unauthorized physician access to restricted patient records.",
        "REQ-108: Proposed feature under review: the system may export de-identified patient research datasets for external academic collaboration.",
    ])
    srs.save(os.path.join(OUTPUT_DIR, "02_SRS_SynapseCare.docx"))

    # 03 FRD
    frd = create_doc("Functional Requirements Document — SynapseCare Subsystems", [
        "FS-201: The clinical AI diagnostic engine shall accept patient diagnostic queries, compute risk stratification scores, and return results within response time SLA for UI display.",
        "FS-202: The rule change audit module shall capture actor identity, timestamp, previous rule value, and new rule value for every clinical protocol modification.",
        "FS-203: The deduplication engine shall compute cryptographic hashes of incoming patient record fields and reject submission if a duplicate record is detected.",
        "FS-204: The security enforcement layer shall validate physician specialty credentials and role permissions before granting access to restricted patient medical charts.",
        "FS-205: The throughput autoscaling controller shall dynamically scale diagnostic worker instances to sustain 500 events per second under peak load.",
    ])
    frd.save(os.path.join(OUTPUT_DIR, "03_FRD_SynapseCare.docx"))

    # 04 User Stories
    us = create_doc("User Stories — SynapseCare Platform", [
        "US-301: As a physician, I want to view patient risk score and AI diagnosis on the clinical dashboard so I can make informed patient care decisions.",
        "US-302: As a compliance officer, I want to search the clinical rule change history by date range and actor so I can verify regulatory audit compliance.",
        "US-303: As a system administrator, I want duplicate patient record submissions to be automatically detected and rejected so data integrity is preserved.",
        "US-304: As a physician, I want unauthorized access to restricted patient charts to be blocked when specialty permissions are missing.",
        "US-305: As a clinical data engineer, I want the processing pipeline to maintain throughput above 500 events per second during peak emergency hours.",
        "US-306: As a department head, I want the system to approve or reject submitted clinical treatment protocols after peer review.",
    ])
    us.save(os.path.join(OUTPUT_DIR, "04_User_Stories_SynapseCare.docx"))

    # 05 Test Cases
    tc = create_doc("Test Cases & Verification Scenarios — SynapseCare Platform", [
        "TC-401: Verify that the clinical dashboard correctly displays patient risk score and confidence interval for an attending physician query.",
        "TC-402: Verify that searching the clinical rule change history returns chronologically ordered records containing modifying actor, old value, and new value.",
        "TC-403: Verify that submitting an identical patient record twice results in the second submission being rejected with duplicate record error.",
        "TC-404: Verify that a physician without specialty authorization receives an access denied response when attempting to open restricted patient files.",
        "TC-405: Verify that a department supervisor can approve or reject a submitted clinical treatment protocol following peer review sign-off.",
        "TC-406: Verify that diagnostic throughput remains above 500 events per second under a sustained load test without dropped events.",
    ])
    tc.save(os.path.join(OUTPUT_DIR, "05_Test_Cases_SynapseCare.docx"))

    # 06 Change Requests
    cr = create_doc("Change Requests — SynapseCare System Evolution", [
        "CR-501: Increase capacity of maximum concurrent physician sessions from 300 to 500 concurrent users to accommodate multi-hospital expansion.",
        "CR-502: Reduce p95 API response time from 200ms to 100ms for all diagnostic query endpoints to accelerate real-time telemetry processing.",
        "CR-503: Increase diagnostic event throughput from 500 to 800 events per second to process higher volume sensor streams.",
        "CR-504: Implement predictive deterioration risk scoring for ICU patients based on continuous vital sign trends.",
    ])
    cr.save(os.path.join(OUTPUT_DIR, "06_Change_Requests_SynapseCare.docx"))

    # 07 Meeting Minutes
    mom = create_doc("Meeting Minutes & Architectural Decisions — SynapseCare Governance", [
        "DEC-601: Architecture team confirmed and approved the implementation of clinical decision support dashboard using React with real-time websocket updates.",
        "DEC-602: Clinical committee discussed whether to adopt autonomous AI prescription generation. Medical legal counsel raised liability issues; no consensus reached and item was tabled without decision.",
        "DEC-603: Architecture working group proposed adding configuration snapshot history for system environment variables. Proposal under review and not yet finalized.",
    ])
    mom.save(os.path.join(OUTPUT_DIR, "07_Meeting_Minutes_SynapseCare.docx"))

    print(f"Generated 7 SynapseCare documents in {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
