import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "assets", "diagrams")
os.makedirs(OUT_DIR, exist_ok=True)

plt.rcParams["font.sans-serif"] = "DejaVu Sans"
plt.rcParams["axes.edgecolor"] = "#cbd5e1"
plt.rcParams["axes.linewidth"] = 0.8


def make_before_after():
    fig, ax = plt.subplots(figsize=(9.5, 4.2), dpi=200)
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 48)
    ax.axis("off")

    ax.text(50, 45, "Operational Transformation at SBM(U) Assam MRFs: Current State vs. ReLayer Assam",
            ha="center", va="center", fontsize=12, fontweight="bold", color="#0f172a")

    # Top row: Current State
    ax.add_patch(patches.FancyBboxPatch((2, 25), 96, 16, boxstyle="round,pad=0.6", facecolor="#fef2f2", edgecolor="#fca5a5", linewidth=1.2))
    ax.text(4, 38.5, "CURRENT STATE (Manual MRF Sorting)", fontsize=9.5, fontweight="bold", color="#991b1b")
    curr_steps = [
        (4, "Mixed Dry Waste\n(15-22% MLP)"),
        (28, "Manual Cherry-Picking\n(PET / Cardboard only)"),
        (53, "MLP Ignored / Missed\n(INR 0-3/kg value)"),
        (77, "Landfill / Open Drain\n(Monsoon Blockage)"),
    ]
    for i, (x, lbl) in enumerate(curr_steps):
        ax.add_patch(patches.FancyBboxPatch((x, 27), 19, 9.5, boxstyle="round,pad=0.4", facecolor="#ffffff", edgecolor="#f87171"))
        ax.text(x + 9.5, 31.7, lbl, ha="center", va="center", fontsize=7.8, color="#7f1d1d", fontweight="bold")
        if i < 3:
            ax.annotate("", xy=(curr_steps[i + 1][0] - 0.5, 31.7), xytext=(x + 19.5, 31.7),
                        arrowprops=dict(arrowstyle="->", color="#dc2626", lw=1.6))

    # Bottom row: Proposed State
    ax.add_patch(patches.FancyBboxPatch((2, 3), 96, 19, boxstyle="round,pad=0.6", facecolor="#ecfdf5", edgecolor="#6ee7b7", linewidth=1.2))
    ax.text(4, 19.5, "PROPOSED: RELAYER ASSAM (AI-Vision + Dual-Pathway Valorization)", fontsize=9.5, fontweight="bold", color="#065f46")
    prop_steps = [
        (4, "Edge RGB+NIR\n30 FPS AI Belt Sort"),
        (28, "Pneumatic Gates A-C\n(>85% MLP Capture)"),
        (53, "Delamination (Clean)\n+ Paver Press (Soiled)"),
        (77, "Pellets, Al, Pavers\n+ SHG Pay & EPR"),
    ]
    for i, (x, lbl) in enumerate(prop_steps):
        ax.add_patch(patches.FancyBboxPatch((x, 5.5), 19, 10.5, boxstyle="round,pad=0.4", facecolor="#ffffff", edgecolor="#10b981"))
        ax.text(x + 9.5, 10.7, lbl, ha="center", va="center", fontsize=7.8, color="#064e3b", fontweight="bold")
        if i < 3:
            ax.annotate("", xy=(prop_steps[i + 1][0] - 0.5, 10.7), xytext=(x + 19.5, 10.7),
                        arrowprops=dict(arrowstyle="->", color="#059669", lw=1.6))

    plt.tight_layout(pad=0.3)
    plt.savefig(os.path.join(OUT_DIR, "01_before_after_workflow.png"), dpi=200)
    plt.close(fig)


