import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookmarkCheck, Download, MapPin, Calendar, Sparkles } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { DemoDisclaimer } from '../ui/DemoDisclaimer';

interface AnalysisWorkspaceShellProps {
  kicker: string;
  title: string;
  description: string;
  moduleKey: string;
  category: 'Jaimini' | 'Predictive';
  summaryText: string;
  onRunCalculation?: () => void;
  children: React.ReactNode;
}

export function AnalysisWorkspaceShell({
  kicker,
  title,
  description,
  moduleKey,
  category,
  summaryText,
  onRunCalculation,
  children,
}: AnalysisWorkspaceShellProps) {
  const navigate = useNavigate();
  const {
    clients,
    selectedClient,
    setSelectedClientId,
    saveAnalysis,
    generateReport,
    settings,
  } = useWorkspace();

  const handleSave = () => {
    if (!selectedClient) return;
    saveAnalysis({
      clientId: selectedClient.id,
      clientName: selectedClient.fullName,
      moduleKey,
      moduleTitle: title,
      category,
      summary: summaryText,
      notes: 'Saved from interactive demonstration workspace.',
      status: 'Saved',
    });
  };

  const handleExport = () => {
    if (!selectedClient) return;
    generateReport({
      clientId: selectedClient.id,
      clientName: selectedClient.fullName,
      title: `${title} — ${selectedClient.fullName}`,
      reportType: category === 'Jaimini' ? 'Jaimini Report' : 'Predictive Report',
      templateName: settings.defaultReportTemplate,
      sections: ['Birth Profile', title, 'Planetary Context', 'Interpretation Notes'],
      status: 'Ready',
    });
    navigate('/reports/saved');
  };

  return (
    <div className="space-y-5 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            {kicker}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#edf2fb]">{title}</h1>
          <p className="text-xs text-[#91a0b8] mt-1 max-w-2xl">{description}</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedClient?.id ?? ''}
            onChange={(e) => setSelectedClientId(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#111b2b] px-3 py-2 text-xs text-[#edf2fb] outline-none focus:border-[#d8ad68]"
          >
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName} · {c.birthplace}
              </option>
            ))}
          </select>

          {onRunCalculation && (
            <button
              onClick={onRunCalculation}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-3.5 py-2 text-xs font-bold text-[#171923] shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Run Demo
            </button>
          )}

          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#d8ad68]/35 bg-[#d8ad68]/10 px-3.5 py-2 text-xs font-semibold text-[#f0d39b] hover:bg-[#d8ad68]/20 transition-colors"
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            Save Analysis
          </button>

          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#111b2b] px-3.5 py-2 text-xs font-semibold text-[#d4deed] hover:border-[#d8ad68]/45 hover:text-[#f0d39b] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Export Report
          </button>
        </div>
      </div>

      {/* Birth Details Summary Bar */}
      {selectedClient && (
        <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#111b2c]/90 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-bold text-[#f0d39b]">{selectedClient.fullName}</span>
            <span className="inline-flex items-center gap-1.5 text-[#aab7cb]">
              <Calendar className="w-3.5 h-3.5 text-[#d8ad68]" />
              {selectedClient.dob} · {selectedClient.tob}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#aab7cb]">
              <MapPin className="w-3.5 h-3.5 text-[#d8ad68]" />
              {selectedClient.birthplace}
            </span>
          </div>
          <div className="text-[11px] text-[#91a0b8]">
            Asc: <strong className="text-[#edf2fb]">{selectedClient.ascendantSign ?? 'Libra'}</strong> · Moon:{' '}
            <strong className="text-[#edf2fb]">{selectedClient.moonSign ?? 'Aquarius'}</strong> ·{' '}
            {selectedClient.ayanamsa ?? settings.defaultAyanamsa}
          </div>
        </div>
      )}

      <DemoDisclaimer compact />

      {children}
    </div>
  );
}
