import React, { useEffect } from 'react';
import { X, Cpu, FlaskConical, Calculator, BookA } from 'lucide-react';

interface TechnicalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GLOSSARY_ITEMS: { term: string; meaning: string }[] = [
  {
    term: 'MLP (Multi-Layer Plastic)',
    meaning: 'Packaging made by gluing 2 or more different materials together—like a chips packet (plastic + shiny aluminum + sealant plastic) or a juice carton (paper + plastic + foil). Hard to recycle in normal machines.',
  },
  {
    term: 'MRF (Material Recovery Facility)',
    meaning: 'A municipal sorting center where dry household waste (plastics, paper, metal) is separated before recycling or disposal. SBM(U) Assam has 40 operational MRFs.',
  },
  {
    term: 'ULB (Urban Local Body)',
    meaning: 'City or town municipal governments (like Guwahati Municipal Corporation or Silchar Municipal Board) responsible for local waste collection and MRF operations.',
  },
  {
    term: 'NIR (Near-Infrared) Spectroscopy',
    meaning: 'A safe, invisible light scanner placed above the conveyor belt. Every plastic type bounces back a unique light "fingerprint," letting the machine tell PET, PE, and paper apart in milliseconds.',
  },
  {
    term: 'Edge AI (Jetson Orin Nano + YOLOv8)',
    meaning: 'A compact, dust-proof AI mini-computer mounted right at the sorting belt. It spots and classifies wrappers in real time (18 ms) without needing fast internet.',
  },
  {
    term: 'Delamination (Switchable-Hydrophilicity)',
    meaning: 'A gentle chemical washing process that "un-glues" the plastic and aluminum layers of clean MLP using a reusable eco-solvent, instead of burning them.',
  },
  {
    term: 'Polyolefin (LDPE / PP / BOPP)',
    meaning: 'Common, flexible plastics recovered after delamination. They can be melted into clean pellets to make new pipes, crates, bags, and molded items.',
  },
  {
    term: 'Composite Paver Blocks (IS 15658)',
    meaning: 'Heavy-duty interlocking footpath bricks made by pressing shredded soiled MLP with mineral sand/fly-ash under heat. Tested to Indian Standard IS 15658 for strength.',
  },
  {
    term: 'RDF (Refused Derived Fuel)',
    meaning: 'High-energy dried plastic rejects (>3,800 kcal/kg) used as a coal replacement in cement kilns, ensuring zero waste goes to landfills.',
  },
  {
    term: 'EPR (Extended Producer Responsibility)',
    meaning: 'A Government of India rule requiring packaged-goods brands to pay for recycling the plastic wrappers they sell. Verified MRFs earn ₹5–₹8/kg in EPR credits.',
  },
  {
    term: 'ZLD (Zero Liquid Discharge) & VOC Scrubber',
    meaning: 'Pollution-control systems: ZLD filters and reuses wash water in a closed loop, while VOC scrubbers + carbon filters trap fumes so air stays clean for workers.',
  },
  {
    term: 'SHG (Self-Help Group) / Safai Mitra',
    meaning: 'Local women-led groups and waste workers who collect and bring dry waste to MRFs. Our QR ledger ensures they get fair, transparent payouts (₹8–₹12/kg).',
  },
];

