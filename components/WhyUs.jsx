const pillars = [
  {
    headline: 'Spec-level product expertise.',
    body:
      'We know which product belongs in which environment before we ever pick up a brush. Medical-grade antimicrobial for clinical spaces. Commercial-grade coatings for high-traffic doors. Competitors rely on others for this. We come with the full package.'
  },
  {
    headline: 'Coordinated professional crew.',
    body:
      'A crew scaled to each job, owner-supervised from scope to final walkthrough. Multiple painters on big jobs so timelines hold and you are not waiting on one person.'
  },
  {
    headline: 'Owner-operated. Jose answers.',
    body:
      'When you contact Alvarez Painters, you are talking to Jose. Not a call center, not a franchise rep. He answers personally and stays on the job through completion.'
  },
  {
    headline: '2-year warranty. On-time guarantee.',
    body:
      'No-peel, no-blister guarantee on every job. And if we do not finish when we said, you get an account credit. We put it in writing because we mean it.'
  }
];

export default function WhyUs() {
  return (
    <section id="why" className="py-20 sm:py-28 bg-ink text-cream">
      <div className="container-page">
        <span className="pill bg-cream/10 text-cream">Why us</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-4 max-w-3xl">
          Four things that separate us from every other painter in Hampton Roads.
        </h2>
        <div className="grid md:grid-cols-2 gap-8 mt-12">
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
