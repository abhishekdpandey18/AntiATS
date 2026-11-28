# AntiATS

**Domain-Calibrated, 100% Client-Side ATS Resume Audit & Scoring Engine**

[Live Demo](https://www.google.com/search?q=https://abhishekdpandey18.github.io/AntiATS/)

[License: MIT](https://www.google.com/search?q=LICENSE)

*Audit PDF, DOCX, TXT, and Markdown resumes directly in your browser against 114 role-specific industry standards—with mathematically reconciled score deductions, 15 ranked gaps, customizable judging rubrics, and a universal AI rewrite prompt.*

[Live Demo](https://www.google.com/search?q=https://abhishekdpandey18.github.io/AntiATS/) · [Scoring Rubric](https://www.google.com/search?q=%236-dimension-scoring-rubric) · [Judging Modes](https://www.google.com/search?q=%23judging-modes--custom-weights) · [Deploy to GitHub Pages](https://www.google.com/search?q=%23deploy-to-github-pages) · [Run Tests](https://www.google.com/search?q=%23automated-smoke-tests)


## Preview

| Light Mode (Alabaster) | Dark Mode (Studio) | 
| ----- | ----- | 
|  |  | 

| Audit Dashboard & 15-Point Gap Analysis | Live Fix Workbench & AI Prompt | 
| ----- | ----- | 
|  |  | 

> *Replace the images in `docs/` with your own screenshots after deploying.*

## Why AntiATS?

Most online ATS checkers upload your personal resume to third-party servers, output an opaque score with no math behind it, and apply identical generic rules whether you are a Kernel Engineer, SOC Analyst, or Investment Banking Analyst.

**AntiATS** takes a deterministic, transparent approach:

* **Zero Server Uploads:** Every `.pdf` (`pdf.js`), `.docx` (`mammoth.js`), `.txt`, and `.md` file is parsed locally in browser memory.

* **100% Reconciled Math:** Every audit starts at `100.0` points. Every point cut appears in an auditable **Score Deduction Ledger** where `100 - sum(deductions) === score` across all judging modes.

* **Role-Calibrated Standards:** Evaluates your resume against **24 industry domains and 114 target roles** with synonym/alias matching (`K8s` → `Kubernetes`, `Postgres` → `PostgreSQL`, `C#`/`.NET`, `SIEM`, `EDR`, `MITRE ATT&CK`, `eBPF`, `ROS2`, `GA4`, `SFDC`).

## Core Capabilities

| Module | What It Does | 
| ----- | ----- | 
| **Multi-Format Local Parser** | Extracts text from PDF (with dynamic font-height line bucketing, 10 MB limit, password detection, and multi-column/table heuristics), DOCX, TXT, and Markdown. | 
| **Score Deduction Ledger** | Lists every rule that cut points, its share of total deductions, exact resume evidence, and required fix—filterable by dimension and sortable by impact. | 
| **15 Points Your Resume Lacks** | Ranks the top 15 specific gaps by severity with an interactive checklist and live projected-score simulator, plus one-click Markdown checklist copy. | 
| **4-Vendor ATS Simulator** | Estimates parse and ranking compatibility across **Greenhouse**, **Lever**, **Workday**, and **Taleo**. | 
| **Bullet Coach & Timeline** | Per-bullet XYZ impact grader, 6-second recruiter scan score, Flesch-Kincaid readability grade, action-verb repetition heatmap, and experience-scoped gap analyzer. | 
| **Live Fix Workbench** | Inline resume editor with live word/metric diff counter, one-click Revert, tailored executive summary generator, ATS-safe role blueprints, and instant re-scoring. | 
| **Universal AI Rewrite Prompt** | Synthesizes your exact score cuts, 15 gaps, missing keywords, and weak bullets into an anti-hallucination prompt for ChatGPT, Claude, Gemini, or any LLM (`Full Rewrite`, `Bullets Only`, `Keyword Polish`). | 
| **Local History & Shareable URLs** | Saves past audits in `localStorage` with version deltas and JSON backup/import; syncs `#domain&role&level&mode` in the URL hash for direct sharing. | 

## 6-Dimension Scoring Rubric

Weights adapt dynamically to the selected domain and can be tuned live via the **Judging Rubric** modal (auto-normalized to `100%`).

| Dimension | Default Weight | Key Diagnostic Signals | 
| ----- | ----- | ----- | 
| **Keyword Architecture** | 22–30% | Core competencies (`2x`), tools/stack (`1.5x`), domain terms (`1x`), alias matching, custom keywords, and optional JD TF-IDF alignment | 
| **Quantified Impact** | 20–30% | Ratio of bullets backed by hard metrics (`%`, `$`, `₹`, latency, scale), action-verb diversity, and passive phrase detection | 
| **Structural Completeness** | 14–18% | Standard ATS headings, executive summary presence, and role-mandatory sections (Projects, Portfolio, Certifications, Publications) | 
| **ATS Parseability** | 13–14% | Selectable text density, multi-column/table checks, international phone & global city detection, date formats, and PDF ligature scanning | 
| **Seniority & Calibration** | 10–12% | Word count vs. seniority band (`Entry`, `Mid`, `Senior`, `Exec`), bullet length discipline (`12–28` words), and pronoun/cliché hygiene | 
| **Role Differentiators** | 10% | High-signal domain KPIs, external proof links (GitHub/Portfolio/Scholar), and content-aware Role Criteria Verdicts (`Pass` / `Partial` / `Missing`) | 

## Judging Modes & Custom Weights

| Mode | Shortlist Bar | Behavior | 
| ----- | ----- | ----- | 
| **Standard** | Baseline (`72–80+`) | Balanced industry rubric calibrated to domain and seniority | 
| **Strict Enterprise** | `+6 pts` | FAANG / Fortune 500 bar (`1.18x` deduction multiplier, heavier keyword & structure weighting) | 
| **Startup / Growth** | Baseline | Prioritizes quantified impact (`30%`), shipping velocity, and differentiators (`16%`) | 
| **Early / Academic** | `-4 pts` | Weights fundamentals, projects, education, and clean structure (`0.92x` strictness) | 

## Domain & Role Coverage

**24 Industry Domains · 114 Target Roles**

* **Technology & Engineering:** Software Engineering & Tech *(Frontend, Backend, Full-Stack, DevOps/SRE, Mobile, Embedded, Cloud Architect, Systems/Kernel, Distributed Systems, Platform, Compiler/PL, Graphics/Game Engine, CV/Robotics, Database Internals, Web3, Algorithms)* · Data, AI & Analytics · Cybersecurity & Information Security *(9 dedicated tracks: SOC, Pentester/Red Team, Cloud Sec, DFIR, Sec Architect, CTI, GRC, DevSecOps, IAM)* · IT Infrastructure & Technical Support *(6 tracks)* · Semiconductors, VLSI & Telecom · Mechanical, Electrical & Civil Engineering · Aerospace, Automotive & EV

* **Business & Operations:** Product & Design · Finance & Consulting · Marketing & Growth · Sales & Business Development · Operations & Supply Chain · Human Resources & People Ops · Legal, Policy & Compliance · Insurance, Actuarial & Banking Ops · E-Commerce, Retail & Hospitality · Aviation, Maritime & Fulfillment Ops

* **Specialized & Creative:** Healthcare, Bio & Academia · Media, Content & Creative · Gaming & Interactive Entertainment · Education & EdTech · Architecture, Real Estate & Construction · Energy, Climate & Sustainability · Government, Public Policy & Non-Profit

## Architecture & Privacy

```
AntiATS/
├── index.html          # Semantic layout, ARIA landmarks & CDN loaders
├── styles.css          # Light/Dark editorial themes, smooth 560ms transitions & @media print
├── js/
│   └── app.js          # 24-domain taxonomy, parsers, deterministic engine, UI & prompt builder
├── manifest.json       # PWA web app manifest
├── tests/
│   └── smoke.test.mjs  # Automated Node.js schema & score-reconciliation test suite
├── LICENSE             # MIT License
└── README.md


```

* **Zero backend / zero telemetry:** Resumes are never sent over the network.

* **Browser-native storage:** Theme preference, audit history, and workbench drafts live strictly in `localStorage` under `antiats_*` keys.

## Deploy to GitHub Pages

1. Clone or upload the repository files (`index.html`, `styles.css`, `js/app.js`, `manifest.json`, `LICENSE`, `README.md`) to your GitHub repo.

2. Update `#githubRepoLink` in `index.html` and the demo badge URLs in this `README.md` with your GitHub username.

3. In GitHub, go to **Settings → Pages** → **Build and deployment** → **Deploy from a branch** → select `main` and `/ (root)` → click **Save**.

## Automated Smoke Tests

Requires Node.js `18+` (zero external `npm` dependencies):

```
node tests/smoke.test.mjs


```

Verifies:

1. Every domain's 6-dimension weights sum to exactly `100`.

2. All `114` roles pass required schema checks (`title`, `coreSkills`, `tools`, `standards`).

3. `100 - sum(deductions) === score` and `sum(dimensions.earned) + sum(dimensions.deducted) === 100` across all 4 judging modes.

## Keyboard Shortcuts

| Key | Action | 
| ----- | ----- | 
| `1` – `6` | Switch between Audit Report tabs | 
| `E` | Jump directly to Live Fix Workbench | 
| `N` | Start a new audit | 
| `?` | Open Methodology & Shortcuts modal | 
| `Esc` | Close any open modal or drawer | 

## License

Released under the [MIT License](https://www.google.com/search?q=LICENSE).
