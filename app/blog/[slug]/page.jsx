import Link from 'next/link';
import SiteHeader from '../../../components/SiteHeader';
import { notFound } from 'next/navigation';
import Footer from '../../../components/Footer';
import { posts, getPost } from '../../../lib/posts';
import ArchBackdrop from '../../../components/ArchBackdrop';
import { postMeta } from '../../../lib/blogMeta';

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const SITE_URL = 'https://www.alvarezpainters.com';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = getPost(params.slug);
  if (!post) return {};
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: `${post.title} | Alvarez Painters`,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url,
      publishedTime: post.date
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description
    }
  };
}

function formatDate(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function Block({ block, n, first, accent }) {
  if (block.type === 'h2') {
    return (
      <h2 id={slugify(block.text)} className="scroll-mt-24 font-display text-2xl sm:text-3xl font-semibold mt-12 mb-4 flex items-baseline gap-3">
        <span className="font-pro text-sm font-bold tracking-widest" style={{ color: accent }}>{String(n).padStart(2, '0')}</span>
        <span>{block.text}</span>
      </h2>
    );
  }
  if (first) {
    return (
      <p className="my-5 text-lg text-ink/85 leading-relaxed first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.8] first-letter:text-ink">
        {block.text}
      </p>
    );
  }
  if (block.type === 'ul') {
    return (
      <ul className="space-y-3 my-6 text-ink/80 leading-relaxed bg-white border border-ink/10 p-6">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 flex-none rotate-45 bg-sage" aria-hidden /><span>{item}</span></li>
        ))}
      </ul>
    );
  }
  if (block.type === 'link') {
    return (
      <p className="my-8">
        <Link href={block.href} className="btn-primary">
          {block.text}
        </Link>
      </p>
    );
  }
  if (block.type === 'es') {
    return (
      <p className="mt-10 border-l-4 border-sage bg-sage-soft/60 p-6 text-ink/80 leading-relaxed"><span className="block text-[11px] uppercase tracking-[0.2em] font-semibold text-sage-dark mb-2">En español</span>
        {block.text}
      </p>
    );
  }
  return <p className="my-5 text-[17px] text-ink/80 leading-relaxed">{block.text}</p>;
}

export default function BlogPost({ params }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const m = postMeta(post.slug);
  const toc = post.content.filter((b) => b.type === 'h2').map((b) => b.text);
  const related = posts.filter((p) => p.slug !== post.slug).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
  let h2n = 0;
  let firstDone = false;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: url,
    inLanguage: 'en-US',
    author: {
      '@type': 'Person',
      name: 'Jose Melendez Alvarez',
      jobTitle: 'Owner, Alvarez Painters'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Alvarez Painters',
      url: SITE_URL,
      telephone: '+1-757-719-6269'
    }
  };

  return (
    <main className="bg-cream min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <SiteHeader />

      <header className="relative overflow-hidden bg-ink text-cream">
        <ArchBackdrop tone="dark" />
        <div className="relative container-page pt-12 pb-28 sm:pb-36 max-w-4xl">
          <Link href="/blog" className="text-xs uppercase tracking-[0.25em] text-cream/60 hover:text-cream">← Advice from the field</Link>
          <div className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-accent-mustard">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: m.accent }} />
            {m.topic}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-3 leading-[1.08]">{post.title}</h1>
          <div className="mt-6 text-sm text-cream/60">
            {formatDate(post.date)} · {post.readingTime} · Jose Melendez Alvarez
          </div>
        </div>
      </header>

      <div className="container-page max-w-5xl -mt-20 sm:-mt-28 relative">
        <img src={m.img} alt="" className="w-full aspect-[16/8] object-cover shadow-2xl shadow-ink/20" />
        <div className="h-1.5" style={{ background: m.accent }} />
      </div>

      <div className="container-page max-w-5xl pt-12 pb-16 grid lg:grid-cols-[1fr_240px] gap-12">
        <article className="min-w-0 max-w-2xl">
          {post.content.map((block, i) => {
            if (block.type === 'h2') h2n += 1;
            const isFirst = block.type === 'p' && !firstDone && (firstDone = true);
            return <Block key={i} block={block} n={h2n} first={isFirst} accent={m.accent} />;
          })}

          <div className="relative overflow-hidden mt-14 bg-ink text-cream p-8">
            <ArchBackdrop tone="dark" />
            <div className="relative">
              <div className="font-display text-2xl font-semibold">Planning a repaint? Settle the color first.</div>
              <p className="text-cream/70 mt-2 text-sm leading-relaxed">
                We handle full commercial and residential projects across Hampton Roads. Free estimate within 24 hours.
                English and Spanish.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/#estimate" className="btn-primary">Get my free estimate</Link>
                <a href="tel:+17577196269" className="btn-secondary !text-cream !border-cream/30 hover:!bg-cream/10">(757) 719-6269</a>
              </div>
            </div>
          </div>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28">
            {toc.length ? (
              <>
                <div className="text-[11px] uppercase tracking-[0.2em] font-semibold text-ink/50">In this article</div>
                <ol className="mt-4 space-y-3 border-l-2 border-ink/10">
                  {toc.map((t, i) => (
                    <li key={t}>
                      <a href={`#${slugify(t)}`} className="block -ml-0.5 border-l-2 border-transparent hover:border-sage pl-4 text-sm text-ink/70 hover:text-ink leading-snug">
                        <span className="font-semibold mr-1.5" style={{ color: m.accent }}>{String(i + 1).padStart(2, '0')}</span>{t}
                      </a>
                    </li>
                  ))}
                </ol>
              </>
            ) : null}
            <div className="mt-8 bg-white border border-ink/10 p-5">
              <div className="font-display text-lg font-semibold leading-tight">Hue Roads color guides</div>
              <p className="text-xs text-ink/60 mt-2 leading-relaxed">The colors worth living with in Hampton Roads homes.</p>
              <Link href="/guides" className="mt-3 inline-block text-sm font-semibold text-brand">See the guides →</Link>
            </div>
          </div>
        </aside>
      </div>

      <section className="bg-white border-t border-ink/10">
        <div className="container-page max-w-5xl py-14">
          <div className="flex items-end justify-between border-b-2 border-ink pb-3">
            <h2 className="font-display text-2xl font-semibold">Keep reading</h2>
            <Link href="/blog" className="text-sm font-semibold text-brand">All articles →</Link>
          </div>
          <div className="mt-8 grid sm:grid-cols-3 gap-6">
            {related.map((r) => {
              const rm = postMeta(r.slug);
              return (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="group">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={rm.img} alt="" className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.04] transition duration-500" loading="lazy" />
                  </div>
                  <div className="h-1" style={{ background: rm.accent }} />
                  <div className="mt-3 text-[11px] uppercase tracking-[0.2em] text-ink/50 font-semibold">{rm.topic}</div>
                  <div className="font-display text-lg font-semibold mt-1 leading-snug group-hover:text-brand">{r.title}</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
