import os
import re
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    PageBreak,
    Image as RLImage,
)
from reportlab.graphics.shapes import Drawing, Rect, String, Line, Polygon

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SECTIONS_TS = os.path.join(ROOT, "app", "src", "data", "proposalSections.ts")
DIAG_DIR = os.path.join(ROOT, "assets", "diagrams")


def embed_img(filename, width_mm=170, height_mm=68):
    path = os.path.join(DIAG_DIR, filename)
    if os.path.exists(path):
        return RLImage(path, width=width_mm * mm, height=height_mm * mm, kind="proportional")
    return Spacer(1, 2)


def parse_proposal_sections():
    with open(SECTIONS_TS, "r", encoding="utf-8") as f:
        raw = f.read()
    pattern = re.compile(
        r"number:\s*(\d+),\s*title:\s*'([^']+)',\s*promptHint:\s*'([^']+)',\s*content:\s*`([^`]+)`",
        re.S,
    )
    sections = []
    for num, title, hint, content in pattern.findall(raw):
        sections.append(
            {
                "number": int(num),
                "title": title,
                "hint": hint,
                "content": content.strip(),
                "words": len(content.strip().split()),
            }
        )
    return sections


def build_styles():
    styles = getSampleStyleSheet()
    styles.add(
        ParagraphStyle(
            name="CoverTitle",
            fontName="Helvetica-Bold",
            fontSize=20,
            leading=25,
            textColor=colors.HexColor("#0f172a"),
            spaceAfter=6,
        )
    )
    styles.add(
        ParagraphStyle(
            name="CoverSub",
            fontName="Helvetica",
            fontSize=10.5,
            leading=15,
            textColor=colors.HexColor("#475569"),
            spaceAfter=14,
        )
    )
    styles.add(
        ParagraphStyle(
            name="SecHead",
            fontName="Helvetica-Bold",
            fontSize=12.5,
            leading=17,
            textColor=colors.HexColor("#065f46"),
            spaceBefore=12,
            spaceAfter=4,
        )
    )
    styles.add(
        ParagraphStyle(
            name="SecMeta",
            fontName="Helvetica-Oblique",
            fontSize=8.5,
            leading=12,
            textColor=colors.HexColor("#64748b"),
            spaceAfter=6,
        )
    )
    styles.add(
        ParagraphStyle(
            name="BodyTextClean",
            fontName="Helvetica",
            fontSize=9.5,
            leading=14,
            textColor=colors.HexColor("#1e293b"),
            spaceAfter=6,
        )
    )
    return styles


def generate_proposal_pdf(sections, out_path):
    styles = build_styles()
    doc = SimpleDocTemplate(
        out_path,
        pagesize=A4,
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=16 * mm,
        bottomMargin=16 * mm,
        title="NESFIC-D-08 Solution Proposal — ReLayer Assam",
    )
    story = []
    story.append(Paragraph("NESFIC 2026 — Solution Proposal (NESFIC-D-08)", styles["CoverTitle"]))
    story.append(
        Paragraph(
            "<b>Challenge:</b> Recovery of Value from Multi-Layer Plastic Waste | "
            "<b>Owner:</b> Dept. of Housing &amp; Urban Affairs – Swachh Bharat Mission (Urban), Assam<br/>"
            "<b>Proposed Solution:</b> ReLayer Assam — Edge AI-Vision Sorting &amp; Modular Dual-Pathway MLP Valorization<br/>"
            "<b>Lead Applicant:</b> Kalyanjit Hatibaruah | <b>Organization:</b> Flugelsoft Labs",
            styles["CoverSub"],
        )
    )

    for sec in sections:
        story.append(
            Paragraph(
                f"{sec['number']}. {sec['title']} &nbsp;&nbsp;<font size='8' color='#059669'>[{sec['words']} / 500 words]</font>",
                styles["SecHead"],
            )
        )
        for para in sec["content"].split("\n\n"):
            safe = para.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\n", "<br/>")
            story.append(Paragraph(safe, styles["BodyTextClean"]))
        if sec["number"] == 2:
            story.append(Spacer(1, 4))
            story.append(embed_img("01_before_after_workflow.png", 170, 74))
        elif sec["number"] == 4:
            story.append(Spacer(1, 4))
            story.append(embed_img("03_hardware_retrofit.png", 170, 64))
        elif sec["number"] == 6:
            story.append(Spacer(1, 4))
            story.append(embed_img("05_gantt_and_budget.png", 170, 64))
        elif sec["number"] == 12:
            story.append(Spacer(1, 4))
            story.append(embed_img("04_assam_hub_spoke_map.png", 170, 70))
        story.append(Spacer(1, 4))

    doc.build(story)


