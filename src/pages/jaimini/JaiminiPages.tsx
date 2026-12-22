import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AstroChart } from '../../components/charts/AstroChart';
import { AnalysisWorkspaceShell } from '../../components/workspace/AnalysisWorkspaceShell';
import { SAMPLE_PLANETS, ZODIAC_SIGNS } from '../../data/demoData';
import { useWorkspace } from '../../context/WorkspaceContext';
import type { KarakaScheme } from '../../types/astrology';

const KARAKA_LABELS_7 = [
  { code: 'AK', name: 'Atmakaraka', domain: 'Soul, self, overarching life direction' },
  { code: 'AmK', name: 'Amatyakaraka', domain: 'Career, counsel, profession & status' },
  { code: 'BK', name: 'Bhratrukaraka', domain: 'Siblings, courage, mentors' },
  { code: 'MK', name: 'Matrukaraka', domain: 'Mother, home, emotional foundation' },
  { code: 'PK', name: 'Putrakaraka', domain: 'Children, intellect, creative output' },
  { code: 'GK', name: 'Gnatikaraka', domain: 'Challenges, competition, health tests' },
  { code: 'DK', name: 'Darakaraka', domain: 'Spouse, partnerships, alliances' },
];

const KARAKA_LABELS_8 = [
  ...KARAKA_LABELS_7.slice(0, 4),
  { code: 'PiK', name: 'Pitrukaraka', domain: 'Father, lineage, authority' },
  ...KARAKA_LABELS_7.slice(4),
];

const CHARA_DASHA_PERIODS = [
  { sign: 'Libra', years: 7, span: '1992 – 1999', sub: ['Libra', 'Scorpio', 'Sagittarius', 'Capricorn'] },
  { sign: 'Scorpio', years: 11, span: '1999 – 2010', sub: ['Scorpio', 'Libra', 'Virgo', 'Leo'] },
  { sign: 'Sagittarius', years: 9, span: '2010 – 2019', sub: ['Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'] },
  { sign: 'Capricorn', years: 4, span: '2019 – 2023', sub: ['Capricorn', 'Aquarius', 'Pisces', 'Aries'] },
  { sign: 'Aquarius', years: 8, span: '2023 – 2031', sub: ['Aquarius', 'Pisces', 'Aries', 'Taurus'] },
  { sign: 'Pisces', years: 10, span: '2031 – 2041', sub: ['Pisces', 'Aries', 'Taurus', 'Gemini'] },
];

const RASHI_DRISHTI_MAP: Record<string, string[]> = {
  Aries: ['Leo', 'Scorpio', 'Aquarius'],
  Taurus: ['Cancer', 'Libra', 'Capricorn'],
  Gemini: ['Virgo', 'Sagittarius', 'Pisces'],
  Cancer: ['Taurus', 'Leo', 'Scorpio'],
  Leo: ['Aries', 'Cancer', 'Libra'],
  Virgo: ['Gemini', 'Sagittarius', 'Pisces'],
  Libra: ['Taurus', 'Leo', 'Aquarius'],
  Scorpio: ['Aries', 'Cancer', 'Capricorn'],
  Sagittarius: ['Gemini', 'Virgo', 'Pisces'],
  Capricorn: ['Taurus', 'Scorpio', 'Aquarius'],
  Aquarius: ['Aries', 'Libra', 'Capricorn'],
  Pisces: ['Gemini', 'Virgo', 'Sagittarius'],
};

function useKarakaRows(scheme: KarakaScheme) {
  return useMemo(() => {
    const pool = SAMPLE_PLANETS.filter((p) =>
      scheme === '7-Karaka' ? p.planet !== 'Rahu' && p.planet !== 'Ketu' : p.planet !== 'Ketu'
    );
    const sorted = [...pool].sort((a, b) => b.longitudeDeg - a.longitudeDeg);
    const labels = scheme === '7-Karaka' ? KARAKA_LABELS_7 : KARAKA_LABELS_8;
    return labels.map((lbl, idx) => ({
      ...lbl,
      planet: sorted[idx]?.planet ?? '—',
      sign: sorted[idx]?.sign ?? '—',
      degree: sorted[idx]?.degree ?? '—',
      house: sorted[idx]?.house ?? 1,
    }));
  }, [scheme]);
}