def make_nir_and_detection():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9.5, 3.8), dpi=200, gridspec_kw={"width_ratios": [1.15, 1]})

    # Left: NIR Spectral Signatures
    wl = np.linspace(1350, 1800, 300)
    pet = 0.22 + 0.55 * np.exp(-((wl - 1660) / 18) ** 2) + 0.15 * np.exp(-((wl - 1415) / 22) ** 2)
    pe_pp = 0.18 + 0.62 * np.exp(-((wl - 1728) / 20) ** 2) + 0.18 * np.exp(-((wl - 1390) / 25) ** 2)
    cell = 0.15 + 0.58 * np.exp(-((wl - 1490) / 26) ** 2) + 0.25 * np.exp(-((wl - 1590) / 28) ** 2)

    ax1.plot(wl, pet, label="PET Outer Layer (1660 nm)", color="#0284c7", lw=2)
    ax1.plot(wl, pe_pp, label="LDPE/BOPP Sealant (1728 nm)", color="#059669", lw=2)
    ax1.plot(wl, cell, label="Paperboard/Cellulose (1490 nm)", color="#d97706", lw=2)
    ax1.axvline(1490, color="#d97706", ls="--", alpha=0.4)
    ax1.axvline(1660, color="#0284c7", ls="--", alpha=0.4)
    ax1.axvline(1728, color="#059669", ls="--", alpha=0.4)
    ax1.set_title("900-1700 nm NIR Polymer Fingerprints", fontsize=10, fontweight="bold", color="#0f172a")
    ax1.set_xlabel("Wavelength (nm)", fontsize=8.5)
    ax1.set_ylabel("Normalized Absorbance", fontsize=8.5)
    ax1.legend(fontsize=7.3, loc="upper left")
    ax1.grid(alpha=0.25)

    # Right: Simulated Conveyor Detection Mockup
    ax2.set_xlim(0, 100)
    ax2.set_ylim(0, 100)
    ax2.set_facecolor("#0f172a")
    ax2.set_xticks([])
    ax2.set_yticks([])
    ax2.set_title("Edge YOLOv8 + NIR Conveyor Inference", fontsize=10, fontweight="bold", color="#0f172a")

    items = [
        (8, 52, 38, 36, "#f59e0b", "MLP-3 Snack Pouch\n96.4% | Gate A"),
        (54, 56, 38, 32, "#38bdf8", "Aseptic Carton\n94.8% | Gate B"),
        (12, 10, 34, 30, "#a78bfa", "Oiled Sachet\n91.2% | Gate C"),
        (56, 12, 32, 30, "#10b981", "HDPE Control\n98.9% | Gate D"),
    ]
    for x, y, w, h, col, lbl in items:
        ax2.add_patch(patches.Rectangle((x, y), w, h, facecolor="#1e293b", edgecolor=col, linewidth=2))
        ax2.text(x + w / 2, y + h / 2, lbl, ha="center", va="center", fontsize=7.5, color="#f8fafc", fontweight="bold")
        ax2.text(x, y + h + 2.5, "DETECTED", fontsize=6.2, color=col, fontweight="bold")

    plt.tight_layout(pad=0.6)
    plt.savefig(os.path.join(OUT_DIR, "02_nir_ai_detection.png"), dpi=200)
    plt.close(fig)


def make_hardware_retrofit():
    fig, ax = plt.subplots(figsize=(9.5, 3.6), dpi=200)
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 44)
    ax.axis("off")

    ax.text(50, 41.5, "Modular Conveyor Retrofit Schematic (Fits Existing 1.0 m SBM(U) Assam MRF Belts)",
            ha="center", va="center", fontsize=11, fontweight="bold", color="#0f172a")

    # Conveyor belt
    ax.add_patch(patches.Rectangle((6, 12), 88, 5, facecolor="#334155", edgecolor="#0f172a", lw=1.2))
    ax.add_patch(patches.Circle((7, 14.5), 2.5, facecolor="#64748b", edgecolor="#0f172a"))
    ax.add_patch(patches.Circle((93, 14.5), 2.5, facecolor="#64748b", edgecolor="#0f172a"))
    ax.text(50, 14.5, "Existing MRF Sorting Belt (0.8 - 1.2 m/s)  >>>  Mixed Dry Waste Flow  >>>",
            ha="center", va="center", fontsize=8, color="#f8fafc", fontweight="bold")

    # Optical Hood
    ax.add_patch(patches.FancyBboxPatch((20, 22), 26, 12, boxstyle="round,pad=0.4", facecolor="#e0f2fe", edgecolor="#0284c7", lw=1.5))
    ax.text(33, 29.5, "IP65 Optical Hood", ha="center", va="center", fontsize=8.5, fontweight="bold", color="#0369a1")
    ax.text(33, 25.5, "RGB Camera + NIR Line-Scan\n+ Air-Knife Dust Purge", ha="center", va="center", fontsize=7, color="#0f172a")
    ax.annotate("", xy=(33, 17.5), xytext=(33, 22), arrowprops=dict(arrowstyle="<->", color="#0284c7", lw=1.5, ls="--"))

    # Jetson Compute
    ax.add_patch(patches.FancyBboxPatch((52, 24), 18, 10, boxstyle="round,pad=0.4", facecolor="#ecfdf5", edgecolor="#059669", lw=1.5))
    ax.text(61, 30.2, "Jetson Orin Nano", ha="center", va="center", fontsize=8, fontweight="bold", color="#065f46")
    ax.text(61, 26.5, "18.4 ms Inference", ha="center", va="center", fontsize=7, color="#0f172a")
    ax.annotate("", xy=(52, 29), xytext=(46.5, 29), arrowprops=dict(arrowstyle="->", color="#059669", lw=1.5))

    # Pneumatic Manifold
    ax.add_patch(patches.FancyBboxPatch((74, 22), 18, 12, boxstyle="round,pad=0.4", facecolor="#fffbeb", edgecolor="#d97706", lw=1.5))
    ax.text(83, 29.5, "16-Nozzle Air-Jet", ha="center", va="center", fontsize=8, fontweight="bold", color="#92400e")
    ax.text(83, 25.5, "24V PLC · 45 ms", ha="center", va="center", fontsize=7, color="#0f172a")
    ax.annotate("", xy=(74, 28), xytext=(70.5, 28), arrowprops=dict(arrowstyle="->", color="#d97706", lw=1.5))
    ax.annotate("", xy=(83, 17.2), xytext=(83, 22), arrowprops=dict(arrowstyle="->", color="#d97706", lw=2))

    # Output chutes
    chutes = [
        (22, "#ecfdf5", "#059669", "Gate A: Clean MLP\n-> Delamination"),
        (46, "#e0f2fe", "#0284c7", "Gate B: Cartons\n-> Pulp + Delam"),
        (70, "#fffbeb", "#d97706", "Gate C: Soiled MLP\n-> Paver Press"),
    ]
    for x, bg, bd, lbl in chutes:
        ax.add_patch(patches.FancyBboxPatch((x, 1.5), 21, 7.5, boxstyle="round,pad=0.3", facecolor=bg, edgecolor=bd, lw=1.1))
        ax.text(x + 10.5, 5.2, lbl, ha="center", va="center", fontsize=7.2, fontweight="bold", color="#0f172a")

    plt.tight_layout(pad=0.3)
    plt.savefig(os.path.join(OUT_DIR, "03_hardware_retrofit.png"), dpi=200)
    plt.close(fig)


