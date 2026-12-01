import Link from 'next/link';
import Footer from '../../components/Footer';
import LeadForm from '../../components/LeadForm';

const SITE_URL = 'https://www.alvarezpainters.com';
const URL = `${SITE_URL}/move-in-painting`;

export const metadata = {
  title: 'Move-In Painting in Newport News & Chesapeake, VA | Alvarez Painters',
  description:
    'Just bought a home or moving to Newport News or Chesapeake? Plan your paint job before the furniture arrives. Interior painting for new homeowners and military families. Free estimates.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Paint Your New Home Before You Move In | Alvarez Painters',
    description:
      'Interior painting for new homeowners and military families moving to Newport News and Chesapeake, VA.',
    type: 'website',
    url: URL,
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 }]
  }
};

const steps = [
  {
    title: 'Send a few photos',
    text: 'Snap the rooms you want painted, or book a walkthrough. Listing photos work too if you have not closed yet.'
  },
  {
    title: 'Get a written estimate',
    text: 'Clear scope, colors, and finishes in writing. We help you decide what to paint now and what can wait.'
  },
  {
    title: 'We paint before the truck arrives',
    text: 'We schedule around your closing and move-in date so you walk into finished rooms.'
  }
];

const reasons = [
  'Empty rooms paint faster and cleaner. No moving furniture, no covering your things.',
  'You pick colors once, before the boxes, the kids, and the routine take over.',
  'One crew, one schedule, one walkthrough. You do not have to manage it from another state or another duty station.',
  'Deciding early keeps the scope tight, so you spend on the rooms that matter and skip the rest.'
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Move-in interior painting',
  serviceType: 'Interior painting',
  areaServed: ['Newport News, VA', 'Chesapeake, VA'],
  url: URL,
  provider: {
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${SITE_URL}/#business`,
    name: 'Alvarez Painters',
    telephone: '+1-757-719-6269',
    url: SITE_URL
  }
};

export default function MoveInPaintingPage() {
  return (
    <main className="bg-cream min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <header className="px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-display text-lg font-semibold">
          Alvarez <span className="text-brand">Painters</span>
        </Link>
        <a
          href="tel:+17577196269"
          className="text-brand hover:text-brand-dark font-medium text-sm"
        >
          (757) 719-6269
        </a>
      </header>

      <section className="container-page pt-8 pb-16 grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-sm uppercase tracking-wider text-sage font-medium">
            Newport News · Chesapeake
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight leading-tight mt-3">
            Paint your new home before you move in.
          </h1>
          <p className="mt-6 text-lg text-ink/70 leading-relaxed max-w-xl">
            Just bought a house, relocating to Virginia, or moving in on new
            orders? Plan the paint job early and move in to finished, clean
            walls instead of living around a project.
          </p>
          <ul className="mt-8 space-y-3 text-ink/80">
            {reasons.map((r) => (
              <li key={r} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-sage shrink-0" />
                <span className="leading-relaxed">{r}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ink/60">
            Licensed Virginia painting contractor · Owner-supervised crew ·
            English and Spanish
          </p>
        </div>

        <div id="estimate">
          <h2 className="font-display text-3xl font-semibold text-center lg:text-left">
            Plan your move-in paint job
          </h2>
          <p className="mt-2 text-ink/60 text-center lg:text-left">
            Tell us about the house. Jose follows up personally.
          </p>
          <div className="mt-6">
            <LeadForm defaultLane="residential" embedded source="move-in landing page" />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page">
          <h2 className="font-display text-3xl font-semibold">How it works</h2>
          <div className="mt-8 grid sm:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={s.title}>
                <div className="font-display text-sage text-2xl font-semibold">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-semibold text-lg mt-2">{s.title}</h3>
                <p className="text-ink/70 mt-2 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="font-display text-3xl font-semibold">Before and after</h2>
        <div className="mt-8 grid sm:grid-cols-2 gap-6">
          <figure>
            <img
              src="/work/before-living.jpg"
              alt="Living room before painting"
              className="rounded-2xl w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
            <figcaption className="text-sm text-ink/50 mt-2">Before</figcaption>
          </figure>
          <figure>
            <img
              src="/work/after-living.jpg"
              alt="Living room after interior painting"
              className="rounded-2xl w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
            <figcaption className="text-sm text-ink/50 mt-2">After</figcaption>
          </figure>
        </div>
      </section>

      <section className="container-page pb-20">
        <h2 className="font-display text-3xl font-semibold">Military families</h2>
        <p className="mt-4 text-ink/70 leading-relaxed max-w-3xl">
          Moving in on PCS orders often means a tight window between closing,
          the moving truck, and reporting in. Send photos from wherever you
          are, approve the estimate by email, and we coordinate access and
          scheduling so the house is ready when you arrive.
        </p>
        <a
          href="#estimate"
          className="inline-block mt-8 rounded-full bg-sage text-white font-medium px-8 py-3.5 hover:bg-sage-dark transition-colors"
        >
          Plan my move-in paint job
        </a>
      </section>

      <Footer />
    </main>
  );
}
