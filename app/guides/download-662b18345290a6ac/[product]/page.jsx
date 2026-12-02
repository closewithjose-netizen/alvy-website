import { notFound } from 'next/navigation';
import SiteHeader from '../../../../components/SiteHeader';

export const metadata = {
  title: 'Your Guide Is Ready | Alvarez Painters',
  robots: { index: false, follow: false }
};

const BASE = '/guides/files-662b18345290a6ac';
const PRODUCTS = {
  designer: [{ label: 'The 2027 Color Guide (Designer Edition)', file: 'Hue-Roads-Color-Guide-2027.pdf' }],
  townhome: [{ label: 'Townhome & Rental Color Guide', file: 'Hue-Roads-Townhome-Color-Guide.pdf' }],
  pro: [
    { label: 'The Pro Field Guide (English)', file: 'Hue-Roads-Pro-Edition.pdf' },
    { label: 'Edición Pro (Español)', file: 'Hue-Roads-Edicion-Pro-Espanol.pdf' }
  ]
};

export function generateStaticParams() {
  return Object.keys(PRODUCTS).map((product) => ({ product }));
}
export const dynamicParams = false;

export default function DownloadPage({ params }) {
  const files = PRODUCTS[params.product];
  if (!files) notFound();
  return (
    <main className="bg-cream min-h-screen">
      <SiteHeader sticky={false} />
      <section className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">Thank you. Your guide is ready.</h1>
        <p className="mt-4 text-lg text-ink/70">
          Download it below and save it to your phone or computer so you have it on hand.
        </p>
        <ul className="mt-8 space-y-3">
          {files.map((f) => (
            <li key={f.file}>
              <a
                href={`${BASE}/${f.file}`}
                download
                className="flex items-center justify-between rounded-xl bg-white border border-ink/10 px-5 py-4 hover:border-sage transition-colors"
              >
                <span className="font-medium">{f.label}</span>
                <span className="text-sm text-sage font-semibold">Download PDF</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-ink/70">
          Picked your colors and ready to paint? Call or text{' '}
          <a href="tel:+17577196269" className="text-brand font-medium">(757) 719-6269</a> and we help you plan the job.
        </p>
      </section>
    </main>
  );
}
