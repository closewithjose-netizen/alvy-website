import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import { guides, LAUNCH_ENDS } from '../../lib/guides';

const SITE_URL = 'https://www.alvarezpainters.com';

export const metadata = {
  title: 'Hue Roads Color Guides | Downloadable Paint Color Guides | Alvarez Painters',
  description:
    'Downloadable color guides from Alvarez Painters in Hampton Roads: the 2027 Color Guide, the Townhome & Rental Color Guide, and Hue Roads Pro for painters.',
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: {
    title: 'Hue Roads Color Guides by Alvarez Painters',
    description: 'Choose paint colors before you buy a gallon. Guides for homeowners, townhomes and painters.',
    url: `${SITE_URL}/guides`,
    images: [{ url: `${SITE_URL}/guides/img/designer-cover.jpg` }]
  }
};

function BuyButton({ g }) {
  if (!g.stripeUrl) {
    return (
      <span className="inline-flex items-center justify-center rounded-full bg-ink/10 text-ink/50 font-medium px-6 py-3 cursor-not-allowed">
        Coming soon
      </span>
    );
  }
  return (
    <a
      href={g.stripeUrl}
      className="inline-flex items-center justify-center rounded-full bg-sage hover:bg-sage-dark text-white font-medium px-6 py-3 transition-colors"
    >
      Get the guide · ${g.price}
    </a>
  );
}

export default function GuidesPage() {
  return (
    <main className="bg-cream min-h-screen">
      <SiteHeader ctaHref="#guides" ctaLabel="See the guides" />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-10">
        <div className="text-xs uppercase tracking-[0.25em] text-ink/50">Hue Roads · Color guides</div>
        <h1 className="font-display text-4xl sm:text-6xl font-semibold mt-3 leading-[1.05] max-w-3xl">
          Stop scrolling for paint colors. Start with a painter&apos;s short list.
        </h1>
        <p className="mt-5 text-lg text-ink/70 max-w-2xl leading-relaxed">
          We paint homes across Hampton Roads and see which colors work on real walls. These guides put that short
          list in one place: the colors, what to pair them with, and where each one belongs. Instant PDF download.
        </p>
      </section>

      <section id="guides" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 space-y-16">
        {guides.map((g) => (
          <article key={g.slug} id={g.slug} className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-start">
            <div>
              <img
                src={g.cover}
                alt={`${g.name} cover`}
                className="w-full max-w-md mx-auto shadow-2xl shadow-ink/20 border border-ink/10"
                loading="lazy"
              />
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-sage font-semibold">{g.edition}</div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">{g.name}</h2>
              <p className="mt-2 text-sm text-ink/55">
                For {g.audience} · {g.pages} pages · PDF
              </p>
              <p className="mt-4 text-lg text-ink/75 leading-relaxed">{g.pitch}</p>
              <ul className="mt-5 space-y-2">
                {g.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-ink/80">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sage flex-none" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <BuyButton g={g} />
                {g.regular && g.regular > g.price ? (
                  <span className="text-sm text-ink/60">
                    Launch price until {LAUNCH_ENDS}. Regular ${g.regular}.
                  </span>
                ) : (
                  <span className="text-sm text-ink/60">Instant download after checkout.</span>
                )}
              </div>
              <div className="mt-8">
                <div className="text-xs uppercase tracking-[0.22em] text-ink/50 font-semibold">A peek inside</div>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {g.previews.map((p) => (
                    <figure key={p.src} className="select-none">
                      <div className="relative overflow-hidden border border-ink/10 bg-cream">
                        <img
                          src={p.src}
                          alt={`${g.name}: ${p.label}`}
                          className="w-full pointer-events-none"
                          draggable={false}
                          loading="lazy"
                        />
                        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-cream">
                          In the guide
                        </span>
                      </div>
                      <figcaption className="mt-2 text-xs sm:text-sm text-ink/70 leading-snug">{p.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-ink text-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-2xl font-semibold">How it works</h3>
            <p className="mt-3 text-cream/75">Pay securely, then download the PDF right away. Read it on your phone or print it.</p>
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold">Picked by a painter</h3>
            <p className="mt-3 text-cream/75">Every color, code and LRV is checked against the paint brand&apos;s own color page.</p>
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold">Ready to paint?</h3>
            <p className="mt-3 text-cream/75">
              Picked your colors? Call or text{' '}
              <a href="tel:+17577196269" className="underline underline-offset-4">(757) 719-6269</a> and we plan the job
              with you. English or Spanish.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
