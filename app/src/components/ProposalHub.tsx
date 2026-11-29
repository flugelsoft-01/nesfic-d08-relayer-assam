import React, { useState } from 'react';
import { FileText, Copy, Check } from 'lucide-react';
import { PROPOSAL_SECTIONS } from '../data/proposalSections';

export const ProposalHub: React.FC = () => {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopy = async (num: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(num);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <div className="stack-layout">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <FileText size={18} /> NESFIC-D-08 Uniform Solution Proposal (12 Sections · ≤ 500 Words Each)
            </h2>
            <p className="card-subtitle">
              Portal-ready responses for startup.assam.gov.in/nesfic26 — click Copy to paste directly into each field
            </p>
          </div>
        </div>
      </div>

      {PROPOSAL_SECTIONS.map((sec) => {
        const wordCount = sec.content.trim().split(/\s+/).length;
        return (
          <div key={sec.number} className="card">
            <div className="card-header wrap-header">
              <div>
                <h3 className="card-title">
                  {sec.number}. {sec.title}
                </h3>
                <p className="card-subtitle">{sec.promptHint}</p>
              </div>
              <div className="proposal-actions">
                <span className={`badge ${wordCount <= 500 ? 'badge-green' : 'badge-amber'}`}>
                  {wordCount} / 500 words
                </span>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => handleCopy(sec.number, sec.content)}
                >
                  {copiedId === sec.number ? <Check size={14} /> : <Copy size={14} />}
                  {copiedId === sec.number ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
            <div className="proposal-body">{sec.content}</div>
          </div>
        );
      })}
    </div>
  );
};
