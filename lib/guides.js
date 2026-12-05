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
    price: 19,
    status: 'ready',
    stripeLink: null,
    downloadUrl: null,
    videoUrl: null,
    cover: '/guides/img/designer-cover.jpg',
    insidePage: '/guides/img/designer-inside.jpg',
    peeks: [
      { src: '/guides/img/designer-peek-3.jpg', label: 'The 2027 color trends' },
      { src: '/guides/img/designer-peek-8.jpg', label: 'Each color, room by room' },
      { src: '/guides/img/designer-peek-11.jpg', label: 'Light, sheen and pairings' }
    ],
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
    edition: 'Pro Edition · 36 pages · English + Español · AI estimating bonus',
    audience: 'Painters and painting contractors',
    price: 49,
    status: 'ready',
    stripeLink: null,
    downloadUrl: null,
    videoUrl: null,
    cover: '/guides/img/pro-cover.jpg',
    insidePage: '/guides/img/pro-inside.jpg',
    peeks: [
      { src: '/guides/img/pro-peek-5.jpg', label: '12 colors on real jobs' },
      { src: '/guides/img/pro-peek-20.jpg', label: 'Tools, illustrated' },
      { src: '/guides/img/pro-peek-27.jpg', label: 'AI estimating bonus' }
    ],
    language: 'English and Spanish (both files included)',
    pitch:
      'A field guide you can hand a customer on the job. 12 colors shown on real Alvarez Painters jobs, the spec we use on every repaint, the tools behind the finish, and a 10-page bonus on pricing and building estimates faster with AI.',
    forWho: [
      'Painters who want customers to decide color faster',
      'Crew leads training new painters on tools and spec',
      'Contractors who want estimates out the same day'
    ],
    inside: [
      '12 colors on real job photos: where each goes, sheen, pairings and what to tell the client',
      'Light to dark LRV chart and an undertone map, cool to warm',
      'Six color systems that sell, with walls, trim, ceiling and accent',
      'Our standard spec: Pure White semi-gloss trim, eggshell walls, flat white ceilings',
      'Tools: brush sizes, roller naps, the everyday carry, the prep kit and how to read a sprayer tip',
      'Printable client color selection sheet, plus QR codes to show each color and open the product data',
      'Bonus, 10 pages: a price check prompt for your area, then set up free AI (Claude, Gemini or ChatGPT) to build your estimates'
    ],
    pageMap: [
      { pages: '2–4', title: 'How to use it', answers: 'What is on every page, the 12 side by side, LRV chart' },
      { pages: '5–16', title: 'The 12 colors', answers: 'Where does this color go, which sheen, what do I pair it with?' },
      { pages: '17–19', title: 'Undertones, systems and spec', answers: 'Will these colors work together? What do I write in the estimate?' },
      { pages: '20–23', title: 'Tools', answers: 'Which brush, which nap, what do I carry, what goes on the truck?' },
      { pages: '24', title: 'Client color selection sheet', answers: 'Print it and get the client to sign off' },
      { pages: '26', title: 'Who made this', answers: 'Real Alvarez Painters jobs behind every page' },
      { pages: '27–36', title: 'Bonus: AI estimating', answers: 'Am I charging right for my area? How do I set up AI once and quote faster?' }
    ]
  },
  {
    slug: 'hue-roads-property',
    name: 'Hue Roads Property Edition',
    edition: 'Property Edition · 22 pages · Realtors & property managers',
    audience: 'Realtors, property managers and HOAs',
    price: 29,
    status: 'ready',
    stripeLink: null,
    downloadUrl: null,
    videoUrl: null,
    cover: '/guides/img/property-cover.jpg',
    insidePage: '/guides/img/property-inside.jpg',
    peeks: [
      { src: '/guides/img/property-peek-4.jpg', label: 'Ten light colors, side by side' },
      { src: '/guides/img/property-peek-15.jpg', label: 'Six designer accents' },
      { src: '/guides/img/property-peek-17.jpg', label: 'The rental standard' }
    ],
    language: 'English',
    pitch:
      'The short list for listings and rentals: 10 light colors that photograph bright, 6 designer accents for the one thing buyers remember, and a written standard so every unit matches.',
    forWho: [
      'Realtors getting a listing ready for photos',
      'Property managers who want one paint standard for every unit',
      'Owners and HOAs with shared-wall homes and limited light'
    ],
    inside: [
      '10 light neutrals on real job photos, each with a QR code to show your client',
      'A ready-to-paste line for the listing description on every color',
      '6 designer accents: the three 2027 Colors of the Year and three proven darks',
      'The rental standard: one white, one wall color, with a fill-in form',
      'Three whole-unit plans and a one-week listing checklist with photo-day tips',
      'Turnover math and a printable paint record for each unit'
    ],
    coBrand:
      'Agents: we can put your name, photo and brokerage on the cover and add a welcome note, so you can give it to clients at closing. Message us COBRAND to set it up.',
    pageMap: [
      { pages: '2–4', title: 'What is new and the lineup', answers: 'What are the 2027 colors? How light is each of the 10?' },
      { pages: '5–14', title: 'The 10 colors', answers: 'Where does it go, what pairs with it, what do I write in the listing?' },
      { pages: '15–16', title: 'Designer accents', answers: 'Which dark or trend color, and where is it safe?' },
      { pages: '17–18', title: 'Rental standard and plans', answers: 'What is our one standard? Which whole-unit plan fits?' },
      { pages: '19', title: 'Listing-ready checklist', answers: 'What gets done before the photographer comes?' },
      { pages: '20', title: 'Turnover math and unit record', answers: 'How many gallons? What color is in unit 4B?' }
    ]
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
