import { areas } from './Neighborhoods';

const reviews = [
  {
    name: 'Juliet Bourque',
    source: 'Google Review',
    stars: 5,
    quote:
      "I would definitely recommend Jose. He does top notch work and uses good quality paint. He got the job done in a timely manner and he exceeded my expectations. He is also easy to reach and a nice guy."
  },
  {
    name: 'Jessica Tenezaca',
    source: 'Google Review',
    stars: 5,
    quote:
      "I worked with Jose to coordinate a paint job. Jose was extremely responsive and helpful. Jose and his team completed the job ahead of time and to perfection. I will be reaching out to this team any time I need work done."
  },
  {
    name: 'Sabrina Rauch',
    source: 'Google Review',
    stars: 5,
    quote:
      "We had a fantastic experience with Alvy Color Changes. They reached back out to us promptly and in a very timely fashion, which we really appreciated. Jose was incredibly professional, easy to work with, and clearly takes great pride in his work."
  }
];

const GOLD = '#D9A21B';
// Google's four brand colors, used as an accent strip only (not the Google logo).
const GOOGLE_STRIP = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];

function Stars({ count, size = 14 }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={i < count ? GOLD : 'none'}
          stroke={GOLD}
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

function GoogleStrip({ className = '' }) {
  return (
    <div className={`flex h-1.5 overflow-hidden rounded-full ${className}`} aria-hidden>
      {GOOGLE_STRIP.map((c) => (
        <div key={c} className="flex-1" style={{ background: c }} />
      ))}
    </div>
  );
}

// Reviews and service area live in one white section.
export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-white border-t border-ink/5">
      <div className="container-page">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end mb-12">
          <div>
            <span className="pill">Reviews</span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-4 leading-tight max-w-xl text-ink">
              Real people. Real homes.
            </h2>
          </div>
          <div className="rounded-3xl border border-ink/10 bg-white shadow-lg shadow-ink/5 px-7 py-5 min-w-[260px]">
            <GoogleStrip />
            <div className="flex items-end gap-3 mt-4">
              <div className="font-display text-6xl font-extrabold leading-none" style={{ color: GOLD }}>
                5.0
              </div>
              <div className="pb-1">
                <Stars count={5} size={18} />
                <div className="text-sm font-semibold text-ink mt-1">20+ reviews on Google</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <article
              key={r.name}
              className="rounded-3xl bg-cream border border-ink/5 p-7 flex flex-col gap-4 relative overflow-hidden"
            >
              <GoogleStrip className="absolute top-0 left-0 right-0 rounded-none h-1" />
              <div
                aria-hidden
                className="absolute top-4 right-5 font-display text-7xl leading-none select-none pointer-events-none"
                style={{ color: `${GOLD}33` }}
              >
                “
              </div>
              <Stars count={r.stars} />
              <p className="text-ink text-sm leading-relaxed italic">"{r.quote}"</p>
              <div className="mt-auto pt-3 border-t border-ink/10">
                <div className="font-display text-base font-semibold text-ink">{r.name}</div>
                <div className="text-xs font-medium text-brand">{r.source}</div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-ink">
          Want to be the next 5-star?{' '}
          <a href="#estimate" className="text-brand font-medium underline underline-offset-4 hover:text-brand-dark">
            Get a free estimate
          </a>
          .
        </p>

        <div id="neighborhoods" className="mt-20 relative overflow-hidden rounded-[2rem]">
          {/* Our own job photo, blurred, under a navy overlay */}
          <img
            src="/work/porch-exterior.jpg"
            alt=""
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-md"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-ink/55" aria-hidden />
          <div className="relative px-6 sm:px-10 py-14">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold max-w-3xl leading-tight text-white">
              All of Hampton Roads. Both sides of the water.
            </h2>
            <div className="grid lg:grid-cols-3 gap-5 mt-10">
              {areas.map((a) => (
                <article key={a.city} className="rounded-3xl bg-white/95 backdrop-blur p-7 shadow-xl shadow-ink/30">
                  <h3 className="font-display text-2xl font-semibold text-ink">{a.city}</h3>
                  <p className="mt-3 text-sm text-ink leading-relaxed">{a.blurb}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {a.neighborhoods.map((n) => (
                      <span key={n} className="text-[11px] rounded-full bg-brand-soft text-brand-dark px-2.5 py-1">
                        {n}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
