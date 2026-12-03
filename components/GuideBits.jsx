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

export function GuideCover({ guide, className = '' }) {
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

export function PromiseBlock() {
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
