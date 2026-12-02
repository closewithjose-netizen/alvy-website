const featured = {
  title: 'Commercial interiors',
  blurb: 'Offices, restaurants, retail, medical and dental. Right product for the space, scheduled around your hours.',
  chips: ['Offices', 'Restaurants & retail', 'Medical & dental', 'Multi-location']
};

const tiles = [
  { n: '02', tag: 'For sellers', title: 'Pre-listing refresh', line: 'Scoped in 48 hours. On the wall in a week.', bg: '#E7EEE4', bar: '#567A5C' },
  { n: '03', tag: 'Residential', title: 'Full interior repaints', line: 'Every room, one standard. Real prep, clean lines.', bg: '#E6ECF5', bar: '#24518F' },
  { n: '04', tag: 'Residential', title: 'Full exterior repaints', line: 'Built for salt air and sun. 3-year no-peel warranty.', bg: '#FBF0D9', bar: '#E2A93A' },
  { n: '05', tag: 'Big houses', title: 'Large homes 3,000+ sq ft', line: 'More painters at once. Done on the date we promise.', bg: '#DDF0EF', bar: '#1F8A8A' }
];

export default function Offers() {
  return (
    <section id="offers" className="py-20 sm:py-28 border-t border-ink/5">
      <div className="container-page">
        <div className="max-w-2xl mb-10">
          <span className="pill">What we do</span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-4 leading-tight">
            Full projects. Commercial first. Done on schedule.
          </h2>
        </div>

        <div className="grid lg:grid-cols-4 gap-4">
          <article className="lg:col-span-2 lg:row-span-2 rounded-3xl bg-ink text-cream p-8 sm:p-10 relative overflow-hidden flex flex-col">
            <div aria-hidden className="absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-40 blur-3xl" style={{ background: 'radial-gradient(closest-side, rgba(180,204,176,0.45), transparent)' }} />
            <div className="relative flex items-center justify-between">
              <span className="rounded-full bg-sage text-white text-xs uppercase tracking-wider px-3 py-1">Our main focus</span>
              <span className="font-display text-5xl text-cream/20 leading-none">01</span>
            </div>
            <h3 className="relative font-display text-3xl sm:text-4xl font-semibold mt-6 leading-tight">{featured.title}</h3>
            <p className="relative mt-3 text-cream/80 leading-relaxed max-w-md">{featured.blurb}</p>
            <div className="relative mt-6 flex flex-wrap gap-2">
              {featured.chips.map((c) => (
                <span key={c} className="text-xs sm:text-sm bg-white/10 border border-white/15 rounded-full px-3 py-1.5">{c}</span>
              ))}
            </div>
            <a href="#estimate" className="relative mt-auto pt-8 inline-flex items-center gap-2 text-sm font-medium text-accent-mustard hover:text-white transition-colors">
              Free commercial estimate within 24 hours →
            </a>
          </article>

          {tiles.map((t) => (
            <article key={t.title} className="rounded-3xl p-6 relative overflow-hidden hover:-translate-y-1 transition-transform" style={{ background: t.bg }}>
              <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: t.bar }} />
              <div className="flex items-start justify-between">
                <span className="text-[11px] uppercase tracking-wider font-semibold" style={{ color: t.bar }}>{t.tag}</span>
                <span className="font-display text-3xl leading-none text-ink/15">{t.n}</span>
              </div>
              <h3 className="font-display text-xl font-semibold mt-3 leading-snug text-ink">{t.title}</h3>
              <p className="mt-2 text-ink/70 text-sm leading-relaxed">{t.line}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-ink/60">
          Full projects only, no single rooms or touch-ups.{' '}
          <a href="#estimate" className="text-brand underline underline-offset-4 hover:text-brand-dark">Request a free estimate</a>
        </p>
      </div>
    </section>
  );
}
