import { Info } from 'lucide-react';

export function DemoDisclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl border border-[#d8ad68]/20 bg-[#d8ad68]/[0.06] text-[#e5cfa3] ${
        compact ? 'px-3 py-2 text-[11px]' : 'px-4 py-3 text-xs'
      }`}
    >
      <Info className="w-4 h-4 shrink-0 text-[#d8ad68] mt-0.5" />
      <p className="leading-relaxed">
        <strong className="font-semibold text-[#f0d39b]">Illustrative Frontend Prototype:</strong>{' '}
        Planetary degrees, karakas, dashas, and interpretations shown here are sample demonstration data for UI/UX workflow evaluation, not live ephemeris calculations.
      </p>
    </div>
  );
}