def make_architecture_drawing():
    d = Drawing(470, 175)
    # Background
    d.add(Rect(0, 0, 470, 175, fillColor=colors.HexColor("#f8fafc"), strokeColor=colors.HexColor("#cbd5e1"), strokeWidth=1))
    d.add(String(12, 158, "ReLayer Assam: Edge-to-Cloud Modular MLP Recovery Architecture", fontName="Helvetica-Bold", fontSize=10, fillColor=colors.HexColor("#0f172a")))

    boxes = [
        (12, 92, 98, 52, "#e0f2fe", "#0284c7", "1. MRF Conveyor", "RGB-D + NIR Sensor\n(1080p @ 30 FPS)"),
        (128, 92, 102, 52, "#ecfdf5", "#059669", "2. Edge AI Compute", "Jetson Orin Nano\nYOLOv8 + NIR Fusion"),
        (248, 92, 102, 52, "#fffbeb", "#d97706", "3. Pneumatic Gates", "Gates A/B/C/D\n45 ms Air-Jet Sort"),
        (366, 92, 92, 52, "#f5f3ff", "#7c3aed", "4. Cloud & EPR", "React + FastAPI\n40-MRF & QR Ledger"),
    ]
    for x, y, w, h, bg, bd, title, sub in boxes:
        d.add(Rect(x, y, w, h, rx=4, ry=4, fillColor=colors.HexColor(bg), strokeColor=colors.HexColor(bd), strokeWidth=1.2))
        d.add(String(x + 6, y + 36, title, fontName="Helvetica-Bold", fontSize=8, fillColor=colors.HexColor("#0f172a")))
        lines = sub.split("\n")
        d.add(String(x + 6, y + 22, lines[0], fontName="Helvetica", fontSize=7, fillColor=colors.HexColor("#334155")))
        d.add(String(x + 6, y + 11, lines[1], fontName="Helvetica", fontSize=7, fillColor=colors.HexColor("#334155")))

    # Arrows top row
    for x1, x2 in [(110, 128), (230, 248), (350, 366)]:
        d.add(Line(x1, 118, x2, 118, strokeColor=colors.HexColor("#475569"), strokeWidth=1.2))
        d.add(Polygon([x2 - 4, 121, x2, 118, x2 - 4, 115], fillColor=colors.HexColor("#475569")))

    # Bottom row: Dual pathways
    pboxes = [
        (35, 16, 185, 52, "#ecfdf5", "#059669", "Pathway A: Clean/Carton MLP", "Closed-loop Hot Wash + SHS Delamination\n-> Polyolefin Pellets + Al Flakes"),
        (245, 16, 195, 52, "#fffbeb", "#d97706", "Pathway B: Soiled/Wet Sachets", "Friction Dry + 60T Thermomechanical Press\n-> IS-Compliant Composite Pavers + RDF"),
    ]
    for x, y, w, h, bg, bd, title, sub in pboxes:
        d.add(Rect(x, y, w, h, rx=4, ry=4, fillColor=colors.HexColor(bg), strokeColor=colors.HexColor(bd), strokeWidth=1.2))
        d.add(String(x + 8, y + 36, title, fontName="Helvetica-Bold", fontSize=8, fillColor=colors.HexColor("#0f172a")))
        lines = sub.split("\n")
        d.add(String(x + 8, y + 22, lines[0], fontName="Helvetica", fontSize=7, fillColor=colors.HexColor("#334155")))
        d.add(String(x + 8, y + 11, lines[1], fontName="Helvetica", fontSize=7, fillColor=colors.HexColor("#334155")))

    d.add(Line(280, 92, 140, 68, strokeColor=colors.HexColor("#059669"), strokeWidth=1.1))
    d.add(Line(315, 92, 340, 68, strokeColor=colors.HexColor("#d97706"), strokeWidth=1.1))
    return d