def make_assam_hub_spoke_map():
    fig, ax = plt.subplots(figsize=(9.5, 4.0), dpi=200)
    ax.set_facecolor("#f8fafc")

    # Approximate geographic coordinates (Lon, Lat) for key Assam cities
    hubs = [
        ("Guwahati (Boragaon)\n50 TPD Hub", 91.736, 26.144, 50, "#059669"),
        ("Silchar\n20 TPD Hub", 92.778, 24.833, 20, "#059669"),
        ("Dibrugarh\n20 TPD Hub", 94.912, 27.472, 20, "#059669"),
    ]
    feeders = [
        ("Bongaigaon (10 TPD)", 90.561, 26.483, 91.736, 26.144),
        ("Tezpur (12 TPD)", 92.792, 26.652, 91.736, 26.144),
        ("Nagaon (12 TPD)", 92.684, 26.346, 91.736, 26.144),
        ("Jorhat (15 TPD)", 94.216, 26.750, 94.912, 27.472),
        ("Tinsukia (10 TPD)", 95.360, 27.492, 94.912, 27.472),
    ]

    for name, lon, lat, hlon, hlat in feeders:
        ax.plot([lon, hlon], [lat, hlat], ls="--", color="#0284c7", lw=1.4, alpha=0.75, zorder=1)
        ax.scatter(lon, lat, s=90, color="#0284c7", edgecolor="#ffffff", linewidth=1.5, zorder=3)
        ax.text(lon, lat - 0.16, name, ha="center", va="top", fontsize=7.5, color="#0f172a", fontweight="bold")

    for name, lon, lat, cap, col in hubs:
        ax.scatter(lon, lat, s=cap * 8, color=col, edgecolor="#ffffff", linewidth=2, zorder=4)
        ax.text(lon, lat + 0.16, name, ha="center", va="bottom", fontsize=8, color="#065f46", fontweight="bold")

    ax.set_xlim(89.8, 96.2)
    ax.set_ylim(24.2, 28.2)
    ax.set_title("Hub-and-Spoke Scaling Model Across SBM(U) Assam's 40 Operational MRFs", fontsize=10.5, fontweight="bold", color="#0f172a")
    ax.set_xlabel("Longitude (°E)", fontsize=8.5)
    ax.set_ylabel("Latitude (°N)", fontsize=8.5)
    ax.grid(alpha=0.3)

    ax.scatter([], [], s=160, color="#059669", label="Pilot Hub MRF (AI-Sort + Delamination & Paver Skid)")
    ax.scatter([], [], s=80, color="#0284c7", label="Feeder MRF (AI-Vision Sort + Baled MLP Dispatch)")
    ax.legend(loc="lower right", fontsize=7.5, frameon=True)

    plt.tight_layout(pad=0.5)
    plt.savefig(os.path.join(OUT_DIR, "04_assam_hub_spoke_map.png"), dpi=200)
    plt.close(fig)


