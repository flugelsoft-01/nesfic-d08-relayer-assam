# ReLayer Assam — NESFIC-D-08 (Recovery of Value from Multi-Layer Plastic Waste)

**Lead Applicant:** Kalyanjit Hatibaruah  
**Organization:** Flugelsoft Labs  
**Challenge:** [NESFIC-D-08](https://startup.assam.gov.in/nesfic26/problem-statements/nesfic-d-08) · Stream 1 — Department of Housing & Urban Affairs, Swachh Bharat Mission (Urban), Assam

## Repository Contents
- `app/` — React + TypeScript + Vite web application (**ReLayer Assam**) configured for **Cloudflare Workers Static Assets** (`app/wrangler.jsonc`).
- `Proposal_NESFIC_D08.pdf` & `Proposal_NESFIC_D08.md` — 12-section NESFIC-D-08 proposal (every section verified ≤ 500 words).
- `Proof_of_Work_NESFIC_D08.pdf` — Proof of Work & Solution Evidence PDF with architecture schematics, UI wireframes, NIR spectral benchmarks, mass-balance simulation, and compliance matrix.
- `assets/diagrams/` — High-DPI technical diagrams and charts.
- `scripts/` — Python scripts (`generate_visuals.py`, `generate_pdfs.py`) to regenerate diagrams and PDFs.

## Local Development
```bash
cd app
npm install
npm run dev
```

## Cloudflare Workers Deployment
Configured in [`app/wrangler.jsonc`](app/wrangler.jsonc) using Workers Static Assets (`single-page-application` routing and observability enabled):
```bash
cd app
npx wrangler login
npm run deploy
```
