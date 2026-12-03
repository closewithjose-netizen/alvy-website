// Hue Roads digital guides sold on alvarezpainters.com.
//
// To go live with a guide:
// 1. Create a Stripe Payment Link for it. In Stripe, set "After payment" to
//    redirect to https://www.alvarezpainters.com/guides/thank-you?g=<slug>
// 2. Paste the link in stripeLink below.
// 3. Upload the PDF and paste its address in downloadUrl (shown only on the
//    thank-you page; Stripe's receipt email should also carry it).
// 4. Fill pageMap with the real page ranges from the finished PDF. The
//    walkthrough video follows the same map, chapter by chapter.
// 5. Set status to 'live'.
//
// status: 'live' (can be bought) · 'ready' (page is up, buy button says soon) · 'soon' (listed only)

export const promise = {
  name: 'The Hue Roads Promise',
  // Business decisions. Set to null to hide the line from the site.
  refundDays: 14,
  jobCredit: true,
  items: [
    {
      title: 'Instant download',
      body: 'The PDF opens right after checkout, and the link also comes in your receipt email.'
    },
    {
      title: 'A video that tells you where to look',
      body: 'Every guide comes with a short walkthrough from Jose: which pages answer which question, so you go straight to what you need.'
    },
    {
      title: 'Real colors, real codes',
      body: 'Every color code is checked against the manufacturer before it goes in. Built from our own jobs, not stock photos.'
    },
    {
      title: 'Free updates to your edition',
      body: 'If we correct or update your edition, you get the new file at no cost.'
    }
  ]
};

export const guides = [
  {
    slug: 'hue-roads-designer',
    name: 'Hue Roads Color Guide',
    edition: 'Designer Edition · Issue 01',
    audience: 'Homeowners, realtors and property managers',
    price: 5,
    status: 'ready',
    stripeLink: null,
    downloadUrl: null,
    videoUrl: null,
    cover: '/colors/celery-sw-6421/hue-roads-issue01-cover.jpg',
    language: 'English',
    pitch:
      'Stop scrolling Pinterest for colors. A painter with 11 years on Hampton Roads walls gives you the first narrow-down: the colors worth living with, how they feel in real light, and what to pair them with.',
    forWho: [
      'Homeowners choosing colors before they hire anyone',
      'Realtors who want a trend sheet for listing presentations',
      'Property managers standardizing unit colors'
    ],
    inside: [
      'Curated color palettes with manufacturer codes',
      'How each color feels in morning, afternoon and lamp light',
      'Which room and sheen each color works best in',
      'Pairings for trim, ceilings and accents',
      'The technical side: why each color behaves the way it does (LRV, undertone)',
      'How to test a color before you buy a gallon'
    ],
    // Fill from the finished PDF: { pages: '1–7', title: 'The palettes', answers: 'Which colors are worth it?' }
    pageMap: []
  },
  {
    slug: 'hue-roads-pro',
    name: 'Hue Roads Pro',
    edition: 'Pro Edition · English and Spanish',
    audience: 'Painters and painting contractors',
    price: 5,
    status: 'ready',
    stripeLink: null,
    downloadUrl: null,
    videoUrl: null,
    cover: '/guides/img/pro-cover.jpg',
    language: 'English and Spanish',
    pitch:
      'A field sheet you can hand a customer on the job. Ten color combinations by house type and light, what each color does in the home, and the tools that make the finish, explained the way a pro would.',
    forWho: [
      'Painters who want customers to decide color faster',
      'Crew leads training new painters on tools',
      'Spanish-speaking painters who want pro material in their language'
    ],
    inside: [
      'Essential tools explained: which brushes, which sizes and why',
      'About 10 color combinations by house type and lighting',
      'Supplier and code for every color',
      'The role each color plays in the home and how it feels',
      'Bonus: how to use AI (Claude) to build your estimates'
    ],
    pageMap: []
  },
  {
    slug: 'hue-roads-townhome',
    name: 'Hue Roads Property Edition',
    edition: 'Property Edition · Realtors & property managers',
    audience: 'Realtors, property managers and HOAs',
    price: 5,
    status: 'soon',
    stripeLink: null,
    downloadUrl: null,
    videoUrl: null,
    cover: '/guides/img/property-cover.jpg',
    language: 'English',
    pitch: 'A lighter, standard palette for townhomes and rentals that has to look good in small rooms and photos.',
    forWho: [],
    inside: [],
    pageMap: []
  }
];

export function getGuide(slug) {
  return guides.find((g) => g.slug === slug);
}

export function promiseLines() {
  const lines = [...promise.items];
  if (promise.refundDays) {
    lines.push({
      title: `${promise.refundDays}-day refund`,
      body: `If the guide does not help you narrow it down, email us within ${promise.refundDays} days and we refund you. No questions.`
    });
  }
  if (promise.jobCredit) {
    lines.push({
      title: 'Your guide pays itself back',
      body: 'Hire Alvarez Painters for a full repaint in Hampton Roads and the price of your guide comes off the job.'
    });
  }
  return lines;
}