def make_gantt_and_budget():
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9.5, 3.6), dpi=200, gridspec_kw={"width_ratios": [1.4, 1]})

    # Gantt Chart
    phases = [
        ("P5: 40-MRF Scale Blueprint", 9, 3, "#64748b"),
        ("P4: On-Site MRF Pilot Validation", 6, 3, "#059669"),
        ("P3: Hardware Integration & FAT", 4, 2, "#0284c7"),
        ("P2: AI Training & Bench Trials", 2, 2, "#0ea5e9"),
        ("P1: Discovery & Procurement", 0, 2, "#f59e0b"),
    ]
    for i, (label, start, dur, col) in enumerate(phases):
        ax1.barh(i, dur, left=start, height=0.55, color=col, edgecolor="#ffffff")
        ax1.text(start + dur / 2, i, f"M{start+1}-M{start+dur}", ha="center", va="center", color="#ffffff", fontsize=7.5, fontweight="bold")

    ax1.axvline(6, color="#dc2626", ls="--", lw=1.5)
    ax1.text(6.15, 4.35, "Ready for Validation\n(Month 7)", color="#dc2626", fontsize=7.5, fontweight="bold")
    ax1.set_yticks(range(len(phases)))
    ax1.set_yticklabels([p[0] for p in phases], fontsize=8)
    ax1.set_xlim(0, 12.5)
    ax1.set_xticks(range(0, 13, 2))
    ax1.set_xticklabels([f"M{m}" for m in range(0, 13, 2)], fontsize=8)
    ax1.set_title("12-Month Execution Roadmap", fontsize=10, fontweight="bold", color="#0f172a")
    ax1.grid(axis="x", alpha=0.25)

    # Budget Donut
    labels = ["Hardware & Skid\n(48% · INR 29.5L)", "Manpower & Field\n(32% · INR 19.5L)", "NABL & Compliance\n(12% · INR 7.5L)", "Logistics & Spares\n(8% · INR 5.0L)"]
    sizes = [48, 32, 12, 8]
    colors_pie = ["#059669", "#0284c7", "#f59e0b", "#64748b"]
    wedges, texts = ax2.pie(sizes, labels=labels, colors=colors_pie, startangle=140,
                            wedgeprops=dict(width=0.45, edgecolor="white"), textprops=dict(fontsize=7.3))
    ax2.text(0, 0, "Total Pilot\nINR 61.5L", ha="center", va="center", fontsize=8.5, fontweight="bold", color="#0f172a")
    ax2.set_title("Indicative Pilot Cost Drivers", fontsize=10, fontweight="bold", color="#0f172a")

    plt.tight_layout(pad=0.5)
    plt.savefig(os.path.join(OUT_DIR, "05_gantt_and_budget.png"), dpi=200)
    plt.close(fig)


def make_mass_balance_chart():
    fig, ax = plt.subplots(figsize=(9.5, 3.4), dpi=200)
    categories = [
        "Raw Incoming MLP\n(18% of 20 TPD)",
        "AI-Captured MLP\n(86% Efficiency)",
        "Polyolefin Pellets\n(INR 48/kg)",
        "Composite Pavers\n(1,065 units/d)",
        "High-Calorific RDF\n(>3,800 kcal)",
        "Recovered Al Flakes\n(INR 115/kg)",
    ]
    values = [3600, 3096, 1175, 1225, 341, 145]
    bar_colors = ["#64748b", "#0284c7", "#059669", "#d97706", "#8b5cf6", "#0ea5e9"]

    bars = ax.bar(categories, values, color=bar_colors, width=0.55)
    for bar, val in zip(bars, values):
        ax.text(bar.get_x() + bar.get_width() / 2, val + 70, f"{val:,} kg/d", ha="center", va="bottom", fontsize=8, fontweight="bold", color="#0f172a")

    ax.set_ylim(0, 4200)
    ax.set_ylabel("Mass Flow (kg / day)", fontsize=8.5)
    ax.set_title("20 TPD Pilot MRF Daily Mass-Balance & Valorization Output (55% Delam / 45% Paver)", fontsize=10, fontweight="bold", color="#0f172a")
    ax.tick_params(axis="x", labelsize=7.8)
    ax.grid(axis="y", alpha=0.25)

    plt.tight_layout(pad=0.5)
    plt.savefig(os.path.join(OUT_DIR, "06_mass_balance_outputs.png"), dpi=200)
    plt.close(fig)


if __name__ == "__main__":
    make_before_after()
    make_nir_and_detection()
    make_hardware_retrofit()
    make_assam_hub_spoke_map()
    make_gantt_and_budget()
    make_mass_balance_chart()
    for fn in sorted(os.listdir(OUT_DIR)):
        p = os.path.join(OUT_DIR, fn)
        print(f"Generated {fn}: {os.path.getsize(p)} bytes")