export const TechnicalModal: React.FC<TechnicalModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="technical-title"
      onClick={onClose}
    >
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="technical-title" className="card-title">
              <Cpu size={18} /> Technical Stack, Engineering Formulas &amp; Layman Glossary
            </h2>
            <p className="card-subtitle">
              How ReLayer Assam works under the hood—explained in simple, everyday language
            </p>
          </div>
          <button type="button" className="btn-secondary" onClick={onClose} aria-label="Close technical guide">
            <X size={16} /> Close
          </button>
        </div>

        <div className="modal-body tech-sections">
          {/* 1. Technical Stack */}
          <section className="tech-block">
            <h3><Cpu size={16} /> 1. Technical Stack (Hardware + Software)</h3>
            <div className="tech-grid">
              <div className="tech-card">
                <strong>Sensing &amp; Edge AI (At the MRF Belt)</strong>
                <p>Industrial 1080p RGB camera + 900–1700 nm NIR light sensor + NVIDIA Jetson Orin Nano running quantized YOLOv8s-seg. Spots MLP in 18.4 ms and fires 16 pneumatic air-jets (45 ms response) to sort items into Gates A–D.</p>
              </div>
              <div className="tech-card">
                <strong>Web &amp; Cloud Platform</strong>
                <p>React 18 + TypeScript + Vite frontend (deployed on Cloudflare Workers Static Assets) backed by FastAPI (Python), MQTT live telemetry, and PostgreSQL/TimescaleDB with offline SQLite buffering for low-network MRFs.</p>
              </div>
            </div>
          </section>

          {/* 2. Material, Chemical & Health-Safety Engineering */}
          <section className="tech-block">
            <h3><FlaskConical size={16} /> 2. Material, Chemical &amp; Health-Safety Engineering (Plain English)</h3>
            <div className="tech-grid">
              <div className="tech-card">
                <strong>Why Normal Recycling Fails on MLP</strong>
                <p>A snack pouch is a microscopic sandwich of PET plastic, aluminum foil, and LDPE sealant. Melting them together makes weak, brittle lumps. Our system splits them into two smart tracks instead of forcing one process.</p>
              </div>
              <div className="tech-card">
                <strong>Track A: Eco-Solvent Delamination (Clean/Carton MLP)</strong>
                <p>Warm wash removes surface dust, then a recyclable switchable-hydrophilicity solvent gently dissolves the glue layer (&gt;92% solvent reused), separating pure polyolefin pellets and shiny aluminum flakes.</p>
              </div>
              <div className="tech-card">
                <strong>Track B: Composite Paver Press (Oily/Wet Sachets)</strong>
                <p>Heavily soiled sachets (common in Assam monsoons) are shredded, friction-dried, and pressed at 190°C with sand/fly-ash in a 60-tonne press to form IS 15658 footpath paver blocks.</p>
              </div>
              <div className="tech-card">
                <strong>Worker Health &amp; Environmental Safety</strong>
                <p>Air-jet sorting minimizes manual contact with sharp/medical contaminants. Sealed negative-pressure hoods + wet scrubbers + activated carbon trap VOC fumes, while closed-loop water filtration achieves Zero Liquid Discharge (ZLD).</p>
              </div>
            </div>
          </section>

          {/* 3. Key Formulas */}
          <section className="tech-block">
            <h3><Calculator size={16} /> 3. Key Engineering &amp; Economics Formulas</h3>
            <div className="formula-list">
              <div className="formula-item">
                <strong>Daily MLP Captured (kg/day)</strong>
                <code>Captured MLP = Dry Waste (TPD) × 1,000 × MLP Share (%) × AI Capture Efficiency (%)</code>
                <span>Example (20 TPD MRF): 20 × 1,000 × 18% × 86% = 3,096 kg/day captured.</span>
              </div>
              <div className="formula-item">
                <strong>Delamination Material Recovery (Track A)</strong>
                <code>Polyolefin Pellets = Delam Feed × 0.69 &nbsp;|&nbsp; Aluminum Flakes = Delam Feed × 0.085</code>
                <span>Example (55% of 3,096 kg = 1,703 kg): ~1,175 kg pellets + ~145 kg Al flakes/day.</span>
              </div>
              <div className="formula-item">
                <strong>Composite Paver Output (Track B)</strong>
                <code>Paver Blocks (units/day) = (Paver Feed × 0.88) ÷ 1.15 kg polymer per paver</code>
                <span>Example (45% of 3,096 kg = 1,393 kg): ~1,065 interlocking pavers/day.</span>
              </div>
              <div className="formula-item">
                <strong>Climate &amp; Worker Impact</strong>
                <code>CO₂e Avoided (t/yr) = Diverted MLP (t/yr) × 1.92 &nbsp;|&nbsp; SHG Payout (₹) = Weight (kg) × Grade Rate (₹8–12)</code>
                <span>Diverting ~1,022 tonnes/yr at one 20 TPD MRF avoids ~1,962 tonnes CO₂e/yr.</span>
              </div>
            </div>
          </section>

          {/* 4. Glossary */}
          <section className="tech-block">
            <h3><BookA size={16} /> 4. Layman’s Glossary of Terms</h3>
            <div className="glossary-grid">
              {GLOSSARY_ITEMS.map((item) => (
                <div key={item.term} className="glossary-item">
                  <strong>{item.term}</strong>
                  <p>{item.meaning}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
