import React, { useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import type { AyanamsaType, ChartStyle, KarakaScheme } from '../../types/astrology';

export function ProfileSettingsPage() {
  const { settings, updateSettings } = useWorkspace();
  const [form, setForm] = useState(settings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <div className="space-y-5 animate-fade-up max-w-3xl">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          SETTINGS · PROFILE
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">Profile Settings</h1>
      </div>

      <form onSubmit={handleSave} className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-6 space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1">
            <span className="text-[#91a0b8]">Astrologer Name</span>
            <input
              value={form.astrologerName}
              onChange={(e) => setForm({ ...form, astrologerName: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            />
          </label>
          <label className="space-y-1">
            <span className="text-[#91a0b8]">Practice / Studio Name</span>
            <input
              value={form.practiceName}
              onChange={(e) => setForm({ ...form, practiceName: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            />
          </label>
          <label className="space-y-1">
            <span className="text-[#91a0b8]">Email</span>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            />
          </label>
          <label className="space-y-1">
            <span className="text-[#91a0b8]">Phone</span>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="text-[#91a0b8]">Consultation Tagline</span>
            <input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            />
          </label>
        </div>
        <button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-5 py-2.5 font-bold text-[#171923]"
        >
          Save Profile
        </button>
      </form>
    </div>
  );
}

export function AyanamsaSettingsPage() {
  const { settings, updateSettings } = useWorkspace();
  const options: AyanamsaType[] = [
    'Lahiri (Chitrapaksha)',
    'Raman',
    'KP (Krishnamurti)',
    'Yukteshwar',
    'True Citra',
  ];

  return (
    <div className="space-y-5 animate-fade-up max-w-3xl">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          SETTINGS · AYANAMSA
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">Ayanamsa Settings</h1>
      </div>

      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-6 space-y-3 text-xs">
        {options.map((opt) => (
          <label
            key={opt}
            className={`flex items-center justify-between rounded-xl border p-3.5 cursor-pointer ${
              settings.defaultAyanamsa === opt
                ? 'border-[#d8ad68] bg-[#d8ad68]/10 text-[#f0d39b]'
                : 'border-white/10 bg-[#0d1626] text-[#c7d1e0]'
            }`}
          >
            <span className="font-semibold">{opt}</span>
            <input
              type="radio"
              name="ayanamsa"
              checked={settings.defaultAyanamsa === opt}
              onChange={() => updateSettings({ defaultAyanamsa: opt })}
              className="accent-[#d8ad68]"
            />
          </label>
        ))}
      </div>
    </div>
  );
}

export function CalculationSettingsPage() {
  const { settings, updateSettings } = useWorkspace();

  return (
    <div className="space-y-5 animate-fade-up max-w-3xl">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          SETTINGS · CALCULATION
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">Calculation Preferences</h1>
      </div>

      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-6 space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1">
            <span className="text-[#91a0b8]">Default Chara Karaka Scheme</span>
            <select
              value={settings.defaultKarakaScheme}
              onChange={(e) =>
                updateSettings({ defaultKarakaScheme: e.target.value as KarakaScheme })
              }
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            >
              <option value="7-Karaka">7-Karaka (Sun to Saturn)</option>
              <option value="8-Karaka">8-Karaka (Includes Rahu)</option>
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-[#91a0b8]">Node Convention</span>
            <select
              value={settings.nodeConvention}
              onChange={(e) =>
                updateSettings({ nodeConvention: e.target.value as 'Mean Node' | 'True Node' })
              }
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            >
              <option value="Mean Node">Mean Node</option>
              <option value="True Node">True Node</option>
            </select>
          </label>
        </div>

        <label className="flex items-center justify-between rounded-xl bg-[#0d1626] p-3.5 cursor-pointer">
          <span className="text-[#edf2fb]">Show Retrograde (R) Markers</span>
          <input
            type="checkbox"
            checked={settings.showRetrogradeMarkers}
            onChange={(e) => updateSettings({ showRetrogradeMarkers: e.target.checked })}
            className="accent-[#d8ad68]"
          />
        </label>
      </div>
    </div>
  );
}

export function ChartSettingsPage() {
  const { settings, updateSettings } = useWorkspace();

  return (
    <div className="space-y-5 animate-fade-up max-w-3xl">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          SETTINGS · CHART DISPLAY
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">Chart Preferences</h1>
      </div>

      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-6 space-y-4 text-xs">
        <label className="block space-y-1">
          <span className="text-[#91a0b8]">Default Chart Format</span>
          <select
            value={settings.defaultChartStyle}
            onChange={(e) => updateSettings({ defaultChartStyle: e.target.value as ChartStyle })}
            className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
          >
            <option value="North Indian">North Indian (Diamond)</option>
            <option value="South Indian">South Indian (Square)</option>
          </select>
        </label>
      </div>
    </div>
  );
}

export function ReportTemplatesPage() {
  const { settings, updateSettings } = useWorkspace();
  const templates: Array<typeof settings.defaultReportTemplate> = [
    'Classic Gold & Navy',
    'Executive Minimal',
    'Detailed Consultation',
  ];

  return (
    <div className="space-y-5 animate-fade-up max-w-3xl">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          SETTINGS · TEMPLATES
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">Report Templates</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        {templates.map((t) => (
          <button
            key={t}
            onClick={() => updateSettings({ defaultReportTemplate: t })}
            className={`rounded-2xl border p-5 text-left transition-all ${
              settings.defaultReportTemplate === t
                ? 'border-[#d8ad68] bg-[#d8ad68]/10 text-[#f0d39b]'
                : 'border-white/10 bg-[#121d30] text-[#c7d1e0]'
            }`}
          >
            <div className="font-bold">{t}</div>
            <div className="text-[11px] text-[#91a0b8] mt-1">
              {settings.defaultReportTemplate === t ? 'Active default' : 'Click to activate'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function UserManagementPage() {
  const { notify } = useWorkspace();
  const users = [
    { name: 'Acharya Siddharth Verma', role: 'Lead Astrologer (Owner)', status: 'Active' },
    { name: 'Dr. Kavita Joshi', role: 'Senior Jaimini Consultant', status: 'Active' },
    { name: 'Raghavendra Nair', role: 'Research Assistant', status: 'Active' },
  ];

  return (
    <div className="space-y-5 animate-fade-up max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            SETTINGS · TEAM
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">User Management</h1>
        </div>
        <button
          onClick={() => notify('Team invite modal is a frontend demo action', 'info')}
          className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2 text-xs font-bold text-[#171923]"
        >
          + Invite Member
        </button>
      </div>

      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-[10px] text-[#71819a] border-b border-white/10">
              <th className="px-5 py-3">NAME</th>
              <th className="px-5 py-3">ROLE</th>
              <th className="px-5 py-3">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.name} className="border-t border-white/[0.06]">
                <td className="px-5 py-3.5 font-semibold text-[#edf2fb]">{u.name}</td>
                <td className="px-5 py-3.5 text-[#91a0b8]">{u.role}</td>
                <td className="px-5 py-3.5 text-[#6bd5c3]">{u.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function BackupRestorePage() {
  const { exportBackupJson, importBackupJson, resetDemoData } = useWorkspace();

  const handleDownload = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `astrology-pro-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        importBackupJson(reader.result);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-5 animate-fade-up max-w-3xl">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          SETTINGS · DATA
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">Backup & Restore</h1>
        <p className="text-xs text-[#91a0b8] mt-1">
          Export your localStorage workspace as JSON, restore from a backup, or reset demonstration data.
        </p>
      </div>

      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-6 flex flex-wrap gap-3 text-xs">
        <button
          onClick={handleDownload}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2.5 font-bold text-[#171923]"
        >
          <Download className="w-3.5 h-3.5" />
          Export JSON Backup
        </button>

        <label className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0d1626] px-4 py-2.5 font-semibold text-[#edf2fb] cursor-pointer hover:border-[#d8ad68]/50">
          <Upload className="w-3.5 h-3.5" />
          Restore JSON Backup
          <input type="file" accept="application/json" onChange={handleUpload} className="hidden" />
        </label>

        <button
          onClick={resetDemoData}
          className="inline-flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 font-semibold text-rose-200 hover:bg-rose-500/20"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Demo Data
        </button>
      </div>
    </div>
  );
}
