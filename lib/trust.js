// Trust content shared by the homepage, /process and /warranty.
// Only credentials with verified: true are shown on the site.
// Flip a flag to true the day the paper is in hand. Never earlier.

export const credentials = [
  { label: 'Licensed Virginia contractor', detail: 'Alvy Color Changes LLC, DPOR', verified: true },
  { label: 'Insured', detail: 'Certificate available on request', verified: true },
  { label: 'OSHA 30 trained', detail: 'Owner on site as competent person', verified: true },
  { label: 'Latino-owned · Bilingual', detail: 'English and Spanish, office and crew', verified: true },
  { label: 'Virginia SWaM certified', detail: 'Small, Women and Minority-owned (SBSD)', verified: false },
  { label: 'EPA Lead-Safe Certified Firm', detail: 'RRP, for pre-1978 homes', verified: false },
  { label: 'Class A Virginia contractor', detail: 'DPOR', verified: false }
];

export const verifiedCredentials = credentials.filter((c) => c.verified);

// The Plan-First Process. Ours, not a copy of anyone's: the whole idea is
// that the expensive decisions (color, product, scope, date) get made before
// a single gallon is bought.
export const processName = 'The Plan-First Process';

export const processSteps = [
  {
    title: 'Plan call',
    time: '15 minutes',
    body:
      'You tell us the space, the goal and the date you need it done. Send 8 to 12 photos or a short video and we can price it without a visit.'
  },
  {
    title: 'Color and product decided',
    time: 'Before anything is bought',
    body:
      'We help you narrow the color and pick the sheen and the product for each surface. Antimicrobial for medical, scrubbable for kids and rentals, the right primer for salt air.'
  },
  {
    title: 'Written scope',
    time: 'Within 24 hours of the walkthrough or photos',
    body:
      'Surfaces, prep, products, number of coats, schedule, payment terms and the finish date, in writing. The finish date is the one our on-time guarantee is measured against.'
  },
  {
    title: 'Prep and paint',
    time: 'Owner-supervised',
    body:
      'Floors and fixtures protected, surfaces cleaned, patched, caulked and primed where needed. Jose scopes the job and supervises it.'
  },
  {
    title: 'End-of-day update',
    time: 'Every work day',
    body:
      'A short text or photo update at the end of each day, in English or Spanish: what got done, what is next, anything we need from you.'
  },
  {
    title: 'Walkthrough and warranty',
    time: 'Last day',
    body:
      'We walk it with you and fix the punch list before we call it done. Your 2-year warranty starts that day, in writing.'
  }
];

export const warranty = {
  years: 2,
  covers: [
    'Peeling',
    'Blistering',
    'Flaking',
    'Loss of adhesion',
    'Visible defects from our application'
  ],
  coversNote:
    'On surfaces we painted under the written scope, when the failure comes from our preparation or application.',
  remedy:
    'We inspect, then repair or repaint the affected area. Labor and the materials for the repair are on us.',
  excludes: [
    'Normal wear, scuffs and fading over time',
    'Water leaks, moisture, humidity or mildew coming from the building',
    'Rot, rust or failing material under the paint that was not part of our repair scope',
    'Cracks from settling, movement or expansion of the structure',
    'Old coatings we did not apply, where you chose not to have them removed',
    'Damage from impacts, pets, cleaning chemicals, storms or other trades',
    'Floors, decks and other surfaces people walk on',
    'Small color or sheen differences on touch-ups'
  ],
  claim: [
    'Text or email us a photo of the area and your address.',
    'We reply within 2 business days and set a time to look at it.',
    'If it is covered, we schedule the repair at no cost to you.'
  ],
  // The warranty is for the client who paid. It does not pass to anyone else,
  // with one exception: a home we painted to sell (see buyerWarranty).
  transfer:
    'The warranty covers the client who signed and paid for the job, at the property we painted. It does not transfer. If the property is sold, the warranty ends on the closing date.',
  paintNote:
    'Paint products also carry their own manufacturer warranty. Ours covers the work, theirs covers the product.',
  buyerWarranty: buyerWarranty(30)
};

// listingDays: how soon after our final walkthrough the home must be listed.
function buyerWarranty(listingDays) {
  return {
    title: 'Painted to sell? A 1-year buyer warranty on request',
    terms: [
      'Only for homes we painted for the seller as a pre-listing paint refresh.',
      `The home goes on the market within ${listingDays} days of our final walkthrough.`,
      'The seller or their agent requests it in writing before closing. It is not automatic.',
      'The buyer gets 1 year of workmanship coverage, counted from our final walkthrough, under the same terms and exclusions as above.'
    ]
  };
}

export const onTimeGuarantee = {
  body:
    'Your written scope has a finish date. If we miss it for reasons on our side, you get the account credit written in your scope.',
  excludes:
    'Weather that stops exterior work, changes you add after the scope is signed, and access we cannot get do not count against us. We tell you the same day if any of them moves the date.'
};

// Owner block. Add a real photo path (for example /team/jose.jpg) when one exists.
export const owner = {
  name: 'Jose Melendez Alvarez',
  role: 'Owner, Alvarez Painters',
  photo: null,
  bio: [
    'Jose has spent about 11 years in the trade. He started on residential crews, then spent time on industrial and epoxy coatings at Newport News Shipyard, where spec sheets and surface prep are not optional.',
    'That is why every Alvarez job starts with the product and the plan, not the brush. He still scopes every job himself, answers the phone, and is on site as the OSHA 30 competent person on commercial work.'
  ]
};
