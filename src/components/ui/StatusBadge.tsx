export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  let cls = 'bg-[#18362f] text-[#7bd9bd] border-[#6bd5c3]/20';
  if (['draft', 'pending', 'scheduled', 'follow-up'].includes(normalized)) {
    cls = 'bg-[#392e20] text-[#e7bb78] border-[#d8ad68]/25';
  } else if (['archived', 'inactive'].includes(normalized)) {
    cls = 'bg-[#1f293b] text-[#91a0b8] border-white/10';
  } else if (['active', 'ready', 'completed', 'reviewed', 'saved'].includes(normalized)) {
    cls = 'bg-[#18362f] text-[#7bd9bd] border-[#6bd5c3]/20';
  }

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold tracking-wide ${cls}`}
    >
      {status}
    </span>
  );
}
