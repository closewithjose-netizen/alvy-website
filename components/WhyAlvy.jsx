// "Why us" in four short points, styled like the Hue Roads spec sheets:
// a color chip on top, a big colored number, no gray text.
const pillars = [
  {
    color: '#24518F',
    soft: '#E6ECF5',
    title: 'Owner-operated',
    body: 'You talk to Jose. He scopes the job and supervises it.'
  },
  {
    color: '#567A5C',
    soft: '#E7EEE4',
    title: 'The right product, first',
    body: 'Color, sheen and product decided before we buy a gallon.'
  },
  {
    color: '#C98A1E',
    soft: '#FBF1DC',
    title: '2-year warranty',
    body: 'Terms in writing. Plus an on-time guarantee.'
  },
  {
    color: '#1F8A8A',
    soft: '#E0F2F1',
    title: 'Bilingual',
    body: 'English and Spanish, on the phone and on the job.'
  }
];

export default function WhyAlvy() {
  return (
    <section id="why" className="py-20 sm:py-24 bg-white border-t border-ink/5">
      <div className="container-page">
        <span className="pill">Why us</span>
        <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-4 max-w-3xl leading-tight text-ink">
          Why we're different.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="rounded-2xl overflow-hidden border"
              style={{ borderColor: p.soft, background: p.soft }}
            >
              <div className="h-3" style={{ background: p.color }} aria-hidden />
              <div className="p-6">
                <div
                  className="font-display text-5xl font-extrabold leading-none"
                  style={{ color: p.color }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display text-xl font-semibold mt-4 text-ink">{p.title}</h3>
                <p className="mt-2 text-sm text-ink leading-relaxed">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
          <a href="/process" className="text-brand hover:text-brand-dark">How a job runs →</a>
          <a href="/warranty" className="text-brand hover:text-brand-dark">Warranty terms →</a>
        </div>
      </div>
    </section>
  );
}