export function JaiminiOverviewPage() {
  const navigate = useNavigate();
  const { settings } = useWorkspace();
  const karakas = useKarakaRows(settings.defaultKarakaScheme);

  const cards = [
    { title: 'Chara Karaka', desc: '7/8-karaka planetary degree ranking', path: '/jaimini/chara-karaka' },
    { title: 'Atmakaraka & Amatyakaraka', desc: 'Soul & career significators', path: '/jaimini/atmakaraka' },
    { title: 'Karakamsha & Swamsha', desc: 'Navamsha-based Jaimini charts', path: '/jaimini/karakamsha' },
    { title: 'Arudha Lagna & Padas', desc: 'Manifestation & perception lagnas', path: '/jaimini/arudha-lagna' },
    { title: 'Upapada Lagna', desc: 'Relationship & marriage indicators', path: '/jaimini/upapada-lagna' },
    { title: 'Rashi Drishti', desc: 'Sign-based aspect matrix', path: '/jaimini/rashi-drishti' },
    { title: 'Chara, Sthira & Shoola Dasha', desc: 'Sign-based timing systems', path: '/jaimini/chara-dasha' },
    { title: 'Jaimini Predictions & Reports', desc: 'Structured interpretation & export', path: '/jaimini/predictions' },
  ];

  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · OVERVIEW"
      title="Jaimini Overview"
      description="A consolidated workspace for Jaimini significators, Arudha lagnas, sign aspects, and Rashi-based Dasha systems."
      moduleKey="jaimini-overview"
      category="Jaimini"
      summaryText="Illustrative Jaimini overview with sample Chara Karakas and Dasha context."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <h3 className="text-sm font-bold text-[#edf2fb] mb-3">
              Illustrative {settings.defaultKarakaScheme} Summary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {karakas.slice(0, 4).map((k) => (
                <div key={k.code} className="rounded-xl bg-[#0d1626] p-3 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-[#d8ad68] font-bold">{k.code} · {k.name}</div>
                    <div className="text-[#edf2fb] font-semibold mt-0.5">{k.planet} in {k.sign}</div>
                  </div>
                  <span className="text-[11px] text-[#91a0b8]">{k.degree}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cards.map((c) => (
              <button
                key={c.path}
                onClick={() => navigate(c.path)}
                className="text-left rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-4 hover:border-[#d8ad68]/45 transition-all"
              >
                <div className="text-xs font-bold text-[#f0d39b]">{c.title}</div>
                <div className="text-[11px] text-[#91a0b8] mt-1">{c.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
          <AstroChart title="Natal Rashi Reference (Demo)" styleType={settings.defaultChartStyle} />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function CharaKarakaPage() {
  const { settings, notify } = useWorkspace();
  const [scheme, setScheme] = useState<KarakaScheme>(settings.defaultKarakaScheme);
  const rows = useKarakaRows(scheme);

  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · CHARA KARAKA"
      title="Chara Karaka"
      description="Compare planetary degrees and inspect 7-Karaka or 8-Karaka assignments."
      moduleKey="chara-karaka"
      category="Jaimini"
      summaryText={`Illustrative ${scheme} assignment table generated.`}
      onRunCalculation={() => notify(`Demonstrated ${scheme} ranking updated`)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h3 className="text-sm font-bold text-[#edf2fb]">Karaka Scheme & Assignment</h3>
              <div className="inline-flex rounded-xl border border-white/10 bg-[#0d1626] p-1 text-xs">
                {(['7-Karaka', '8-Karaka'] as KarakaScheme[]).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setScheme(opt)}
                    className={`rounded-lg px-3 py-1 font-semibold transition-colors ${
                      scheme === opt ? 'bg-[#d8ad68] text-[#171521]' : 'text-[#91a0b8] hover:text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-[10px] text-[#71819a] border-b border-white/10">
                    <th className="py-2.5">KARAKA</th>
                    <th className="py-2.5">PLANET (DEMO)</th>
                    <th className="py-2.5">SIGN</th>
                    <th className="py-2.5">DEGREE</th>
                    <th className="py-2.5">SIGNIFICATION</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.code} className="border-t border-white/[0.06]">
                      <td className="py-2.5 font-bold text-[#f0d39b]">
                        {r.code} · {r.name}
                      </td>
                      <td className="py-2.5 font-semibold text-[#edf2fb]">{r.planet}</td>
                      <td className="py-2.5 text-[#c7d1e0]">{r.sign}</td>
                      <td className="py-2.5 text-[#6bd5c3] font-mono">{r.degree}</td>
                      <td className="py-2.5 text-[#91a0b8]">{r.domain}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <h3 className="text-sm font-bold text-[#edf2fb] mb-3">Planetary Degree Table (Sample)</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              {SAMPLE_PLANETS.map((p) => (
                <div key={p.planet} className="rounded-xl bg-[#0d1626] p-3">
                  <div className="font-semibold text-[#edf2fb]">{p.planet}</div>
                  <div className="text-[11px] text-[#d8ad68] mt-0.5">{p.sign} · {p.degree}</div>
                  <div className="text-[10px] text-[#91a0b8] mt-0.5">{p.nakshatra} P{p.pada}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 h-fit">
          <AstroChart
            title="Chara Karaka House Reference"
            styleType={settings.defaultChartStyle}
            highlightedHouses={[rows[0]?.house ?? 10, rows[1]?.house ?? 8]}
          />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function AtmakarakaPage() {
  const { settings } = useWorkspace();
  const [selectedPlanet, setSelectedPlanet] = useState('Sun');
  const planetObj = SAMPLE_PLANETS.find((p) => p.planet === selectedPlanet) ?? SAMPLE_PLANETS[0];

  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · ATMAKARAKA"
      title="Atmakaraka"
      description="Inspect the soul significator (highest longitude in sign) and its interpretive context."
      moduleKey="atmakaraka"
      category="Jaimini"
      summaryText={`Illustrative Atmakaraka review with ${planetObj.planet} in ${planetObj.sign}.`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-[#edf2fb]">Atmakaraka Selection (Demo)</h3>
              <select
                value={selectedPlanet}
                onChange={(e) => setSelectedPlanet(e.target.value)}
                className="rounded-xl border border-white/15 bg-[#0d1626] px-3 py-2 text-xs text-[#edf2fb] outline-none"
              >
                {SAMPLE_PLANETS.slice(0, 7).map((p) => (
                  <option key={p.planet} value={p.planet}>
                    {p.planet} ({p.degree} in {p.sign})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-[#0d1626] p-3.5">
                <div className="text-[10px] text-[#91a0b8]">Atmakaraka</div>
                <div className="text-base font-bold text-[#f0d39b] mt-1">{planetObj.planet}</div>
              </div>
              <div className="rounded-xl bg-[#0d1626] p-3.5">
                <div className="text-[10px] text-[#91a0b8]">Sign & Degree</div>
                <div className="text-base font-bold text-[#edf2fb] mt-1">
                  {planetObj.sign} · {planetObj.degree}
                </div>
              </div>
              <div className="rounded-xl bg-[#0d1626] p-3.5">
                <div className="text-[10px] text-[#91a0b8]">Nakshatra</div>
                <div className="text-base font-bold text-[#6bd5c3] mt-1">
                  {planetObj.nakshatra} (P{planetObj.pada})
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-2">
            <h3 className="text-sm font-bold text-[#edf2fb]">Interpretation Panel (Sample)</h3>
            <p className="text-xs text-[#c7d1e0] leading-relaxed">
              In classical Jaimini principles, the Atmakaraka ({planetObj.planet}) represents the core soul lesson, personal authority, and inner aspiration. Placed in {planetObj.sign} (House {planetObj.house} in this sample chart), astrologers evaluate its Navamsha (Karakamsha) strength and Rashi Drishti influences before formulating consultation guidance.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
          <AstroChart
            title="Atmakaraka Placement"
            styleType={settings.defaultChartStyle}
            highlightedHouses={[planetObj.house]}
          />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function AmatyakarakaPage() {
  const { settings } = useWorkspace();
  const rows = useKarakaRows(settings.defaultKarakaScheme);
  const ak = rows[0];
  const amk = rows[1];

  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · AMATYAKARAKA"
      title="Amatyakaraka"
      description="Review the second-highest degree significator (Amatyakaraka) and its relationship with the Atmakaraka."
      moduleKey="amatyakaraka"
      category="Jaimini"
      summaryText={`Illustrative Amatyakaraka (${amk.planet}) & Atmakaraka (${ak.planet}) relationship.`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
              <div className="text-[10px] font-bold text-[#d8ad68] uppercase">Atmakaraka (AK)</div>
              <div className="text-lg font-bold text-[#edf2fb] mt-1">{ak.planet}</div>
              <div className="text-xs text-[#91a0b8] mt-1">{ak.sign} · {ak.degree} · House {ak.house}</div>
            </div>
            <div className="rounded-2xl border border-[#d8ad68]/30 bg-[#152236] p-5">
              <div className="text-[10px] font-bold text-[#6bd5c3] uppercase">Amatyakaraka (AmK)</div>
              <div className="text-lg font-bold text-[#f0d39b] mt-1">{amk.planet}</div>
              <div className="text-xs text-[#91a0b8] mt-1">{amk.sign} · {amk.degree} · House {amk.house}</div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-2">
            <h3 className="text-sm font-bold text-[#edf2fb]">AK–AmK Relationship & Career Context</h3>
            <p className="text-xs text-[#c7d1e0] leading-relaxed">
              The Amatyakaraka acts as the minister to the Atmakaraka. In this illustrative layout, {amk.planet} in {amk.sign} (House {amk.house}) forms a sample angular/trinal relationship with {ak.planet}, highlighting advisory, leadership, or structured professional growth during supportive Chara Dasha windows.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
          <AstroChart
            title="AK & AmK Highlighted Houses"
            styleType={settings.defaultChartStyle}
            highlightedHouses={[ak.house, amk.house]}
          />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function KarakamshaPage() {
  const { settings } = useWorkspace();
  const [navamshaSign, setNavamshaSign] = useState('Pisces');

  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · KARAKAMSHA"
      title="Karakamsha"
      description="Inspect the Navamsha sign occupied by the Atmakaraka projected as the Karakamsha Lagna."
      moduleKey="karakamsha"
      category="Jaimini"
      summaryText={`Illustrative Karakamsha chart anchored in ${navamshaSign}.`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#edf2fb]">Calculation Summary (Demo)</h3>
              <select
                value={navamshaSign}
                onChange={(e) => setNavamshaSign(e.target.value)}
                className="rounded-xl border border-white/15 bg-[#0d1626] px-3 py-1.5 text-xs text-[#edf2fb]"
              >
                {ZODIAC_SIGNS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#0d1626] p-3">
                <div className="text-[10px] text-[#91a0b8]">Atmakaraka (D-1)</div>
                <div className="font-bold text-[#edf2fb] mt-0.5">Sun (27° 42&apos; Cancer)</div>
              </div>
              <div className="rounded-xl bg-[#0d1626] p-3">
                <div className="text-[10px] text-[#91a0b8]">Karakamsha Sign</div>
                <div className="font-bold text-[#f0d39b] mt-0.5">{navamshaSign}</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <h3 className="text-sm font-bold text-[#edf2fb] mb-2">Karakamsha Interpretation</h3>
            <p className="text-xs text-[#c7d1e0] leading-relaxed">
              Karakamsha ({navamshaSign} in this demonstration) reveals spiritual inclinations, innate talents, and vocational direction. Benefics in trines (5th/9th) or 10th from Karakamsha indicate supportive karmic momentum.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
          <AstroChart
            title={`Karakamsha Chart (${navamshaSign})`}
            styleType={settings.defaultChartStyle}
            ascendantSign={navamshaSign}
            highlightedHouses={[1, 5, 9, 10]}
          />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function SwamshaPage() {
  const { settings } = useWorkspace();
  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · SWAMSHA"
      title="Swamsha"
      description="Review the Swamsha (Navamsha Lagna / AK-anchored D-9) chart and planetary placements."
      moduleKey="swamsha"
      category="Jaimini"
      summaryText="Illustrative Swamsha chart and planetary placement review."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <h3 className="text-sm font-bold text-[#edf2fb] mb-3">Swamsha Planetary Placements (Sample)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-[10px] text-[#71819a] border-b border-white/10">
                    <th className="py-2">PLANET</th>
                    <th className="py-2">D-9 SIGN</th>
                    <th className="py-2">HOUSE FROM SWAMSHA</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_PLANETS.slice(0, 7).map((p) => (
                    <tr key={p.planet} className="border-t border-white/[0.06]">
                      <td className="py-2 font-semibold text-[#edf2fb]">{p.planet}</td>
                      <td className="py-2 text-[#f0d39b]">{p.sign}</td>
                      <td className="py-2 text-[#91a0b8]">House {p.house}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <h3 className="text-sm font-bold text-[#edf2fb] mb-2">Analysis Section</h3>
            <p className="text-xs text-[#c7d1e0] leading-relaxed">
              Swamsha refines the D-1 promise by examining planetary strength in Navamsha. This demonstration panel allows astrologers to compare D-9 house placements before finalizing notes.
            </p>
          </div>
        </div>
        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
          <AstroChart title="Swamsha (D-9) Preview" styleType={settings.defaultChartStyle} ascendantSign="Pisces" />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function ArudhaLagnaPage() {
  const { settings } = useWorkspace();
  const [arudhaHouse, setArudhaHouse] = useState(4);
  const arudhaSign = ZODIAC_SIGNS[(6 + arudhaHouse - 1) % 12];

  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · ARUDHA LAGNA"
      title="Arudha Lagna (AL)"
      description="Calculate Arudha Lagna and inspect how the native's image and material status manifest."
      moduleKey="arudha-lagna"
      category="Jaimini"
      summaryText={`Illustrative Arudha Lagna in ${arudhaSign} (House ${arudhaHouse}).`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#edf2fb]">Arudha Lagna Calculation Input (Demo)</h3>
              <select
                value={arudhaHouse}
                onChange={(e) => setArudhaHouse(Number(e.target.value))}
                className="rounded-xl border border-white/15 bg-[#0d1626] px-3 py-1.5 text-xs text-[#edf2fb]"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => (
                  <option key={h} value={h}>
                    Sample AL in House {h}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#0d1626] p-3.5">
                <div className="text-[10px] text-[#91a0b8]">Arudha Lagna Sign</div>
                <div className="text-base font-bold text-[#f0d39b] mt-1">{arudhaSign}</div>
              </div>
              <div className="rounded-xl bg-[#0d1626] p-3.5">
                <div className="text-[10px] text-[#91a0b8]">House from Natal Lagna</div>
                <div className="text-base font-bold text-[#6bd5c3] mt-1">House {arudhaHouse}</div>
              </div>
            </div>
            <p className="text-[#c7d1e0] leading-relaxed">
              Arudha Lagna reflects worldly perception, public standing, and material rise. The 11th from AL indicates sources of gains, while the 12th from AL indicates expenditure patterns.
            </p>
          </div>
        </div>
        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
          <AstroChart
            title="Arudha Lagna Highlight"
            styleType={settings.defaultChartStyle}
            highlightedHouses={[arudhaHouse]}
          />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function ArudhaPadasPage() {
  const { settings } = useWorkspace();
  const padas = Array.from({ length: 12 }, (_, idx) => {
    const h = idx + 1;
    const code = h === 1 ? 'AL (A1)' : h === 12 ? 'UL (A12)' : `A${h}`;
    return {
      code,
      house: `House ${h}`,
      sign: ZODIAC_SIGNS[(idx * 2 + 3) % 12],
      note: h === 10 ? 'Career & recognition' : h === 7 ? 'Partnerships' : h === 12 ? 'Spouse & lineage' : 'House manifestation',
    };
  });

  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · ARUDHA PADAS"
      title="Arudha Padas (A1 – A12)"
      description="Inspect all twelve Bhava Arudhas and their sign mappings."
      moduleKey="arudha-padas"
      category="Jaimini"
      summaryText="Illustrative A1–A12 Arudha Pada table."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-[10px] text-[#71819a] border-b border-white/10">
                <th className="py-2">PADA</th>
                <th className="py-2">REFERENCE HOUSE</th>
                <th className="py-2">MAPPED SIGN (DEMO)</th>
                <th className="py-2">FOCUS</th>
              </tr>
            </thead>
            <tbody>
              {padas.map((p) => (
                <tr key={p.code} className="border-t border-white/[0.06]">
                  <td className="py-2 font-bold text-[#f0d39b]">{p.code}</td>
                  <td className="py-2 text-[#c7d1e0]">{p.house}</td>
                  <td className="py-2 text-[#edf2fb]">{p.sign}</td>
                  <td className="py-2 text-[#91a0b8]">{p.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 h-fit">
          <AstroChart title="Arudha Pada Reference" styleType={settings.defaultChartStyle} />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function UpapadaLagnaPage() {
  const { settings } = useWorkspace();
  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · UPAPADA LAGNA"
      title="Upapada Lagna (UL)"
      description="Evaluate Upapada (A12), the 2nd from UL, and relationship-related planetary factors."
      moduleKey="upapada-lagna"
      category="Jaimini"
      summaryText="Illustrative Upapada Lagna (A12) relationship assessment."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl bg-[#0d1626] p-3.5">
              <div className="text-[10px] text-[#91a0b8]">Upapada Sign (Demo)</div>
              <div className="text-base font-bold text-[#f0d39b] mt-1">Taurus</div>
            </div>
            <div className="rounded-xl bg-[#0d1626] p-3.5">
              <div className="text-[10px] text-[#91a0b8]">2nd from UL</div>
              <div className="text-base font-bold text-[#edf2fb] mt-1">Gemini</div>
            </div>
            <div className="rounded-xl bg-[#0d1626] p-3.5">
              <div className="text-[10px] text-[#91a0b8]">UL Lord</div>
              <div className="text-base font-bold text-[#6bd5c3] mt-1">Venus (H11)</div>
            </div>
          </div>
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <h3 className="text-sm font-bold text-[#edf2fb] mb-2">Interpretation</h3>
            <p className="text-xs text-[#c7d1e0] leading-relaxed">
              Upapada Lagna is a primary Jaimini indicator for marriage, spouse characteristics, and marital longevity. Astrologers inspect benefics/malefics aspecting UL and the strength of the 2nd house from UL.
            </p>
          </div>
        </div>
        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
          <AstroChart
            title="Upapada & 2nd from UL"
            styleType={settings.defaultChartStyle}
            highlightedHouses={[8, 9]}
          />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function RashiDrishtiPage() {
  const { settings } = useWorkspace();
  const [selectedSign, setSelectedSign] = useState<string>('Libra');
  const aspected = RASHI_DRISHTI_MAP[selectedSign] ?? [];
  const signIdx = ZODIAC_SIGNS.indexOf(selectedSign as (typeof ZODIAC_SIGNS)[number]);
  const highlighted = aspected.map((s) => ZODIAC_SIGNS.indexOf(s as (typeof ZODIAC_SIGNS)[number]) + 1);

  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · RASHI DRISHTI"
      title="Rashi Drishti"
      description="Inspect classical sign-based aspects (movable, fixed, and dual sign aspect rules) with interactive highlighting."
      moduleKey="rashi-drishti"
      category="Jaimini"
      summaryText={`Rashi Drishti from ${selectedSign} to ${aspected.join(', ')}.`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#edf2fb]">Select Sign to Inspect Aspects</h3>
              <select
                value={selectedSign}
                onChange={(e) => setSelectedSign(e.target.value)}
                className="rounded-xl border border-white/15 bg-[#0d1626] px-3 py-1.5 text-xs text-[#edf2fb]"
              >
                {ZODIAC_SIGNS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="rounded-xl bg-[#0d1626] p-4 text-xs">
              <span className="text-[#91a0b8]">{selectedSign} aspects:</span>{' '}
              <strong className="text-[#f0d39b]">{aspected.join(' · ')}</strong>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              {ZODIAC_SIGNS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSign(s)}
                  className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                    s === selectedSign
                      ? 'border-[#d8ad68] bg-[#d8ad68]/15 text-[#f0d39b] font-bold'
                      : aspected.includes(s)
                      ? 'border-[#6bd5c3]/40 bg-[#6bd5c3]/10 text-[#9ce5d4]'
                      : 'border-white/10 bg-[#0d1626] text-[#91a0b8]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
          <AstroChart
            title={`Rashi Drishti (${selectedSign})`}
            styleType={settings.defaultChartStyle}
            highlightedHouses={[signIdx + 1, ...highlighted]}
          />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function JaiminiDashaPage({ defaultSystem = 'Chara Dasha' }: { defaultSystem?: 'Chara Dasha' | 'Sthira Dasha' | 'Shoola Dasha' }) {
  const [system, setSystem] = useState<'Chara Dasha' | 'Sthira Dasha' | 'Shoola Dasha'>(defaultSystem);
  const [activePeriod, setActivePeriod] = useState(CHARA_DASHA_PERIODS[4]);

  return (
    <AnalysisWorkspaceShell
      kicker={`JAIMINI ASTROLOGY · ${system.toUpperCase()}`}
      title={system}
      description={`Review ${system} Mahadasha sequence, Antardasha sub-periods, and illustrative timing windows.`}
      moduleKey={system.toLowerCase().replace(/\s+/g, '-')}
      category="Jaimini"
      summaryText={`Illustrative ${system} timeline with ${activePeriod.sign} Mahadasha selected.`}
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h3 className="text-sm font-bold text-[#edf2fb]">Dasha System & Timeline</h3>
            <div className="inline-flex rounded-xl border border-white/10 bg-[#0d1626] p-1 text-xs">
              {(['Chara Dasha', 'Sthira Dasha', 'Shoola Dasha'] as const).map((sys) => (
                <button
                  key={sys}
                  onClick={() => setSystem(sys)}
                  className={`rounded-lg px-3 py-1 font-semibold ${
                    system === sys ? 'bg-[#d8ad68] text-[#171521]' : 'text-[#91a0b8] hover:text-white'
                  }`}
                >
                  {sys}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {CHARA_DASHA_PERIODS.map((p) => {
              const active = p.sign === activePeriod.sign;
              return (
                <button
                  key={p.sign}
                  onClick={() => setActivePeriod(p)}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    active
                      ? 'border-[#d8ad68] bg-[#d8ad68]/15'
                      : 'border-white/10 bg-[#0d1626] hover:border-white/25'
                  }`}
                >
                  <div className="text-xs font-bold text-[#f0d39b]">{p.sign}</div>
                  <div className="text-[10px] text-[#edf2fb] mt-0.5">{p.years} Years</div>
                  <div className="text-[10px] text-[#91a0b8] mt-1">{p.span}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <h3 className="text-sm font-bold text-[#edf2fb] mb-3">
              Antardasha Sub-Periods — {activePeriod.sign} ({activePeriod.span})
            </h3>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-[10px] text-[#71819a] border-b border-white/10">
                  <th className="py-2">ANTARDASHA SIGN</th>
                  <th className="py-2">DURATION (DEMO)</th>
                  <th className="py-2">FOCUS</th>
                </tr>
              </thead>
              <tbody>
                {activePeriod.sub.map((s, idx) => (
                  <tr key={s} className="border-t border-white/[0.06]">
                    <td className="py-2.5 font-semibold text-[#f0d39b]">{s}</td>
                    <td className="py-2.5 text-[#c7d1e0]">{Math.max(4, activePeriod.years)} months</td>
                    <td className="py-2.5 text-[#91a0b8]">Phase {idx + 1} review</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <h3 className="text-sm font-bold text-[#edf2fb] mb-2">Period Analysis Notes</h3>
            <p className="text-xs text-[#c7d1e0] leading-relaxed">
              During the illustrative <strong className="text-[#f0d39b]">{activePeriod.sign}</strong>{' '}
              {system} period ({activePeriod.span}), astrologers evaluate planets placed in {activePeriod.sign}, Rashi Drishti received, and its relation to Karakamsha and Arudha Lagna.
            </p>
          </div>
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function JaiminiPredictionsPage() {
  const [category, setCategory] = useState('Career & Authority');
  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · PREDICTIONS"
      title="Jaimini Predictions"
      description="Synthesize Karakas, Arudhas, Rashi Drishti, and Chara Dasha into structured Jaimini findings."
      moduleKey="jaimini-predictions"
      category="Jaimini"
      summaryText={`Illustrative Jaimini prediction synthesis for ${category}.`}
    >
      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-[#edf2fb]">Analysis Category</h3>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#0d1626] px-3 py-2 text-xs text-[#edf2fb]"
          >
            <option>Career & Authority</option>
            <option>Marriage & Upapada</option>
            <option>Wealth & Arudha</option>
            <option>Spiritual Growth & Karakamsha</option>
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#0d1626] p-4">
            <div className="text-[10px] text-[#d8ad68] font-bold">KARAKA COMBINATION</div>
            <p className="text-[#c7d1e0] mt-1.5">AK + AmK mutual aspect in sample chart supports structured leadership.</p>
          </div>
          <div className="rounded-xl bg-[#0d1626] p-4">
            <div className="text-[10px] text-[#d8ad68] font-bold">ARUDHA CONTEXT</div>
            <p className="text-[#c7d1e0] mt-1.5">10th and 11th from Arudha Lagna evaluated for recognition.</p>
          </div>
          <div className="rounded-xl bg-[#0d1626] p-4">
            <div className="text-[10px] text-[#d8ad68] font-bold">DASHA WINDOW</div>
            <p className="text-[#c7d1e0] mt-1.5">Aquarius Chara Dasha (2023–2031) highlights active thematic triggers.</p>
          </div>
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function JaiminiReportsPage() {
  const navigate = useNavigate();
  const { selectedClient, generateReport, settings } = useWorkspace();
  const [template, setTemplate] = useState(settings.defaultReportTemplate);

  return (
    <AnalysisWorkspaceShell
      kicker="JAIMINI ASTROLOGY · REPORTS"
      title="Jaimini Reports"
      description="Preview and generate consultation-ready Jaimini analysis reports."
      moduleKey="jaimini-reports"
      category="Jaimini"
      summaryText="Jaimini report previewed and ready for export."
    >
      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#edf2fb]">Report Template & Preview</h3>
            <p className="text-xs text-[#91a0b8]">
              Client: {selectedClient?.fullName ?? 'Selected Client'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value as typeof template)}
              className="rounded-xl border border-white/15 bg-[#0d1626] px-3 py-2 text-xs text-[#edf2fb]"
            >
              <option value="Classic Gold & Navy">Classic Gold & Navy</option>
              <option value="Executive Minimal">Executive Minimal</option>
              <option value="Detailed Consultation">Detailed Consultation</option>
            </select>
            <button
              onClick={() => {
                if (!selectedClient) return;
                generateReport({
                  clientId: selectedClient.id,
                  clientName: selectedClient.fullName,
                  title: `Jaimini Dossier — ${selectedClient.fullName}`,
                  reportType: 'Jaimini Report',
                  templateName: template,
                  sections: ['Birth Profile', 'Chara Karakas', 'Karakamsha', 'Arudha Padas', 'Chara Dasha'],
                  status: 'Ready',
                });
                navigate('/reports/saved');
              }}
              className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2 text-xs font-bold text-[#171923]"
            >
              Generate Jaimini Report
            </button>
          </div>
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}
