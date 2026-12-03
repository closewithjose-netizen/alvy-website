import SiteHeader from '../../components/SiteHeader';
import Credentials from '../../components/Credentials';
import Footer from '../../components/Footer';
import LeadForm from '../../components/LeadForm';
import { processName, processSteps, onTimeGuarantee } from '../../lib/trust';

const SITE_URL = 'https://www.alvarezpainters.com';

export const metadata = {
  title: `${processName}: How a Paint Job Runs | Alvarez Painters`,
  description:
    'How Alvarez Painters runs a paint job in Hampton Roads: a 15-minute plan call, color and product decided before anything is bought, a written scope with a finish date, owner supervision, daily updates and a 3-year warranty.',
  alternates: { canonical: `${SITE_URL}/process` }
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: processName,
  description: 'How Alvarez Painters plans and runs a commercial or residential paint job.',
  step: processSteps.map((s, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: s.title,
    text: s.body
  }))
};

export default function ProcessPage() {
  return (
    <main className="bg-cream min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <SiteHeader />

      <section className="container-page pt-8 pb-14">
        <span className="pill">How we work</span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-4 max-w-3xl leading-tight">
          {processName}
        </h1>
        <p className="mt-5 text-ink/75 leading-relaxed max-w-2xl">
          Most paint jobs go wrong before the first coat: the wrong color, the wrong product, a scope nobody
          wrote down. We make those decisions with you first, in writing, so the job itself is the easy part.
        </p>
      </section>

      <section className="bg-white py-14">
        <ol className="container-page grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-ink/10 p-6 bg-cream">
              <div className="font-display text-4xl text-brand/40 font-semibold">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h2 className="font-display text-xl font-semibold mt-2">{s.title}</h2>
              <div className="text-xs uppercase tracking-wider text-sage-dark mt-1">{s.time}</div>
              <p className="mt-3 text-sm text-ink/75 leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page py-14 grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="font-display text-3xl font-semibold">On-time guarantee</h2>
          <p className="mt-4 text-ink/75 leading-relaxed">{onTimeGuarantee.body}</p>
          <p className="mt-3 text-sm text-ink/60 leading-relaxed">{onTimeGuarantee.excludes}</p>
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">3-year warranty</h2>
          <p className="mt-4 text-ink/75 leading-relaxed">
            Peeling, blistering or flaking from our prep or application gets fixed at no cost for three years.
            The full terms are public, so you know exactly what is covered before you sign.
          </p>
          <a href="/warranty" className="btn-ghost mt-5">Read the warranty terms</a>
        </div>
      </section>

      <Credentials />

      <section id="estimate" className="container-page py-14 grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="font-display text-3xl font-semibold">Start with the plan call</h2>
          <p className="mt-4 text-ink/75 leading-relaxed">
            Fill out the form or call. Jose answers, in English or Spanish. Written estimate within 24 hours.
          </p>
          <a href="tel:+17577196269" className="btn-primary mt-6">(757) 719-6269</a>
        </div>
        <LeadForm />
      </section>

      <Footer />
    </main>
  );
}
