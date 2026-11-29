import React, { useEffect } from 'react';
import { X, BookOpen, Camera, Building2, Sliders, QrCode, FileText } from 'lucide-react';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose }) => {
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
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="tutorial-title" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="tutorial-title" className="card-title">
              <BookOpen size={18} /> ReLayer Assam — Application Tutorial &amp; Quick Guide
            </h2>
            <p className="card-subtitle">
              What this platform does for NESFIC-D-08 &amp; how to use each module
            </p>
          </div>
          <button type="button" className="btn-secondary" onClick={onClose} aria-label="Close tutorial">
            <X size={16} /> Close
          </button>
        </div>

        <div className="modal-body">
          <p className="tutorial-intro">
            <strong>ReLayer Assam</strong> demonstrates an end-to-end cyber-physical system for identifying,
            separating, processing, and recovering value from post-consumer Multi-Layer Plastic (MLP) waste across
            SBM(U) Assam’s 40 Material Recovery Facilities (MRFs).
          </p>

          <div className="tutorial-steps">
            <div className="tutorial-step">
              <div className="step-icon"><Camera size={16} /></div>
              <div>
                <strong>1. AI-Vision Inspector (<code>#ai-vision-mlp-inspector</code>)</strong>
                <p>Click any waste sample pill (snack pouch, aseptic carton, oily sachet, wrapper, or rigid HDPE control) or click <em>Upload Waste Image</em> to see simulated Edge YOLOv8 + NIR classification, laminate layer breakdown, contamination %, and pneumatic gate routing (Gates A–D).</p>
              </div>
            </div>

            <div className="tutorial-step">
              <div className="step-icon"><Building2 size={16} /></div>
              <div>
                <strong>2. 40-MRF Network (<code>#assam-40-mrf-network</code>)</strong>
                <p>Explore SBM(U) Assam MRF capacities, compare AI-vision pilot diversion rates (~85–88%) against manual baseline MRFs (~33–40%), and filter facilities by district or rollout status.</p>
              </div>
            </div>

            <div className="tutorial-step">
              <div className="step-icon"><Sliders size={16} /></div>
              <div>
                <strong>3. Process &amp; Mass Twin (<code>#mlp-mass-balance-twin</code>)</strong>
                <p>Adjust sliders for Daily Dry Waste (TPD), MLP %, Capture Efficiency, and Delamination vs. Composite Paver split to inspect real-time yields (polyolefin pellets, Al flakes, paver blocks, RDF) and monthly revenue.</p>
              </div>
            </div>

            <div className="tutorial-step">
              <div className="step-icon"><QrCode size={16} /></div>
              <div>
                <strong>4. Worker &amp; EPR Ledger (<code>#worker-epr-ledger</code>)</strong>
                <p>Log a new QR-tagged MLP batch from an SHG or Safai Mitra group, auto-calculate grade-based fair-price payouts (₹8–₹12/kg), and review the CPCB PWM / ASPCB compliance checklist.</p>
              </div>
            </div>

            <div className="tutorial-step">
              <div className="step-icon"><FileText size={16} /></div>
              <div>
                <strong>5. Proposal (12 Sections) (<code>#nesfic-d08-proposal</code>)</strong>
                <p>Review all 12 NESFIC-D-08 proposal sections with live word-count verification (≤ 500 words each) and use the <em>Copy</em> button to paste directly into the <code>startup.assam.gov.in</code> application portal.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
