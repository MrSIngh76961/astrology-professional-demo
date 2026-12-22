export type Gender = 'Male' | 'Female' | 'Other';

export type AyanamsaType = 'Lahiri (Chitrapaksha)' | 'Raman' | 'KP (Krishnamurti)' | 'Yukteshwar' | 'True Citra';

export type ChartStyle = 'North Indian' | 'South Indian';

export type KarakaScheme = '7-Karaka' | '8-Karaka';

export interface PlanetaryPosition {
  planet: string;
  abbr: string;
  sign: string;
  signNumber: number;
  house: number;
  degree: string;
  longitudeDeg: number;
  nakshatra: string;
  pada: number;
  retrograde?: boolean;
}

export interface Client {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  dob: string;
  tob: string;
  birthplace: string;
  latitude: string;
  longitude: string;
  timezone: string;
  gender: Gender;
  notes: string;
  status: 'Active' | 'Reviewed' | 'Draft';
  lastActivity: string;
  createdAt: string;
  ascendantSign?: string;
  moonSign?: string;
  ayanamsa?: AyanamsaType;
}

export interface HoroscopeRecord {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  dob: string;
  tob: string;
  birthplace: string;
  ayanamsa: AyanamsaType;
  chartStyle: ChartStyle;
  ascendant: string;
  moonSign: string;
  planets: PlanetaryPosition[];
  createdAt: string;
  status: 'Saved' | 'Reviewed' | 'Draft';
}

export interface ConsultationRecord {
  id: string;
  clientId: string;
  clientName: string;
  date: string;
  topic: string;
  module: 'Jaimini' | 'Predictive' | 'General';
  summary: string;
  durationMins: number;
  status: 'Completed' | 'Follow-up' | 'Scheduled';
}

export interface ClientNote {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  category: 'Jaimini' | 'Predictive' | 'Personal' | 'Remedial';
  content: string;
  updatedAt: string;
}

export interface SavedAnalysis {
  id: string;
  clientId: string;
  clientName: string;
  moduleKey: string;
  moduleTitle: string;
  category: 'Jaimini' | 'Predictive';
  summary: string;
  notes: string;
  createdAt: string;
  status: 'Saved' | 'Reviewed' | 'Draft';
}

export interface GeneratedReport {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  reportType: 'Jaimini Report' | 'Predictive Report' | 'Complete Horoscope Report';
  templateName: string;
  sections: string[];
  createdAt: string;
  status: 'Ready' | 'Archived' | 'Draft';
}

export interface AppSettings {
  astrologerName: string;
  practiceName: string;
  email: string;
  phone: string;
  tagline: string;
  defaultAyanamsa: AyanamsaType;
  defaultKarakaScheme: KarakaScheme;
  defaultChartStyle: ChartStyle;
  showRetrogradeMarkers: boolean;
  showDegreeMinutes: boolean;
  nodeConvention: 'Mean Node' | 'True Node';
  houseSystem: 'Whole Sign (Rashi)' | 'Sripati' | 'Placidus';
  defaultReportTemplate: 'Classic Gold & Navy' | 'Executive Minimal' | 'Detailed Consultation';
  includeDisclaimerInExports: boolean;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
