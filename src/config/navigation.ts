export interface NavSubItem {
  label: string;
  path: string;
}

export interface NavGroupConfig {
  id: string;
  label: string;
  section: 'WORKSPACE' | 'ASTROLOGY ENGINES' | 'OUTPUT & PREFERENCES';
  icon: string;
  defaultOpen?: boolean;
  items: NavSubItem[];
}

export const NAV_GROUPS: NavGroupConfig[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    section: 'WORKSPACE',
    icon: 'LayoutDashboard',
    defaultOpen: false,
    items: [
      { label: 'Overview', path: '/dashboard' },
      { label: 'Recent Clients', path: '/dashboard/recent-clients' },
      { label: 'Recent Horoscopes', path: '/dashboard/recent-horoscopes' },
      { label: 'Recent Calculations', path: '/dashboard/recent-calculations' },
      { label: 'Recent Reports', path: '/dashboard/recent-reports' },
    ],
  },
  {
    id: 'clients',
    label: 'Client Management',
    section: 'WORKSPACE',
    icon: 'Users',
    defaultOpen: false,
    items: [
      { label: 'All Clients', path: '/clients' },
      { label: 'Add New Client', path: '/clients/new' },
      { label: 'Client Profile', path: '/clients/profile' },
      { label: 'Birth Details', path: '/clients/birth-details' },
      { label: 'Saved Horoscopes', path: '/clients/horoscopes' },
      { label: 'Consultation History', path: '/clients/consultations' },
      { label: 'Client Notes', path: '/clients/notes' },
      { label: 'Generated Reports', path: '/clients/reports' },
    ],
  },
  {
    id: 'jaimini',
    label: 'Jaimini Astrology',
    section: 'ASTROLOGY ENGINES',
    icon: 'MoonStar',
    defaultOpen: true,
    items: [
      { label: 'Jaimini Overview', path: '/jaimini' },
      { label: 'Chara Karaka', path: '/jaimini/chara-karaka' },
      { label: 'Atmakaraka', path: '/jaimini/atmakaraka' },
      { label: 'Amatyakaraka', path: '/jaimini/amatyakaraka' },
      { label: 'Karakamsha', path: '/jaimini/karakamsha' },
      { label: 'Swamsha', path: '/jaimini/swamsha' },
      { label: 'Arudha Lagna', path: '/jaimini/arudha-lagna' },
      { label: 'Arudha Padas', path: '/jaimini/arudha-padas' },
      { label: 'Upapada Lagna', path: '/jaimini/upapada-lagna' },
      { label: 'Rashi Drishti', path: '/jaimini/rashi-drishti' },
      { label: 'Jaimini Dasha', path: '/jaimini/dasha' },
      { label: 'Chara Dasha', path: '/jaimini/chara-dasha' },
      { label: 'Sthira Dasha', path: '/jaimini/sthira-dasha' },
      { label: 'Shoola Dasha', path: '/jaimini/shoola-dasha' },
      { label: 'Jaimini Predictions', path: '/jaimini/predictions' },
      { label: 'Jaimini Reports', path: '/jaimini/reports' },
    ],
  },
  {
    id: 'predictive',
    label: 'Predictive Astrology',
    section: 'ASTROLOGY ENGINES',
    icon: 'Sparkles',
    defaultOpen: true,
    items: [
      { label: 'Prediction Dashboard', path: '/predictive' },
      { label: 'Marriage Prediction', path: '/predictive/marriage' },
      { label: 'Career & Profession', path: '/predictive/career' },
      { label: 'Finance & Wealth', path: '/predictive/finance' },
      { label: 'Business Prediction', path: '/predictive/business' },
      { label: 'Education Prediction', path: '/predictive/education' },
      { label: 'Foreign Travel & Settlement', path: '/predictive/foreign' },
      { label: 'Property & Assets', path: '/predictive/property' },
      { label: 'Health Indications', path: '/predictive/health' },
      { label: 'Children & Family', path: '/predictive/family' },
      { label: 'Dasha-Based Prediction', path: '/predictive/dasha' },
      { label: 'Transit-Based Prediction', path: '/predictive/transit' },
      { label: 'Event Timing', path: '/predictive/event-timing' },
      { label: 'Combined Prediction Analysis', path: '/predictive/combined' },
      { label: 'Prediction Reports', path: '/predictive/reports' },
    ],
  },
  {
    id: 'reports',
    label: 'Reports & Documents',
    section: 'OUTPUT & PREFERENCES',
    icon: 'FileText',
    defaultOpen: false,
    items: [
      { label: 'Jaimini Reports', path: '/reports/jaimini' },
      { label: 'Predictive Reports', path: '/reports/predictive' },
      { label: 'Complete Horoscope Report', path: '/reports/complete' },
      { label: 'Saved Reports', path: '/reports/saved' },
      { label: 'PDF Export', path: '/reports/export' },
      { label: 'Print Reports', path: '/reports/print' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    section: 'OUTPUT & PREFERENCES',
    icon: 'Settings',
    defaultOpen: false,
    items: [
      { label: 'Profile Settings', path: '/settings/profile' },
      { label: 'Ayanamsa Settings', path: '/settings/ayanamsa' },
      { label: 'Calculation Preferences', path: '/settings/calculation' },
      { label: 'Chart Preferences', path: '/settings/chart' },
      { label: 'Report Templates', path: '/settings/templates' },
      { label: 'User Management', path: '/settings/users' },
      { label: 'Backup & Restore', path: '/settings/backup' },
    ],
  },
];

export function findBreadcrumb(pathname: string): { group: string; page: string } {
  for (const group of NAV_GROUPS) {
    const match = group.items.find((item) => item.path === pathname);
    if (match) {
      return { group: group.label, page: match.label };
    }
  }
  if (pathname.startsWith('/clients/')) {
    return { group: 'Client Management', page: 'Client Profile' };
  }
  return { group: 'Workspace', page: 'Dashboard' };
}