def make_wireframe_drawing():
    d = Drawing(470, 145)
    d.add(Rect(0, 0, 470, 145, fillColor=colors.HexColor("#ffffff"), strokeColor=colors.HexColor("#cbd5e1"), strokeWidth=1))
    d.add(Rect(0, 122, 470, 23, fillColor=colors.HexColor("#0f172a")))
    d.add(String(10, 130, "ReLayer Assam Web MVP — Live UI Wireframe & Module Layout", fontName="Helvetica-Bold", fontSize=9, fillColor=colors.white))

    panels = [
        (10, 12, 106, 98, "AI-Vision Inspector", "Conveyor RGB+NIR\nBounding Box Overlay\nLayer % Stacked Bar\nGate A-D Trigger"),
        (124, 12, 106, 98, "40-MRF Network", "SBM(U) Assam KPIs\nPilot vs Baseline Chart\nDistrict Filter Table\nTPD & Diversion %"),
        (238, 12, 106, 98, "Mass-Balance Twin", "TPD & Split Sliders\nPellet / Al / Paver\nMonthly Revenue (INR)\nCO2e Avoided"),
        (352, 12, 108, 98, "Worker & EPR Ledger", "QR Batch Intake Form\nSHG Fair-Price Payout\nCPCB PWM Checklist\nAudit Trail Export"),
    ]
    for x, y, w, h, title, body in panels:
        d.add(Rect(x, y, w, h, rx=3, ry=3, fillColor=colors.HexColor("#f8fafc"), strokeColor=colors.HexColor("#94a3b8"), strokeWidth=1))
        d.add(Rect(x, y + h - 18, w, 18, fillColor=colors.HexColor("#e2e8f0")))
        d.add(String(x + 5, y + h - 12, title, fontName="Helvetica-Bold", fontSize=7.5, fillColor=colors.HexColor("#0f172a")))
        for idx, line in enumerate(body.split("\n")):
            d.add(String(x + 5, y + h - 32 - idx * 14, "• " + line, fontName="Helvetica", fontSize=6.8, fillColor=colors.HexColor("#334155")))
    return d


