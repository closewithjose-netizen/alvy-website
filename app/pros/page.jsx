import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import ProSignup from '../../components/ProSignup';
import { BuyButton, GuideCover, PromiseBlock, Walkthrough } from '../../components/GuideBits';
import { getGuide } from '../../lib/guides';
import { INSTAGRAM_URL } from '../../lib/colors';

const SITE_URL = 'https://www.alvarezpainters.com';

export const metadata = {
  title: 'For Pros: Color Guides, Field Tips and AI Estimating for Painters | Alvarez Painters',
  description:
    'Tools, colors and systems for working painters, in English and Spanish. Hue Roads Pro field guide, free Pro Notes by email, and how to use AI to build estimates. From Alvarez Painters, Hampton Roads.',
  alternates: { canonical: `${SITE_URL}/pros` }
};

const notes = [
  { en: 'Product picks that hold up', es: 'Productos que sí aguantan' },
  { en: 'Color combos customers say yes to', es: 'Combinaciones que el cliente aprueba' },
  { en: 'What changed in the industry', es: 'Lo que cambió en la industria' },
  { en: 'AI shortcuts for quoting and admin', es: 'Atajos con IA para cotizar' }
];

export default function ProsPage() {
  const pro = getGuide('hue-roads-pro');
  return (
    <main className="bg-cream min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="bg-ink text-cream">
        <div className="container-page py-16 sm:py-20 grid lg:grid-cols-[1fr_480px] gap-10 items-center">
          <div>
            <div className="font-pro uppercase tracking-[0.2em] text-sage-light font-bold">For Pros · Para Pintores</div>
            <h1 className="font-pro uppercase text-5xl sm:text-7xl font-extrabold leading-[0.95] mt-4 tracking-tight">
              Tools, colors and systems for working painters.
            </h1>
            <p className="mt-6 text-cream/80 text-lg max-w-xl leading-relaxed">
              Eleven years on Hampton Roads walls, packed into field sheets you can hand a customer. In English
              and Spanish. Herramientas, colores y sistemas para el pintor que trabaja.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#pro-guide" className="font-pro uppercase tracking-wide font-bold text-lg rounded-full bg-sage text-white px-6 py-3 hover:bg-sage-dark">
                Hue Roads Pro
              </a>
              <a href="#pro-notes" className="font-pro uppercase tracking-wide font-bold text-lg rounded-full border border-cream/30 px-6 py-3 hover:bg-white/10">
                Free Pro Notes
              </a>
            </div>
          </div>
          {pro ? (
            <a href="#pro-guide" className="block relative">
              <img src="/guides/img/pro-mockup.png" alt={`${pro.name} field guide cover`} className="w-full max-w-lg mx-auto drop-shadow-2xl" />
            </a>
          ) : null}
        </div>
      </section>

      {/* Pro guide */}
      {pro ? (
        <>
          <section id="pro-guide" className="container-page py-16 grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="font-pro uppercase tracking-[0.2em] text-sage-dark font-bold">Field guide · {pro.language}</div>
              <h2 className="font-pro uppercase text-4xl sm:text-5xl font-extrabold mt-3 leading-none tracking-tight">
                {pro.name}
              </h2>
              <p className="mt-5 text-ink leading-relaxed">{pro.pitch}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BuyButton guide={pro} />
                <Link href={`/guides/${pro.slug}`} className="text-brand font-medium">Full details →</Link>
              </div>
            </div>
            <ul className="grid gap-3">
              {pro.inside.map((t, i) => (
                <li key={t} className="flex gap-4 items-start bg-white rounded-2xl border border-ink/10 p-4">
                  <span className="font-pro text-3xl font-extrabold text-brand leading-none w-10 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-ink">{t}</span>
                </li>
              ))}
            </ul>
          </section>
          {pro.videoUrl || pro.pageMap.length ? <Walkthrough guide={pro} /> : null}
          <PromiseBlock photo="/work/hotel-commercial-wide.jpg" />
        </>
      ) : null}

      {/* Pro Notes */}
      <section id="pro-notes" className="bg-ink text-cream">
        <div className="container-page py-16 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="font-pro uppercase tracking-[0.2em] text-sage-light font-bold">Free · Gratis</div>
            <h2 className="font-pro uppercase text-4xl sm:text-5xl font-extrabold mt-3 leading-none tracking-tight">
              Pro Notes
            </h2>
            <p className="mt-5 text-cream/80 leading-relaxed">
              A short email every two weeks. One useful thing, no fluff. Un correo corto cada dos semanas.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {notes.map((n) => (
                <li key={n.en} className="border-l-2 border-sage-light pl-3">
                  <div className="font-semibold">{n.en}</div>
                  <div className="text-sm text-cream/60">{n.es}</div>
                </li>
              ))}
            </ul>
          </div>
          <ProSignup />
        </div>
      </section>

      {/* From the field */}
      <section className="container-page py-16">
        <h2 className="font-pro uppercase text-4xl font-extrabold tracking-tight">From the field</h2>
        <p className="mt-3 text-ink max-w-2xl">
          How the jobs actually get done, what we use, and what we would not buy again. New posts every week.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {INSTAGRAM_URL ? (
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="btn-primary">Instagram</a>
          ) : null}
          <Link href="/blog" className="btn-ghost">Blog</Link>
          <Link href="/colors" className="btn-ghost">Hue Roads color reports</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
