export type RecoveryPathway =
  | 'Solvent-Assisted Delamination (Polyolefin + Al)'
  | 'Thermomechanical Composite Paver / Board'
  | 'Co-Processing / High-Calorific RDF'
  | 'Conventional Mechanical Recycling (Non-MLP)';

export interface LayerSpec {
  material: string;
  percentage: number;
  color: string;
}

export interface WasteSample {
  id: string;
  name: string;
  category: string;
  isMlp: boolean;
  confidence: number;
  nirSignature: string;
  contaminationPct: number;
  moisturePct: number;
  calorificMjKg: number;
  diverterGate: 'Gate A (MLP-Al)' | 'Gate B (MLP-Paper/Al)' | 'Gate C (Contaminated MLP)' | 'Gate D (Rigid/Mono)';
  pathway: RecoveryPathway;
  layers: LayerSpec[];
  bbox: { x: number; y: number; w: number; h: number };
  description: string;
  visualPattern: 'pouch' | 'carton' | 'sachet' | 'wrapper' | 'bottle';
}

export interface MrfFacility {
  id: string;
  name: string;
  ulb: string;
  district: string;
  capacityTpd: number;
  mlpSharePct: number;
  sortedMlpTpd: number;
  diversionRatePct: number;
  status: 'Pilot Active' | 'Phase 2 Ready' | 'Baseline MRF';
  aiVisionUnit: boolean;
}

export interface BatchRecord {
  id: string;
  timestamp: string;
  mrfName: string;
  collectorGroup: string;
  weightKg: number;
  mlpType: string;
  grade: 'Grade A (Dry)' | 'Grade B (Light Soil)' | 'Grade C (Wet/Oily)';
  payoutInr: number;
  eprVerified: boolean;
}

export interface ProposalSection {
  number: number;
  title: string;
  promptHint: string;
  content: string;
}
