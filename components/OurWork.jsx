'use client';

import { useState } from 'react';

// Real Alvarez Painters job photos, recolored to show Hue Roads colors.
// Ceilings shown in flat white, trim in Pure White SW 7005.
const showcase = [
  { src: '/work/color/kitchen-webster-green.jpg', alt: 'Kitchen with cabinets shown in Webster Green and white walls', color: 'Webster Green', code: 'HC-130', hex: '#64806C', slug: 'webster-green-hc-130', room: 'Kitchen cabinets' },
  { src: '/work/color/bedroom-sea-salt.jpg', alt: 'Bedroom with walls shown in Sea Salt and white trim', color: 'Sea Salt', code: 'SW 6204', hex: '#CDD2CA', slug: 'sea-salt-sw-6204', room: 'Bedroom' },
  { src: '/work/color/living-revere-pewter.jpg', alt: 'Living room with walls shown in Revere Pewter and wood floors', color: 'Revere Pewter', code: 'HC-172', hex: '#CBC6B8', slug: 'revere-pewter-hc-172', room: 'Living room' }
];

function Shot({ g, big }) {
  return (
    <a href={`/colors/${g.slug}`} className={`relative block overflow-hidden rounded-3xl group ${big ? 'lg:row-span-2' : ''}`}>
      <img
        src={g.src}
        alt={g.alt}
        loading="lazy"
        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${big ? 'aspect-[4/3] lg:aspect-auto' : 'aspect-[4/3]'}`}
      />
      <div className="absolute left-4 bottom-4 flex items-center gap-3 bg-white/95 rounded-2xl pl-2 pr-4 py-2 shadow-lg">
        <span className="w-9 h-9 rounded-xl border border-ink/10" style={{ background: g.hex }} />
        <span className="leading-tight">
          <span className="block text-sm font-semibold text-ink">{g.color} <span className="text-ink/50 font-normal">{g.code}</span></span>
          <span className="block text-xs text-ink/60">{g.room}</span>
        </span>
      </div>
    </a>
  );
}

function BeforeAfter({ before, after, alt }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative w-full overflow-hidden rounded-3xl shadow-2xl shadow-ink/20 select-none aspect-[16/9] bg-ink/5">
      <img src={after} alt={`After: ${alt}`} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={`Before: ${alt}`} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center text-ink text-sm font-semibold">
          ↔
        </div>
      </div>
      <span className="absolute top-4 left-4 rounded-full bg-ink/80 text-cream text-xs uppercase tracking-wider px-3 py-1">Before</span>
      <span className="absolute top-4 right-4 rounded-full bg-sage text-white text-xs uppercase tracking-wider px-3 py-1">After</span>
      <input
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}

export default function OurWork() {
  return (
    <section id="work" className="py-20 sm:py-28 bg-white">
      <div className="container-page">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-2">
            <span className="pill">Our work</span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-4 leading-tight">
              Same room. Different feeling.
            </h2>
            <p className="mt-5 text-ink/70 leading-relaxed">
              Dark wood trim and doors, and an orange stair wall. We repainted the walls, trim, doors, and staircase in one calm, light palette. Same room. It now reads bigger, brighter, and newer.
            </p>
            <p className="mt-4 text-sm text-ink/50">Drag the slider to compare.</p>
            <a href="#estimate" className="btn-primary mt-8">Get my free estimate</a>
          </div>
          <div className="lg:col-span-3">
            <BeforeAfter
              before="/work/before-living.jpg"
              after="/work/after-living.jpg"
              alt="living room and staircase repaint"
            />
          </div>
        </div>

        <div className="mt-20 sm:mt-24 flex items-end justify-between gap-6 flex-wrap">
          <div>
            <span className="pill">Color on our jobs</span>
            <h3 className="font-display text-2xl sm:text-4xl font-semibold mt-3">Picture it before the first can opens.</h3>
          </div>
          <a href="/colors" className="text-sm font-medium text-brand hover:text-brand-dark">Browse all 12 colors →</a>
        </div>
        <div className="mt-8 grid lg:grid-cols-2 lg:grid-rows-2 gap-4">
          <Shot g={showcase[0]} big />
          <Shot g={showcase[1]} />
          <Shot g={showcase[2]} />
        </div>
        <p className="mt-4 text-xs text-ink/50">Real Alvarez Painters job photos with the color shown digitally. Ceilings flat white, trim Pure White SW 7005.</p>
      </div>
    </section>
  );
}
