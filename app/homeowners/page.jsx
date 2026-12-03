import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import LeadForm from '../../components/LeadForm';
import ArchBackdrop from '../../components/ArchBackdrop';
import { BuyButton, GuideCover } from '../../components/GuideBits';
import { getGuide } from '../../lib/guides';

const SITE_URL = 'https://www.alvarezpainters.com';

export const metadata = {
  title: 'For Homeowners: Plan Your Paint Job Before You Hire | Alvarez Painters',
  description:
    'Choose your colors early, plan the job, and know what you are paying for. Hue Roads color reports, the Hue Roads color guide, and painting plans for move-ins and home sales in Hampton Roads.',
  alternates: { canonical: `${SITE_URL}/homeowners` }
};

const paths = [
  {
    title: 'Just bought the house',
    body: 'Paint before the furniture arrives. Empty rooms go faster and cleaner.',
    href: '/move-in-painting',
    cta: 'Move-in painting'
  },
  {
    title: 'Getting ready to sell',
    body: 'Repaint what buyers notice, skip what they do not. 1-year buyer warranty on request.',
    href: '/blog/what-to-paint-before-selling-your-home',
    cta: 'What to paint before selling'
  },
  {
    title: 'Still picking colors',
    body: 'Start with the colors worth living with in Hampton Roads light.',
    href: '/colors',
    cta: 'Hue Roads color reports'
  }
];

export default function HomeownersPage() {
  const guide = getGuide('hue-roads-designer');
  return (
    <main className="bg-cream min-h-screen">
      <SiteHeader />

      <section className="relative overflow-hidden border-b border-ink/5">
        <ArchBackdrop />
        <div className="relative container-page pt-10 pb-16">
        <span className="pill">For homeowners</span>
        <h1 className="font-display text-4xl sm:text-6xl font-semibold mt-4 max-w-3xl leading-tight">
          Plan the paint job before you hire anyone.
        </h1>
        <p className="mt-5 text-ink leading-relaxed max-w-2xl text-lg">
          The expensive mistakes happen before the first coat: the wrong color, the wrong product, no plan.
          Start here and decide early.
        </p>
        </div>
      </section>

      <section className="container-page pt-10 pb-16 grid md:grid-cols-3 gap-5">
        {paths.map((p, i) => (
          <Link key={p.href} href={p.href} className="group rounded-3xl bg-white border border-ink/10 p-7 hover:shadow-xl transition">
            <div className="font-pro text-5xl font-extrabold text-sage leading-none">{String(i + 1).padStart(2, '0')}</div>
            <h2 className="font-display text-2xl font-semibold mt-4">{p.title}</h2>
            <p className="mt-2 text-ink">{p.body}</p>
            <div className="mt-5 text-brand font-medium group-hover:text-brand-dark">{p.cta} →</div>
          </Link>
        ))}
      </section>

      {guide ? (
        <section className="bg-white py-16">
          <div className="container-page grid lg:grid-cols-[1fr_360px] gap-12 items-center">
            <div>
              <div className="font-pro uppercase tracking-[0.2em] text-sage-dark font-bold">Hue Roads · Color guide</div>
              <h2 className="font-display text-4xl font-semibold mt-3">{guide.name}</h2>
              <p className="mt-4 text-ink leading-relaxed max-w-xl">{guide.pitch}</p>
              <ul className="mt-5 space-y-2">
                {guide.inside.slice(0, 4).map((t) => (
                  <li key={t} className="border-l-2 border-sage pl-4 text-ink">{t}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BuyButton guide={guide} />
                <Link href={`/guides/${guide.slug}`} className="text-brand font-medium">What's inside →</Link>
              </div>
            </div>
            <GuideCover guide={guide} className="max-w-xs mx-auto" />
          </div>
        </section>
      ) : null}

      <section id="estimate" className="bg-sage-soft py-16">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-display text-4xl font-semibold">Ready to plan yours?</h2>
            <p className="mt-4 text-ink leading-relaxed">
              Tell us about the house. Written estimate within 24 hours, a 2-year warranty in writing, and
              Jose answers in English or Spanish.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/process" className="btn-ghost">How a job runs</Link>
              <Link href="/warranty" className="btn-ghost">Warranty terms</Link>
            </div>
          </div>
          <LeadForm defaultLane="residential" source="homeowners-page" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
