import Link from 'next/link';

export const metadata = {
  title: 'Thank You | Alvarez Painters',
  robots: { index: false, follow: false }
};

export default function ThankYouPage() {
  return (
    <main className="bg-cream min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-2xl text-center">
        <h1 className="font-display text-5xl sm:text-6xl font-semibold tracking-tight leading-none">
          Got it.
        </h1>
        <p className="mt-6 text-xl text-ink/70 leading-snug">
          Jose will reach out within 24 hours with a time for the walkthrough.
        </p>
        <p className="mt-2 text-sm text-ink/50">
          Need to talk sooner? Call{' '}
          <a href="tel:+17577196269" className="text-brand font-medium">
            (757) 719-6269
          </a>
          .
        </p>
        <Link
          href="/"
          className="inline-block mt-10 text-sm text-ink/60 hover:text-ink underline underline-offset-4"
        >
          Back to the homepage
        </Link>
      </div>
    </main>
  );
}
