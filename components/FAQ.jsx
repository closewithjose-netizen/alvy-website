'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'What kind of projects do you take?',
    a: 'Full commercial and residential paint projects. We focus on complete interiors, complete exteriors, and commercial spaces — not single rooms, accent walls, or patch jobs.'
  },
  {
    q: 'Do you paint commercial buildings?',
    a: 'Yes — commercial interior and exterior is our primary focus. Offices, restaurants, retail spaces, medical offices, multi-location programs. We work around your business hours and coordinate the crew so the job finishes on schedule.'
  },
  {
    q: 'Do you work with multi-location businesses?',
    a: 'Yes. If you own or manage more than one location, we can build a program around your sites. One relationship, one vendor, consistent results across all your locations.'
  },
  {
    q: 'What does spec-grade painting mean?',
    a: 'It means we know which product belongs in which environment and why. A medical office gets antimicrobial paint. A high-traffic door gets a commercial-grade coating. We spec the right product before we quote, not after.'
  },
  {
    q: 'Can you handle a 3,000+ sq ft house?',
    a: 'Yes — that is where we shine. We put multiple painters on a big job simultaneously so a 4,000 sq ft repaint does not drag on for a month. Detailed scope, daily progress, finished on the date we promised.'
  },
  {
    q: 'How fast can you get me an estimate?',
    a: '24 hours from the time you reach out — usually faster. For commercial projects we come to your space. For residential we do a quick walkthrough. Estimates are always free.'
  },
  {
    q: 'What is the pre-listing paint refresh?',
    a: 'A complete interior or exterior repaint scoped specifically for homes going on the market. We have prepped listings across Hampton Roads — we know what buyers notice and what listing photos need. Scoped in 48 hours, on the wall in a week. If the home goes on the market within 30 days of our walkthrough, the seller or agent can request a 1-year workmanship warranty for the buyer.'
  },
  {
    q: 'Should I stain or paint my cabinets and trim?',
    a: 'Depends on the wood and the goal. Stain changes the color while keeping the grain — but it can only go darker. Going lighter means paint. We do both and tell you honestly which fits your project. Read our staining guide on the blog for the full breakdown.'
  },
  {
    q: 'What areas do you serve?',
    a: 'All of Hampton Roads. On the Peninsula: Newport News, Hampton, York County, and Poquoson — including Kiln Creek, Port Warwick, Hidenwood, Riverside, Hilton Village, Fox Hill, Farmington, Olde Wythe, and Phoebus. On the Southside: Norfolk, Virginia Beach, Chesapeake, and Portsmouth. Commercial work throughout the Jefferson Ave, Oyster Point, and Mercury Blvd corridors.'
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes — fully licensed in Virginia under Alvy Color Changes LLC (DBA Alvarez Painters) and insured. Every job is backed by our 2-year no-peel, no-blister warranty and on-time guarantee.'
  },
  {
    q: 'Do you offer free estimates?',
    a: 'Always. No obligation, no hard sell. Commercial or residential — free estimate within 24 hours.'
  },
  {
    q: '¿Hablan español?',
    a: 'Sí. Jose habla español. Llámanos o escríbenos — te respondemos en el idioma que prefieras.'
  }
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
};

const FEATURED = [
  'What does spec-grade painting mean?',
  'What is the pre-listing paint refresh?',
  'How fast can you get me an estimate?'
];
const ordered = [
  ...FEATURED.map((q) => faqs.find((f) => f.q === q)).filter(Boolean),
  ...faqs.filter((f) => !FEATURED.includes(f.q))
];
const SHOWN = 3;

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? ordered : ordered.slice(0, SHOWN);
  return (
    <section id="faq" className="py-20 sm:py-28 bg-white border-t border-ink/5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container-page max-w-3xl">
        <span className="pill">FAQ</span>
        <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-4 leading-tight">
          Questions clients actually ask.
        </h2>
        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {list.map((f, i) => (
            <button
              key={f.q}
              onClick={() => setOpen(open === i ? -1 : i)}
              className="w-full text-left py-5 flex items-start gap-4 group"
              aria-expanded={open === i}
            >
              <span
                className={`mt-1 inline-block w-6 h-6 shrink-0 rounded-full border border-ink/20 grid place-items-center text-xs transition-transform ${
                  open === i
                    ? 'rotate-45 bg-sage text-white border-sage'
                    : 'group-hover:border-brand/50'
                }`}
              >
                +
              </span>
              <div className="flex-1">
                <h3 className="font-display text-base sm:text-lg font-semibold">
                  {f.q}
                </h3>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    open === i ? 'max-h-96 mt-2' : 'max-h-0'
                  }`}
                >
                  <p className="text-ink text-sm leading-relaxed">{f.a}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
        {!showAll ? (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setShowAll(true)} className="btn-ghost">
              All questions ({ordered.length})
            </button>
          </div>
        ) : null}
        <p className="mt-10 text-center text-sm text-ink">
          Still have a question?{' '}
          <a href="#estimate" className="text-brand underline underline-offset-4 hover:text-brand-dark">
            Request a free estimate
          </a>{' '}
          or call us at{' '}
          <a href="tel:+17577196269" className="text-brand underline underline-offset-4 hover:text-brand-dark">
            (757) 719-6269
          </a>.
        </p>
      </div>
    </section>
  );
}
