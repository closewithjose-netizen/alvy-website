const pillars = [
  {
    headline: 'Spec-level product expertise.',
    body:
      'Jose knows what product belongs where and why. Medical office gets antimicrobial. High-traffic door gets commercial-grade coating. We spec correctly before we ever pick up a brush — not after the quote.'
  },
  {
    headline: 'Coordinated professional crew.',
    body:
      'Owner-supervised from scope to final walkthrough. Multiple painters on big jobs so timelines hold. You are never waiting on one person to show up and figure it out.'
  },
  {
    headline: 'Owner-operated. Jose answers.',
    body:
      'When you contact Alvarez Painters, you get Jose — not a call center, not a franchise rep. He runs the estimate, runs the crew, and walks the job at the end. That is the whole model.'
  },
  {
    headline: '3-year warranty, no asterisks.',
    body:
      'No-peel, no-blister guarantee on every job. If it fails, we fix it. That is what backing your work actually means.'
  },
  {
    headline: 'On-time guarantee.',
    body:
      'We finish when we said we would, or you get an account credit. Estimate in 24 hours. Start dates honored. Finish dates honored.'
  },
  {
    headline: 'Latino-owned. Bilingual. LGBTQ+ friendly.',
    body:
      'Jose Melendez Alvarez, Newport News. Bilingual English and Spanish — owner and crew. Every client treated with the same professionalism and respect, full stop.'
  }
];

export default function WhyUs() {
  return (
    <section id="why" className="py-20 sm:py-28 bg-ink text-cream">
      <div className="container-page">
        <span className="pill bg-cream/10 text-cream">Why us</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-4 max-w-3xl">
          Six reasons clients stop looking after the first job.
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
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
