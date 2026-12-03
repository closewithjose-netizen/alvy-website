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

// Header for inner pages.
export default function SiteHeader() {
  return (
    <header className="px-6 py-5 flex items-center justify-between gap-4">
      <Link href="/" className="font-display text-lg font-semibold shrink-0">
        Alvarez <span className="text-brand">Painters</span>
      </Link>
      <nav className="flex items-center gap-3 sm:gap-5 text-sm text-ink/70">
        <NavLinks />
        <a href="tel:+17577196269" className="hidden sm:inline text-brand hover:text-brand-dark font-medium">
          (757) 719-6269
        </a>
      </nav>
    </header>
  );
}
