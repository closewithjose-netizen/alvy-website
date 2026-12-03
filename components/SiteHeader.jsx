import Link from 'next/link';

// Header for inner pages (process, warranty, guides).
export default function SiteHeader() {
  return (
    <header className="px-6 py-5 flex items-center justify-between">
      <Link href="/" className="font-display text-lg font-semibold">
        Alvarez <span className="text-brand">Painters</span>
      </Link>
      <nav className="flex items-center gap-4 sm:gap-6 text-sm text-ink/60">
        <Link href="/process" className="hidden sm:inline hover:text-ink">Process</Link>
        <Link href="/warranty" className="hidden sm:inline hover:text-ink">Warranty</Link>
        <Link href="/guides" className="hover:text-ink">Guides</Link>
        <Link href="/colors" className="hidden sm:inline hover:text-ink">Hue Roads</Link>
        <a href="tel:+17577196269" className="text-brand hover:text-brand-dark font-medium">
          (757) 719-6269
        </a>
      </nav>
    </header>
  );
}
