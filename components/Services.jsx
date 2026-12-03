const services = [
  {
    title: 'Commercial Interior Painting',
    blurb:
      'Offices, restaurants, retail spaces, medical suites, multi-location programs. We work around your hours and finish when we said we would.',
    icon: '🏢'
  },
  {
    title: 'Pre-Listing Paint Refresh',
    blurb:
      'We know what buyers notice and what listing photos need. Scoped in 48 hours, on the wall in a week. Realtors and sellers across Hampton Roads trust us with this.',
    icon: '🔑'
  },
  {
    title: 'Full Interior Repaints',
    blurb:
      'Full homes only — no single rooms, no accent walls. A coordinated crew, owner-supervised from scope to final walkthrough.',
    icon: '🛋'
  },
  {
    title: 'Full Exterior Repaints',
    blurb:
      'Siding, trim, doors, stucco. Prep that actually holds through a Hampton Roads winter.',
    icon: '🏡'
  },
  {
    title: 'Large Homes 3,000+ sq ft',
    blurb:
      'Multiple painters on the job simultaneously so a 4,000 sq ft repaint does not drag on for a month. Detailed scope, daily progress, done on the date we promised.',
    icon: '📐'
  },
  {
    title: 'Multi-Location Business Programs',
    blurb:
      'Own or manage more than one location? One relationship, one vendor, consistent spec and results across all your sites.',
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
        <p className="mt-8 text-sm text-ink/50">
          We do not take accent walls, single rooms, or touch-up work. If you have a full project, we are the right fit.
        </p>
      </div>
    </section>
  );
}
