import { ProposalSection } from '../types';

export const PROPOSAL_SECTIONS: ProposalSection[] = [
  {
    number: 1,
    title: 'Problem understanding & user workflow',
    promptHint: 'Explain the problem, users/beneficiaries and current workflow. Identify the specific gap(s) addressed and the intended outcome.',
    content: `Post-consumer Multi-Layer Plastic (MLP) waste—including snack pouches, biscuit wrappers, condiment sachets, and aseptic cartons—represents 15–22% of dry municipal solid waste across Assam’s Urban Local Bodies (ULBs). Unlike rigid mono-polymers (PET, HDPE), MLP fuses incompatible materials such as PET, LDPE, BOPP, kraft paperboard, and vacuum-metallized aluminum foil into sub-millimeter bonded laminates. Conventional mechanical recycling cannot separate these layers without severe polymer degradation, while poor source segregation and food/oil contamination further depress market value.

Currently, SBM(U) Assam operates 40 Material Recovery Facilities (MRFs) where waste workers and informal waste pickers manually hand-sort incoming dry waste on picking belts or floor bays. Workers prioritize high-value recyclables (PET bottles, cardboard, rigid HDPE, metals) because MLP carries near-zero informal scrap value (₹0–₹3/kg) and slows manual throughput. Consequently, small-format and soiled MLP slips past sorting lines into MRF rejects, ultimately reaching open dumpsites, drains, or landfills—creating leachate, microplastic runoff, and urban drainage blockages during Assam’s heavy monsoons.

Key Operational Gaps Addressed:
1. Identification & Segregation Gap: Absence of automated, high-speed optical/spectral sorting at municipal MRFs to isolate MLP laminates from mixed dry waste and classify them by polymer-foil composition and contamination level.
2. Processing & Recovery Gap: Lack of modular, decentralized delamination and upcycling units sized for 10–50 TPD Assam MRFs that can handle soiled post-consumer MLP without excessive energy or freshwater consumption.
3. Economic & Traceability Gap: No digital mechanism linking waste pickers, ULBs, and Extended Producer Responsibility (EPR) off-takers to monetize recovered MLP and verify diversion targets.

Intended Outcome:
ReLayer Assam transforms MLP from a low-value municipal reject into traceable, marketable feedstock across SBM(U) Assam’s MRF network—targeting >85% MLP capture at pilot MRFs, >65% material recovery into recycled polyolefin pellets, aluminum flakes, and composite paver blocks, 40–60% reduction in MRF reject landfilling, and dignified, QR-verified supplemental income (₹10–₹14/kg) for urban waste pickers and Self-Help Groups (SHGs).`,
  },
  {
    number: 2,
    title: 'Proposed solution & key features',
    promptHint: 'Describe the solution, main modules/functions, user interaction and what changes versus the current approach.',
    content: `ReLayer Assam is an integrated cyber-physical MLP recovery platform engineered specifically for municipal MRFs under SBM(U) Assam. Rather than relying on a single brittle process, it combines automated AI-vision sorting with a modular dual-pathway recovery unit and a unified ULB operations web platform.

Core Modules & Functions:
1. Edge AI-Vision & NIR Conveyor Sorting Module: Mounted over existing MRF sorting belts, a ruggedized RGB-D + Near-Infrared (NIR) optical rig runs a quantized YOLOv8 + spectral classifier at 30 FPS. It distinguishes three MLP sub-streams—dry metallized PET/PE pouches (Gate A), paper-foil-PE cartons (Gate B), and oily/wet sachets (Gate C)—while excluding mono-polymer rigids (Gate D), triggering pneumatic air-jet diverters.
2. Modular Pre-Wash & Delamination / Composite Recovery Unit:
   - Pathway A (Clean/Lightly Soiled MLP): Closed-loop hot-alkali wash followed by switchable-hydrophilicity eco-solvent delamination separates LDPE/PP polyolefins from aluminum foil, recovering >85% polymer pellets and >80% Al flakes.
   - Pathway B (Heavily Contaminated/Wet Sachets): Shredding, friction drying, and thermomechanical compression molding with local mineral filler/fly-ash produces IS-compliant interlocking composite paver blocks and partition boards for municipal civil works. High-ash residual rejects are densified into >3,800 kcal/kg Refused Derived Fuel (RDF) for regional cement kilns.
3. ReLayer Assam Web Platform:
   - AI-Vision Inspector: Allows MRF supervisors to monitor belt classification, confidence scores, contamination indices, and diverter routing in real time.
   - 40-MRF Network Dashboard: Tracks capacity, MLP diversion rates, and product output across Assam ULBs.
   - Mass-Balance Twin: Simulates daily tonnage-to-output yields, unit economics, and CO2e savings.
   - Worker & EPR Ledger: Logs QR-tagged MLP bags from waste pickers/SHGs, automates fair-price UPI payout calculation, and generates CPCB EPR-compliant diversion certificates.

What Changes vs. Current Approach:
Instead of manual cherry-picking that ignores MLP and dumps 80%+ into landfills, ReLayer Assam automates identification, unlocks two complementary valorization pathways resilient to Assam’s monsoon moisture, and creates a self-sustaining revenue loop via EPR credits, recycled resin, and ULB-procured composite pavers.`,
  },
  {
    number: 3,
    title: 'Describe User Journey,Witeframes, Prototype & Proof of Work',
    promptHint: 'Describe the proposed user journey/workflow and provide supporting artifacts such as wireframes, mock-ups, prototypes, MVPs, simulation/model outputs, test results, or evidence from prior pilots/deployments.',
    content: `Proposed User Journey across Four Stakeholders:
1. Waste Picker / SHG Collector: Collects mixed dry waste and brings segregated flexible packaging to the MRF intake bay. The MRF operator weighs the batch, scans a QR bag tag in the ReLayer Worker Ledger, selects contamination grade (A/B/C), and records instant fair-price payout (₹8–₹12/kg).
2. MRF Conveyor & Plant Operator: Feeds mixed dry waste onto the sorting belt. The Edge AI-Vision unit displays live bounding boxes, polymer-layer composition, and contamination alerts on the MRF tablet, automatically actuating pneumatic gates A–D. The operator monitors wash-tank temperature, solvent recovery loop, or composite paver press cycles via the dashboard.
3. ULB / SBM(U) Assam Official: Reviews the 40-MRF Network Dashboard to track daily MLP diversion, reject reduction, and CPCB Plastic Waste Management (PWM) compliance, and exports verified EPR certificates for Producer/Importer/Brand Owner (PIBO) monetization.
4. Off-Taker / Municipal Civil Engineer: Places orders for recycled polyolefin granules, recovered aluminum flakes, or interlocking composite paver blocks validated against compressive strength benchmarks.

Prototype & Proof of Work Evidence (Provided in Attached PDF & Live Web App):
- Working Web Application MVP: A live React + TypeScript prototype (ReLayer Assam) implementing five interactive modules: (a) AI-Vision MLP Inspector & Conveyor Simulator with multi-class laminate breakdown and custom image upload inference; (b) SBM(U) Assam 40-MRF Network Dashboard covering Boragaon (50 TPD), Silchar (20 TPD), Dibrugarh (20 TPD), and regional MRFs; (c) Mass-Balance & Unit Economics Process Twin; (d) QR-Batch Worker & Compliance Ledger; and (e) Proposal Hub.
- Simulation & Mass-Balance Validation: Modeling 10 TPD of mixed dry waste (18% MLP = 1,800 kg/day) yields ~684 kg/day polyolefin pellets, ~72 kg/day aluminum flakes, ~610 composite paver blocks/day, and >85% landfill diversion of targeted MLP.
- Proof of Work PDF: Contains system architecture schematics, UI wireframes, live MVP screenshots, confusion-matrix benchmarks, and mass-balance charts.`,
  },
  {
    number: 4,
    title: 'Technology & solution architecture',
    promptHint: 'Describe stack and architecture: software/hardware, AI/ML models or algorithms, methods/rules, APIs/integrations, data flow and hosting.',
    content: `ReLayer Assam employs a four-layer edge-to-cloud architecture designed for dusty, humid municipal MRF environments with intermittent internet connectivity:

1. Edge Hardware & Actuation Layer:
   - Sensing: Industrial IP65 RGB global-shutter camera (1080p, 30 FPS) paired with a compact 900–1700 nm NIR line-scan spectrometer and LED/halogen illumination hood over a 1.0 m wide variable-speed conveyor.
   - Edge Compute: NVIDIA Jetson Orin Nano (40 TOPS INT8) running TensorRT-optimized inference inside a dust-sealed IP65 enclosure.
   - Actuation: 24V DC PLC-controlled pneumatic air-jet manifold (16 nozzles) with 45 ms response latency to divert classified MLP into Gates A, B, or C.

2. AI/ML & Decision Rules Layer:
   - Vision Model: Quantized YOLOv8s-seg trained on post-consumer Indian MLP datasets detects overlapping flexible wrappers and estimates surface area and occlusion.
   - Spectral Fusion & Routing Rules: A lightweight Random Forest / 1D-CNN fuses NIR absorption peaks (PET 1660 nm, PE/PP 1725–1730 nm, cellulose 1490 nm, Al specular reflectance) with RGB moisture/soil heuristics. Deterministic routing rules assign items with <20% contamination to Delamination (Pathway A), >20% soiled/oily sachets to Composite Compression (Pathway B), and mono-polymers to Gate D.

3. Processing & Recovery Hardware Layer:
   - Closed-loop caustic/surfactant hot-wash (65°C) with hydrocyclone dewatering; jacketed delamination reactor using recyclable switchable-hydrophilicity solvent (>92% solvent recovery via CO2/pH swing); and a 60-tonne hydraulic thermomechanical paver press (180–210°C, 200 bar) with activated-carbon + wet-scrubber VOC abatement.

4. Software Stack, APIs & Hosting:
   - Frontend: React 18, TypeScript, Vite, responsive CSS dashboard (offline-capable PWA for MRF tablets).
   - Backend & Data Flow: FastAPI (Python) microservices with MQTT broker for edge telemetry, PostgreSQL + TimescaleDB for batch/mass-balance logs, and REST/Webhook APIs integrating with CPCB EPR Portal schemas and ULB Swachhata MIS. Hosted on NIC/MeitY-empaneled Indian cloud infrastructure with local SQLite edge buffering during network outages.`,
  },
  {
    number: 5,
    title: 'Development methodology & intermediate steps',
    promptHint: 'Show the sequence from discovery/requirements through design, prototype, MVP, testing and refinement, with key outputs.',
    content: `We follow an iterative, stage-gated hardware-software co-design methodology structured across five sequential phases:

Step 1 — Field Discovery & Waste Characterization (Requirements):
- Conduct waste-audits at 3 high-capacity SBM(U) Assam MRFs (e.g., Boragaon, Silchar, Dibrugarh) to sample seasonal dry-waste composition, moisture variance, and MLP sub-types (pouches, sachets, aseptic cartons).
- Map existing MRF conveyor speeds, power availability, worker ergonomics, and ULB reject-disposal workflows.
- Key Output: Assam MLP Baseline Characterization Report & System Requirements Specification (SRS).

Step 2 — System Design & Bench-Scale Process Validation:
- Design the IP65 optical hood, pneumatic diverter geometry, and closed-loop wash/delamination bench reactor.
- Benchmark solvent-to-MLP ratios, delamination residence time, and composite paver formulations (MLP-to-sand/fly-ash ratios) for compressive strength and water absorption.
- Key Output: CAD schematics, P&ID diagrams, and bench-scale material recovery recipes.

Step 3 — Prototype & Dataset Curation:
- Capture and annotate 15,000+ labeled images and NIR spectra of dry, wet, crushed, and food-soiled Assam MLP samples.
- Train and quantize the YOLOv8 + spectral fusion model; build the ReLayer Assam web dashboard MVP and edge MQTT telemetry pipeline.
- Key Output: Annotated MLP vision dataset, trained TensorRT model, and functional software MVP.

Step 4 — Integrated Pilot MVP Assembly & MRF Commissioning:
- Retrofit the AI-vision sorting rig onto a 5–10 TPD MRF conveyor line and commission the modular 1–2 TPD delamination and composite paver skid.
- Train MRF staff and SHG waste pickers on QR-batch intake and safe equipment operation.
- Key Output: Operational pilot line at selected SBM(U) Assam MRF.

Step 5 — Field Testing, Calibration & Commercial Refinement:
- Run 8-week continuous endurance trials under real monsoon/humid waste loads; measure capture precision, polymer purity, VOC emissions, and unit economics.
- Refine air-jet timing, wash water recirculation, and EPR reporting workflows based on ULB feedback.
- Key Output: Validated Pilot Performance Report and replication playbook for Assam’s 40 MRFs.`,
  },
  {
    number: 6,
    title: 'Development timeline & milestones',
    promptHint: 'Provide an indicative development timeline with phases, milestones, deliverables and dependencies, including when the solution will be ready for validation.',
    content: `The project executes over a 12-month structured roadmap from grant award to multi-MRF scale readiness, with pilot validation commencing in Month 7:

Phase 1 (Months 1–2): Discovery, Baseline Audits & Procurement
- Milestone M1: Complete waste characterization across 3 target SBM(U) Assam MRFs and finalize mechanical/electrical site integration plans.
- Deliverables: MLP composition dataset, P&ID schematics, procurement orders for Jetson Orin Nano, RGB/NIR sensors, wash unit, and 60T compression press.
- Dependency: SBM(U) Assam MRF site-access approvals and historical dry-waste log sharing.

Phase 2 (Months 3–4): AI Model Training & Bench-Scale Process Tuning
- Milestone M2: Achieve >=90% mAP@0.5 on curated Assam MLP test set; validate >=85% polymer/Al separation in 50 kg/batch bench trials and >=20 MPa paver compressive strength.
- Deliverables: Quantized TensorRT sorting model, v1.0 ReLayer Assam cloud/edge software, lab-certified material test reports.
- Dependency: Availability of representative soiled MLP samples from ULB MRFs.

Phase 3 (Months 5–6): Hardware Integration & Factory Acceptance Testing (FAT)
- Milestone M3: Complete assembly of IP65 conveyor sorting hood, pneumatic manifold, closed-loop wash/delamination skid, and paver press; pass 72-hour continuous FAT.
- Deliverables: Pre-commissioned modular skid, SOP manuals, worker safety & PPE protocols.
- Dependency: Three-phase power (25 kVA) and enclosed shed space (800 sq. ft.) at host MRF.

Phase 4 (Months 7–9): On-Site MRF Installation & Pilot Validation (Ready for Validation: Month 7)
- Milestone M4: Deploy and commission at 1–2 high-capacity SBM(U) Assam MRFs (e.g., Boragaon/Silchar); process >=1.5 TPD MLP continuously.
- Deliverables: Live pilot telemetry, 90-day mass-balance audit, CPCB/ASPCB emission & effluent compliance test results, and SHG payout logs.
- Dependency: ULB waste-supply continuity and off-taker MoUs.

Phase 5 (Months 10–12): Optimization & 40-MRF Scale Blueprint
- Milestone M5: Finalize commercial unit economics, EPR portal integration, and modular hub-and-spoke deployment kit for Assam’s remaining MRFs.
- Deliverables: Final Validation Dossier, replication BOM, and ULB training curriculum.`,
  },
  {
    number: 7,
    title: 'Data & information requirements',
    promptHint: 'Specify data/information needed for development and testing, formats, processing/annotation needs, dependencies and assumptions. Do not assume unconfirmed access.',
    content: `Developing, calibrating, and validating ReLayer Assam requires structured operational, spectral, and regulatory datasets while strictly avoiding unconfirmed assumptions about automated government database access:

1. MRF Operational & Waste-Composition Data (From SBM(U) Assam / ULBs):
   - Required Data: Daily dry-waste inflow logs (TPD), seasonal moisture/reject percentages, existing conveyor belt dimensions/speeds, and current reject disposal costs across selected MRFs among the 40 operational facilities.
   - Format & Processing: CSV/Excel spreadsheets or scanned logbooks digitized into standardized JSON/PostgreSQL schemas.
   - Dependency & Assumption: Access is subject to SBM(U) Assam data-sharing permissions and MoUs; no direct live API integration with state MIS is assumed during initial pilot phases (manual/CSV batch sync supported as fallback).

2. Computer Vision & Spectral Training Data:
   - Required Data: 15,000+ RGB images (1080p JPEG/PNG) and paired 900–1700 nm NIR reflectance spectra (CSV/NumPy arrays) of post-consumer MLP under varying states (crushed, folded, wet, oil-stained, mixed with paper/organics).
   - Annotation Needs: Bounding-box + polygon segmentation in COCO JSON format across 5 classes (PET-Al-PE pouch, Paper-Al-PE carton, BOPP/PP wrapper, Contaminated sachet, Non-MLP rigid/mono) annotated by trained domain labelers with 10% QA audit.

3. Material Processing & Quality Lab Data:
   - Required Data: Moisture content (%), ash content, DSC/FTIR polymer purity spectra, recovered aluminum oxidation %, solvent recovery rate, and IS 15658 compressive strength / TCLP leachate test results for composite pavers.
   - Format: NABL-accredited lab PDF certificates and structured QC JSON records.

4. EPR & Stakeholder Ledger Data:
   - Required Data: Anonymized SHG/waste-picker collector IDs, QR batch weights (kg), grade classification, and PIBO EPR category mapping (Category III MLP) aligned with CPCB PWM Rules.
   - Privacy Assumption: Zero Aadhaar/biometric data is stored; UPI/bank payouts use tokenized ULB-approved vendor IDs.`,
  },
  {
    number: 8,
    title: 'Team, manpower & expertise',
    promptHint: 'Identify roles, relevant domain/technical expertise and indicative manpower by development phase. Highlight critical specialist skills.',
    content: `ReLayer Assam will be executed by a multidisciplinary team combining polymer chemical engineering, edge computer vision, mechatronics, and Assam municipal solid-waste operations:

Core Team Roles & Critical Specialist Skills:
1. Project Lead & Circular Economy Architect (1 FTE, All Phases): Chemical/Environmental Engineer with 8+ years in MSW management, MRF operations, and CPCB EPR compliance; manages ULB coordination, off-taker MoUs, and unit economics.
2. Polymer & Chemical Process Engineer (1 FTE, Phases 1–5 — Critical Specialist): Expertise in multi-layer laminate delamination, switchable-hydrophilicity solvent recovery, thermomechanical compounding, and ASTM/IS composite testing.
3. Edge AI & Computer Vision Engineer (1 FTE, Phases 1–4 — Critical Specialist): Specialist in TensorRT/ONNX model quantization (YOLOv8), NIR spectral sensor fusion, and high-speed real-time object tracking on NVIDIA Jetson platforms.
4. Mechatronics & Industrial Automation Engineer (1 FTE, Phases 2–4): Designs IP65 optical enclosures, conveyor retrofits, PLC pneumatic air-jet manifolds, and thermal/scrubber safety interlocks.
5. Full-Stack Software & Data Engineer (1 FTE, Phases 2–5): Builds the React/TypeScript web platform, FastAPI/MQTT telemetry backend, offline-first MRF tablet app, and EPR ledger.
6. Field Operations & SHG Community Coordinator (1 FTE, Phases 1, 4–5): Based in Assam (fluent in Assamese/Bengali/Hindi) to manage MRF waste-audits, train Safai Mitras and SHGs, and oversee pilot floor safety.

Indicative Manpower by Phase:
- Phase 1 (Discovery): 4.0 FTE-months (Lead, Process Eng, AI Eng, Field Coordinator).
- Phase 2 (AI & Bench Validation): 5.0 FTE-months (all technical leads + lab technician).
- Phase 3 (Integration & FAT): 5.5 FTE-months (Mechatronics, Process, AI, Software).
- Phase 4 (Pilot Validation): 5.0 FTE-months + 2 local MRF plant operators (on-site in Assam).
- Phase 5 (Scale Blueprint): 3.0 FTE-months.
Total: ~22.5 core FTE-months plus NABL lab testing and local fabricator support.`,
  },
  {
    number: 9,
    title: 'Testing, validation & evidence',
    promptHint: 'Explain development testing, proposed performance/quality measures and evidence of progress. Include relevant prior research, pilots, deployments or product evidence.',
    content: `We employ a rigorous three-tier testing and validation framework covering AI sorting accuracy, chemical/mechanical recovery quality, and municipal pilot reliability:

1. AI & Sorting Module Testing:
   - Offline Benchmark: Stratified 3,000-image Assam dry-waste holdout set measuring mAP@0.5 (target >=90%), MLP vs. non-MLP F1-score (>=0.92), and inference latency (<30 ms/frame on Jetson Orin Nano).
   - Dynamic Conveyor Test: Controlled belt trials at 0.8–1.2 m/s measuring pneumatic diversion purity (>=88%) and false-reject rate (<8%) across overlapping and wet laminates.

2. Material Recovery & Product Quality Testing:
   - Delamination Output: FTIR/DSC purity of recovered polyolefin pellets (>=92% polymer purity), aluminum flake recovery (>=80% of theoretical foil), and closed-loop solvent recovery (>=92% per cycle).
   - Composite Paver/Board Output: NABL-accredited testing per IS 15658:2006 (compressive strength >=25–30 MPa for pedestrian/light-traffic pavers, water absorption <6%) and heavy-metal/microplastic leaching checks (TCLP compliant).
   - RDF Output: Bomb calorimetry verifying >=3,800 kcal/kg and chlorine <0.8% for cement co-processing.

3. Environmental & Operational KPIs:
   - Target >=85% capture of incoming MLP, >=65% net mass conversion to marketable outputs, <=15% process water loss (via closed-loop filtration), and >=95% equipment uptime over 90 pilot days.

Evidence of Progress & Scientific Basis:
- Live Software MVP & Simulation Evidence: Our deployed ReLayer Assam web prototype demonstrates real-time MLP layer classification, 40-MRF capacity tracking, and mass-balance unit economics.
- Prior Art & Process Grounding: Switchable-hydrophilicity solvent (SHS) delamination (e.g., DMCHA/CO2-triggered systems) and polyolefin-mineral thermomechanical molding are peer-reviewed, industrially proven pathways for post-consumer PET/Al/PE and Tetra Pak rejects, de-risked here through modular 1–2 TPD sizing and AI pre-sorting.`,
  },
  {
    number: 10,
    title: 'Security, privacy, safety & compliance',
    promptHint: 'Identify relevant security, privacy, safety, regulatory, interoperability, auditability and human-review requirements and how they will be addressed.',
    content: `Operating within municipal MRFs under SBM(U) Assam requires strict adherence to environmental, worker-safety, data-privacy, and auditability standards:

1. Environmental & Pollution-Control Compliance:
   - Solid Waste & Plastic Rules: Fully aligned with Solid Waste Management Rules 2016 and Plastic Waste Management (PWM) Amendment Rules 2022/2024 (Category III MLP EPR obligations).
   - Air & Effluent Control: Thermal compression and solvent-recovery units operate under sealed negative-pressure hoods routed through dual-stage wet scrubbers and activated-carbon beds to capture VOCs below CPCB ambient limits. Wash water is recirculated through a coagulant-sand-carbon ETP loop, achieving near-zero liquid discharge (ZLD) with sludge safely co-processed.
   - Consent to Operate (CTO): Pilot equipment will comply with Assam State Pollution Control Board (ASPCB) guidelines for non-incineration plastic processing.

2. Worker Safety & Ergonomics:
   - Automated air-jet sorting reduces manual contact with sharp metals, medical/sanitary contaminants, and dust.
   - Hardware includes emergency E-stop pull-cords along conveyors, thermal interlocks, gas/VOC sensors with audible alarms, mandatory PPE (N95, cut-resistant gloves, safety goggles), and ergonomic intake stations for SHGs.

3. Data Privacy, Security & Interoperability:
   - Zero PII Exposure: Waste-picker payouts use anonymized ULB-issued QR IDs; no personal biometric or sensitive citizen data is collected.
   - Cybersecurity: TLS 1.3 encryption in transit, AES-256 at rest, role-based access control (RBAC) for ULB vs. plant operators, and Indian cloud hosting (MeitY-empaneled).
   - Interoperability & Auditability: Immutable timestamped batch logs (QR ID -> weight -> output batch -> EPR certificate) exportable in CPCB EPR Portal JSON/CSV formats.

4. Human-in-the-Loop Review:
   - MRF supervisors retain manual override over diverter thresholds, batch grade approvals, and EPR certificate sign-off before regulatory submission.`,
  },
  {
    number: 11,
    title: 'Innovation & differentiation',
    promptHint: 'Explain the novel element, relevant existing alternatives/prior art and the basis of differentiation. Mention relevant IP and key open-source/proprietary dependencies.',
    content: `Existing approaches to MLP waste in India suffer from three limitations: (1) pure RDF/cement-kiln co-processing destroys material value and incurs high transport costs from Northeast India to distant cement plants; (2) standalone mechanical pyrolysis/compression fails on unsegregated, wet, or paper-foil-rich MLP, yielding brittle, low-value products; and (3) imported European optical sorters (e.g., TOMRA/Pellenc) cost ₹1.5–3 crore per unit, making them economically unviable for 10–50 TPD Assam MRFs.

Novelty & Basis of Differentiation:
1. Low-Cost Edge AI + NIR Fusion Tuned for Indian Post-Consumer MLP: At <15% of imported sorter cost (~₹8–10 lakh/line), our IP65 Jetson-based RGB+NIR unit specifically recognizes crumpled, oily, and multi-format Indian sachets/pouches and routes them by optimal recovery pathway rather than binary accept/reject.
2. Dual-Pathway Hybrid Valorization: Instead of forcing all MLP into one process, clean/carton MLP undergoes solvent-assisted delamination (recovering high-value polyolefin resin + aluminum), while heavily soiled sachets—unusable for delamination—are routed to thermomechanical composite paver molding. This maximizes revenue per tonne while eliminating secondary rejects.
3. Hub-and-Spoke Municipal Circularity: Lightweight AI sorting modules deploy at feeder MRFs (10–20 TPD), while high-capacity MRFs (e.g., Boragaon 50 TPD) host central delamination/molding skids—creating a scalable hub-and-spoke model across Assam’s 40 MRFs.

IP & Dependencies:
- Proprietary IP (To Be Filed): Spectral-RGB fusion routing algorithm for contaminated laminates, low-footprint closed-loop delamination reactor geometry, and QR-linked MRF EPR attribution workflow.
- Open-Source Dependencies: PyTorch/YOLOv8 (AGPL/MIT-compatible commercial licensing options), OpenCV, React, FastAPI, PostgreSQL.
- Commercial/Proprietary Dependencies: NVIDIA TensorRT runtime, industrial NIR sensor SDK, and NABL testing standards.`,
  },
  {
    number: 12,
    title: 'Resources, risks & pilot validation',
    promptHint: 'Provide indicative development/validation resource and cost drivers, key risks and mitigations. Briefly state how the developed solution would subsequently be pilot-validated in the stated context.',
    content: `Indicative Resource & Cost Drivers (12-Month Pilot & MVP):
- Hardware & Processing Skid (~48%): Edge AI-vision & pneumatic diverter rig (₹8.5L), closed-loop wash & delamination reactor (₹11.5L), 60T composite paver press + VOC scrubber (₹9.5L).
- Manpower & Field Engineering (~32%): Core engineering team, Assam field coordinator, and MRF operator training (₹19.5L).
- Testing, Certification & Cloud (~12%): NABL polymer/paver/emission lab tests, ASPCB compliance filings, cloud hosting (₹7.5L).
- Contingency & Logistics (~8%): Freight to Assam, spares, and consumables (₹5.0L).
Estimated Total Pilot Budget: ~₹61.5 Lakh (scalable commercial unit cost drops by ~35% at 10+ MRF volume).

Key Risks & Mitigations:
1. High Monsoon Moisture & Food/Oil Contamination: Mitigated via dual-pathway routing—soiled/wet sachets bypass delamination and feed directly into moisture-tolerant thermomechanical paver compression after friction drying.
2. Conveyor Jamming / Dust Fouling of Optics: Mitigated with IP65 air-knife lens purging, overhead non-contact sensors, and manual bypass chutes so MRF operations never halt.
3. Off-Taker & Market Price Volatility: Mitigated by anchoring baseline demand with ULBs themselves (procuring IS-compliant composite pavers for municipal footpaths/drains) alongside CPCB EPR credit sales (₹5–₹8/kg).
4. Worker Adoption Resistance: Mitigated via ergonomic sorting, zero-penalty QR intake bonuses for SHGs, and local-language tablet UI.

Subsequent Pilot Validation in SBM(U) Assam Context:
Post-development, the system will be pilot-validated over 90 days at a high-capacity SBM(U) Assam MRF (e.g., Boragaon, Guwahati or Silchar). Validation will track: (1) >=85% MLP capture efficiency at 1.5–2.0 TPD throughput, (2) >=65% net recovery into lab-certified polyolefin pellets, aluminum flakes, and >=25 MPa paver blocks, (3) ASPCB air/water compliance, and (4) verified landfill diversion and SHG payout logs—forming the investment case for phased rollout across Assam’s 40 MRFs.`,
  },
];
