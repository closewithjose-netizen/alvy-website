import { guides } from '../lib/guides';

// Homepage strip that points visitors to the paid guides.
export default function GuidesTeaser() {
  const available = guides.filter((g) => g.status !== 'soon');
  if (!available.length) return null;
  return (
    <section className="bg-ink text-cream">
      <div className="container-page py-10 grid lg:grid-cols-[1fr_auto] gap-6 items-center">
        <div>
          <div className="text-[11px] uppercase tracking-[0.25em] text-cream/50">Hue Roads guides · PDF</div>
          <div className="font-display text-2xl sm:text-3xl font-semibold mt-2">
            Not ready to paint yet? Start with the color.
          </div>
          <p className="text-cream/70 mt-2 max-w-2xl text-sm leading-relaxed">
            {available.map((g) => g.name).join(' and ')}, as instant downloads. Each comes with a walkthrough
            video that tells you which pages to open.
          </p>
        </div>
        <a href="/homeowners" className="btn-primary">Start with the color</a>
      </div>
    </section>
  );
}
