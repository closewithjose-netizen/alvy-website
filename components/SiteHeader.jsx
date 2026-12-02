import Link from 'next/link';

const NAV = [
  { href: '/#work', label: 'Our work' },
  { href: '/#offers', label: 'What we do' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/colors', label: 'Hue Roads' },
  { href: '/guides', label: 'Color guides' },
  { href: '/blog', label: 'Blog' }
];

// Sticky site header with a "Call or text" phone block on the right,
// visible on every screen size.
export default function SiteHeader({ ctaHref = '/#estimate', ctaLabel = 'Free estimate', sticky = true }) {
  return (
    <header
      className={`${sticky ? 'sticky top-0' : 'relative'} z-40 bg-cream/95 backdrop-blur border-b border-ink/10`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link href="/" className="font-display text-lg sm:text-xl font-semibold whitespace-nowrap">
          Alvarez <span className="text-brand">Painters</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm text-ink/65" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <a href="tel:+17577196269" className="flex flex-col items-end leading-tight group">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-ink/50">
              Call or text
            </span>
            <span className="text-base sm:text-lg font-semibold text-ink group-hover:text-brand whitespace-nowrap">
              (757) 719-6269
            </span>
          </a>
          <a
            href={ctaHref}
            className="hidden sm:inline-flex items-center rounded-full bg-sage hover:bg-sage-dark text-white text-sm font-medium px-5 py-2.5 transition-colors"
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
