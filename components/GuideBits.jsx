import GuideBook from './GuideBook';
import { promise, promiseLines } from '../lib/guides';

export function BuyButton({ guide, className = 'btn-primary' }) {
  if (guide.status === 'live' && guide.stripeLink) {
    return (
      <a href={guide.stripeLink} className={className} data-event="guide_checkout" data-guide={guide.slug}>
        Get it for ${guide.price}
      </a>
    );
  }
  return (
    <span className={`${className} opacity-60 cursor-not-allowed`} aria-disabled="true">
      Available soon · ${guide.price}
    </span>
  );
}

// A few cropped page tops shown like photos of a sheet on a desk.
export function PeekStrip({ guide }) {
  if (!guide.peeks || !guide.peeks.length) return null;
  return (
    <section className="container-page py-14">
      <div className="text-xs uppercase tracking-[0.22em] text-ink/50 font-semibold">A peek inside</div>
      <div className="mt-5 grid sm:grid-cols-3 gap-5">
        {guide.peeks.map((p, i) => (
          <figure key={p.src} className="select-none">
            <div className="sheet-shot aspect-[4/3] rounded-lg">
              <img src={p.src} alt={`${guide.name}: ${p.label}`} draggable={false} style={{ transform: `rotate(${[-5, 3, -2][i % 3]}deg)` }} />
            </div>
            <figcaption className="mt-3 font-pro uppercase tracking-wide font-bold text-ink">{p.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function GuideCover({ guide, className = '', size = 'md', autoOpen = false }) {
  if (guide.cover && guide.insidePage) {
    return (
      <GuideBook cover={guide.cover} inside={guide.insidePage} alt={`${guide.name}, ${guide.edition}`} className={className} size={size} autoOpen={autoOpen} />
    );
  }
  if (guide.cover) {
    return (
      <img
        src={guide.cover}
        alt={`${guide.name}, ${guide.edition}`}
        className={`w-full shadow-xl shadow-ink/20 ${className}`}
        loading="lazy"
      />
    );
  }
  return (
    <div className={`w-full aspect-[4/5] bg-ink text-cream flex flex-col justify-end p-6 shadow-xl shadow-ink/20 ${className}`}>
      <div className="text-[10px] uppercase tracking-[0.3em] text-cream/50">Hue Roads</div>
      <div className="font-display text-3xl font-semibold mt-2 leading-tight">{guide.name}</div>
      <div className="text-xs text-sage-light mt-2">{guide.edition}</div>
    </div>
  );
}

// Video + page map. The map is the core of the walkthrough: each chapter
// says which pages to open for which question.
export function Walkthrough({ guide }) {
  const hasMap = guide.pageMap && guide.pageMap.length > 0;
  return (
    <section className="bg-white py-14">
      <div className="container-page grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <span className="pill">Start here</span>
          <h2 className="font-display text-3xl font-semibold mt-4">Where to look, page by page</h2>
          <p className="mt-3 text-ink/70 leading-relaxed">
            Jose walks you through the guide in a few minutes and tells you which pages answer which question.
            Watch it once, then jump straight to what you need.
          </p>
          {guide.videoUrl ? (
            <video
              src={guide.videoUrl}
              className="mt-6 w-full rounded-2xl shadow-lg bg-ink"
              controls
              playsInline
              preload="metadata"
            />
          ) : (
            <div className="mt-6 w-full aspect-video rounded-2xl bg-ink/90 text-cream/70 flex items-center justify-center text-sm">
              Walkthrough video included with your guide
            </div>
          )}
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold">
            {hasMap ? 'The page map' : "What's inside"}
          </h3>
          {hasMap ? (
            <ol className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
              {guide.pageMap.map((c) => (
                <li key={c.pages} className="py-4 grid grid-cols-[90px_1fr] gap-4">
                  <div className="font-display text-lg font-semibold text-brand">p. {c.pages}</div>
                  <div>
                    <div className="font-semibold">{c.title}</div>
                    {c.answers ? <div className="text-sm text-ink/60 mt-1">{c.answers}</div> : null}
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <ul className="mt-5 space-y-3">
              {guide.inside.map((t) => (
                <li key={t} className="border-l-2 border-sage pl-4 text-ink/80">{t}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export function PromiseBlock({ photo }) {
  if (photo) {
    return (
      <section className="relative overflow-hidden text-white">
        <img src={photo} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="relative container-page py-20 sm:py-28">
          <div className="font-pro uppercase tracking-[0.2em] text-sage-light font-bold">Our word on every guide</div>
          <h2 className="font-pro uppercase text-5xl sm:text-7xl font-extrabold leading-[0.95] mt-3 tracking-tight max-w-3xl">{promise.name}</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {promiseLines().map((p, i) => (
              <div key={p.title} className="rounded-2xl p-6 bg-white/10 backdrop-blur-md border border-white/20">
                <div className="font-pro text-4xl font-extrabold text-sage-light leading-none">{String(i + 1).padStart(2, '0')}</div>
                <div className="font-pro uppercase text-2xl font-bold mt-3 leading-tight">{p.title}</div>
                <p className="text-white/80 mt-2 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/60">Photo: commercial exterior repaint by Alvarez Painters.</p>
        </div>
      </section>
    );
  }
  return (
    <section className="bg-sage-soft py-14">
      <div className="container-page">
        <h2 className="font-display text-3xl font-semibold">{promise.name}</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {promiseLines().map((p) => (
            <div key={p.title} className="bg-white rounded-2xl p-5 border border-ink/10">
              <div className="font-semibold">{p.title}</div>
              <p className="text-sm text-ink/70 mt-2 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
