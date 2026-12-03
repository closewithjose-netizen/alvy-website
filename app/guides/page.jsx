import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import { BuyButton, GuideCover, PromiseBlock } from '../../components/GuideBits';
import { guides } from '../../lib/guides';

const SITE_URL = 'https://www.alvarezpainters.com';

export const metadata = {
  title: 'Hue Roads Color Guides (PDF) | Alvarez Painters',
  description:
    'Downloadable Hue Roads color guides from Alvarez Painters: real colors from Hampton Roads jobs, how they feel, where to use them, with a walkthrough video. Editions for homeowners, realtors and painters.',
  alternates: { canonical: `${SITE_URL}/guides` }
};

export default function GuidesIndex() {
  return (
    <main className="bg-cream min-h-screen">
      <SiteHeader />

      <section className="container-page pt-8 pb-12">
        <span className="pill">Hue Roads guides</span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-4 max-w-3xl leading-tight">
          Choose the color before you call anyone.
        </h1>
        <p className="mt-5 text-ink/75 leading-relaxed max-w-2xl">
          The decisions that cost money on a paint job get made before the first coat. These guides give you
          the first narrow-down from a painter who has spent 11 years on Hampton Roads walls. Each one comes
          with a short video that tells you exactly which pages to open.
        </p>
      </section>

      <section className="container-page pb-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {guides.map((g) => {
          const card = (
            <>
              <GuideCover guide={g} size="sm" className="py-6" />
              <div className="mt-4 text-xs uppercase tracking-wider text-ink/50">{g.edition}</div>
              <div className="font-display text-2xl font-semibold mt-1">{g.name}</div>
              <div className="text-sm text-ink/60 mt-1">For {g.audience.toLowerCase()}</div>
              <p className="text-sm text-ink/75 mt-3 leading-relaxed">{g.pitch}</p>
            </>
          );
          return (
            <article key={g.slug} className="flex flex-col">
              {g.status === 'soon' ? (
                <div className="opacity-70">{card}</div>
              ) : (
                <Link href={`/guides/${g.slug}`} className="group">{card}</Link>
              )}
              <div className="mt-5 flex flex-wrap gap-3 items-center">
                {g.status === 'soon' ? (
                  <span className="text-xs uppercase tracking-wider text-ink/50">Coming next</span>
                ) : (
                  <>
                    <BuyButton guide={g} />
                    <Link href={`/guides/${g.slug}`} className="text-sm text-brand font-medium">What's inside</Link>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </section>

      <PromiseBlock />
      <Footer />
    </main>
  );
}
