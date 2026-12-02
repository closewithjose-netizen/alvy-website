// Hue Roads paid guides.
// stripeUrl: paste each Stripe Payment Link here. While empty, the Buy button
// shows "Coming soon" and is not clickable.
// In Stripe, set each Payment Link's confirmation page to redirect to
// https://www.alvarezpainters.com/guides/download-662b18345290a6ac/{designer|townhome|pro}

export const LAUNCH_ENDS = 'December 15, 2026';

export const guides = [
  {
    slug: 'designer-edition',
    name: 'The 2027 Color Guide',
    edition: 'Designer Edition',
    audience: 'Homeowners, realtors and property managers',
    pages: 26,
    price: 5,
    regular: null,
    stripeUrl: '',
    cover: '/guides/img/designer-cover.jpg',
    previews: ['/guides/img/designer-p3.jpg', '/guides/img/designer-p8.jpg', '/guides/img/designer-p11.jpg'],
    pitch: 'Twelve colors a painter would actually put on your walls, and the combinations that work.',
    bullets: [
      "What's trending for 2027, brand by brand",
      'LRV, undertones, light and sheen in plain English',
      '12 colors from Sherwin-Williams, Benjamin Moore and Behr, one page each',
      'Plans for homeowners, realtors and property managers',
      'Testing steps, paint math and a room planner'
    ]
  },
  {
    slug: 'townhome-edition',
    name: 'Townhome & Rental Color Guide',
    edition: 'Townhome Edition',
    audience: 'Townhome owners, HOAs and property managers',
    pages: 19,
    price: 5,
    regular: null,
    stripeUrl: '',
    cover: '/guides/img/townhome-cover.jpg',
    previews: ['/guides/img/townhome-p3.jpg', '/guides/img/townhome-p4.jpg', '/guides/img/townhome-p15.jpg'],
    pitch: 'Ten light, proven colors for shared-wall homes with windows on two sides.',
    bullets: [
      'Why townhomes need lighter colors, explained simply',
      '10 standard colors, all LRV 58 or higher',
      'Three whole-unit plans, including a rental standard',
      'What owners, realtors and HOAs should do first',
      'A paint standard sheet for units and communities'
    ]
  },
  {
    slug: 'pro-edition',
    name: 'The Pro Field Guide',
    edition: 'Pro Edition · English + Spanish',
    audience: 'Painters and painting contractors',
    pages: 23,
    price: 5,
    regular: 10,
    stripeUrl: '',
    cover: '/guides/img/pro-cover.jpg',
    previews: ['/guides/img/pro-p3.jpg', '/guides/img/pro-p8.jpg', '/guides/img/pro-p21.jpg'],
    pitch: 'The tools, the sizes, ten customer-ready color combos, and a bonus: estimate faster with AI.',
    bullets: [
      'Brushes, rollers, prep kit and sprayer tips, illustrated',
      '10 color combinations to show customers on the job',
      'Color sign-off sheet and job-day checklist',
      'Bonus: set up Claude or a similar AI to build your estimates',
      'Includes the Spanish edition (Edición Pro en español)'
    ]
  }
];
