import React, { useState } from 'react';
import { Building2, TrendingUp, Recycle, ShieldCheck, Search } from 'lucide-react';
import { ASSAM_MRF_FACILITIES } from '../data/mockData';

export const MrfDashboard: React.FC = () => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pilot Active' | 'Phase 2 Ready' | 'Baseline MRF'>('All');

  const filtered = ASSAM_MRF_FACILITIES.filter((mrf) => {
    const matchesQuery =
      mrf.name.toLowerCase().includes(query.toLowerCase()) ||
      mrf.district.toLowerCase().includes(query.toLowerCase()) ||
      mrf.ulb.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === 'All' || mrf.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const totalCapacity = ASSAM_MRF_FACILITIES.reduce((acc, m) => acc + m.capacityTpd, 0);
  const totalSortedMlp = ASSAM_MRF_FACILITIES.reduce((acc, m) => acc + m.sortedMlpTpd, 0);
  const avgDiversion = (
    ASSAM_MRF_FACILITIES.filter((m) => m.aiVisionUnit).reduce((a, m) => a + m.diversionRatePct, 0) /
    ASSAM_MRF_FACILITIES.filter((m) => m.aiVisionUnit).length
  ).toFixed(1);

  return (
    <div className="stack-layout">
      {/* KPI Row */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon kpi-emerald"><Building2 size={20} /></div>
          <div>
            <div className="kpi-label">SBM(U) Assam Network</div>
            <div className="kpi-value">40 MRFs</div>
            <div className="kpi-sub">3 Pilot Active · 8 Representative Sampled</div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon kpi-blue"><Recycle size={20} /></div>
          <div>
            <div className="kpi-label">Dry Waste Capacity (Sampled)</div>
            <div className="kpi-value">{totalCapacity} TPD</div>
            <div className="kpi-sub">{totalSortedMlp.toFixed(1)} TPD MLP Captured</div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon kpi-amber"><TrendingUp size={20} /></div>
          <div>
            <div className="kpi-label">Pilot AI-MRF Diversion Rate</div>
            <div className="kpi-value">{avgDiversion}%</div>
            <div className="kpi-sub">vs. 36.5% manual baseline</div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon kpi-purple"><ShieldCheck size={20} /></div>
          <div>
            <div className="kpi-label">Annualized Landfill Saved</div>
            <div className="kpi-value">7,190 T/yr</div>
            <div className="kpi-sub">Across 8-MRF hub-and-spoke cluster</div>
          </div>
        </div>
      </div>

      {/* Visual Comparison Chart */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">MLP Capture Efficiency Across Assam MRFs</h2>
            <p className="card-subtitle">Comparing AI-Vision enabled Pilot MRFs vs. Baseline manual sorting facilities</p>
          </div>
        </div>
        <div className="chart-bars">
          {ASSAM_MRF_FACILITIES.map((mrf) => (
            <div key={mrf.id} className="bar-row">
              <div className="bar-label">
                <strong>{mrf.name}</strong>
                <span>{mrf.district} · {mrf.capacityTpd} TPD</span>
              </div>
              <div className="bar-track">
                <div
                  className={`bar-fill ${mrf.aiVisionUnit ? 'fill-emerald' : mrf.status === 'Phase 2 Ready' ? 'fill-blue' : 'fill-slate'}`}
                  style={{ width: `${mrf.diversionRatePct}%` }}
                />
              </div>
              <div className="bar-metric">{mrf.diversionRatePct}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filterable Table */}
      <div className="card">
        <div className="card-header wrap-header">
          <div>
            <h2 className="card-title">ULB Material Recovery Facility Registry</h2>
            <p className="card-subtitle">Hub-and-spoke rollout readiness for SBM(U) Assam</p>
          </div>
          <div className="table-controls">
            <div className="search-box">
              <Search size={15} />
              <input
                type="text"
                placeholder="Search MRF, ULB, or district..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search MRF facilities"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              aria-label="Filter by rollout status"
              className="select-input"
            >
              <option value="All">All Statuses</option>
              <option value="Pilot Active">Pilot Active</option>
              <option value="Phase 2 Ready">Phase 2 Ready</option>
              <option value="Baseline MRF">Baseline MRF</option>
            </select>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Facility ID</th>
                <th>MRF Name &amp; ULB</th>
                <th>District</th>
                <th>Dry Capacity</th>
                <th>MLP Share</th>
                <th>Sorted MLP</th>
                <th>Diversion</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((mrf) => (
                <tr key={mrf.id}>
                  <td className="mono">{mrf.id}</td>
                  <td>
                    <div className="cell-strong">{mrf.name}</div>
                    <div className="cell-sub">{mrf.ulb}</div>
                  </td>
                  <td>{mrf.district}</td>
                  <td>{mrf.capacityTpd} TPD</td>
                  <td>{mrf.mlpSharePct}%</td>
                  <td>{mrf.sortedMlpTpd} TPD</td>
                  <td><strong>{mrf.diversionRatePct}%</strong></td>
                  <td>
                    <span
                      className={`badge ${
                        mrf.status === 'Pilot Active'
                          ? 'badge-green'
                          : mrf.status === 'Phase 2 Ready'
                          ? 'badge-blue'
                          : 'badge-slate'
                      }`}
                    >
                      {mrf.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
