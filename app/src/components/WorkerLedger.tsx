import React, { useState } from 'react';
import { QrCode, PlusCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { INITIAL_BATCH_LEDGER, ASSAM_MRF_FACILITIES } from '../data/mockData';
import { BatchRecord } from '../types';

const RATE_BY_GRADE: Record<BatchRecord['grade'], number> = {
  'Grade A (Dry)': 12,
  'Grade B (Light Soil)': 10,
  'Grade C (Wet/Oily)': 8,
};

export const WorkerLedger: React.FC = () => {
  const [batches, setBatches] = useState<BatchRecord[]>(INITIAL_BATCH_LEDGER);
  const [mrfName, setMrfName] = useState(ASSAM_MRF_FACILITIES[0].name);
  const [collectorGroup, setCollectorGroup] = useState('');
  const [weightKg, setWeightKg] = useState(85);
  const [mlpType, setMlpType] = useState('Metallized Snack Pouches');
  const [grade, setGrade] = useState<BatchRecord['grade']>('Grade A (Dry)');

  const handleLogBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collectorGroup.trim() || weightKg <= 0) return;

    const nextNum = 85 + batches.length;
    const newBatch: BatchRecord = {
      id: `QR-ASM-2611-0${nextNum}`,
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      mrfName,
      collectorGroup: collectorGroup.trim(),
      weightKg,
      mlpType,
      grade,
      payoutInr: Math.round(weightKg * RATE_BY_GRADE[grade]),
      eprVerified: true,
    };

    setBatches([newBatch, ...batches]);
    setCollectorGroup('');
  };

  return (
    <div className="panel-grid">
      {/* Left: Intake Form & Compliance Checklist */}
      <div className="stack-layout">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <QrCode size={18} /> Log SHG / Waste-Picker MLP Intake
              </h2>
              <p className="card-subtitle">QR-tagged batch intake with fair-price payout &amp; EPR traceability</p>
            </div>
          </div>

          <form onSubmit={handleLogBatch} className="intake-form">
            <label className="field">
              <span>MRF Facility</span>
              <select value={mrfName} onChange={(e) => setMrfName(e.target.value)}>
                {ASSAM_MRF_FACILITIES.map((m) => (
                  <option key={m.id} value={m.name}>{m.name}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>SHG / Safai Mitra / Picker Group</span>
              <input
                type="text"
                placeholder="e.g., Brahmaputra SHG Unit 2"
                value={collectorGroup}
                onChange={(e) => setCollectorGroup(e.target.value)}
                required
              />
            </label>

            <div className="field-row">
              <label className="field">
                <span>Weight (kg)</span>
                <input
                  type="number"
                  min={1}
                  max={5000}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  required
                />
              </label>

              <label className="field">
                <span>Contamination Grade</span>
                <select value={grade} onChange={(e) => setGrade(e.target.value as BatchRecord['grade'])}>
                  <option value="Grade A (Dry)">Grade A (Dry) — ₹12/kg</option>
                  <option value="Grade B (Light Soil)">Grade B (Light Soil) — ₹10/kg</option>
                  <option value="Grade C (Wet/Oily)">Grade C (Wet/Oily) — ₹8/kg</option>
                </select>
              </label>
            </div>

            <label className="field">
              <span>Dominant MLP Stream</span>
              <select value={mlpType} onChange={(e) => setMlpType(e.target.value)}>
                <option value="Metallized Snack Pouches">Metallized Snack Pouches</option>
                <option value="Aseptic Cartons + Wrappers">Aseptic Cartons + Wrappers</option>
                <option value="Mixed Sachets & Pouches">Mixed Sachets &amp; Pouches</option>
                <option value="Biscuit & FMCG Laminates">Biscuit &amp; FMCG Laminates</option>
              </select>
            </label>

            <button type="submit" className="btn-primary">
              <PlusCircle size={16} /> Record Batch (Payout: ₹{Math.round(weightKg * RATE_BY_GRADE[grade])})
            </button>
          </form>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title"><ShieldCheck size={17} /> Regulatory &amp; Safety Compliance</h3>
          </div>
          <ul className="compliance-list">
            <li><CheckCircle2 size={15} /> CPCB PWM Rules 2022/2024 (Category III MLP EPR)</li>
            <li><CheckCircle2 size={15} /> ASPCB Non-Incineration VOC Scrubber &amp; ZLD Wash Loop</li>
            <li><CheckCircle2 size={15} /> Worker PPE, E-Stop Interlocks &amp; Zero-PII QR Payouts</li>
            <li><CheckCircle2 size={15} /> IS 15658 Compressive Strength QA for Composite Pavers</li>
          </ul>
        </div>
      </div>

      {/* Right: Live Ledger Table */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Verified MLP Batch &amp; EPR Traceability Ledger</h2>
            <p className="card-subtitle">Live audit log synced with ULB &amp; CPCB EPR reporting schema</p>
          </div>
          <span className="badge badge-green">{batches.length} Batches Logged</span>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>QR Batch ID</th>
                <th>MRF &amp; Collector</th>
                <th>MLP Stream</th>
                <th>Weight</th>
                <th>Payout</th>
                <th>EPR</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((b) => (
                <tr key={b.id}>
                  <td className="mono">{b.id}<div className="cell-sub">{b.timestamp}</div></td>
                  <td>
                    <div className="cell-strong">{b.collectorGroup}</div>
                    <div className="cell-sub">{b.mrfName}</div>
                  </td>
                  <td>
                    <div>{b.mlpType}</div>
                    <div className="cell-sub">{b.grade}</div>
                  </td>
                  <td><strong>{b.weightKg} kg</strong></td>
                  <td>₹{b.payoutInr.toLocaleString()}</td>
                  <td><span className="badge badge-green">Verified</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
