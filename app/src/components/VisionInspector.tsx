import React, { useState, useRef } from 'react';
import { Camera, Upload, Cpu, CheckCircle2, AlertTriangle, ArrowRight, Layers, Activity } from 'lucide-react';
import { WASTE_SAMPLES } from '../data/mockData';
import { WasteSample } from '../types';

export const VisionInspector: React.FC = () => {
  const [selected, setSelected] = useState<WasteSample>(WASTE_SAMPLES[0]);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [customResult, setCustomResult] = useState<{
    label: string;
    confidence: number;
    isMlp: boolean;
    contamination: number;
    gate: string;
    pathway: string;
  } | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSelectSample = (sample: WasteSample) => {
    setUploadedPreview(null);
    setCustomResult(null);
    setIsScanning(true);
    setSelected(sample);
    setTimeout(() => setIsScanning(false), 320);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedPreview(url);
    setIsScanning(true);

    // Deterministic lightweight image pixel heuristic for client-side demo inference
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      let avgBrightness = 128;
      let metallicVariance = 35;
      if (ctx) {
        ctx.drawImage(img, 0, 0, 64, 64);
        const data = ctx.getImageData(0, 0, 64, 64).data;
        let sum = 0;
        let highSpec = 0;
        for (let i = 0; i < data.length; i += 4) {
          const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          sum += lum;
          if (lum > 210) highSpec++;
        }
        avgBrightness = sum / (64 * 64);
        metallicVariance = Math.round((highSpec / (64 * 64)) * 100);
      }

      const isSoiled = avgBrightness < 95;
      const hasFoil = metallicVariance > 12;
      setTimeout(() => {
        setCustomResult({
          label: hasFoil
            ? 'MLP-3 Metallized Laminate (PET / Al / LDPE)'
            : isSoiled
            ? 'MLP-Contaminated Sachet / Wrapper'
            : 'MLP-2 Flexible Polyolefin Laminate (BOPP / CPP)',
          confidence: hasFoil ? 94.2 : 89.6,
          isMlp: true,
          contamination: isSoiled ? 24.5 : 10.8,
          gate: isSoiled ? 'Gate C (Contaminated MLP)' : 'Gate A (MLP-Al)',
          pathway: isSoiled
            ? 'Thermomechanical Composite Paver / Board'
            : 'Solvent-Assisted Delamination (Polyolefin + Al)',
        });
        setIsScanning(false);
      }, 450);
    };
    img.src = url;
  };

  const activeIsMlp = customResult ? customResult.isMlp : selected.isMlp;
  const activeConfidence = customResult ? customResult.confidence : selected.confidence;
  const activeContamination = customResult ? customResult.contamination : selected.contaminationPct;
  const activeGate = customResult ? customResult.gate : selected.diverterGate;
  const activePathway = customResult ? customResult.pathway : selected.pathway;

  return (
    <div className="panel-grid">
      {/* Left: Sample Conveyor Selector & Viewport */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <Camera size={18} /> Edge AI-Vision &amp; NIR Conveyor Inspector
            </h2>
            <p className="card-subtitle">
              Simulated YOLOv8s-seg + 900–1700 nm NIR sensor fusion at 30 FPS on MRF sorting belt (0.9 m/s)
            </p>
          </div>
          <button className="btn-secondary" onClick={() => fileRef.current?.click()} type="button">
            <Upload size={15} /> Upload Waste Image
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </div>

        {/* Sample Pills */}
        <div className="sample-strip" role="tablist" aria-label="Waste stream samples">
          {WASTE_SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={!uploadedPreview && selected.id === s.id}
              className={`sample-pill ${!uploadedPreview && selected.id === s.id ? 'active' : ''}`}
              onClick={() => handleSelectSample(s)}
            >
              <span className={`dot ${s.isMlp ? 'dot-amber' : 'dot-green'}`} />
              {s.name}
            </button>
          ))}
        </div>

        {/* Conveyor Belt Viewport */}
        <div className="conveyor-viewport">
          <div className="conveyor-hud-top">
            <span>CAM-01 · 1080p RGB+NIR · Jetson Orin Nano</span>
            <span className="hud-latency">{isScanning ? 'INFERRING...' : '18.4 ms · 30 FPS'}</span>
          </div>

          {uploadedPreview ? (
            <div className="uploaded-frame">
              <img src={uploadedPreview} alt="Uploaded waste item" />
              <div className="bbox-overlay" style={{ left: '16%', top: '14%', width: '68%', height: '72%' }}>
                <span className="bbox-tag">
                  {customResult ? `${customResult.label} (${customResult.confidence}%)` : 'Analyzing...'}
                </span>
              </div>
            </div>
          ) : (
            <div className="simulated-belt">
              <div className="belt-stripes" />
              {/* Stylized item SVG */}
              <svg viewBox="0 0 320 200" className="belt-item-svg" aria-label={selected.name}>
                {selected.visualPattern === 'pouch' && (
                  <g>
                    <rect x="75" y="34" width="170" height="132" rx="10" fill="#334155" stroke="#94a3b8" strokeWidth="2.5" />
                    <rect x="85" y="46" width="150" height="108" rx="6" fill="#0f172a" />
                    <path d="M90 80 L230 65 L230 125 L90 140 Z" fill="#f59e0b" opacity="0.85" />
                    <text x="160" y="106" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">SNACK POUCH</text>
                    <text x="160" y="124" textAnchor="middle" fill="#cbd5e1" fontSize="9">PET / MET-BOPP / LDPE</text>
                  </g>
                )}
                {selected.visualPattern === 'carton' && (
                  <g>
                    <rect x="95" y="25" width="130" height="150" rx="8" fill="#d97706" stroke="#fef3c7" strokeWidth="2" />
                    <polygon points="95,48 160,25 225,48" fill="#b45309" />
                    <rect x="112" y="68" width="96" height="72" rx="4" fill="#fffbeb" />
                    <text x="160" y="102" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="700">ASEPTIC</text>
                    <text x="160" y="118" textAnchor="middle" fill="#92400e" fontSize="9">PAPER / PE / AL</text>
                  </g>
                )}
                {selected.visualPattern === 'sachet' && (
                  <g>
                    <rect x="92" y="48" width="136" height="104" rx="8" fill="#4f46e5" stroke="#c7d2fe" strokeWidth="2" />
                    <circle cx="135" cy="95" r="22" fill="#f59e0b" opacity="0.65" />
                    <circle cx="180" cy="115" r="16" fill="#78350f" opacity="0.7" />
                    <text x="160" y="100" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">OILED SACHET</text>
                    <text x="160" y="118" textAnchor="middle" fill="#e0e7ff" fontSize="9">HIGH MOISTURE / LIPID</text>
                  </g>
                )}
                {selected.visualPattern === 'wrapper' && (
                  <g>
                    <rect x="58" y="54" width="204" height="92" rx="6" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
                    <path d="M58 54 L44 44 L44 156 L58 146 Z" fill="#0369a1" />
                    <path d="M262 54 L276 44 L276 156 L262 146 Z" fill="#0369a1" />
                    <text x="160" y="98" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">LAMINATE WRAPPER</text>
                    <text x="160" y="116" textAnchor="middle" fill="#e0f2fe" fontSize="9">BOPP / CPP SEALANT</text>
                  </g>
                )}
                {selected.visualPattern === 'bottle' && (
                  <g>
                    <rect x="135" y="22" width="50" height="22" rx="4" fill="#047857" />
                    <rect x="108" y="44" width="104" height="134" rx="18" fill="#10b981" stroke="#a7f3d0" strokeWidth="2.5" />
                    <rect x="122" y="80" width="76" height="58" rx="4" fill="#ecfdf5" />
                    <text x="160" y="108" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="700">HDPE #2</text>
                    <text x="160" y="123" textAnchor="middle" fill="#047857" fontSize="9">MONO-POLYMER</text>
                  </g>
                )}
              </svg>

              {/* Bounding Box Overlay */}
              <div
                className={`bbox-overlay ${activeIsMlp ? 'bbox-mlp' : 'bbox-mono'}`}
                style={{
                  left: `${selected.bbox.x}%`,
                  top: `${selected.bbox.y}%`,
                  width: `${selected.bbox.w}%`,
                  height: `${selected.bbox.h}%`,
                }}
              >
                <span className="bbox-tag">
                  {selected.category} · {activeConfidence}%
                </span>
              </div>
            </div>
          )}

          <div className="conveyor-hud-bottom">
            <span>NIR Peak: {uploadedPreview ? '1660 nm / 1728 nm Spectral Match' : selected.nirSignature}</span>
            <span>Actuator: {activeGate}</span>
          </div>
        </div>
      </div>

      {/* Right: Classification & Routing Decision */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <Cpu size={18} /> Classification &amp; Diversion Decision
            </h2>
            <p className="card-subtitle">Automated polymer-layer breakdown &amp; recovery routing</p>
          </div>
          <span className={`badge ${activeIsMlp ? 'badge-amber' : 'badge-green'}`}>
            {activeIsMlp ? 'TARGET MLP STREAM' : 'NON-MLP EXCLUDED'}
          </span>
        </div>

        <div className="metrics-mini-grid">
          <div className="mini-stat">
            <span className="mini-label">AI Confidence</span>
            <strong className="mini-val">{activeConfidence.toFixed(1)}%</strong>
          </div>
          <div className="mini-stat">
            <span className="mini-label">Contamination</span>
            <strong className="mini-val">{activeContamination.toFixed(1)}%</strong>
          </div>
          <div className="mini-stat">
            <span className="mini-label">Moisture</span>
            <strong className="mini-val">{uploadedPreview ? '11.4' : selected.moisturePct}%</strong>
          </div>
          <div className="mini-stat">
            <span className="mini-label">Calorific Value</span>
            <strong className="mini-val">{uploadedPreview ? '36.2' : selected.calorificMjKg} MJ/kg</strong>
          </div>
        </div>

        {/* Layer Composition Breakdown */}
        <div className="section-block">
          <h3 className="block-title">
            <Layers size={15} /> Detected Laminate Composition
          </h3>
          <div className="stacked-bar" aria-label="Polymer layer composition">
            {selected.layers.map((layer) => (
              <div
                key={layer.material}
                style={{ width: `${layer.percentage}%`, backgroundColor: layer.color }}
                title={`${layer.material}: ${layer.percentage}%`}
              />
            ))}
          </div>
          <ul className="layer-legend">
            {selected.layers.map((layer) => (
              <li key={layer.material}>
                <span className="swatch" style={{ backgroundColor: layer.color }} />
                <span>{layer.material}</span>
                <strong>{layer.percentage}%</strong>
              </li>
            ))}
          </ul>
        </div>

        {/* Routing Decision Box */}
        <div className={`routing-box ${activeIsMlp ? 'routing-mlp' : 'routing-mono'}`}>
          <div className="routing-row">
            {activeIsMlp ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
            <div>
              <div className="routing-label">Pneumatic Diverter Trigger</div>
              <div className="routing-value">{activeGate}</div>
            </div>
          </div>
          <div className="routing-arrow">
            <ArrowRight size={16} />
          </div>
          <div>
            <div className="routing-label">Assigned Recovery Pathway</div>
            <div className="routing-value">{activePathway}</div>
          </div>
        </div>

        <div className="note-box">
          <Activity size={15} />
          <p>{uploadedPreview ? 'Client-side visual + specular heuristic completed. In production MRF deployment, 900–1700 nm NIR line-scan confirms polymer resin bands at 30 FPS.' : selected.description}</p>
        </div>
      </div>
    </div>
  );
};
