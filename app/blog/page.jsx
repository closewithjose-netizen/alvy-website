import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import ArchBackdrop from '../../components/ArchBackdrop';
import { posts } from '../../lib/posts';
import { postMeta } from '../../lib/blogMeta';

const SITE_URL = 'https://www.alvarezpainters.com';

export const metadata = {
  title: 'Painting Advice from the Field | Alvarez Painters Blog',
  description:
    'Straight answers on paint colors, staining, and full repaints from Alvarez Painters — a commercial and residential painting company serving Newport News, Hampton, Norfolk, and Hampton Roads, VA.',
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: 'Painting Advice from the Field | Alvarez Painters',
    description: 'Paint colors, staining, and full repaints. Real advice from real jobs in Hampton Roads, VA.',
    type: 'website',
    url: `${SITE_URL}/blog`
  }
};

function formatDate(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function Tag({ children, accent }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-ink/70">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
      {children}
    </span>
  );
}

export default function BlogIndex() {
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
  const [lead, ...rest] = sorted;
  const lm = postMeta(lead.slug);
  const topics = [...new Set(sorted.map((p) => postMeta(p.slug).topic))];

  return (
    <main className="bg-cream min-h-screen">
      <SiteHeader />

      <section className="relative overflow-hidden bg-ink text-cream">
        <ArchBackdrop tone="dark" />
        <div className="relative container-page pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="text-[11px] uppercase tracking-[0.3em] text-accent-mustard font-semibold">Field notes · Alvarez Painters</div>
          <h1 className="font-display text-5xl sm:text-7xl font-semibold mt-4 max-w-3xl leading-[1.02]">
            Advice from the field.
          </h1>
          <p className="text-cream/70 mt-5 max-w-xl text-lg leading-relaxed">
            What we tell clients on real walkthroughs in Hampton Roads, written down.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="rounded-full bg-cream text-ink text-xs font-semibold px-3.5 py-1.5">{sorted.length} articles</span>
            {topics.map((t) => (
              <span key={t} className="rounded-full border border-cream/25 text-cream/80 text-xs px-3.5 py-1.5">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page -mt-10 sm:-mt-14 relative">
        <Link href={`/blog/${lead.slug}`} className="group grid lg:grid-cols-[1.25fr_1fr] bg-white shadow-2xl shadow-ink/15 overflow-hidden">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden">
            <img src={lm.img} alt="" className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.03] transition duration-500" />
            <span className="absolute top-4 left-4 bg-accent-mustard text-ink text-[11px] uppercase tracking-[0.2em] font-bold px-3 py-1.5">Latest</span>
          </div>
          <div className="relative p-8 sm:p-10 flex flex-col">
            <div className="absolute left-0 top-0 h-full w-1.5" style={{ background: lm.accent }} />
            <Tag accent={lm.accent}>{lm.topic}</Tag>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-4 leading-tight group-hover:text-brand transition-colors">{lead.title}</h2>
            <p className="text-ink/65 mt-4 leading-relaxed">{lead.description}</p>
            <div className="mt-auto pt-6 flex items-center justify-between text-sm">
              <span className="text-ink/45">{formatDate(lead.date)} · {lead.readingTime}</span>
              <span className="font-semibold text-brand">Read →</span>
            </div>
          </div>
        </Link>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="flex items-end justify-between border-b-2 border-ink pb-3">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">More from the field</h2>
          <span className="text-xs uppercase tracking-[0.2em] text-ink/45">Newest first</span>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => {
            const m = postMeta(post.slug);
            return (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                  <img src={m.img} alt="" className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.04] transition duration-500" loading="lazy" />
                  <span className="absolute bottom-0 left-0 font-display text-5xl text-white/90 leading-none px-3 pb-2 drop-shadow">{String(i + 2).padStart(2, '0')}</span>
                </div>
                <div className="h-1.5" style={{ background: m.accent }} />
                <div className="pt-4">
                  <Tag accent={m.accent}>{m.topic}</Tag>
                  <h3 className="font-display text-xl font-semibold mt-3 leading-snug group-hover:text-brand transition-colors">{post.title}</h3>
                  <p className="text-sm text-ink/60 mt-2 leading-relaxed line-clamp-3">{post.description}</p>
                  <div className="mt-3 text-xs text-ink/45">{formatDate(post.date)} · {post.readingTime}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-sage text-white">
        <ArchBackdrop tone="dark" />
        <div className="relative container-page py-14 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">Have a question we didn't cover?</h2>
            <p className="mt-2 text-white/80">Text us a photo of the wall. We answer in English or Spanish.</p>
          </div>
          <a href="tel:+17577196269" className="inline-flex items-center justify-center rounded-full bg-white text-ink font-semibold px-6 py-3 hover:bg-cream">
            Call or text (757) 719-6269
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
