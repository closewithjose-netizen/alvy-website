const pillars = [
  {
    headline: 'Spec-level product expertise.',
    body:
      'Jose knows what product belongs where and why. Medical offices get antimicrobial paint. High-traffic doors get commercial-grade coatings. We spec correctly before we ever pick up a brush — competitors rely on others for that knowledge.'
  },
  {
    headline: 'Owner on every job.',
    body:
      'When you contact Alvarez Painters, you are talking to Jose — not a call center, not a franchise rep. He supervises every project from scope to final walkthrough, and the crew is coordinated to match the job size so timelines hold.'
  },
  {
    headline: 'Guaranteed on time. Guaranteed two years.',
    body:
      'We finish when we said, or you get an account credit. Every job is backed by a 2-year no-peel, no-blister warranty. 5.0 on Google, 20+ reviews. Those are not accidents.'
  }
];

export default function WhyUs() {
  return (
    <section id="why" className="py-20 sm:py-28 bg-ink text-cream">
      <div className="container-page">
        <span className="pill bg-cream/10 text-cream">Why us</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-4 max-w-3xl">
          Three reasons clients don't go looking for another painter.
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {pillars.map((p, i) => (
            <div key={i}>
              <div className="font-display text-5xl text-brand mb-3">
                0{i + 1}
              </div>
              <h3 className="font-display text-xl font-semibold leading-snug">
                {p.headline}
              </h3>
              <p className="text-cream/70 mt-2 text-sm leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
