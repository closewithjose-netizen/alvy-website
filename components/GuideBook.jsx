'use client';

import { useEffect, useRef, useState } from 'react';

// A Hue Roads guide drawn as a thin 3D booklet.
// On scroll it rises from lying flat to facing the reader.
// Hover (or tap) opens the cover to show the first inside page.
export default function GuideBook({ cover, inside, alt = 'Hue Roads guide', className = '', autoOpen = false, size = 'md' }) {
  const ref = useRef(null);
  const [p, setP] = useState(1);
  const [open, setOpen] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduce(mq.matches);
    if (mq.matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // 0 when the book's top is at the bottom of the screen, 1 when it is 40% up.
      const v = (vh - r.top) / (vh * 0.6);
      setP(Math.max(0, Math.min(1, v)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Open once on its own after it stands up, then close again.
  useEffect(() => {
    if (!autoOpen || reduce || p < 1) return undefined;
    const t1 = setTimeout(() => setOpen(true), 500);
    const t2 = setTimeout(() => setOpen(false), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [autoOpen, reduce, p >= 1]); // eslint-disable-line react-hooks/exhaustive-deps

  const e = 1 - Math.pow(1 - p, 3); // ease-out
  const tilt = reduce ? 8 : 62 * (1 - e) + 8;
  const lift = reduce ? 0 : 50 * (1 - e);
  const turn = reduce ? -14 : -24 * (1 - e) - 14;
  const w = size === 'lg' ? 'w-[260px] sm:w-[330px]' : size === 'sm' ? 'w-[180px] sm:w-[210px]' : 'w-[220px] sm:w-[270px]';

  return (
    <div
      ref={ref}
      className={`gb-scene ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen((o) => !o)}
    >
      <div
        className={`gb-book ${w} ${open ? 'is-open' : ''}`}
        style={{ transform: `translateY(${lift}px) rotateX(${tilt}deg) rotateY(${turn}deg)` }}
      >
        <div className="gb-shadow" style={{ opacity: 0.25 + 0.35 * e }} aria-hidden />
        <div className="gb-pages" aria-hidden />
        <div className="gb-inside" style={inside ? { backgroundImage: `url(${inside})` } : undefined} aria-hidden />
        <div className="gb-cover">
          <img src={cover} alt={alt} className="gb-front" draggable={false} />
          <div className="gb-back" aria-hidden />
        </div>
        <div className="gb-spine" aria-hidden />
      </div>
    </div>
  );
}
