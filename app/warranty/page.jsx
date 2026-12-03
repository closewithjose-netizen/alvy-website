import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import { warranty, onTimeGuarantee } from '../../lib/trust';

const SITE_URL = 'https://www.alvarezpainters.com';

export const metadata = {
  title: '2-Year Workmanship Warranty and On-Time Guarantee | Alvarez Painters',
  description:
    'The full terms of the Alvarez Painters 2-year workmanship warranty and on-time guarantee: what is covered, what is not, how to file a claim, and the 1-year buyer warranty for homes painted to sell.',
  alternates: { canonical: `${SITE_URL}/warranty` }
};

function List({ items, mark }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-ink/80">
          <span aria-hidden className="text-sage-dark font-semibold">{mark}</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function WarrantyPage() {
  return (
    <main className="bg-cream min-h-screen">
      <SiteHeader />

      <section className="container-page pt-8 pb-12">
        <span className="pill">In writing</span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-4 max-w-3xl leading-tight">
          {warranty.years}-year workmanship warranty
        </h1>
        <p className="mt-5 text-ink/75 leading-relaxed max-w-2xl">
          A warranty is only worth what it says. Here is all of ours, before you sign anything.
        </p>
      </section>

      <section className="bg-white py-14">
        <div className="container-page grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl font-semibold">What it covers</h2>
            <p className="mt-3 text-sm text-ink/60">{warranty.coversNote}</p>
            <List items={warranty.covers} mark="✓" />
            <h3 className="font-display text-xl font-semibold mt-8">What we do</h3>
            <p className="mt-3 text-ink/80 leading-relaxed">{warranty.remedy}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">What it does not cover</h2>
            <List items={warranty.excludes} mark="–" />
          </div>
        </div>
      </section>

      <section className="container-page py-14 grid lg:grid-cols-3 gap-10">
        <div>
          <h2 className="font-display text-2xl font-semibold">How to file a claim</h2>
          <ol className="mt-4 space-y-2 list-decimal pl-5 text-ink/80">
            {warranty.claim.map((t) => <li key={t}>{t}</li>)}
          </ol>
          <div className="mt-4 text-sm">
            <a href="tel:+17577196269" className="text-brand font-medium">(757) 719-6269</a>
            <span className="text-ink/40"> · </span>
            <a href="mailto:jose@alvarezpainters.com" className="text-brand font-medium">jose@alvarezpainters.com</a>
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold">Who it covers</h2>
          <p className="mt-4 text-ink/80 leading-relaxed">{warranty.transfer}</p>
          <p className="mt-4 text-sm text-ink/60 leading-relaxed">{warranty.paintNote}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold">On-time guarantee</h2>
          <p className="mt-4 text-ink/80 leading-relaxed">{onTimeGuarantee.body}</p>
          <p className="mt-3 text-sm text-ink/60 leading-relaxed">{onTimeGuarantee.excludes}</p>
        </div>
      </section>

      <section id="buyer-warranty" className="bg-sage-soft py-14">
        <div className="container-page max-w-3xl">
          <span className="pill">For sellers and agents</span>
          <h2 className="font-display text-3xl font-semibold mt-4">{warranty.buyerWarranty.title}</h2>
          <ol className="mt-6 space-y-3 list-decimal pl-5 text-ink/80">
            {warranty.buyerWarranty.terms.map((t) => <li key={t}>{t}</li>)}
          </ol>
        </div>
      </section>

      <section className="container-page py-14 text-xs text-ink/50 max-w-3xl">
        The warranty starts on the day of the final walkthrough and applies to the work in the signed scope.
        It is given by Alvy Color Changes LLC, doing business as Alvarez Painters, and is in addition to any
        rights you have under Virginia law.
      </section>

      <Footer />
    </main>
  );
}
