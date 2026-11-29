import React, { useState } from 'react';
import { Sliders, IndianRupee, Leaf, Factory, Package } from 'lucide-react';

export const ProcessTwin: React.FC = () => {
  const [dryWasteTpd, setDryWasteTpd] = useState(20);
  const [mlpPct, setMlpPct] = useState(18);
  const [captureEff, setCaptureEff] = useState(86);
  const [delamSplitPct, setDelamSplitPct] = useState(55);

  const rawMlpKg = dryWasteTpd * 1000 * (mlpPct / 100);
  const capturedMlpKg = rawMlpKg * (captureEff / 100);
  const delamFeedKg = capturedMlpKg * (delamSplitPct / 100);
  const compositeFeedKg = capturedMlpKg - delamFeedKg;

  // Mass-balance yields (engineering coefficients)
  const polyolefinPelletsKg = Math.round(delamFeedKg * 0.69); // ~69% polymer from clean/carton MLP
  const alFlakesKg = Math.round(delamFeedKg * 0.085); // ~8.5% Al foil
  const paverBlocksCount = Math.round((compositeFeedKg * 0.88) / 1.15); // 1.15 kg polymer per 3.2 kg composite paver
  const rdfKg = Math.round(capturedMlpKg * 0.11); // residual high-calorific reject

  const annualDivertedTonnes = Math.round((capturedMlpKg * 330) / 1000);
  const co2AvoidedTonnes = Math.round(annualDivertedTonnes * 1.92);

  // Monthly revenue (30 days)
  const pelletRevInr = polyolefinPelletsKg * 48 * 30; // ₹48/kg
  const alRevInr = alFlakesKg * 115 * 30; // ₹115/kg
  const paverRevInr = paverBlocksCount * 22 * 30; // ₹22/paver
  const eprRevInr = capturedMlpKg * 6.5 * 30; // ₹6.5/kg CPCB EPR Cat-III
  const totalMonthlyRevInr = Math.round(pelletRevInr + alRevInr + paverRevInr + eprRevInr);

  return (
    <div className="panel-grid">
      {/* Left: Engineering Parameters */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <Sliders size={18} /> Mass-Balance &amp; Process Twin
            </h2>
            <p className="card-subtitle">
              Adjust MRF scale and feedstock split to simulate recovery yields &amp; monthly revenue
            </p>
          </div>
        </div>

        <div className="slider-group">
          <label className="slider-label">
            <span>MRF Mixed Dry Waste Intake</span>
            <strong>{dryWasteTpd} TPD</strong>
          </label>
          <input
            type="range"
            min={5}
            max={60}
            value={dryWasteTpd}
            onChange={(e) => setDryWasteTpd(Number(e.target.value))}
          />
        </div>

        <div className="slider-group">
          <label className="slider-label">
            <span>MLP Fraction in Dry Waste</span>
            <strong>{mlpPct}% ({Math.round(rawMlpKg)} kg/day)</strong>
          </label>
          <input
            type="range"
            min={10}
            max={28}
            value={mlpPct}
            onChange={(e) => setMlpPct(Number(e.target.value))}
          />
        </div>

        <div className="slider-group">
          <label className="slider-label">
            <span>AI-Vision + Pneumatic Capture Efficiency</span>
            <strong>{captureEff}%</strong>
          </label>
          <input
            type="range"
            min={60}
            max={95}
            value={captureEff}
            onChange={(e) => setCaptureEff(Number(e.target.value))}
          />
        </div>

        <div className="slider-group">
          <label className="slider-label">
            <span>Pathway Split: Delamination vs. Composite Paver</span>
            <strong>{delamSplitPct}% / {100 - delamSplitPct}%</strong>
          </label>
          <input
            type="range"
            min={20}
            max={80}
            value={delamSplitPct}
            onChange={(e) => setDelamSplitPct(Number(e.target.value))}
          />
        </div>

        <div className="flow-summary">
          <div className="flow-node">
            <span>Captured MLP</span>
            <strong>{Math.round(capturedMlpKg).toLocaleString()} kg/day</strong>
          </div>
          <div className="flow-node">
            <span>Delamination Feed</span>
            <strong>{Math.round(delamFeedKg).toLocaleString()} kg/day</strong>
          </div>
          <div className="flow-node">
            <span>Paver Press Feed</span>
            <strong>{Math.round(compositeFeedKg).toLocaleString()} kg/day</strong>
          </div>
        </div>
      </div>

      {/* Right: Outputs & Unit Economics */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <Factory size={18} /> Projected Daily Outputs &amp; Circular Economics
            </h2>
            <p className="card-subtitle">Marketable products, landfill diversion &amp; CPCB EPR value</p>
          </div>
        </div>

        <div className="outputs-grid">
          <div className="output-card">
            <Package size={18} className="text-emerald" />
            <div className="output-val">{polyolefinPelletsKg.toLocaleString()} kg/day</div>
            <div className="output-label">Recycled Polyolefin Pellets</div>
            <div className="output-sub">₹48/kg · Injection/extrusion grade</div>
          </div>
          <div className="output-card">
            <Package size={18} className="text-blue" />
            <div className="output-val">{alFlakesKg.toLocaleString()} kg/day</div>
            <div className="output-label">Recovered Aluminum Flakes</div>
            <div className="output-sub">₹115/kg · Secondary smelter feed</div>
          </div>
          <div className="output-card">
            <Factory size={18} className="text-amber" />
            <div className="output-val">{paverBlocksCount.toLocaleString()} units/day</div>
            <div className="output-label">IS-Compliant Composite Pavers</div>
            <div className="output-sub">₹22/unit · ULB footpath/drain use</div>
          </div>
          <div className="output-card">
            <Leaf size={18} className="text-emerald" />
            <div className="output-val">{rdfKg.toLocaleString()} kg/day</div>
            <div className="output-label">High-Calorific RDF (&gt;3,800 kcal)</div>
            <div className="output-sub">Cement kiln co-processing</div>
          </div>
        </div>

        <div className="economics-banner">
          <div>
            <div className="econ-label">
              <IndianRupee size={15} /> Estimated Monthly Gross Revenue (Products + EPR)
            </div>
            <div className="econ-value">₹{(totalMonthlyRevInr / 100000).toFixed(2)} Lakh / month</div>
          </div>
          <div className="econ-right">
            <div><strong>{annualDivertedTonnes.toLocaleString()} T/yr</strong> MLP Diverted</div>
            <div><strong>{co2AvoidedTonnes.toLocaleString()} tCO₂e/yr</strong> Avoided</div>
          </div>
        </div>
      </div>
    </div>
  );
};
