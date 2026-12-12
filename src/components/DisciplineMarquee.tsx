const ITEMS = [
  'Artificial Intelligence',
  'Computer Vision',
  'AWS Student Builder Leader',
  'Full-Stack Web Engineering',
  'Open Source · Ritesh302006',
  'Data Structures & Algorithms',
  'JMIT Radaur · B.Tech CSE',
];

export default function DisciplineMarquee() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-label="Core engineering disciplines"
      className="marquee-wrapper relative overflow-hidden border-b border-white/10 bg-[#070c1a] py-3.5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#070c1a] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#070c1a] to-transparent"
      />

      <div className="marquee-track items-center gap-8 text-xs font-medium tracking-wide text-slate-300">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 whitespace-nowrap shrink-0">
            <span className={idx % 2 === 0 ? 'text-slate-200' : 'text-cyan-300/90'}>{label}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
