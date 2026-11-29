<div align="center">

# 🚀 ReqVision AI
### Autonomous Software Traceability & Architecture Intelligence Platform

**From High-Level PRDs to Automated Tests — Reconstructing the Living Knowledge Graph in < 400ms.**

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Python](https://img.shields.io/badge/Python_3.13-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)
[![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![HuggingFace](https://img.shields.io/badge/all--mpnet--base--v2-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black)](https://huggingface.co/sentence-transformers/all-mpnet-base-v2)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br />

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://req-vision-ai.vercel.app)
&nbsp;&nbsp;
[![GitHub Repo](https://img.shields.io/badge/📂_GitHub_Repository-181717?style=for-the-badge&logo=github)](https://github.com/PrathamMrana/ReqVision-AI--N)
&nbsp;&nbsp;
[![Backend Status](https://img.shields.io/badge/⚙️_Backend_API-Active-success?style=for-the-badge)](http://localhost:5001)

<br />

<p align="center">
  <img src="docs/images/landing_hero.png" width="95%" alt="ReqVision AI Hero Interface" style="border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,0.6);" />
</p>

*Zero AI Hallucinations. 100% Deterministic Parity. Air-Gapped & On-Premise Ready.*

</div>

---

## 📌 Executive Summary

In enterprise software engineering and high-assurance domains (Aerospace, Defense, MedTech, FinTech), requirements constantly evolve. Traditional teams track compliance with **manual Excel Requirements Traceability Matrices (RTMs)** or brittle JIRA links. 

* The spreadsheet goes stale within a week.
* Features get implemented, but **zero automated tests** are written to verify them.
* A 2-line Change Request breaks downstream microservices with zero blast-radius visibility.
* Preparing for SOC 2, ISO 26262, or FDA audits takes **4 to 6 weeks of manual scramble**.

**ReqVision AI** eliminates manual RTMs by autonomously ingesting raw specifications (`.docx`, `.pdf`, `.txt`) and mathematically reconstructing a **6-tier living knowledge graph**:

$$\mathbf{Business\ Goals\ (BRD)} \longrightarrow \mathbf{System\ Specs\ (SRS)} \longrightarrow \mathbf{Capabilities\ (FRD)} \longrightarrow \mathbf{User\ Stories} \longrightarrow \mathbf{Automated\ Tests\ (TC)} \longrightarrow \mathbf{Change\ Requests\ (CR)}$$

---

## 📸 Visual Product Showcase

### 1. Keynote Landing Experience & Live Pipeline Simulator
> An interactive 4-node visual pipeline (`PRD` $\rightarrow$ `SRS` $\rightarrow$ `CODE` $\rightarrow$ `TEST`) simulating nominal verification, silent test gap interception, and change impact blast radius containment in real time.

<p align="center">
  <img src="docs/images/landing_hero.png" width="95%" alt="Landing Page and Interactive Simulator" style="border-radius: 10px; border: 1px solid rgba(255,255,255,0.1);" />
</p>

---

### 2. Executive Dashboard & 5-Pillar Software Health Score
> Objective, mathematically weighted health score (0–100) combining multi-tier completeness, verification coverage, implementation fidelity, and architectural conflict stability.

<p align="center">
  <img src="docs/images/dashboard_overview.png" width="95%" alt="Dashboard Overview & Health Score" style="border-radius: 10px; border: 1px solid rgba(255,255,255,0.1);" />
</p>

---

### 3. Interactive Multi-Tier Traceability Matrix
> Full-spectrum matrix table with real-time filtering (`MATCHED`, `PARTIAL`, `CONFLICT`, `UNMAPPED`), dense cosine similarity scores, lexical overlap percentages, and forensic evidence drawers.

<p align="center">
  <img src="docs/images/traceability_matrix.png" width="95%" alt="Traceability Matrix Table" style="border-radius: 10px; border: 1px solid rgba(255,255,255,0.1);" />
</p>

---

### 4. Requirement Drift & Scope Impact Analytics
> Pinpoints exact requirement additions, removals, modifications, and ambiguity quality scores with category-level risk breakdowns.

<p align="center">
  <img src="docs/images/impact_analytics.png" width="95%" alt="Scope Impact Analytics" style="border-radius: 10px; border: 1px solid rgba(255,255,255,0.1);" />
</p>

---

### 5. Audit-Ready 43-Page Compliance Dossier (Exportable PDF)
> Instant single-click PDF export generated with ReportLab. Contains mathematical score compositions, risk radar tables, and canonical trace evidence ready for ISO 26262, DO-178C, or SOC 2 audits.

<p align="center">
  <img src="docs/images/compliance_report.png" width="95%" alt="Audit Compliance Dossier" style="border-radius: 10px; border: 1px solid rgba(255,255,255,0.1);" />
</p>

---

## ⚡ Core Flagship Capabilities

### 📡 1. Silent Gap Radar™ (Automated QA Blindspot Interceptor)
- **The Problem:** A developer merges a user story, but no automated test is ever created to verify it. The feature ships to customers untested.
- **The Solution:** ReqVision traces downstream:
  $$\text{Business Goal} \longrightarrow \text{Specification} \longrightarrow \text{Capability Code} \centernot\longrightarrow \text{QA Test}$$
  If capability code exists but has **zero mapped automated tests**, ReqVision explicitly flags it as `UNMAPPED` with a high-priority risk alert rather than hallucinating a false match.

### 💥 2. Blast Radius Engine™ (`AFFECTS` Impact Modeling)
- When a Change Request (`CR-xxx`) or architecture refactor is submitted:
  1. Identifies **Direct Impact**: The exact parameter, quantitative threshold, or constraint altered.
  2. Propagates **Derived Impact**: Traces downstream dependencies across functional capabilities.
  3. Targets **Re-Verification Tests**: Identifies the exact 2 or 3 test cases to re-run, keeping the remaining 5,000 tests isolated to save CI/CD compute costs.

### 💬 3. Ask ReqVision™ ("Ask Your Software")
- Query the living software architecture in natural language.
- **Strict Zero-Hallucination Contract:** Answers are synthesized directly from verified canonical graph edges. If evidence is insufficient, it explicitly responds:
  > *"Insufficient project evidence to verify this requirement."*

### 🌓 4. DualPerspective OS™ (Business ⇄ Engineering Mode)
- **Business View:** Tailored for Product Owners, VPs, and Compliance Officers. Displays feature completion %, risk exposure level, and audit readiness status.
- **Engineering View:** Tailored for Chief Architects and Tech Leads. Displays raw vector cosine similarities, lexical n-gram overlap, contract edge types (`IMPLEMENTED_BY`, `VERIFIED_BY`), and JSON schemas.

---

## 🔬 Under the Hood: The AI & NLP Engine

```mermaid
flowchart TD
    A["Raw Engineering Documents<br/>(.docx, .pdf, .txt)"] --> B["1. Document Tier Classifier<br/>(BRD vs SRS vs FRD vs Stories vs Tests)"]
    B --> C["2. Artifact Extraction & Normalization<br/>(Actors, Actions, Objects, Constraints)"]
    C --> D["3. Type-Safe Layer Filter<br/>(Enforces Strict Hierarchy Rules)"]
    D --> E["4. Hybrid Scoring Engine<br/>Semantic (60%) + Lexical (25%) + Intent (15%)"]
    E --> F["5. Hard Forensic Precision Gates<br/>Negation Check • History Subtype • Bounds"]
    F --> G["6. Single Canonical Store<br/>MATCHED • PARTIAL • CONFLICT • UNMAPPED"]
    G --> H["Projections: 3D Graph • Matrix • Radar • PDF Dossier"]

    style A fill:#0f172a,color:#fff
    style B fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#fff
    style C fill:#0f172a,color:#fff
    style D fill:#14532d,color:#fff
    style E fill:#312e81,stroke:#a855f7,stroke-width:2px,color:#fff
    style F fill:#7f1d1d,stroke:#ef4444,stroke-width:2px,color:#fff
    style G fill:#064e3b,stroke:#10b981,stroke-width:2px,color:#fff
    style H fill:#18181b,color:#fff
```

### 1. Dense Semantic Embeddings (Bi-Encoder Architecture)
- **Model:** `sentence-transformers/all-mpnet-base-v2` (768-dimensional dense vectors).
- **Why not generic LLM APIs (OpenAI/Claude)?**
  - **Determinism:** LLM APIs are non-deterministic; running verification twice on the same PRD must produce the exact same mathematical graph every time.
  - **Air-Gapped Privacy:** Regulated aerospace, banking, and medical clients **cannot transmit proprietary IP to cloud AI APIs**. ReqVision runs 100% locally in-process.
  - **Latency & Cost:** Pairwise LLM inference for 500 requirements costs dollars and minutes. ReqVision computes vector dot-products in **< 400ms** at zero marginal cost.

### 2. The Hybrid Decision Formula
$$\mathbf{\text{Match Score}} = (0.60 \times S_{\text{sem}}) + (0.25 \times S_{\text{lex}}) + (0.15 \times S_{\text{intent}})$$

- **$S_{\text{sem}}$ (Dense Semantic):** Cosine similarity between normalized 768-D embeddings.
- **$S_{\text{lex}}$ (Sparse Lexical):** Jaccard token overlap of domain-specific keywords and acronyms (`OAuth 2.0`, `JWT`, `AES-256`, `HIPAA`).
- **$S_{\text{intent}}$ (Grammatical Intent):** Alignment of extracted Subject $\rightarrow$ Action $\rightarrow$ Object triples (`[Action: Revoke, Object: Session]`).

### 3. The 4 Forensic Precision Gates
Even with a high similarity score ($>0.85$), candidate pairs must pass 4 hard gates before a `MATCHED` edge is granted:
1. **Polarity & Negation Gate (`negation_detector.py`):** Catches opposing rules (e.g., *"Guest checkout allowed"* vs *"Guest checkout prohibited"*). Prevents false positive matches on opposite requirements and flags an explicit **`CONFLICT`**.
2. **History Subtype Disambiguation:** Differentiates `RULE_CHANGE_HISTORY` from `CONFIG_SNAPSHOT_HISTORY`. Embeddings cluster on the word "history", but ReqVision strictly disallows cross-subtype matching.
3. **Behavioral Verification Contract:** Tests must explicitly exercise the capability's action and outcome, preventing approval stories from falsely linking to audit tests.
4. **Quantitative Bounds Checking:** Compares extracted numerical constraints (`3600s`, `2000 req/s`, `p99 < 200ms`).

---

## 📊 5-Pillar Software Health Score

ReqVision computes an objective, weighted index (0 to 100):

| Pillar | Weight | Description |
|---|---|---|
| **Multi-Tier Traceability Completeness** | **30%** | Proportion of requirements that trace seamlessly from PRD down to QA test |
| **Automated Verification Coverage** | **25%** | Percentage of user stories with active, verified automated test cases |
| **Implementation Fidelity** | **20%** | Verification that specifications correspond to functional capabilities |
| **Architectural Conflict Stability** | **15%** | Deductions for contradictory requirements or unresolved governance decisions |
| **NFR Performance Assurance** | **10%** | Validation of quantitative performance, latency, and throughput bounds |

---

## 💻 Tech Stack & Architecture

### Frontend
- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 (Obsidian & Luxury Palette)
- **Animations:** Framer Motion (`AnimatePresence`, 3D keyframe physics)
- **Icons:** Lucide React
- **Visualization:** Recharts & Interactive 3D Particle Wave Canvas

### Backend & AI Pipeline
- **Runtime:** Python 3.13 + Flask
- **Embedding Model:** `sentence-transformers/all-mpnet-base-v2` (PyTorch, 768-D)
- **NLP & Tokenization:** NLTK, regex tokenizers, Part-of-Speech taggers
- **Document Extractors:** `python-docx`, `pypdf`, `PyPDF2`
- **PDF Engine:** ReportLab (43-page compliance dossier generator)

---

## 🛠️ Quickstart & Local Setup

### Prerequisites
- **Node.js** $\ge 18$
- **Python** $\ge 3.10$

### 1. Clone the Repository
```bash
git clone https://github.com/PrathamMrana/ReqVision-AI--N.git
cd ReqVision-AI-main
```

### 2. Start the Backend API
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Run offline in-process mode (loads local all-mpnet-base-v2 cache instantly)
HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 python app.py
```
*API runs on `http://127.0.0.1:5001`*

### 3. Start the Frontend Application
```bash
cd ../frontend
npm install
npm run dev
```
*Frontend runs on `http://localhost:5173`*

---

## 🧪 Blind Validation & Testing

ReqVision AI was rigorously evaluated across 4 completely unseen synthetic enterprise domains with zero hardcoded rules:
1. **Online Library Circulation System:** Tested fine calculations, loan quotas, and session renewals.
2. **CampusRide Transit & Shuttle Dispatch:** Tested booking cancellations, driver dispatch, and route rescheduling.
3. **Hospital Patient Management System (PMS):** Tested HIPAA compliance, physician access control, and emergency overrides.
4. **VaultCore Financial Regulatory Vault:** Tested HSM key rotations, multi-signature approvals, and immutable audit logs.

Across all adversarial tests, the engine achieved **100% precision on adversarial negation pairs**, correctly rejected semantic distractors, and mapped downstream blast radius cascades without graph flattening.

---

## 👥 Contributors & Author

* **Pratham Rana** — Lead Architect & Full-Stack AI Engineer
  * GitHub: [@PrathamMrana](https://github.com/PrathamMrana)
  * Project Repository: [ReqVision-AI--N](https://github.com/PrathamMrana/ReqVision-AI--N)

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
