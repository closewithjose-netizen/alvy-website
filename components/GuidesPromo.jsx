import PaintCan from './PaintCan';
import GuideBook from './GuideBook';

const items = [
  {
    href: '/guides/hue-roads-pro',
    cover: '/guides/img/pro-cover.jpg',
    inside: '/guides/img/pro-inside.jpg',
    kicker: 'For painters',
    name: 'Hue Roads Pro',
    line: '12 colors spec\'d on real jobs, plus a bonus: estimate faster with AI.',
    tag: '+ AI bonus'
  },
  {
    href: '/guides/hue-roads-designer',
    cover: '/guides/img/designer-cover.jpg',
    inside: '/guides/img/designer-inside.jpg',
    kicker: 'For homeowners',
    name: 'The 2027 Color Guide',
    line: 'The colors worth living with, shown in real Hampton Roads homes.',
    tag: 'Instant PDF'
  }
];

export default function GuidesPromo() {
  return (
    <section id="guides" className="py-20 sm:py-28 bg-ink text-cream relative overflow-hidden">
      <div className="container-page relative">
        <PaintCan className="absolute right-2 sm:right-8 -top-6 sm:top-0 scale-75 sm:scale-100 origin-top-right" />
        <div className="max-w-2xl pr-28 sm:pr-0">
          <span className="inline-block text-[11px] uppercase tracking-[0.25em] bg-sage text-white px-3 py-1.5">New · Hue Roads guides</span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-5 leading-tight">Decide the color before anyone buys a gallon.</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          {items.map((g) => (
            <a key={g.href} href={g.href} className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-3xl p-6 transition-colors flex flex-col">
              <div className="relative">
                <GuideBook cover={g.cover} inside={g.inside} alt={`${g.name} guide`} className="py-8" />
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-[0.2em] text-cream/60">{g.kicker}</span>
                <span className="text-[11px] uppercase tracking-wider bg-accent-mustard text-ink font-semibold px-2 py-0.5 rounded">{g.tag}</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-semibold mt-2">{g.name}</div>
              <p className="mt-2 text-cream/70">{g.line}</p>
              <span className="mt-5 inline-flex self-start items-center rounded-full bg-sage group-hover:bg-sage-dark text-white font-medium px-5 py-2.5">See the guide →</span>
            </a>
          ))}
        </div>
        <a href="/colors" className="mt-10 inline-block text-sm text-cream/70 hover:text-cream underline underline-offset-4">Or browse the free Hue Roads color catalog</a>
      </div>
    </section>
  );
}
