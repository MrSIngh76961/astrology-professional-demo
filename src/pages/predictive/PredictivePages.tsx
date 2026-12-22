import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AstroChart } from '../../components/charts/AstroChart';
import { AnalysisWorkspaceShell } from '../../components/workspace/AnalysisWorkspaceShell';
import { SAMPLE_PLANETS } from '../../data/demoData';
import { useWorkspace } from '../../context/WorkspaceContext';

export interface PredictiveTopicConfig {
  key: string;
  title: string;
  description: string;
  houses: number[];
  houseSummary: string;
  dashaContext: string;
  transitContext: string;
  ruleDisplay: string;
  interpretation: string;
}

export const PREDICTIVE_TOPICS: Record<string, PredictiveTopicConfig> = {
  marriage: {
    key: 'marriage',
    title: 'Marriage Prediction',
    description: 'Evaluate 7th house, Venus/Jupiter significators, Upapada Lagna, and relationship timing.',
    houses: [7, 2, 11],
    houseSummary: '7th House (Partnership), 2nd House (Family), 11th House (Fulfillment)',
    dashaContext: 'Venus Mahadasha / Jupiter Antardasha (Illustrative Window: 2026–2027)',
    transitContext: 'Jupiter transit aspecting 7th house & natal Venus in sample chart',
    ruleDisplay: '7th Lord strength + D-9 Lagna alignment + Upapada Lagna benefic support',
    interpretation:
      'Illustrative evaluation suggests constructive relationship dialogue when benefics aspect the 7th house and supportive Dasha-Antardasha periods operate simultaneously.',
  },
  career: {
    key: 'career',
    title: 'Career & Profession',
    description: 'Review 10th house, Amatyakaraka, Dashamsha (D-10) context, and leadership periods.',
    houses: [10, 6, 11],
    houseSummary: '10th House (Karma/Status), 6th House (Service), 11th House (Gains)',
    dashaContext: 'Saturn Mahadasha / Mercury Antardasha (Illustrative Window)',
    transitContext: 'Saturn transit over 5th/10th axis encouraging structured responsibility',
    ruleDisplay: '10th Lord dignity + Amatyakaraka placement + 10th from Moon/AL',
    interpretation:
      'Sample planetary alignment highlights steady executive growth, advisory roles, and recognition through disciplined execution.',
  },
  finance: {
    key: 'finance',
    title: 'Finance & Wealth',
    description: 'Assess Dhana Yogas, 2nd & 11th houses, and wealth accumulation periods.',
    houses: [2, 11, 5, 9],
    houseSummary: '2nd House (Accumulated Wealth), 11th House (Income), 5th/9th (Lakshmi Sthana)',
    dashaContext: 'Jupiter Antardasha activating 11th house cluster (Demo)',
    transitContext: 'Jupiter transit supporting 2nd/11th trines in sample layout',
    ruleDisplay: '2nd & 11th Lord connection with Kendra/Trikona lords',
    interpretation:
      'Illustrative indicators favor diversified savings, long-term compounding, and measured portfolio allocation.',
  },
  business: {
    key: 'business',
    title: 'Business Prediction',
    description: 'Analyze 7th & 10th houses, Mercury/Mars strength, and entrepreneurial timing.',
    houses: [7, 10, 3],
    houseSummary: '7th House (Trade/Partnerships), 3rd House (Initiative), 10th House (Enterprise)',
    dashaContext: 'Mercury–Mars sub-period review (Demo)',
    transitContext: 'Favorable Mercury & Jupiter transits over natal 11th house',
    ruleDisplay: '3rd/7th/10th lord synergy + Arudha Lagna 11th house strength',
    interpretation:
      'Sample indicators point toward partnership-driven ventures and structured expansion after due diligence.',
  },
  education: {
    key: 'education',
    title: 'Education Prediction',
    description: 'Evaluate 4th, 5th, and 9th houses for academic focus and higher research.',
    houses: [4, 5, 9],
    houseSummary: '4th House (Foundational Study), 5th House (Intellect), 9th House (Higher Learning)',
    dashaContext: 'Mercury Mahadasha / Ketu Antardasha (Illustrative)',
    transitContext: 'Jupiter aspecting 5th house Moon in sample chart',
    ruleDisplay: '4th/5th Lord dignity + Mercury & Jupiter condition',
    interpretation:
      'Illustrative chart supports analytical disciplines, research fellowships, and structured certifications.',
  },
  foreign: {
    key: 'foreign',
    title: 'Foreign Travel & Settlement',
    description: 'Inspect 9th & 12th houses, Rahu influence, and overseas relocation windows.',
    houses: [9, 12, 3],
    houseSummary: '9th House (Long Journeys), 12th House (Foreign Lands), 3rd House (Relocation)',
    dashaContext: 'Rahu Antardasha / 12th Lord activation (Demo)',
    transitContext: 'Rahu/Jupiter transits across 9th–12th axis',
    ruleDisplay: '12th Lord connection with Lagna/4th/9th + movable sign emphasis',
    interpretation:
      'Sample combinations indicate strong potential for international collaboration or extended overseas stays.',
  },
  property: {
    key: 'property',
    title: 'Property & Assets',
    description: 'Review 4th house, Mars (Bhumi Karaka), and real-estate or vehicle acquisition timing.',
    houses: [4, 11, 2],
    houseSummary: '4th House (Land/Home), 2nd House (Assets), 11th House (Acquisition)',
    dashaContext: 'Saturn–Venus period (Illustrative)',
    transitContext: 'Saturn transit in 4th house Capricorn in sample chart',
    ruleDisplay: '4th Lord strength + Mars & Venus condition in D-1 and D-4',
    interpretation:
      'Illustrative placement favors steady, long-term real-estate decisions with clear documentation.',
  },
  health: {
    key: 'health',
    title: 'Health Indications',
    description: 'Present traditional astrological health indicators (6th/8th/12th & Lagna) for review.',
    houses: [1, 6, 8],
    houseSummary: 'Lagna (Vitality), 6th House (Acute Stress), 8th House (Chronic Patterns)',
    dashaContext: '6th/8th Lord Dasha cross-check (Demo)',
    transitContext: 'Saturn & Mars transit aspects on Lagna/6th axis',
    ruleDisplay: 'Lagna Lord strength vs 6th/8th/12th influences',
    interpretation:
      'Illustrative indicators emphasize preventive routine, stress management, and balanced rest cycles.',
  },
  family: {
    key: 'family',
    title: 'Children & Family',
    description: 'Review 5th house, Jupiter (Putra Karaka), 2nd house, and family harmony indicators.',
    houses: [5, 2, 9],
    houseSummary: '5th House (Progeny/Creativity), 2nd House (Family Lineage), 9th House (Blessings)',
    dashaContext: 'Jupiter Mahadasha / 5th Lord Antardasha (Demo)',
    transitContext: 'Jupiter transit supporting 5th house Moon',
    ruleDisplay: '5th Lord & Jupiter dignity + Saptamsha (D-7) alignment',
    interpretation:
      'Sample chart shows supportive family bonds and creative fulfillment during benefic periods.',
  },
  dasha: {
    key: 'dasha',
    title: 'Dasha-Based Prediction',
    description: 'Evaluate Mahadasha, Antardasha, and Pratyantardasha periods across life themes.',
    houses: [1, 5, 9, 10],
    houseSummary: 'Dasha Lord House Ownership & Natal Placement',
    dashaContext: 'Active: Saturn MD · Mercury AD · Venus PD (Illustrative)',
    transitContext: 'Cross-referenced with current slow-planet transits',
    ruleDisplay: 'Dasha Lord natal dignity + mutual relationship with Antardasha Lord',
    interpretation:
      'Demonstrates how Vimshottari/Jaimini Dasha layers narrow broad natal promises into specific timeframes.',
  },
  transit: {
    key: 'transit',
    title: 'Transit-Based Prediction',
    description: 'Compare live/selected planetary transits against natal Moon and Lagna.',
    houses: [1, 4, 7, 10],
    houseSummary: 'Gochara from Natal Moon (Aquarius) & Lagna (Libra)',
    dashaContext: 'Transit triggers calibrated against active Dasha',
    transitContext: 'Jupiter, Saturn, Rahu/Ketu slow-moving transit overlay (Demo)',
    ruleDisplay: 'Ashtakavarga bindu strength + Gochara house from Moon',
    interpretation:
      'Illustrative transit overlay highlights periods of heightened momentum when slow transits align with Dasha lords.',
  },
  'event-timing': {
    key: 'event-timing',
    title: 'Event Timing',
    description: 'Triangulate Dasha, Transit, and Jaimini indicators for a proposed life event.',
    houses: [1, 7, 10, 11],
    houseSummary: 'Multi-factor convergence (D-1 + D-9 + Dasha + Transit)',
    dashaContext: 'Double-transit & Dasha convergence window (2026–2027 Demo)',
    transitContext: 'Jupiter & Saturn simultaneous aspect on target house',
    ruleDisplay: 'Promise in Natal -> Activation in Dasha -> Delivery via Transit',
    interpretation:
      'Structured 3-step timing checklist for astrologers evaluating milestone dates.',
  },
  combined: {
    key: 'combined',
    title: 'Combined Prediction Analysis',
    description: 'Bring Parashari, Jaimini, Dasha, and Transit systems together in one consolidated review.',
    houses: [1, 5, 9, 10],
    houseSummary: 'Integrated Lagna, Moon, Karakamsha & Arudha Lagna Synthesis',
    dashaContext: 'Vimshottari + Chara Dasha cross-verification (Demo)',
    transitContext: 'Slow-planet Gochara confirmation',
    ruleDisplay: 'Cross-system consensus scoring across 4 classical pillars',
    interpretation:
      'Consolidated workspace combining multiple astrological frameworks into a unified consultation summary.',
  },
};

