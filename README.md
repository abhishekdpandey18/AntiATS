# AntiATS — Domain-Calibrated ATS Resume Audit Engine

![GitHub Pages Ready](https://img.shields.io/badge/GitHub%20Pages-Ready-111110?style=flat-square)
![Domains](https://img.shields.io/badge/Domains-24-111110?style=flat-square)
![Roles](https://img.shields.io/badge/Target%20Roles-114-111110?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-111110?style=flat-square)

> **Live Demo:** `https://<your-username>.github.io/AntiATS/`

**AntiATS** is a 100% client-side, deterministic ATS (Applicant Tracking System) resume analyzer calibrated across **24 industry domains and 114 target job roles**. It parses uploaded `.pdf`, `.docx`, `.txt`, and `.md` resumes directly in the browser (zero backend, zero data uploaded) and produces a mathematically reconciled 100-point score, an itemized deduction ledger, 15 specific improvement gaps, and a universal AI rewrite prompt.

## 6-Dimension Scoring Rubric

| Dimension | Default Weight | What It Judges |
| --- | --- | --- |
| **Keyword Architecture** | 22–30% | Core competencies (2x), tools/stack (1.5x), domain terms (1x), alias/synonym matching (`C#`, `.NET`, `K8s`, `SIEM`, `eBPF`), and optional JD match |
| **Quantified Impact** | 20–30% | Quantified bullet ratio (`%`, `$`, `₹`, latency, scale), action verb variety, and passive phrase detection |
| **Structural Completeness** | 14–18% | Standard ATS headings, executive summary, and role-mandatory sections |
| **ATS Parseability** | 13–14% | PDF text density, dynamic Y-bucketing, multi-column/table heuristics, international phone/location checks, date formats, and ligature scan |
| **Seniority & Calibration** | 10–12% | Seniority-calibrated word count, bullet length discipline, and tone hygiene |
| **Role Differentiators** | 10% | High-signal role KPIs, external proof links, and 4 Judging Modes (`Standard`, `Strict Enterprise`, `Startup`, `Academic`) + custom weight sliders |

## Run Automated Smoke Tests

Verify all 24 domains, 114 role schemas, and score/dimension reconciliation across all 4 judging modes:

```bash
node tests/smoke.test.mjs
```

## Deploy to GitHub Pages

1. Push this directory (`index.html`, `styles.css`, `js/app.js`, `manifest.json`, `LICENSE`, `README.md`) to a GitHub repository.
2. Update `#githubRepoLink` in `index.html` with your repository URL.
3. Enable **Settings → Pages → Deploy from a branch** (`main` / `root`).
