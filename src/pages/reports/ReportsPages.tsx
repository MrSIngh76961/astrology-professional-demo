import { useState } from 'react';
import { Download, FileText, Printer } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DemoDisclaimer } from '../../components/ui/DemoDisclaimer';

export function ReportBuilderPage({
  defaultType,
  title,
  kicker,
}: {
  defaultType: 'Jaimini Report' | 'Predictive Report' | 'Complete Horoscope Report';
  title: string;
  kicker: string;
}) {
  const { clients, selectedClient, setSelectedClientId, generateReport, settings, notify } =
    useWorkspace();
  const [templateName, setTemplateName] = useState(settings.defaultReportTemplate);
  const [sections, setSections] = useState<string[]>([
    'Birth Details & Panchanga',
    'Rashi & Navamsha Charts',
    'Jaimini Chara Karakas',
    'Predictive Life Themes',
    'Dasha & Transit Timing',
  ]);

  const toggleSection = (sec: string) => {
    setSections((prev) =>
      prev.includes(sec) ? prev.filter((s) => s !== sec) : [...prev, sec]
    );
  };

  const handleGenerate = () => {
    if (!selectedClient) return;
    generateReport({
      clientId: selectedClient.id,
      clientName: selectedClient.fullName,
      title: `${defaultType} — ${selectedClient.fullName}`,
      reportType: defaultType,
      templateName,
      sections,
      status: 'Ready',
    });
  };

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            {kicker}
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">{title}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#111b2b] px-3.5 py-2 text-xs font-semibold text-[#edf2fb]"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Preview
          </button>
          <button
            onClick={handleGenerate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2 text-xs font-bold text-[#171923]"
          >
            <FileText className="w-3.5 h-3.5" />
            Save Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="no-print lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-[#edf2fb]">Report Configuration</h3>
          <label className="block space-y-1">
            <span className="text-[#91a0b8]">Client</span>
            <select
              value={selectedClient?.id ?? ''}
              onChange={(e) => setSelectedClientId(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.fullName}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-[#91a0b8]">Template Style</span>
            <select
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value as typeof templateName)}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            >
              <option value="Classic Gold & Navy">Classic Gold & Navy</option>
              <option value="Executive Minimal">Executive Minimal</option>
              <option value="Detailed Consultation">Detailed Consultation</option>
            </select>
          </label>

          <div className="space-y-2">
            <span className="text-[#91a0b8] block">Included Sections</span>
            {[
              'Birth Details & Panchanga',
              'Rashi & Navamsha Charts',
              'Jaimini Chara Karakas',
              'Predictive Life Themes',
              'Dasha & Transit Timing',
              'Astrologer Consultation Notes',
            ].map((sec) => (
              <label key={sec} className="flex items-center gap-2 text-[#c7d1e0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={sections.includes(sec)}
                  onChange={() => toggleSection(sec)}
                  className="accent-[#d8ad68]"
                />
                <span>{sec}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Live Document Preview */}
        <div className="lg:col-span-7 rounded-2xl border border-[#d8ad68]/30 bg-[#0f1727] p-6 space-y-4">
          <div className="flex items-start justify-between border-b border-white/10 pb-4">
            <div>
              <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase">
                {settings.practiceName}
              </div>
              <h2 className="text-xl font-bold text-[#edf2fb] mt-1">{title}</h2>
              <p className="text-xs text-[#91a0b8]">
                Prepared for {selectedClient?.fullName} · Template: {templateName}
              </p>
            </div>
            <button
              onClick={() => notify('PDF export preview downloaded (demo)')}
              className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#d8ad68]/30 px-3 py-1.5 text-[11px] font-semibold text-[#f0d39b]"
            >
              <Download className="w-3.5 h-3.5" />
              PDF
            </button>
          </div>

          <div className="space-y-3 text-xs">
            {sections.map((sec, idx) => (
              <div key={sec} className="rounded-xl bg-[#142034] p-4">
                <div className="font-bold text-[#f0d39b]">
                  {idx + 1}. {sec}
                </div>
                <p className="text-[#aab7cb] mt-1 leading-relaxed">
                  Illustrative consultation content for {selectedClient?.fullName ?? 'Client'} ({selectedClient?.dob}, {selectedClient?.birthplace}).
                </p>
              </div>
            ))}
          </div>

          {settings.includeDisclaimerInExports && <DemoDisclaimer compact />}
        </div>
      </div>
    </div>
  );
}

export function SavedReportsPage() {
  const { reports, notify } = useWorkspace();
  const [filter, setFilter] = useState('All');

  const filtered = reports.filter((r) => filter === 'All' || r.reportType === filter);

  const downloadTextPreview = (title: string, clientName: string, sections: string[]) => {
    const content = `${title}\nClient: ${clientName}\nSections: ${sections.join(', ')}\n\nIllustrative prototype report export.`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Report preview downloaded');
  };

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            REPORTS & DOCUMENTS · ARCHIVE
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">Saved Reports</h1>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-white/15 bg-[#111b2b] px-3 py-2 text-xs text-[#edf2fb]"
        >
          <option value="All">All Report Types</option>
          <option value="Jaimini Report">Jaimini Report</option>
          <option value="Predictive Report">Predictive Report</option>
          <option value="Complete Horoscope Report">Complete Horoscope Report</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((r) => (
          <div key={r.id} className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#d8ad68] uppercase">{r.reportType}</span>
              <StatusBadge status={r.status} />
            </div>
            <h3 className="text-sm font-bold text-[#edf2fb]">{r.title}</h3>
            <p className="text-[11px] text-[#91a0b8]">
              {r.clientName} · {r.templateName} · {r.createdAt}
            </p>
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => downloadTextPreview(r.title, r.clientName, r.sections)}
                className="flex-1 rounded-xl border border-[#d8ad68]/35 bg-[#d8ad68]/10 py-2 text-[11px] font-semibold text-[#f0d39b]"
              >
                Download Preview
              </button>
              <button
                onClick={() => window.print()}
                className="rounded-xl border border-white/15 px-3 py-2 text-[11px] text-[#c7d1e0]"
              >
                Print
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExportPrintPage({ mode }: { mode: 'pdf' | 'print' }) {
  const { notify } = useWorkspace();
  return (
    <div className="space-y-5 animate-fade-up max-w-3xl">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          REPORTS & DOCUMENTS · OUTPUT
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">
          {mode === 'pdf' ? 'PDF Export Preferences' : 'Print Reports'}
        </h1>
        <p className="text-xs text-[#91a0b8] mt-1">
          Configure page size, margins, and print-ready layout for client consultations.
        </p>
      </div>

      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-6 space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1">
            <span className="text-[#91a0b8]">Page Size</span>
            <select className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]">
              <option>A4 (210 × 297 mm)</option>
              <option>US Letter (8.5 × 11 in)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-[#91a0b8]">Color Theme</span>
            <select className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]">
              <option>Print-Safe Light Paper</option>
              <option>Dark Navy & Gold (Digital PDF)</option>
            </select>
          </label>
        </div>
        <div className="flex gap-3 pt-2">
          <button
            onClick={() => (mode === 'print' ? window.print() : notify('PDF export settings applied (demo)'))}
            className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-5 py-2.5 font-bold text-[#171923]"
          >
            {mode === 'print' ? 'Open Print Dialog' : 'Export Sample PDF'}
          </button>
        </div>
      </div>
    </div>
  );
}