export function PredictionDashboardPage() {
  const navigate = useNavigate();
  const topics = Object.values(PREDICTIVE_TOPICS);

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            PREDICTIVE ASTROLOGY · HUB
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">Prediction Dashboard</h1>
          <p className="text-xs text-[#91a0b8] mt-1">
            Select a life-event or timing module to open its structured analysis workspace.
          </p>
        </div>
        <button
          onClick={() => navigate('/predictive/reports')}
          className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2 text-xs font-bold text-[#171923]"
        >
          Prediction Reports
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {topics.map((t) => (
          <button
            key={t.key}
            onClick={() => navigate(`/predictive/${t.key}`)}
            className="text-left rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 hover:border-[#d8ad68]/45 hover:-translate-y-0.5 transition-all"
          >
            <div className="text-xs font-bold text-[#f0d39b]">{t.title}</div>
            <p className="text-[11px] text-[#91a0b8] mt-1.5 leading-relaxed">{t.description}</p>
            <div className="mt-3 text-[10px] text-[#6bd5c3] font-semibold">
              Open workspace ↗
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function PredictiveTopicPage({ topicKey }: { topicKey: string }) {
  const config = PREDICTIVE_TOPICS[topicKey] ?? PREDICTIVE_TOPICS.marriage;
  const { settings, notify } = useWorkspace();
  const [selectedSubCategory, setSelectedSubCategory] = useState('Primary Combinations');
  const [astrologerNotes, setAstrologerNotes] = useState(
    'Illustrative consultation note: Cross-check D-9/D-10 strength before finalizing timing guidance.'
  );

  return (
    <AnalysisWorkspaceShell
      kicker="PREDICTIVE ASTROLOGY · MODULE"
      title={config.title}
      description={config.description}
      moduleKey={config.key}
      category="Predictive"
      summaryText={`${config.title}: ${config.interpretation}`}
      onRunCalculation={() => notify(`${config.title} demonstration rules evaluated`)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-4">
          {/* 3. Analysis Categories */}
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-bold text-[#edf2fb]">Analysis Categories</h3>
              <div className="flex flex-wrap gap-1.5">
                {['Primary Combinations', 'Dasha Window', 'Transit Triggers'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedSubCategory(tab)}
                    className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                      selectedSubCategory === tab
                        ? 'bg-[#d8ad68] text-[#171521]'
                        : 'bg-[#0d1626] text-[#91a0b8] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Planetary Data Demonstration */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              {SAMPLE_PLANETS.slice(0, 6).map((p) => (
                <div key={p.planet} className="rounded-xl bg-[#0d1626] p-3">
                  <div className="font-semibold text-[#edf2fb]">{p.planet}</div>
                  <div className="text-[11px] text-[#f0d39b]">
                    {p.sign} · H{p.house}
                  </div>
                  <div className="text-[10px] text-[#91a0b8]">{p.degree}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 5, 6, 7, 8: House, Dasha, Transit, Rule Display */}
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-3 text-xs">
            <h3 className="text-sm font-bold text-[#edf2fb]">Structured Rule & Timing Matrix</h3>
            <div className="rounded-xl bg-[#0d1626] p-3.5">
              <div className="text-[10px] text-[#d8ad68] font-bold uppercase">Relevant House Analysis</div>
              <div className="text-[#edf2fb] mt-1">{config.houseSummary}</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#0d1626] p-3.5">
                <div className="text-[10px] text-[#6bd5c3] font-bold uppercase">Dasha Information</div>
                <div className="text-[#c7d1e0] mt-1">{config.dashaContext}</div>
              </div>
              <div className="rounded-xl bg-[#0d1626] p-3.5">
                <div className="text-[10px] text-[#86a9ff] font-bold uppercase">Transit Information</div>
                <div className="text-[#c7d1e0] mt-1">{config.transitContext}</div>
              </div>
            </div>
            <div className="rounded-xl border border-[#d8ad68]/25 bg-[#d8ad68]/[0.06] p-3.5">
              <div className="text-[10px] text-[#f0d39b] font-bold uppercase">Prediction Rule Display</div>
              <div className="text-[#edf2fb] mt-1 font-medium">{config.ruleDisplay}</div>
            </div>
          </div>

          {/* 9 & 10: Interpretation Preview & Astrologer Notes */}
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-3 text-xs">
            <h3 className="text-sm font-bold text-[#edf2fb]">Interpretation Preview</h3>
            <p className="text-[#c7d1e0] leading-relaxed">{config.interpretation}</p>
            <div className="pt-2">
              <label className="block text-[10px] text-[#91a0b8] uppercase font-bold mb-1.5">
                Astrologer Notes
              </label>
              <textarea
                rows={3}
                value={astrologerNotes}
                onChange={(e) => setAstrologerNotes(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0d1626] p-3 text-xs text-[#edf2fb] outline-none focus:border-[#d8ad68]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 h-fit">
          <AstroChart
            title={`${config.title} — House Focus`}
            styleType={settings.defaultChartStyle}
            highlightedHouses={config.houses}
          />
        </div>
      </div>
    </AnalysisWorkspaceShell>
  );
}

export function PredictionReportsPage() {
  const navigate = useNavigate();
  const { selectedClient, generateReport, settings } = useWorkspace();

  return (
    <AnalysisWorkspaceShell
      kicker="PREDICTIVE ASTROLOGY · REPORTS"
      title="Prediction Reports"
      description="Assemble selected predictive categories into a structured consultation report."
      moduleKey="prediction-reports"
      category="Predictive"
      summaryText="Predictive consultation report assembled."
    >
      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-[#edf2fb]">
            Create Predictive Report for {selectedClient?.fullName ?? 'Selected Client'}
          </h3>
          <p className="text-xs text-[#91a0b8] mt-1">
            Includes Marriage, Career, Finance, Dasha, and Transit summaries using {settings.defaultReportTemplate}.
          </p>
        </div>
        <button
          onClick={() => {
            if (!selectedClient) return;
            generateReport({
              clientId: selectedClient.id,
              clientName: selectedClient.fullName,
              title: `Predictive Consultation Report — ${selectedClient.fullName}`,
              reportType: 'Predictive Report',
              templateName: settings.defaultReportTemplate,
              sections: ['Birth Profile', 'Career & Finance', 'Marriage & Family', 'Dasha & Transit Timing'],
              status: 'Ready',
            });
            navigate('/reports/saved');
          }}
          className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2.5 text-xs font-bold text-[#171923]"
        >
          Generate & Save Report
        </button>
      </div>
    </AnalysisWorkspaceShell>
  );
}
