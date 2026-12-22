import { useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  Compass,
  FileText,
  MoonStar,
  Plus,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DemoDisclaimer } from '../../components/ui/DemoDisclaimer';

export function DashboardOverviewPage() {
  const navigate = useNavigate();
  const { clients, horoscopes, analyses, reports, setSelectedClientId } = useWorkspace();

  const jaiminiCount = analyses.filter((a) => a.category === 'Jaimini').length;
  const predictiveCount = analyses.filter((a) => a.category === 'Predictive').length;

  const stats = [
    {
      label: 'Total Clients',
      value: clients.length,
      foot: 'Active consultation profiles',
      icon: Users,
      path: '/clients',
    },
    {
      label: 'Total Horoscopes',
      value: horoscopes.length,
      foot: 'Saved natal & divisional charts',
      icon: Sun,
      path: '/clients/horoscopes',
    },
    {
      label: 'Jaimini Analyses',
      value: jaiminiCount,
      foot: 'Karakas, Arudha & Dashas',
      icon: MoonStar,
      path: '/jaimini',
    },
    {
      label: 'Predictive Analyses',
      value: predictiveCount,
      foot: 'Life-event & timing reviews',
      icon: Sparkles,
      path: '/predictive',
    },
    {
      label: 'Generated Reports',
      value: reports.length,
      foot: 'Ready for client delivery',
      icon: FileText,
      path: '/reports/saved',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Welcome Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-2">
            CELESTIAL WORKSPACE · PRACTICE OVERVIEW
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#edf2fb]">
            Good morning, Astrologer.
          </h1>
          <p className="text-xs text-[#91a0b8] mt-1.5">
            A clear view of your consultation practice, Jaimini studies, and recent client activity.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-[#b1c2de]/15 bg-[#111b2b] px-3.5 py-2 text-[11px] text-[#aab7ca] self-start sm:self-auto">
          <Clock className="w-3.5 h-3.5 text-[#d8ad68]" />
          <span>22 December 2026</span>
        </div>
      </div>

      {/* Hero Card */}
      <section className="relative overflow-hidden rounded-2xl border border-[#d8ad68]/25 bg-gradient-to-br from-[#1d2a40] via-[#172236] to-[#211e2a] p-6 sm:p-7 shadow-[0_22px_60px_rgba(0,0,0,0.3)]">
        <div className="pointer-events-none absolute right-8 -top-10 text-[180px] leading-none text-[#ebc587]/[0.06] select-none">
          ✧
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-2">
            YOUR PROFESSIONAL ASTROLOGY DESK
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#edf2fb] mb-2">
            Insight begins with a precise chart.
          </h2>
          <p className="text-xs text-[#aab8ce] leading-relaxed mb-5">
            Explore classical Jaimini principles, evaluate life-event indications, and prepare structured consultation reports from one connected workspace.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/clients/birth-details')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2.5 text-xs font-bold text-[#171923] shadow-[0_8px_20px_rgba(210,164,91,0.25)] hover:-translate-y-0.5 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              Create a Horoscope
            </button>
            <button
              onClick={() => navigate('/clients/new')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#b1c2de]/20 bg-[#111b2b]/60 px-4 py-2.5 text-xs font-semibold text-[#edf2fb] hover:border-[#d8ad68]/50 hover:text-[#f0d39b] transition-all"
            >
              Add New Client
            </button>
            <button
              onClick={() => navigate('/jaimini')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#b1c2de]/20 px-4 py-2.5 text-xs font-semibold text-[#d4deed] hover:border-[#d8ad68]/50 hover:text-[#f0d39b] transition-all"
            >
              Explore Jaimini
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 5 Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.label}
              onClick={() => navigate(s.path)}
              className="text-left rounded-2xl border border-[#b1c2de]/12 bg-gradient-to-br from-[#162133] to-[#0f1827] p-4 hover:border-[#d8ad68]/40 hover:-translate-y-0.5 transition-all shadow-lg"
            >
              <div className="flex items-center justify-between text-[11px] text-[#91a0b8]">
                <span>{s.label}</span>
                <span className="w-7 h-7 rounded-lg bg-[#26344a] grid place-items-center text-[#f0d39b]">
                  <Icon className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="font-heading text-2xl font-bold text-[#edf2fb] mt-3 mb-1">
                {s.value}
              </div>
              <div className="text-[10px] text-[#8293aa]">{s.foot}</div>
            </button>
          );
        })}
      </section>

      {/* Astrology Module Shortcuts */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-[#edf2fb]">Astrology Engines & Shortcuts</h3>
          <span className="text-[11px] text-[#91a0b8]">Select a dedicated workspace</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            onClick={() => navigate('/jaimini')}
            className="cursor-pointer rounded-2xl border border-[#b1c2de]/12 bg-gradient-to-br from-[#152136] to-[#101a2b] p-5 hover:border-[#d8ad68]/40 hover:-translate-y-0.5 transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#37415a] to-[#202c42] grid place-items-center text-[#f0d39b]">
                <MoonStar className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#edf2fb]">Jaimini Astrology</h4>
                <p className="text-[10px] text-[#91a0b8]">Classical sign-based analysis</p>
              </div>
            </div>
            <p className="text-[11px] text-[#9cabc0] leading-relaxed mb-3">
              Explore Chara Karakas, Karakamsha, Arudha Padas, Rashi Drishti, and Jaimini Dasha systems.
            </p>
            <span className="text-[11px] font-semibold text-[#f0d39b]">Open Jaimini workspace ↗</span>
          </div>

          <div
            onClick={() => navigate('/predictive')}
            className="cursor-pointer rounded-2xl border border-[#b1c2de]/12 bg-gradient-to-br from-[#152136] to-[#101a2b] p-5 hover:border-[#d8ad68]/40 hover:-translate-y-0.5 transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#37415a] to-[#202c42] grid place-items-center text-[#f0d39b]">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#edf2fb]">Predictive Astrology</h4>
                <p className="text-[10px] text-[#91a0b8]">Life-event & timing modules</p>
              </div>
            </div>
            <p className="text-[11px] text-[#9cabc0] leading-relaxed mb-3">
              Evaluate marriage, career, wealth, education, property, foreign settlement, and transit timing.
            </p>
            <span className="text-[11px] font-semibold text-[#f0d39b]">Open predictive workspace ↗</span>
          </div>

          <div
            onClick={() => navigate('/reports/complete')}
            className="cursor-pointer rounded-2xl border border-[#b1c2de]/12 bg-gradient-to-br from-[#152136] to-[#101a2b] p-5 hover:border-[#d8ad68]/40 hover:-translate-y-0.5 transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#37415a] to-[#202c42] grid place-items-center text-[#f0d39b]">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#edf2fb]">Reports & Documents</h4>
                <p className="text-[10px] text-[#91a0b8]">Consultation-ready output</p>
              </div>
            </div>
            <p className="text-[11px] text-[#9cabc0] leading-relaxed mb-3">
              Assemble Jaimini, Predictive, or Complete Horoscope dossiers with print and PDF export previews.
            </p>
            <span className="text-[11px] font-semibold text-[#f0d39b]">Explore reports ↗</span>
          </div>
        </div>
      </div>

      {/* Lower Grid: Recent Clients + Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rounded-2xl border border-[#b1c2de]/12 bg-gradient-to-br from-[#152136] to-[#101a2b] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <h3 className="text-xs font-bold text-[#edf2fb]">Recent Client Horoscopes</h3>
            <button
              onClick={() => navigate('/dashboard/recent-clients')}
              className="text-[11px] text-[#d8ad68] hover:underline"
            >
              View all →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-[10px] text-[#71819a] border-b border-white/[0.06]">
                  <th className="px-5 py-3 font-semibold">CLIENT</th>
                  <th className="px-5 py-3 font-semibold">BIRTHPLACE</th>
                  <th className="px-5 py-3 font-semibold">LAST ACTIVITY</th>
                  <th className="px-5 py-3 font-semibold">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {clients.slice(0, 4).map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => {
                      setSelectedClientId(c.id);
                      navigate(`/clients/${c.id}`);
                    }}
                    className="cursor-pointer border-t border-white/[0.05] hover:bg-[#1a2639]/60 transition-colors"
                  >
                    <td className="px-5 py-3 font-semibold text-[#edf2fb]">{c.fullName}</td>
                    <td className="px-5 py-3 text-[#91a0b8]">{c.birthplace}</td>
                    <td className="px-5 py-3 text-[#c7d1e0]">{c.lastActivity}</td>
                    <td className="px-5 py-3">
                      <StatusBadge status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-gradient-to-br from-[#152136] to-[#101a2b] p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-[#edf2fb]">Activity Timeline</h3>
            <button
              onClick={() => navigate('/dashboard/recent-calculations')}
              className="text-[11px] text-[#d8ad68] hover:underline"
            >
              Calculations →
            </button>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {analyses.slice(0, 4).map((item) => (
              <div key={item.id} className="py-3 flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-[#d8ad68] shadow-[0_0_10px_#d8ad68]" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[#edf2fb] truncate">
                    {item.moduleTitle}
                  </div>
                  <div className="text-[11px] text-[#91a0b8] mt-0.5">
                    {item.clientName} · {item.createdAt}
                  </div>
                </div>
                <StatusBadge status={item.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <DemoDisclaimer compact />
    </div>
  );
}

export function RecentClientsPage() {
  const navigate = useNavigate();
  const { clients, setSelectedClientId } = useWorkspace();

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            DASHBOARD · RECENT CLIENTS
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">Recent Clients</h1>
          <p className="text-xs text-[#91a0b8] mt-1">
            Quick access to recently added or updated client profiles.
          </p>
        </div>
        <button
          onClick={() => navigate('/clients/new')}
          className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2 text-xs font-bold text-[#171923]"
        >
          + Add New Client
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {clients.map((c) => (
          <div
            key={c.id}
            onClick={() => {
              setSelectedClientId(c.id);
              navigate(`/clients/${c.id}`);
            }}
            className="cursor-pointer rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 hover:border-[#d8ad68]/40 transition-all"
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <h3 className="text-sm font-bold text-[#edf2fb]">{c.fullName}</h3>
                <p className="text-[11px] text-[#91a0b8]">{c.birthplace}</p>
              </div>
              <StatusBadge status={c.status} />
            </div>
            <div className="space-y-1 text-[11px] text-[#aab7cb]">
              <div>DOB: {c.dob} · {c.tob}</div>
              <div>Ascendant: {c.ascendantSign ?? 'Libra'} · Moon: {c.moonSign ?? 'Aquarius'}</div>
            </div>
            <div className="mt-4 pt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px]">
              <span className="text-[#91a0b8]">{c.lastActivity}</span>
              <span className="text-[#f0d39b] font-semibold">Open Profile ↗</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RecentHoroscopesPage() {
  const navigate = useNavigate();
  const { horoscopes } = useWorkspace();

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            DASHBOARD · RECENT HOROSCOPES
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">Recent Horoscopes</h1>
          <p className="text-xs text-[#91a0b8] mt-1">
            Recently created and reviewed natal charts in this workspace.
          </p>
        </div>
        <button
          onClick={() => navigate('/clients/birth-details')}
          className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2 text-xs font-bold text-[#171923]"
        >
          + Create Horoscope
        </button>
      </div>

      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-[10px] text-[#71819a] border-b border-white/10">
              <th className="px-5 py-3.5">HOROSCOPE TITLE</th>
              <th className="px-5 py-3.5">BIRTH DETAILS</th>
              <th className="px-5 py-3.5">AYANAMSA</th>
              <th className="px-5 py-3.5">ASC / MOON</th>
              <th className="px-5 py-3.5">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {horoscopes.map((h) => (
              <tr key={h.id} className="border-t border-white/[0.06] hover:bg-[#1a2639]/50">
                <td className="px-5 py-3.5 font-semibold text-[#edf2fb]">{h.title}</td>
                <td className="px-5 py-3.5 text-[#91a0b8]">
                  {h.dob} · {h.tob} · {h.birthplace}
                </td>
                <td className="px-5 py-3.5 text-[#c7d1e0]">{h.ayanamsa}</td>
                <td className="px-5 py-3.5 text-[#f0d39b]">
                  {h.ascendant} / {h.moonSign}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={h.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function RecentCalculationsPage() {
  const navigate = useNavigate();
  const { analyses } = useWorkspace();

  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          DASHBOARD · RECENT CALCULATIONS
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">Recent Calculations & Analyses</h1>
        <p className="text-xs text-[#91a0b8] mt-1">
          Log of saved Jaimini and Predictive module runs.
        </p>
      </div>

      <div className="space-y-3">
        {analyses.map((a) => (
          <div
            key={a.id}
            className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#edf2fb]">{a.moduleTitle}</span>
                <span className="text-[10px] rounded bg-[#1d2b42] px-2 py-0.5 text-[#d8ad68]">
                  {a.category}
                </span>
                <StatusBadge status={a.status} />
              </div>
              <p className="text-xs text-[#91a0b8] mt-1">
                Client: <strong className="text-[#edf2fb]">{a.clientName}</strong> · {a.summary}
              </p>
            </div>
            <button
              onClick={() =>
                navigate(a.category === 'Jaimini' ? `/jaimini/${a.moduleKey}` : `/predictive/${a.moduleKey}`)
              }
              className="self-start sm:self-auto rounded-lg border border-[#b1c2de]/20 px-3 py-1.5 text-xs text-[#f0d39b] hover:border-[#d8ad68]/50"
            >
              Open Module ↗
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RecentReportsPage() {
  const navigate = useNavigate();
  const { reports } = useWorkspace();

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            DASHBOARD · RECENT REPORTS
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">Recent Reports</h1>
          <p className="text-xs text-[#91a0b8] mt-1">
            Recently generated consultation dossiers ready for preview or export.
          </p>
        </div>
        <button
          onClick={() => navigate('/reports/complete')}
          className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2 text-xs font-bold text-[#171923]"
        >
          + Generate Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reports.map((r) => (
          <div key={r.id} className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-[#d8ad68] font-semibold uppercase">
                {r.reportType}
              </span>
              <StatusBadge status={r.status} />
            </div>
            <h3 className="text-sm font-bold text-[#edf2fb] mb-1">{r.title}</h3>
            <p className="text-[11px] text-[#91a0b8] mb-3">
              Client: {r.clientName} · {r.createdAt}
            </p>
            <button
              onClick={() => navigate('/reports/saved')}
              className="text-xs font-semibold text-[#f0d39b] hover:underline"
            >
              Open in Saved Reports →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
