import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/SiteHeader';
import Footer from '../../../components/Footer';
import { BuyButton, GuideCover, PeekStrip, PromiseBlock, Walkthrough } from '../../../components/GuideBits';
import { guides, getGuide } from '../../../lib/guides';

const SITE_URL = 'https://www.alvarezpainters.com';

export function generateStaticParams() {
  return guides.filter((g) => g.status !== 'soon').map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }) {
  const g = getGuide(params.slug);
  if (!g) return {};
  const title = `${g.name}, ${g.edition} | Alvarez Painters`;
  return {
    title,
    description: g.pitch,
    alternates: { canonical: `${SITE_URL}/guides/${g.slug}` },
    openGraph: {
      title,
      description: g.pitch,
      type: 'website',
      url: `${SITE_URL}/guides/${g.slug}`,
      images: g.cover ? [{ url: `${SITE_URL}${g.cover}` }] : undefined
    }
  };
}

export default function GuidePage({ params }) {
  const g = getGuide(params.slug);
  if (!g || g.status === 'soon') notFound();

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${g.name} (${g.edition})`,
    description: g.pitch,
    image: g.cover ? `${SITE_URL}${g.cover}` : undefined,
    brand: { '@type': 'Brand', name: 'Alvarez Painters' },
    offers: {
      '@type': 'Offer',
      price: String(g.price),
      priceCurrency: 'USD',
      availability: g.status === 'live' ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
      url: `${SITE_URL}/guides/${g.slug}`
    }
  };

  return (
    <main className="bg-cream min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <SiteHeader />

      <section className="container-page pt-6 pb-14 grid lg:grid-cols-[1fr_380px] gap-12 items-start">
        <div>
          <Link href="/guides" className="text-xs uppercase tracking-[0.2em] text-ink/50 hover:text-ink">
            Hue Roads guides
          </Link>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-4 leading-tight">{g.name}</h1>
          <div className="text-sm text-ink/60 mt-2">{g.edition} · {g.language} · PDF</div>
          <p className="mt-6 text-lg text-ink/80 leading-relaxed max-w-xl">{g.pitch}</p>
          {g.coBrand ? (
            <p className="mt-4 max-w-xl border-l-4 border-sage bg-white px-4 py-3 text-sm text-ink/80 leading-relaxed">{g.coBrand}</p>
          ) : null}

          {g.forWho.length ? (
            <ul className="mt-6 space-y-2">
              {g.forWho.map((t) => (
                <li key={t} className="flex gap-3 text-ink/80">
                  <span aria-hidden className="text-sage-dark">→</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <BuyButton guide={g} />
            <span className="text-sm text-ink/50">Instant download · Walkthrough video included</span>
          </div>
        </div>
        <GuideCover guide={g} autoOpen className="py-8 lg:justify-end lg:pr-4" />
      </section>

      <PeekStrip guide={g} />
      <Walkthrough guide={g} />
      <PromiseBlock />

      <section className="container-page py-14 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-display text-3xl font-semibold">Picked your colors?</h2>
          <p className="mt-4 text-ink/75 leading-relaxed">
            The guide gets you to a short list. If you want it on the walls, we plan the job with you and put
            it in writing, with a finish date and a 2-year warranty.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <a href="/#estimate" className="btn-primary">Plan my paint job</a>
          <a href="/process" className="btn-ghost">How a job runs</a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
