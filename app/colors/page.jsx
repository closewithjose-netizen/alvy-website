import Link from 'next/link';
import Footer from '../../components/Footer';
import { colors } from '../../lib/colors';

const SITE_URL = 'https://www.alvarezpainters.com';

export const metadata = {
  title: 'Hue Roads: The Hampton Roads Color Report | Alvarez Painters',
  description:
    'Hue Roads is the Hampton Roads color report from Alvarez Painters: the colors worth living with, how they feel, where to use them, and how to choose early.',
  alternates: { canonical: `${SITE_URL}/colors` }
};

export default function ColorsIndex() {
  const sorted = [...colors].sort((a, b) => b.lrv - a.lrv);
  return (
    <main className="bg-cream min-h-screen">
      <header className="px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-display text-lg font-semibold">
          Alvarez <span className="text-brand">Painters</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-ink/60">
          <Link href="/blog" className="hover:text-ink">Blog</Link>
          <a href="tel:+17577196269" className="text-brand hover:text-brand-dark font-medium">(757) 719-6269</a>
        </nav>
      </header>
      <section className="bg-white border-y border-ink/10">
        <div className="container-page py-12">
          <div className="text-xs uppercase tracking-[0.25em] text-ink/50">The Hampton Roads Color Report</div>
          <h1 className="font-display text-5xl font-semibold mt-3">Hue Roads</h1>
          <p className="mt-4 text-ink/70 max-w-2xl leading-relaxed">
            The colors worth living with in Hampton Roads homes, what they feel like, and how to choose
            one early so the job is done right the first time. By Alvarez Painters.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-wider">
            <span className="px-3 py-1.5 bg-cream border border-ink/10">{colors.length} colors</span>
            <span className="px-3 py-1.5 bg-cream border border-ink/10">Sherwin-Williams · Benjamin Moore · Behr</span>
            <span className="px-3 py-1.5 bg-cream border border-ink/10">Shown on real job photos</span>
          </div>
          <div className="mt-6 flex h-3 max-w-2xl overflow-hidden">
            {sorted.map((c) => <div key={c.slug} className="flex-1" style={{ background: c.hex }} />)}
          </div>
        </div>
      </section>
      <section className="container-page py-12">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-semibold">The catalog</h2>
          <span className="text-xs text-ink/50">Light to dark</span>
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.map((c, i) => (
            <Link key={c.slug} href={`/colors/${c.slug}`} className="group bg-white border border-ink/10 hover:shadow-xl transition flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={c.jobPhoto || c.room} alt={`${c.name} ${c.code} on an Alvarez Painters job photo`} className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition" loading="lazy" />
              </div>
              <div className="h-2" style={{ background: c.hex }} />
              <div className="p-4 flex gap-4 items-start">
                <div className="font-display text-2xl text-ink/25 leading-none">{String(i + 1).padStart(2, '0')}</div>
                <div className="flex-1">
                  <div className="font-display text-xl font-semibold leading-tight">{c.name}</div>
                  <div className="text-xs text-ink/60 mt-1">{c.code} · {c.brand}</div>
                  <div className="mt-3 flex items-center gap-2 text-[11px] uppercase tracking-wider text-ink/50">
                    <span>{c.tag}</span><span>·</span><span>LRV {c.lrv}</span>
                  </div>
                </div>
                <div className="w-10 h-10 border border-ink/10" style={{ background: c.hex }} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
