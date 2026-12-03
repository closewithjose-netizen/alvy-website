import Link from 'next/link';
import SiteHeader from '../../../components/SiteHeader';
import Footer from '../../../components/Footer';
import { Walkthrough } from '../../../components/GuideBits';
import { getGuide } from '../../../lib/guides';

// Stripe Payment Links redirect here after checkout:
// /guides/thank-you?g=<guide slug>
export const metadata = {
  title: 'Your guide is ready | Alvarez Painters',
  robots: { index: false, follow: false }
};

export default function GuideThankYou({ searchParams }) {
  const g = getGuide(searchParams?.g);

  return (
    <main className="bg-cream min-h-screen">
      <SiteHeader />
      <section className="container-page pt-10 pb-12 max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
          {g ? `${g.name} is yours.` : 'Thank you. Your guide is on its way.'}
        </h1>
        <p className="mt-5 text-ink/75 leading-relaxed">
          Watch the walkthrough first. It takes a few minutes and tells you which pages answer which
          question. The download link is also in your receipt email.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {g && g.downloadUrl ? (
            <a href={g.downloadUrl} className="btn-primary" download>Download the PDF</a>
          ) : (
            <span className="text-sm text-ink/60">Check your email for the download link.</span>
          )}
          <a href="mailto:jose@alvarezpainters.com" className="btn-ghost">Questions? Email Jose</a>
        </div>
      </section>

      {g ? <Walkthrough guide={g} /> : null}

      <section className="container-page py-14 max-w-3xl">
        <h2 className="font-display text-2xl font-semibold">When you are ready to paint</h2>
        <p className="mt-3 text-ink/75 leading-relaxed">
          Hire Alvarez Painters for a full repaint in Hampton Roads and the price of your guide comes off the job.
          Mention your guide when you request the estimate.
        </p>
        <Link href="/#estimate" className="btn-primary mt-6">Plan my paint job</Link>
      </section>
      <Footer />
    </main>
  );
}
