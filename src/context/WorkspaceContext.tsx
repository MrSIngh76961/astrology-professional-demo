import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SETTINGS,
  INITIAL_ANALYSES,
  INITIAL_CLIENTS,
  INITIAL_CONSULTATIONS,
  INITIAL_HOROSCOPES,
  INITIAL_NOTES,
  INITIAL_REPORTS,
  SAMPLE_PLANETS,
} from '../data/demoData';
import type {
  AppSettings,
  Client,
  ClientNote,
  ConsultationRecord,
  GeneratedReport,
  HoroscopeRecord,
  SavedAnalysis,
  ToastItem,
} from '../types/astrology';

const STORAGE_KEYS = {
  clients: 'astro_pro_clients_v1',
  horoscopes: 'astro_pro_horoscopes_v1',
  consultations: 'astro_pro_consultations_v1',
  notes: 'astro_pro_notes_v1',
  analyses: 'astro_pro_analyses_v1',
  reports: 'astro_pro_reports_v1',
  settings: 'astro_pro_settings_v1',
  selectedClientId: 'astro_pro_selected_client_v1',
  auth: 'astro_pro_auth_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface WorkspaceContextValue {
  clients: Client[];
  horoscopes: HoroscopeRecord[];
  consultations: ConsultationRecord[];
  notes: ClientNote[];
  analyses: SavedAnalysis[];
  reports: GeneratedReport[];
  settings: AppSettings;
  selectedClientId: string;
  selectedClient: Client | undefined;
  toasts: ToastItem[];
  isAuthenticated: boolean;
  login: (email?: string) => void;
  logout: () => void;
  setSelectedClientId: (id: string) => void;
  notify: (message: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
  addClient: (data: Omit<Client, 'id' | 'createdAt' | 'lastActivity'>) => Client;
  updateClient: (id: string, data: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  addHoroscope: (data: Omit<HoroscopeRecord, 'id' | 'createdAt' | 'planets'>) => HoroscopeRecord;
  addConsultation: (data: Omit<ConsultationRecord, 'id'>) => ConsultationRecord;
  addNote: (data: Omit<ClientNote, 'id' | 'updatedAt'>) => ClientNote;
  saveAnalysis: (data: Omit<SavedAnalysis, 'id' | 'createdAt'>) => SavedAnalysis;
  generateReport: (data: Omit<GeneratedReport, 'id' | 'createdAt'>) => GeneratedReport;
  updateSettings: (patch: Partial<AppSettings>) => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonText: string) => boolean;
  resetDemoData: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [clients, setClients] = useState<Client[]>(() =>
    loadFromStorage(STORAGE_KEYS.clients, INITIAL_CLIENTS)
  );
  const [horoscopes, setHoroscopes] = useState<HoroscopeRecord[]>(() =>
    loadFromStorage(STORAGE_KEYS.horoscopes, INITIAL_HOROSCOPES)
  );
  const [consultations, setConsultations] = useState<ConsultationRecord[]>(() =>
    loadFromStorage(STORAGE_KEYS.consultations, INITIAL_CONSULTATIONS)
  );
  const [notes, setNotes] = useState<ClientNote[]>(() =>
    loadFromStorage(STORAGE_KEYS.notes, INITIAL_NOTES)
  );
  const [analyses, setAnalyses] = useState<SavedAnalysis[]>(() =>
    loadFromStorage(STORAGE_KEYS.analyses, INITIAL_ANALYSES)
  );
  const [reports, setReports] = useState<GeneratedReport[]>(() =>
    loadFromStorage(STORAGE_KEYS.reports, INITIAL_REPORTS)
  );
  const [settings, setSettings] = useState<AppSettings>(() =>
    loadFromStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );
  const [selectedClientId, setSelectedClientIdState] = useState<string>(() =>
    loadFromStorage(STORAGE_KEYS.selectedClientId, INITIAL_CLIENTS[0]?.id ?? '')
  );
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() =>
    loadFromStorage(STORAGE_KEYS.auth, false)
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.clients, JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.horoscopes, JSON.stringify(horoscopes));
  }, [horoscopes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.consultations, JSON.stringify(consultations));
  }, [consultations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.analyses, JSON.stringify(analyses));
  }, [analyses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.selectedClientId, JSON.stringify(selectedClientId));
  }, [selectedClientId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, type: ToastItem['type'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  const setSelectedClientId = useCallback((id: string) => {
    setSelectedClientIdState(id);
  }, []);

  const selectedClient = clients.find((c) => c.id === selectedClientId) ?? clients[0];

  const addClient = useCallback(
    (data: Omit<Client, 'id' | 'createdAt' | 'lastActivity'>) => {
      const newClient: Client = {
        ...data,
        id: `cli-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
        lastActivity: 'Profile created · Just now',
      };
      setClients((prev) => [newClient, ...prev]);
      setSelectedClientIdState(newClient.id);
      notify(`Client "${newClient.fullName}" added to workspace`);
      return newClient;
    },
    [notify]
  );

  const updateClient = useCallback(
    (id: string, data: Partial<Client>) => {
      setClients((prev) =>
        prev.map((c) =>
          c.id === id
            ? { ...c, ...data, lastActivity: 'Profile updated · Just now' }
            : c
        )
      );
      notify('Client record updated');
    },
    [notify]
  );

  const deleteClient = useCallback(
    (id: string) => {
      setClients((prev) => {
        const remaining = prev.filter((c) => c.id !== id);
        if (selectedClientId === id) {
          setSelectedClientIdState(remaining[0]?.id ?? '');
        }
        return remaining;
      });
      notify('Client record deleted', 'info');
    },
    [notify, selectedClientId]
  );

  const addHoroscope = useCallback(
    (data: Omit<HoroscopeRecord, 'id' | 'createdAt' | 'planets'>) => {
      const newHoroscope: HoroscopeRecord = {
        ...data,
        id: `hor-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
        planets: SAMPLE_PLANETS,
      };
      setHoroscopes((prev) => [newHoroscope, ...prev]);
      notify(`Horoscope "${newHoroscope.title}" saved`);
      return newHoroscope;
    },
    [notify]
  );

  const addConsultation = useCallback(
    (data: Omit<ConsultationRecord, 'id'>) => {
      const record: ConsultationRecord = { ...data, id: `con-${Date.now()}` };
      setConsultations((prev) => [record, ...prev]);
      notify('Consultation entry logged');
      return record;
    },
    [notify]
  );

  const addNote = useCallback(
    (data: Omit<ClientNote, 'id' | 'updatedAt'>) => {
      const note: ClientNote = {
        ...data,
        id: `note-${Date.now()}`,
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      setNotes((prev) => [note, ...prev]);
      notify('Client note saved');
      return note;
    },
    [notify]
  );

  const saveAnalysis = useCallback(
    (data: Omit<SavedAnalysis, 'id' | 'createdAt'>) => {
      const item: SavedAnalysis = {
        ...data,
        id: `ana-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setAnalyses((prev) => [item, ...prev]);
      notify(`${data.moduleTitle} saved to client history`);
      return item;
    },
    [notify]
  );

  const generateReport = useCallback(
    (data: Omit<GeneratedReport, 'id' | 'createdAt'>) => {
      const rep: GeneratedReport = {
        ...data,
        id: `rep-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setReports((prev) => [rep, ...prev]);
      notify(`Report "${data.title}" generated`);
      return rep;
    },
    [notify]
  );

  const updateSettings = useCallback(
    (patch: Partial<AppSettings>) => {
      setSettings((prev) => ({ ...prev, ...patch }));
      notify('Workspace preferences saved');
    },
    [notify]
  );

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(
      {
        version: '1.0',
        exportedAt: new Date().toISOString(),
        clients,
        horoscopes,
        consultations,
        notes,
        analyses,
        reports,
        settings,
      },
      null,
      2
    );
  }, [clients, horoscopes, consultations, notes, analyses, reports, settings]);

  const importBackupJson = useCallback(
    (jsonText: string) => {
      try {
        const parsed = JSON.parse(jsonText);
        if (Array.isArray(parsed.clients)) setClients(parsed.clients);
        if (Array.isArray(parsed.horoscopes)) setHoroscopes(parsed.horoscopes);
        if (Array.isArray(parsed.consultations)) setConsultations(parsed.consultations);
        if (Array.isArray(parsed.notes)) setNotes(parsed.notes);
        if (Array.isArray(parsed.analyses)) setAnalyses(parsed.analyses);
        if (Array.isArray(parsed.reports)) setReports(parsed.reports);
        if (parsed.settings) setSettings({ ...DEFAULT_SETTINGS, ...parsed.settings });
        notify('Workspace backup restored successfully');
        return true;
      } catch {
        notify('Invalid backup JSON file', 'error');
        return false;
      }
    },
    [notify]
  );

  const resetDemoData = useCallback(() => {
    setClients(INITIAL_CLIENTS);
    setHoroscopes(INITIAL_HOROSCOPES);
    setConsultations(INITIAL_CONSULTATIONS);
    setNotes(INITIAL_NOTES);
    setAnalyses(INITIAL_ANALYSES);
    setReports(INITIAL_REPORTS);
    setSettings(DEFAULT_SETTINGS);
    setSelectedClientIdState(INITIAL_CLIENTS[0]?.id ?? '');
    notify('Demonstration dataset restored to defaults', 'info');
  }, [notify]);

  const login = useCallback(
    (email?: string) => {
      if (email && email.trim()) {
        setSettings((prev) => ({ ...prev, email: email.trim() }));
      }
      setIsAuthenticated(true);
      notify('Welcome back to Astrology Pro Workspace');
    },
    [notify]
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    notify('Signed out of workspace', 'info');
  }, [notify]);

  return (
    <WorkspaceContext.Provider
      value={{
        clients,
        horoscopes,
        consultations,
        notes,
        analyses,
        reports,
        settings,
        selectedClientId,
        selectedClient,
        toasts,
        isAuthenticated,
        login,
        logout,
        setSelectedClientId,
        notify,
        dismissToast,
        addClient,
        updateClient,
        deleteClient,
        addHoroscope,
        addConsultation,
        addNote,
        saveAnalysis,
        generateReport,
        updateSettings,
        exportBackupJson,
        importBackupJson,
        resetDemoData,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used inside WorkspaceProvider');
  return ctx;
}
