import Link from 'next/link';
import { navLinks } from '../lib/nav';

export function NavLinks() {
  return (
    <>
      {navLinks.map((l) =>
        l.highlight ? (
          <Link
            key={l.href}
            href={l.href}
            className={`font-pro uppercase tracking-wide font-bold text-[13px] rounded-full px-3 py-1.5 ${
              l.highlight === 'sage'
                ? 'bg-sage-soft text-sage-dark hover:bg-sage hover:text-white'
                : 'bg-ink text-cream hover:bg-brand-dark'
            }`}
          >
            {l.label}
          </Link>
        ) : (
          <Link key={l.href} href={l.href} className="hidden md:inline hover:text-ink">
            {l.label}
          </Link>
        )
      )}
    </>
  );
}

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

        <nav className="hidden sm:flex items-center gap-3 lg:gap-5 text-sm text-ink/65" aria-label="Main">
          <NavLinks />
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
