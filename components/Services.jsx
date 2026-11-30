const services = [
  {
    title: 'Commercial Interior Painting',
    blurb:
      'Offices, restaurants, retail spaces, medical suites, multi-location programs. We work around your business hours and coordinate the crew so the job finishes on schedule.',
    icon: '🏢'
  },
  {
    title: 'Pre-Listing Paint Refresh',
    blurb:
      'We know what buyers notice and what listing photos need. Scoped in 48 hours, on the wall in a week. For sellers and Realtors who need the home market-ready fast.',
    icon: '🏷️'
  },
  {
    title: 'Full Interior Repaints',
    blurb:
      'Full homes only — no single rooms, no accent walls. A coordinated crew, sharp lines, clean job site, and a finish that actually lasts.',
    icon: '🛋️'
  },
  {
    title: 'Full Exterior Repaints',
    blurb:
      'Siding, doors, trim, stucco refresh. Prep that holds through a Hampton Roads summer. Full homes only.',
    icon: '🏡'
  },
  {
    title: 'Large Homes 3,000+ sq ft',
    blurb:
      'We put multiple painters on big jobs simultaneously. A 4,000 sq ft repaint does not drag on for a month. Detailed scope, daily progress, done when we said.',
    icon: '📐'
  },
  {
    title: 'Multi-Location Programs',
    blurb:
      'Own or manage more than one location? One relationship, one vendor, consistent results across all your sites. Built for franchise owners, restaurant groups, and retail chains.',
    icon: '📍'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="max-w-2xl mb-12">
          <span className="pill">What we do</span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-4">
            Full projects. Commercial and residential. Done right.
          </h2>
          <p className="mt-4 text-ink/60 text-sm leading-relaxed">
            We do not take accent walls, single rooms, or touch-up work. We are a full-project operation — crew-based, owner-supervised, and built for jobs that actually need a real painter.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-3xl bg-white border border-ink/5 p-6 hover:shadow-xl hover:shadow-ink/5 transition-shadow"
            >
              <div className="text-3xl mb-3">{s.icon}</div>
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="text-ink/70 mt-2 text-sm leading-relaxed">
                {s.blurb}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
