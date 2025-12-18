
export interface NewsItem {
  title: string;
  source: string;
  url: string;
  date: string;
}

export interface AnalysisScores {
  rentability: number; // Rentabilidad Inmediata
  appreciation: number; // Plusvalía Proyectada
  connectivity: number; // Conectividad
  services: number; // Equipamiento/Servicios
  safety: number; // Seguridad
}

export interface Commune {
  id: string;
  name: string;
  region: string;
  avgPrice: number; // UF/m2
  growth: number; // Plusvalía anual %
  occupancy: number; // % Ocupación
  imageUrl: string;
  description: string;
  // New fields for the Detail View
  longDescription: string;
  marketHighlights: string[]; // "Noticias positivas"
  
  // REPLACED topRentables with News and Map
  news: NewsItem[];
  googleMapsUrl: string;

  // NEW: For "Comunas 2" (Radar View)
  scores: AnalysisScores;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  budget: number;
  stage: 'new' | 'contacted' | 'negotiation' | 'closed';
  priority: 'low' | 'medium' | 'high';
  lastContact: string;
}

export interface CalculationResult {
  monthlyPayment: number;
  totalInterest: number;
  totalPayment: number;
  equityOverTime: { year: number; equity: number; debt: number }[];
}

export type UserRole = 'asesor' | 'admin';

export enum ViewState {
  HOME = 'HOME',                
  COMMUNES = 'COMMUNES',        // The informational view
  MARKET_RADAR = 'MARKET_RADAR', // "Comunas 2" (Radar)
  LIVE_MAP = 'LIVE_MAP',        // NEW: "Comunas 3" (Live Satellite Map)
  PROJECTS_DRIVE = 'PROJECTS',  
  CALCULATOR = 'CALCULATOR',
  CRM = 'CRM',
  RESERVATION = 'RESERVATION'
}