def generate_pow_pdf(out_path):
    styles = build_styles()
    doc = SimpleDocTemplate(
        out_path,
        pagesize=A4,
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=16 * mm,
        bottomMargin=16 * mm,
        title="NESFIC-D-08 Proof of Work & Solution Evidence — ReLayer Assam",
    )
    story = []
    story.append(Paragraph("Proof of Work &amp; Solution Evidence — NESFIC-D-08", styles["CoverTitle"]))
    story.append(
        Paragraph(
            "<b>Project:</b> ReLayer Assam (AI-Vision Sorting &amp; Modular MLP Value Recovery) | "
            "<b>Target Context:</b> SBM(U) Assam 40-MRF Network<br/>"
            "<b>Lead Applicant:</b> Kalyanjit Hatibaruah | <b>Organization:</b> Flugelsoft Labs",
            styles["CoverSub"],
        )
    )

    story.append(Paragraph("1. Operational Transformation &amp; System Architecture", styles["SecHead"]))
    story.append(
        Paragraph(
            "ReLayer Assam transforms manual MRF sorting into an AI-vision + dual-pathway recovery workflow, combining "
            "closed-loop switchable-hydrophilicity delamination for dry/carton MLP with 60-tonne thermomechanical "
            "composite paver molding for soiled/wet sachets.",
            styles["BodyTextClean"],
        )
    )
    story.append(embed_img("01_before_after_workflow.png", 170, 72))
    story.append(Spacer(1, 6))
    story.append(make_architecture_drawing())
    story.append(Spacer(1, 8))

    story.append(Paragraph("2. Working Software Prototype (MVP) &amp; UI Wireframes", styles["SecHead"]))
    story.append(
        Paragraph(
            "A functional React + TypeScript + Vite web application has been developed and verified, providing five interactive "
            "modules for MRF supervisors, ULB officers, and SHG waste-picker coordinators.",
            styles["BodyTextClean"],
        )
    )
    story.append(make_wireframe_drawing())
    story.append(PageBreak())

    story.append(Paragraph("3. AI-Vision, NIR Spectral Signatures &amp; Hardware Retrofit", styles["SecHead"]))
    story.append(embed_img("02_nir_ai_detection.png", 170, 66))
    story.append(Spacer(1, 6))
    story.append(embed_img("03_hardware_retrofit.png", 170, 62))
    story.append(Spacer(1, 6))
    ai_data = [
        ["Waste Stream Class", "NIR Signature / Feature", "Target mAP / Conf.", "Assigned Gate & Pathway"],
        ["Metallized Snack Pouch (PET/Al/PE)", "1660 nm + 1730 nm + Al Specular", "96.4%", "Gate A -> SHS Delamination"],
        ["Aseptic Carton (Paper/PE/Al)", "1490 nm Cellulose + 1730 nm PE", "94.8%", "Gate B -> Hydropulp + Delam"],
        ["Oily/Wet Condiment Sachet", "1725 nm + Lipid Attenuation", "91.2%", "Gate C -> Composite Paver Press"],
        ["Biscuit Laminate (BOPP/CPP)", "1695 nm PP + Ink Band", "93.7%", "Gate A -> Delam / Paver Blend"],
        ["Rigid HDPE Bottle (Control)", "1728 nm Pure HDPE (No Al)", "98.9%", "Gate D -> Mono-Polymer Baling"],
    ]
    t1 = Table(ai_data, colWidths=[135, 130, 75, 130])
    t1.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0f172a")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 8),
                ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f8fafc")]),
                ("PADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    story.append(t1)
    story.append(PageBreak())

    story.append(Paragraph("4. Mass-Balance Simulation &amp; Unit Economics (20 TPD Pilot MRF)", styles["SecHead"]))
    story.append(
        Paragraph(
            "Using our Process Twin model for a representative 20 TPD SBM(U) Assam MRF (18% MLP fraction = 3,600 kg/day; "
            "86% AI capture efficiency = 3,096 kg/day; 55% delamination / 45% composite paver split):",
            styles["BodyTextClean"],
        )
    )
    story.append(embed_img("06_mass_balance_outputs.png", 170, 60))
    story.append(Spacer(1, 6))
    mb_data = [
        ["Output Stream / Metric", "Daily Yield", "Unit Value / Benchmark", "Monthly Gross Value (30d)"],
        ["Recycled Polyolefin Pellets", "1,175 kg/day", "INR 48/kg (Extrusion grade)", "INR 16.92 Lakh"],
        ["Recovered Aluminum Flakes", "145 kg/day", "INR 115/kg (Secondary smelter)", "INR 5.00 Lakh"],
        ["Composite Interlocking Pavers", "1,065 units/day", "INR 22/unit (IS 15658 >=25 MPa)", "INR 7.03 Lakh"],
        ["High-Calorific RDF Reject", "341 kg/day", ">3,800 kcal/kg (Cement kiln)", "Zero-landfill co-process"],
        ["CPCB Category-III EPR Credits", "3,096 kg/day", "INR 6.5/kg verified diversion", "INR 6.04 Lakh"],
    ]
    t2 = Table(mb_data, colWidths=[145, 85, 130, 110])
    t2.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#065f46")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 8),
                ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f0fdf4")]),
                ("PADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    story.append(t2)
    story.append(Spacer(1, 10))

    story.append(Paragraph("5. Assam 40-MRF Hub-and-Spoke Scale Map &amp; 12-Month Roadmap", styles["SecHead"]))
    story.append(embed_img("04_assam_hub_spoke_map.png", 170, 70))
    story.append(Spacer(1, 6))
    story.append(embed_img("05_gantt_and_budget.png", 170, 62))
    story.append(Spacer(1, 10))

    story.append(Paragraph("6. Regulatory, Environmental &amp; Worker-Safety Compliance Matrix", styles["SecHead"]))
    comp_data = [
        ["Requirement Domain", "Applicable Standard", "Implemented Engineering Control"],
        ["Plastic Waste & EPR", "PWM Rules 2022/2024 (Cat-III)", "QR-tagged batch ledger + CPCB EPR JSON/CSV export"],
        ["Air & VOC Emissions", "ASPCB / CPCB Ambient Norms", "Negative-pressure hood + wet scrubber + activated carbon"],
        ["Process Water Effluent", "Zero Liquid Discharge (ZLD)", "Closed-loop coagulant + sand/carbon ETP recirculation"],
        ["Composite Product QA", "IS 15658:2006 & TCLP", "NABL compressive strength (>=25 MPa) & leachate testing"],
        ["Worker Safety & Privacy", "MSW Rules 2016 / Zero-PII", "E-stop cords, VOC alarms, PPE, anonymized ULB QR IDs"],
    ]
    t3 = Table(comp_data, colWidths=[125, 135, 210])
    t3.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1e293b")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 8),
                ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f8fafc")]),
                ("PADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    story.append(t3)

    doc.build(story)


def generate_markdown(sections, out_path):
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("# NESFIC-D-08 Solution Proposal — ReLayer Assam\n\n")
        f.write("**Problem Statement:** Recovery of Value from Multi-Layer Plastic Waste (`NESFIC-D-08` · Stream 1)  \n")
        f.write("**Challenge Owner:** Department of Housing & Urban Affairs – Swachh Bharat Mission (Urban), Assam  \n")
        f.write("**Lead Applicant:** Kalyanjit Hatibaruah | **Organization:** Flugelsoft Labs\n\n---\n\n")
        for sec in sections:
            f.write(f"## {sec['number']}. {sec['title']} ({sec['words']}/500 words)\n\n")
            f.write(sec["content"] + "\n\n")


if __name__ == "__main__":
    secs = parse_proposal_sections()
    generate_proposal_pdf(secs, os.path.join(ROOT, "Proposal_NESFIC_D08.pdf"))
    generate_pow_pdf(os.path.join(ROOT, "Proof_of_Work_NESFIC_D08.pdf"))
    generate_markdown(secs, os.path.join(ROOT, "Proposal_NESFIC_D08.md"))
    for fname in ["Proposal_NESFIC_D08.pdf", "Proof_of_Work_NESFIC_D08.pdf", "Proposal_NESFIC_D08.md"]:
        p = os.path.join(ROOT, fname)
        print(f"Generated {fname}: {os.path.getsize(p)} bytes")
