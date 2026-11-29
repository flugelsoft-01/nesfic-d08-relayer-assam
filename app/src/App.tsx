import React, { useState, useEffect } from 'react';
import { Camera, Building2, Sliders, QrCode, FileText, Recycle, BookOpen, Cpu } from 'lucide-react';
import { VisionInspector } from './components/VisionInspector';
import { MrfDashboard } from './components/MrfDashboard';
import { ProcessTwin } from './components/ProcessTwin';
import { WorkerLedger } from './components/WorkerLedger';
import { ProposalHub } from './components/ProposalHub';
import { TutorialModal } from './components/TutorialModal';
import { TechnicalModal } from './components/TechnicalModal';

type TabId = 'vision' | 'mrf' | 'twin' | 'ledger' | 'proposal';

const TABS: { id: TabId; slug: string; label: string; icon: React.ReactNode }[] = [
  { id: 'vision', slug: 'ai-vision-mlp-inspector', label: 'AI-Vision Inspector', icon: <Camera size={16} /> },
  { id: 'mrf', slug: 'assam-40-mrf-network', label: '40-MRF Network', icon: <Building2 size={16} /> },
  { id: 'twin', slug: 'mlp-mass-balance-twin', label: 'Process & Mass Twin', icon: <Sliders size={16} /> },
  { id: 'ledger', slug: 'worker-epr-ledger', label: 'Worker & EPR Ledger', icon: <QrCode size={16} /> },
  { id: 'proposal', slug: 'nesfic-d08-proposal', label: 'Proposal (12 Sections)', icon: <FileText size={16} /> },
];

function getTabFromHash(): TabId {
  const hash = window.location.hash.replace(/^#/, '');
  const found = TABS.find((t) => t.slug === hash);
  return found ? found.id : 'vision';
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>(getTabFromHash);
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const [technicalOpen, setTechnicalOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#tutorial') {
        setTutorialOpen(true);
      } else if (window.location.hash === '#technical-guide-glossary') {
        setTechnicalOpen(true);
      } else {
        setActiveTab(getTabFromHash());
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectTab = (e: React.MouseEvent<HTMLAnchorElement>, tab: (typeof TABS)[number]) => {
    e.preventDefault();
    setActiveTab(tab.id);
    window.history.replaceState(null, '', `#${tab.slug}`);
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-logo">
              <Recycle size={22} />
            </div>
            <div>
              <div className="brand-title">ReLayer Assam</div>
              <div className="brand-sub">AI-Vision &amp; Modular Multi-Layer Plastic (MLP) Recovery Platform</div>
            </div>
          </div>

          <div className="header-badges">
            <a
              href="#tutorial"
              className="tutorial-link"
              onClick={(e) => {
                e.preventDefault();
                setTutorialOpen(true);
              }}
            >
              <BookOpen size={14} /> Tutorial &amp; How to Use
            </a>
            <a
              href="#technical-guide-glossary"
              className="tutorial-link tech-link"
              onClick={(e) => {
                e.preventDefault();
                setTechnicalOpen(true);
              }}
            >
              <Cpu size={14} /> Tech Stack, Formulas &amp; Glossary
            </a>
            <span className="pill-tag">NESFIC-D-08 · Stream 1</span>
            <span className="pill-tag pill-emerald">SBM(U) Assam · 40 MRFs</span>
          </div>
        </div>

        <nav className="tab-nav" aria-label="Primary sections">
          {TABS.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.slug}`}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={(e) => handleSelectTab(e, tab)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </a>
          ))}
        </nav>
      </header>

      <main className="main-content">
        {activeTab === 'vision' && <VisionInspector />}
        {activeTab === 'mrf' && <MrfDashboard />}
        {activeTab === 'twin' && <ProcessTwin />}
        {activeTab === 'ledger' && <WorkerLedger />}
        {activeTab === 'proposal' && <ProposalHub />}
      </main>

      <footer className="app-footer">
        <div className="footer-inner">
          <div className="footer-meta">
            <span><strong>Copyright &copy; 2026 Flugelsoft Labs.</strong> All rights reserved.</span>
            <span><strong>Lead Applicant:</strong> Kalyanjit Hatibaruah</span>
            <span><strong>Challenge:</strong> NESFIC-D-08 (Assam, India)</span>
          </div>
          <p className="footer-disclaimer">
            <strong>Disclaimer:</strong> This application is a functional prototype and Proof of Work developed for the
            North East Seva First Innovation Challenge (NESFIC-D-08). Simulated AI-vision metrics, MRF capacities, and
            mass-balance projections are indicative engineering estimates subject to field calibration and NABL/ASPCB
            validation during SBM(U) Assam pilot deployment.
          </p>
        </div>
      </footer>

      <TutorialModal isOpen={tutorialOpen} onClose={() => setTutorialOpen(false)} />
      <TechnicalModal isOpen={technicalOpen} onClose={() => setTechnicalOpen(false)} />
    </div>
  );
}

export default App;
