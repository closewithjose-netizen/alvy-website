const services = [
  {
    title: 'Commercial interior painting',
    blurb:
      'Offices, restaurants, retail, medical spaces, multi-location programs. We spec the right product for the environment and work around your business hours.',
    icon: '🏢',
    featured: true
  },
  {
    title: 'Pre-listing paint refresh',
    blurb:
      'Full interior or exterior repaint scoped for homes going on the market. We know what buyers notice and what listing photos need. Scoped in 48 hours, on the wall in a week.',
    icon: '🏷',
    featured: false
  },
  {
    title: 'Full interior repaints',
    blurb:
      'Full homes only — no single rooms, no accent walls. A coordinated crew, owner-supervised, so the job finishes when we said it would.',
    icon: '🛋',
    featured: false
  },
  {
    title: 'Full exterior repaints',
    blurb:
      'Siding, doors, trim, stucco refresh. Prep that actually holds through a Hampton Roads winter.',
    icon: '🏡',
    featured: false
  },
  {
    title: 'Large homes 3,000+ sq ft',
    blurb:
      'We put multiple painters on big jobs simultaneously. A 4,000 sq ft repaint does not drag on for a month — we finish on the date we promised.',
    icon: '📐',
    featured: false
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="max-w-2xl mb-12">
          <span className="pill">What we do</span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-4">
            Full projects. Commercial and residential. All of Hampton Roads.
          </h2>
          <p className="mt-4 text-ink/60 text-sm leading-relaxed">
            We do not take single rooms, accent walls, or touch-up work. If you have a full
            commercial space or a full home repaint, we are the right fit.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className={`rounded-3xl border p-6 hover:shadow-xl hover:shadow-ink/5 transition-shadow ${
                s.featured
                  ? 'bg-ink text-cream border-ink col-span-full lg:col-span-1'
                  : 'bg-white border-ink/5'
              }`}
            >
              <div className="text-3xl mb-3">{s.icon}</div>
              <h3
                className={`font-display text-xl font-semibold ${
                  s.featured ? 'text-cream' : 'text-ink'
                }`}
              >
                {s.title}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  s.featured ? 'text-cream/70' : 'text-ink/70'
                }`}
              >
                {s.blurb}
              </p>
              {s.featured && (
                <span className="mt-4 inline-block text-xs uppercase tracking-widest text-sage font-semibold">
                  Primary focus
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
