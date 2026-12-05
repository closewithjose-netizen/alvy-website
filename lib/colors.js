// Featured colors for Hue Roads, the Alvarez Painters color report.
// Each color gets its own page at /colors/[slug] so Instagram and blog links
// keep visitors on alvarezpainters.com. Manufacturer links live only in the
// Sources line at the bottom of the page.
//
// Every code, hex and LRV here was checked against the manufacturer's color
// index or a sample retailer during the run that added it. Do not edit from memory.

export const INSTAGRAM_URL = 'https://www.instagram.com/alvarezpainters/';

export const colors = [
  {
    slug: 'celery-sw-6421',
    name: 'Celery',
    code: 'SW 6421',
    brand: 'Sherwin-Williams',
    hex: '#E0DDBD',
    lrv: 71,
    use: 'Interior',
    issue: 'Issue 01',
    tag: 'Color of the Year 2027',
    published: '2026-11-25',
    headline: 'Soft green, slow mornings.',
    dek: 'Celery brings the calm of new growth indoors, a warm green that makes a room feel like the first quiet hour of the day.',
    metaDescription:
      'Celery SW 6421, Sherwin-Williams 2027 Color of the Year, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.',
    cover: '/colors/celery-sw-6421/hue-roads-issue01-cover.jpg',
    room: '/colors/celery-sw-6421/celery-living-room.jpg',
    jobPhoto: '/colors/celery-sw-6421/job.jpg',
    video: '/colors/celery-sw-6421/celery-plan-ahead.mp4',
    videoPoster: '/colors/celery-sw-6421/celery-plan-ahead-poster.jpg',
    feels: [
      'Celery is a light green that leans warm. The yellow in it keeps it from feeling cold or clinical, so it reads more like morning light on a wall than a bold green.',
      'With an LRV of 71 it reflects a lot of light. Rooms stay bright, and the color shifts with the day: creamier in warm afternoon sun, a little greener on gray Hampton Roads mornings.'
    ],
    rooms: [
      { room: 'Living rooms', note: 'All four walls in eggshell. Calm without going gray.' },
      { room: 'Kitchens and breakfast nooks', note: 'Walls in satin, or lower cabinets for a softer take on green.' },
      { room: 'Bedrooms', note: 'Eggshell or matte. Quiet enough for a room you rest in.' },
      { room: 'Home offices', note: 'Eggshell. Easy on the eyes through a long workday.' }
    ],
    pairings: [
      { name: "Queen Anne's Lace", code: 'SW 6420', hex: '#ECEAD5', role: 'Trim and ceilings, a near-white from the same warm family' },
      { name: 'Lemongrass', code: 'SW 7732', hex: '#C8BD98', role: 'A deeper, earthier green for an accent wall or cabinets' },
      { name: 'Enduring Bronze', code: 'SW 7055', hex: '#554C3E', role: 'Doors, a vanity or an island when you want an anchor' }
    ],
    test: [
      'Get a sample or a peel-and-stick swatch, at least 12 by 12 inches.',
      'Put it on two walls: one facing the window and one in shadow.',
      'Look at it in the morning, late afternoon and at night with your lamps on.',
      'Hold it next to what stays: floors, counters, trim and fabrics.',
      'Live with it for two or three days before you decide.'
    ],
    whereToGet:
      'Ask for Celery SW 6421 at any Sherwin-Williams store. It is an interior color. We can also pick it up and match the sheen for you as part of your project.',
    sources: [
      { label: 'Sherwin-Williams 2027 Color of the Year', url: 'https://www.sherwin-williams.com/en-us/color/color-of-the-year/2027' },
      { label: 'Sherwin-Williams: Celery SW 6421', url: 'https://www.sherwin-williams.com/en-us/color/color-family/green-paint-colors/sw6421-celery' }
    ]
  },
  {
    "slug": "alabaster-sw-7008",
    "name": "Alabaster",
    "code": "SW 7008",
    "brand": "Sherwin-Williams",
    "hex": "#EDEAE0",
    "lrv": 82,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Warm white",
    "published": "2026-12-02",
    "headline": "The white that never feels cold.",
    "dek": "If you only pick one white for a whole house, this is a safe one. It is soft enough for walls, clean enough for trim and cabinets, and it forgives the mix of light you get in an older Hampton Roads home.",
    "metaDescription": "Alabaster SW 7008 by Sherwin-Williams, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/alabaster-sw-7008/job.jpg",
    "roomCaption": "Color visualization of Alabaster on an Alvarez Painters job photo (open family room).",
    "feels": [
      "Warm, quiet, finished. It reads white, not cream, until you put it next to a stark white tub or appliance.",
      "In north light: stays soft. It will not go gray or blue the way a bright white does. In south or west light: glows a little creamy in strong afternoon sun. Most people like that.",
      "Watch out: next to bright white fixtures or quartz it can look slightly yellow. Hold the sample against them first."
    ],
    "rooms": [
      {
        "room": "Whole-house walls",
        "note": "Eggshell."
      },
      {
        "room": "Trim and doors",
        "note": "Semi-gloss."
      },
      {
        "room": "Kitchen cabinets",
        "note": "Satin or semi-gloss."
      },
      {
        "room": "Ceilings",
        "note": "Flat."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Alabaster",
        "code": "SW 7008",
        "hex": "#EDEAE0",
        "role": "Trim"
      },
      {
        "name": "Urbane Bronze",
        "code": "SW 7048",
        "hex": "#54504A",
        "role": "Contrast"
      },
      {
        "name": "Hale Navy",
        "code": "HC-154",
        "hex": "#434B56",
        "role": "Front door"
      }
    ],
    "whereToGet": "Ask for Alabaster SW 7008 at any Sherwin-Williams store. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Sherwin-Williams: Alabaster SW 7008",
        "url": "https://www.sherwin-williams.com/en-us/color/color-family/white-paint-colors/sw7008-alabaster"
      }
    ]
  },
  {
    "slug": "white-dove-oc-17",
    "name": "White Dove",
    "code": "OC-17",
    "brand": "Benjamin Moore",
    "hex": "#EFEEE5",
    "lrv": 83,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Soft warm white",
    "published": "2026-12-02",
    "headline": "The designer's trim color.",
    "dek": "White Dove has a touch of gray in it, so it never looks stark. Designers reach for it on trim and cabinets because it sits well next to almost any wall color.",
    "metaDescription": "White Dove OC-17 by Benjamin Moore, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/white-dove-oc-17/job.jpg",
    "roomCaption": "Color visualization of White Dove on an Alvarez Painters job photo (half bath).",
    "feels": [
      "Clean and calm. A little softer than paper white, a little cleaner than cream.",
      "In north light: holds as a soft white. Slightly grayer on cloudy days. In south or west light: warms up without turning yellow.",
      "Watch out: on a ceiling in a dark room it can look dingy. Go a shade brighter overhead if the room gets little light."
    ],
    "rooms": [
      {
        "room": "Trim and crown",
        "note": "Semi-gloss."
      },
      {
        "room": "Cabinets and built-ins",
        "note": "Satin."
      },
      {
        "room": "Bright walls",
        "note": "Eggshell."
      },
      {
        "room": "Ceilings",
        "note": "Flat."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Revere Pewter",
        "code": "HC-172",
        "hex": "#CBC6B8",
        "role": "Walls"
      },
      {
        "name": "Webster Green",
        "code": "HC-130",
        "hex": "#64806C",
        "role": "Accent"
      },
      {
        "name": "Hale Navy",
        "code": "HC-154",
        "hex": "#434B56",
        "role": "Island or door"
      }
    ],
    "whereToGet": "Ask for White Dove OC-17 at a Benjamin Moore retailer. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Benjamin Moore: White Dove OC-17",
        "url": "https://www.benjaminmoore.com/en-us/paint-colors/color/oc-17/white-dove"
      }
    ]
  },
  {
    "slug": "swiss-coffee-12",
    "name": "Swiss Coffee",
    "code": "Behr 12",
    "brand": "Behr",
    "hex": "#F1EDE0",
    "lrv": 84,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Creamy white",
    "published": "2026-12-02",
    "headline": "The cozy white you can buy tonight.",
    "dek": "Sold at Home Depot, easy to match, easy to touch up. Swiss Coffee is a creamy white that makes plain rooms feel warmer without committing to a color.",
    "metaDescription": "Swiss Coffee Behr 12 by Behr, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/swiss-coffee-12/job.jpg",
    "roomCaption": "Color visualization of Swiss Coffee on an Alvarez Painters job photo (spare bedroom).",
    "feels": [
      "Soft, warm, a bit nostalgic. Like linen, not like printer paper.",
      "In north light: its warmth balances cool north light well. In south or west light: can lean yellow in a hot west or south room. Test it at 5 p.m.",
      "Watch out: avoid next to cool gray tile or bright white countertops. It will look dirty beside them."
    ],
    "rooms": [
      {
        "room": "Bedrooms and living rooms",
        "note": "Eggshell."
      },
      {
        "room": "Trim",
        "note": "Semi-gloss."
      },
      {
        "room": "Rental walls",
        "note": "Eggshell."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Silver Drop",
        "code": "Behr 790C-2",
        "hex": "#DDDACF",
        "role": "Walls"
      },
      {
        "name": "Cracked Pepper",
        "code": "Behr PPU18-01",
        "hex": "#4F5152",
        "role": "Doors"
      },
      {
        "name": "Celery",
        "code": "SW 6421",
        "hex": "#E0DDBD",
        "role": "Accent"
      }
    ],
    "whereToGet": "Ask for Swiss Coffee Behr 12 at The Home Depot. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Behr: Swiss Coffee Behr 12",
        "url": "https://www.behr.com/colors/color-detail/12"
      }
    ]
  },
  {
    "slug": "agreeable-gray-sw-7029",
    "name": "Agreeable Gray",
    "code": "SW 7029",
    "brand": "Sherwin-Williams",
    "hex": "#D1CBC1",
    "lrv": 60,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Warm greige",
    "published": "2026-12-02",
    "headline": "The neutral that works with almost everything.",
    "dek": "Sherwin-Williams calls it their best-selling color. It is a warm gray-beige that works with wood floors, gray tile, white trim and most furniture. That is why it shows up in so many listings.",
    "metaDescription": "Agreeable Gray SW 7029 by Sherwin-Williams, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/agreeable-gray-sw-7029/job.jpg",
    "roomCaption": "Color visualization of Agreeable Gray on an Alvarez Painters job photo (main living room).",
    "feels": [
      "Neutral without being boring. Warm enough to feel lived in.",
      "In north light: reads more gray. Can show a faint green cast. In south or west light: reads more beige and warm.",
      "Watch out: because it is everywhere, it will not make a room stand out. Use a bolder door or cabinet color if you want personality."
    ],
    "rooms": [
      {
        "room": "Open floor plans",
        "note": "Eggshell."
      },
      {
        "room": "Hallways",
        "note": "Satin."
      },
      {
        "room": "Bedrooms",
        "note": "Eggshell."
      },
      {
        "room": "Whole rental units",
        "note": "Eggshell."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Alabaster",
        "code": "SW 7008",
        "hex": "#EDEAE0",
        "role": "Trim"
      },
      {
        "name": "Urbane Bronze",
        "code": "SW 7048",
        "hex": "#54504A",
        "role": "Accent"
      },
      {
        "name": "Sea Salt",
        "code": "SW 6204",
        "hex": "#CDD2CA",
        "role": "Bathroom"
      }
    ],
    "whereToGet": "Ask for Agreeable Gray SW 7029 at any Sherwin-Williams store. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Sherwin-Williams: Agreeable Gray SW 7029",
        "url": "https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7029-agreeable-gray"
      }
    ]
  },
  {
    "slug": "revere-pewter-hc-172",
    "name": "Revere Pewter",
    "code": "HC-172",
    "brand": "Benjamin Moore",
    "hex": "#CBC6B8",
    "lrv": 55,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Classic greige",
    "published": "2026-12-02",
    "headline": "A bridge between warm and cool.",
    "dek": "Benjamin Moore describes it as a bridge between warm and cool tones. It is a little deeper than most greiges, so it gives a room shape without darkening it.",
    "metaDescription": "Revere Pewter HC-172 by Benjamin Moore, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/revere-pewter-hc-172/job.jpg",
    "roomCaption": "Color visualization of Revere Pewter on an Alvarez Painters job photo (living room, wood floors).",
    "feels": [
      "Grounded, classic, slightly traditional in a good way.",
      "In north light: can lean green-gray. Test it in your darkest room first. In south or west light: warm and soft. This is where it looks its best.",
      "Watch out: in a small room with one north window it can feel heavy. Go lighter there."
    ],
    "rooms": [
      {
        "room": "Living and dining",
        "note": "Eggshell."
      },
      {
        "room": "Bedrooms",
        "note": "Eggshell."
      },
      {
        "room": "Exterior siding",
        "note": "Satin."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "White Dove",
        "code": "OC-17",
        "hex": "#EFEEE5",
        "role": "Trim"
      },
      {
        "name": "Hale Navy",
        "code": "HC-154",
        "hex": "#434B56",
        "role": "Island"
      },
      {
        "name": "Webster Green",
        "code": "HC-130",
        "hex": "#64806C",
        "role": "Office"
      }
    ],
    "whereToGet": "Ask for Revere Pewter HC-172 at a Benjamin Moore retailer. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Benjamin Moore: Revere Pewter HC-172",
        "url": "https://www.benjaminmoore.com/en-us/paint-colors/color/hc-172/revere-pewter"
      }
    ]
  },
  {
    "slug": "silver-drop-790c-2",
    "name": "Silver Drop",
    "code": "Behr 790C-2",
    "brand": "Behr",
    "hex": "#DDDACF",
    "lrv": 70,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Light greige",
    "published": "2026-12-02",
    "headline": "Light neutral for rooms that need help.",
    "dek": "A very light greige with a soft golden cast. When a room has little daylight, it keeps things bright but still reads as a color, not as unfinished white.",
    "metaDescription": "Silver Drop Behr 790C-2 by Behr, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/silver-drop-790c-2/job.jpg",
    "roomCaption": "Color visualization of Silver Drop on an Alvarez Painters job photo (hall bath).",
    "feels": [
      "Airy, soft, easy. A gentle step up from builder white.",
      "In north light: stays light and neutral. In south or west light: picks up warmth and looks almost like a warm white.",
      "Watch out: in a very bright room it can disappear and look like plain white. That is fine if you want calm."
    ],
    "rooms": [
      {
        "room": "Dark rooms and basements",
        "note": "Eggshell."
      },
      {
        "room": "Hallways and stairs",
        "note": "Satin."
      },
      {
        "room": "Rental units",
        "note": "Eggshell."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Swiss Coffee",
        "code": "Behr 12",
        "hex": "#F1EDE0",
        "role": "Trim"
      },
      {
        "name": "Cracked Pepper",
        "code": "Behr PPU18-01",
        "hex": "#4F5152",
        "role": "Doors"
      },
      {
        "name": "Sea Salt",
        "code": "SW 6204",
        "hex": "#CDD2CA",
        "role": "Bathroom"
      }
    ],
    "whereToGet": "Ask for Silver Drop Behr 790C-2 at The Home Depot. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Behr: Silver Drop Behr 790C-2",
        "url": "https://www.behr.com/colors/color-detail/790c-2"
      }
    ]
  },
  {
    "slug": "sea-salt-sw-6204",
    "name": "Sea Salt",
    "code": "SW 6204",
    "brand": "Sherwin-Williams",
    "hex": "#CDD2CA",
    "lrv": 63,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Green-gray-blue",
    "published": "2026-12-02",
    "headline": "Coastal, without the beach decor.",
    "dek": "We live by the water. Sea Salt shifts between soft green, gray and blue depending on the light, which is exactly how the water looks here. It is a favorite for baths and bedrooms.",
    "metaDescription": "Sea Salt SW 6204 by Sherwin-Williams, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/sea-salt-sw-6204/job.jpg",
    "roomCaption": "Color visualization of Sea Salt on an Alvarez Painters job photo (bright bedroom).",
    "feels": [
      "Fresh and restful. Like an open window on a cool morning.",
      "In north light: grayer and a little bluer. In south or west light: greener and softer.",
      "Watch out: it changes a lot through the day. If you want a color that looks the same at 8 a.m. and 8 p.m., this is not it."
    ],
    "rooms": [
      {
        "room": "Bathrooms",
        "note": "Satin."
      },
      {
        "room": "Primary bedrooms",
        "note": "Eggshell."
      },
      {
        "room": "Laundry rooms",
        "note": "Satin."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Alabaster",
        "code": "SW 7008",
        "hex": "#EDEAE0",
        "role": "Trim"
      },
      {
        "name": "Agreeable Gray",
        "code": "SW 7029",
        "hex": "#D1CBC1",
        "role": "Next room"
      },
      {
        "name": "Hale Navy",
        "code": "HC-154",
        "hex": "#434B56",
        "role": "Vanity"
      }
    ],
    "whereToGet": "Ask for Sea Salt SW 6204 at any Sherwin-Williams store. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Sherwin-Williams: Sea Salt SW 6204",
        "url": "https://www.sherwin-williams.com/en-us/color/color-family/green-paint-colors/sw6204-sea-salt"
      }
    ]
  },
  {
    "slug": "webster-green-hc-130",
    "name": "Webster Green",
    "code": "HC-130",
    "brand": "Benjamin Moore",
    "hex": "#64806C",
    "lrv": 20,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Color of the Year 2027",
    "published": "2026-12-02",
    "headline": "The confident green.",
    "dek": "Benjamin Moore's 2027 Color of the Year. It comes from their Historical Colors collection, so it feels classic, not trendy. A strong pick for one room that needs a personality.",
    "metaDescription": "Webster Green HC-130 by Benjamin Moore, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/webster-green-hc-130/job.jpg",
    "roomCaption": "Color visualization of Webster Green on an Alvarez Painters job photo (kitchen).",
    "feels": [
      "Rich and calm. Think library, garden, old house with good bones.",
      "In north light: deeper and moodier. Works well in a cozy den. In south or west light: brighter and more true green.",
      "Watch out: lRV 20 means it absorbs light. Plan good lamps and do not use it in a small dark hallway."
    ],
    "rooms": [
      {
        "room": "Dining rooms",
        "note": "Eggshell."
      },
      {
        "room": "Studies and dens",
        "note": "Matte or eggshell."
      },
      {
        "room": "Cabinets and built-ins",
        "note": "Satin."
      },
      {
        "room": "Front doors",
        "note": "Semi-gloss."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "White Dove",
        "code": "OC-17",
        "hex": "#EFEEE5",
        "role": "Walls"
      },
      {
        "name": "Revere Pewter",
        "code": "HC-172",
        "hex": "#CBC6B8",
        "role": "Next room"
      },
      {
        "name": "Urbane Bronze",
        "code": "SW 7048",
        "hex": "#54504A",
        "role": "Hardware tone"
      }
    ],
    "whereToGet": "Ask for Webster Green HC-130 at a Benjamin Moore retailer. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Benjamin Moore: Webster Green HC-130",
        "url": "https://www.benjaminmoore.com/en-us/paint-colors/color/hc-130/webster-green"
      }
    ]
  },
  {
    "slug": "hale-navy-hc-154",
    "name": "Hale Navy",
    "code": "HC-154",
    "brand": "Benjamin Moore",
    "hex": "#434B56",
    "lrv": 8,
    "use": "Interior and exterior",
    "issue": "Color file",
    "tag": "Gray navy",
    "published": "2026-12-02",
    "headline": "A use-anywhere navy.",
    "dek": "Benjamin Moore describes it as a navy with a classic maritime feel. In Hampton Roads that fits. It works on front doors, islands, vanities and shutters, and it makes white trim look sharper.",
    "metaDescription": "Hale Navy HC-154 by Benjamin Moore, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/hale-navy-hc-154/job.jpg",
    "roomCaption": "Color visualization of Hale Navy on an Alvarez Painters job photo (front door).",
    "feels": [
      "Steady, tailored, a little nautical.",
      "In north light: reads closer to charcoal. In south or west light: shows more of its blue.",
      "Watch out: dark colors need more coats and often a tinted primer. Budget the extra time."
    ],
    "rooms": [
      {
        "room": "Front doors",
        "note": "Semi-gloss."
      },
      {
        "room": "Kitchen islands",
        "note": "Satin."
      },
      {
        "room": "Bathroom vanities",
        "note": "Satin."
      },
      {
        "room": "Shutters",
        "note": "Satin."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "White Dove",
        "code": "OC-17",
        "hex": "#EFEEE5",
        "role": "Trim"
      },
      {
        "name": "Revere Pewter",
        "code": "HC-172",
        "hex": "#CBC6B8",
        "role": "Walls"
      },
      {
        "name": "Alabaster",
        "code": "SW 7008",
        "hex": "#EDEAE0",
        "role": "Soft white"
      }
    ],
    "whereToGet": "Ask for Hale Navy HC-154 at a Benjamin Moore retailer. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Benjamin Moore: Hale Navy HC-154",
        "url": "https://www.benjaminmoore.com/en-us/paint-colors/color/hc-154/hale-navy"
      }
    ]
  },
  {
    "slug": "urbane-bronze-sw-7048",
    "name": "Urbane Bronze",
    "code": "SW 7048",
    "brand": "Sherwin-Williams",
    "hex": "#54504A",
    "lrv": 8,
    "use": "Interior and exterior",
    "issue": "Color file",
    "tag": "Warm bronze-gray",
    "published": "2026-12-02",
    "headline": "Dark, but warm.",
    "dek": "Not black, not brown, not gray. It sits between them, so it plays well with wood, brass and stone. A great choice when you want contrast that does not feel harsh.",
    "metaDescription": "Urbane Bronze SW 7048 by Sherwin-Williams, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/urbane-bronze-sw-7048/job.jpg",
    "roomCaption": "Color visualization of Urbane Bronze on an Alvarez Painters job photo (exterior shutters).",
    "feels": [
      "Earthy, grown-up, cozy.",
      "In north light: looks closer to charcoal. In south or west light: shows its brown warmth.",
      "Watch out: shows dust and scuffs on doors more than a mid-tone. Use a scrubbable finish."
    ],
    "rooms": [
      {
        "room": "Interior doors",
        "note": "Semi-gloss."
      },
      {
        "room": "Accent walls",
        "note": "Eggshell."
      },
      {
        "room": "Exterior trim and windows",
        "note": "Satin."
      },
      {
        "room": "Lower cabinets",
        "note": "Satin."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Alabaster",
        "code": "SW 7008",
        "hex": "#EDEAE0",
        "role": "Trim"
      },
      {
        "name": "Agreeable Gray",
        "code": "SW 7029",
        "hex": "#D1CBC1",
        "role": "Walls"
      },
      {
        "name": "Celery",
        "code": "SW 6421",
        "hex": "#E0DDBD",
        "role": "Soft color"
      }
    ],
    "whereToGet": "Ask for Urbane Bronze SW 7048 at any Sherwin-Williams store. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Sherwin-Williams: Urbane Bronze SW 7048",
        "url": "https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7048-urbane-bronze"
      }
    ]
  },
  {
    "slug": "cracked-pepper-ppu18-01",
    "name": "Cracked Pepper",
    "code": "Behr PPU18-01",
    "brand": "Behr",
    "hex": "#4F5152",
    "lrv": 8,
    "use": "Interior and exterior",
    "issue": "Color file",
    "tag": "Soft black",
    "published": "2026-12-02",
    "headline": "A soft black for doors and cabinets.",
    "dek": "Behr calls it a versatile soft black. It gives you the modern black-door look without the harshness of true black, and it is easy to get at Home Depot.",
    "metaDescription": "Cracked Pepper Behr PPU18-01 by Behr, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/cracked-pepper-ppu18-01/job.jpg",
    "roomCaption": "Color visualization of Cracked Pepper on an Alvarez Painters job photo (exterior siding).",
    "feels": [
      "Modern, clean, graphic.",
      "In north light: cool and crisp. In south or west light: softens toward a deep charcoal.",
      "Watch out: every brush mark shows on a dark semi-gloss. This is a job for a good sprayer or a careful hand."
    ],
    "rooms": [
      {
        "room": "Interior doors",
        "note": "Semi-gloss."
      },
      {
        "room": "Cabinets",
        "note": "Satin."
      },
      {
        "room": "Powder rooms",
        "note": "Eggshell."
      },
      {
        "room": "Railings",
        "note": "Semi-gloss."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Swiss Coffee",
        "code": "Behr 12",
        "hex": "#F1EDE0",
        "role": "Walls"
      },
      {
        "name": "Silver Drop",
        "code": "Behr 790C-2",
        "hex": "#DDDACF",
        "role": "Light neutral"
      },
      {
        "name": "Celery",
        "code": "SW 6421",
        "hex": "#E0DDBD",
        "role": "Soft color"
      }
    ],
    "whereToGet": "Ask for Cracked Pepper Behr PPU18-01 at The Home Depot. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Behr: Cracked Pepper Behr PPU18-01",
        "url": "https://www.behr.com/colors/color-detail/ppu18-01"
      }
    ]
  },
  {
    "slug": "pure-white-sw-7005",
    "name": "Pure White",
    "code": "SW 7005",
    "brand": "Sherwin-Williams",
    "hex": "#EDECE6",
    "lrv": 84,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Clean white",
    "published": "2026-12-04",
    "headline": "The one trim white that goes with everything.",
    "dek": "Sherwin-Williams describes it as a bright white with the slightest yellow undertone, so it never looks stark. It is on their Top 50 list and it works on trim, doors and ceilings next to any wall color in this guide.",
    "metaDescription": "Pure White SW 7005 by Sherwin-Williams, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/pure-white-sw-7005/job.jpg",
    "roomCaption": "Color visualization of Pure White on an Alvarez Painters job photo.",
    "feels": [
      "Crisp and clean without the cold, blue look of a true bright white.",
      "In north light: holds as a clean white. In south or west light: stays white; does not turn cream.",
      "Watch out: next to a creamy white cabinet or tub it can make them look yellow. Hold it against them first."
    ],
    "rooms": [
      {
        "room": "Trim and doors",
        "note": "Semi-gloss."
      },
      {
        "room": "Ceilings",
        "note": "Flat."
      },
      {
        "room": "Whole-unit walls",
        "note": "Eggshell."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Agreeable Gray",
        "code": "SW 7029",
        "hex": "#D1CBC1",
        "role": "Walls"
      },
      {
        "name": "Repose Gray",
        "code": "SW 7015",
        "hex": "#CCC9C0",
        "role": "Walls"
      },
      {
        "name": "Sea Salt",
        "code": "SW 6204",
        "hex": "#CDD2CA",
        "role": "Bath"
      }
    ],
    "whereToGet": "Ask for Pure White SW 7005 at any Sherwin-Williams store. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Sherwin-Williams: Pure White SW 7005",
        "url": "https://www.sherwin-williams.com/en-us/color/color-family/white-paint-colors/sw7005-pure-white"
      }
    ]
  },
  {
    "slug": "greek-villa-sw-7551",
    "name": "Greek Villa",
    "code": "SW 7551",
    "brand": "Sherwin-Williams",
    "hex": "#F0ECE2",
    "lrv": 84,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Warm white",
    "published": "2026-12-04",
    "headline": "Bright like white, warm like a color.",
    "dek": "A soft warm white from the Sherwin-Williams Top 50. In a middle-unit townhome with windows on only two sides, it keeps every room bright and still feels finished.",
    "metaDescription": "Greek Villa SW 7551 by Sherwin-Williams, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/greek-villa-sw-7551/job.jpg",
    "roomCaption": "Color visualization of Greek Villa on an Alvarez Painters job photo.",
    "feels": [
      "Sunny, soft, welcoming.",
      "In north light: its warmth balances cool light well. In south or west light: can lean slightly cream in strong sun.",
      "Watch out: next to cool gray tile it can look a little yellow. Pair it with warm floors and fixtures."
    ],
    "rooms": [
      {
        "room": "Living areas and stair halls",
        "note": "Eggshell."
      },
      {
        "room": "Bedrooms",
        "note": "Eggshell."
      },
      {
        "room": "Trim, for a softer look",
        "note": "Semi-gloss."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Pure White",
        "code": "SW 7005",
        "hex": "#EDECE6",
        "role": "Trim"
      },
      {
        "name": "Accessible Beige",
        "code": "SW 7036",
        "hex": "#D1C7B8",
        "role": "Accent"
      },
      {
        "name": "Sea Salt",
        "code": "SW 6204",
        "hex": "#CDD2CA",
        "role": "Bath"
      }
    ],
    "whereToGet": "Ask for Greek Villa SW 7551 at any Sherwin-Williams store. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Sherwin-Williams: Greek Villa SW 7551",
        "url": "https://www.sherwin-williams.com/en-us/color/color-family/white-paint-colors/sw7551-greek-villa"
      }
    ]
  },
  {
    "slug": "repose-gray-sw-7015",
    "name": "Repose Gray",
    "code": "SW 7015",
    "brand": "Sherwin-Williams",
    "hex": "#CCC9C0",
    "lrv": 58,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Light warm gray",
    "published": "2026-12-04",
    "headline": "Gray, but not cold.",
    "dek": "Listed first among the top interior colors on Sherwin-Williams' Top 50 page. It is a light warm gray that suits townhomes with gray floors, white kitchens and modern fixtures.",
    "metaDescription": "Repose Gray SW 7015 by Sherwin-Williams, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/repose-gray-sw-7015/job.jpg",
    "roomCaption": "Color visualization of Repose Gray on an Alvarez Painters job photo.",
    "feels": [
      "Quiet and modern.",
      "In north light: can look cooler and slightly blue-gray. In south or west light: soft warm gray.",
      "Watch out: with warm oak floors and tan carpet it can look flat. Choose Agreeable Gray or Accessible Beige there."
    ],
    "rooms": [
      {
        "room": "Living and kitchen",
        "note": "Eggshell."
      },
      {
        "room": "Hallways",
        "note": "Satin."
      },
      {
        "room": "Bedrooms",
        "note": "Eggshell."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Pure White",
        "code": "SW 7005",
        "hex": "#EDECE6",
        "role": "Trim"
      },
      {
        "name": "Silver Drop",
        "code": "Behr 790C-2",
        "hex": "#DDDACF",
        "role": "Lighter room"
      },
      {
        "name": "Sea Salt",
        "code": "SW 6204",
        "hex": "#CDD2CA",
        "role": "Bath"
      }
    ],
    "whereToGet": "Ask for Repose Gray SW 7015 at any Sherwin-Williams store. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Sherwin-Williams: Repose Gray SW 7015",
        "url": "https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7015-repose-gray"
      }
    ]
  },
  {
    "slug": "accessible-beige-sw-7036",
    "name": "Accessible Beige",
    "code": "SW 7036",
    "brand": "Sherwin-Williams",
    "hex": "#D1C7B8",
    "lrv": 58,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Warm beige",
    "published": "2026-12-04",
    "headline": "Beige is back, and this is the good one.",
    "dek": "Sherwin-Williams points to it as the warm alternative to gray, with a subtle glow homeowners love. Great for older townhomes with tan carpet, oak cabinets or beige tile.",
    "metaDescription": "Accessible Beige SW 7036 by Sherwin-Williams, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/accessible-beige-sw-7036/job.jpg",
    "roomCaption": "Color visualization of Accessible Beige on an Alvarez Painters job photo.",
    "feels": [
      "Cozy and warm.",
      "In north light: keeps warmth in cool rooms. In south or west light: rich and glowing.",
      "Watch out: next to cool gray tile or modern gray floors it can look muddy."
    ],
    "rooms": [
      {
        "room": "Living areas",
        "note": "Eggshell."
      },
      {
        "room": "Bedrooms",
        "note": "Eggshell."
      },
      {
        "room": "Dining",
        "note": "Eggshell."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Greek Villa",
        "code": "SW 7551",
        "hex": "#F0ECE2",
        "role": "Trim"
      },
      {
        "name": "Pure White",
        "code": "SW 7005",
        "hex": "#EDECE6",
        "role": "Trim"
      },
      {
        "name": "Edgecomb Gray",
        "code": "HC-173",
        "hex": "#D9D3C4",
        "role": "Lighter room"
      }
    ],
    "whereToGet": "Ask for Accessible Beige SW 7036 at any Sherwin-Williams store. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Sherwin-Williams: Accessible Beige SW 7036",
        "url": "https://www.sherwin-williams.com/en-us/color/color-family/neutral-paint-colors/sw7036-accessible-beige"
      }
    ]
  },
  {
    "slug": "pale-oak-oc-20",
    "name": "Pale Oak",
    "code": "OC-20",
    "brand": "Benjamin Moore",
    "hex": "#DDD9CE",
    "lrv": 69,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Light greige",
    "published": "2026-12-04",
    "headline": "Light, warm and a little elevated.",
    "dek": "Benjamin Moore describes its warm gray undertones as evoking white oak. Lighter than Agreeable Gray, so it is ideal for middle units and small rooms.",
    "metaDescription": "Pale Oak OC-20 by Benjamin Moore, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/pale-oak-oc-20/job.jpg",
    "roomCaption": "Color visualization of Pale Oak on an Alvarez Painters job photo.",
    "feels": [
      "Soft, calm, quietly upscale.",
      "In north light: stays light; reads a little grayer. In south or west light: warm, nearly off-white.",
      "Watch out: in a very bright room it can read as plain white. That is fine if you want calm."
    ],
    "rooms": [
      {
        "room": "Whole-unit walls",
        "note": "Eggshell."
      },
      {
        "room": "Bedrooms",
        "note": "Eggshell."
      },
      {
        "room": "Ceilings, for a soft look",
        "note": "Flat."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Pure White",
        "code": "SW 7005",
        "hex": "#EDECE6",
        "role": "Trim"
      },
      {
        "name": "Agreeable Gray",
        "code": "SW 7029",
        "hex": "#D1CBC1",
        "role": "Deeper wall"
      },
      {
        "name": "Sea Salt",
        "code": "SW 6204",
        "hex": "#CDD2CA",
        "role": "Bath"
      }
    ],
    "whereToGet": "Ask for Pale Oak OC-20 at a Benjamin Moore retailer. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Benjamin Moore: Pale Oak OC-20",
        "url": "https://www.benjaminmoore.com/en-us/paint-colors/color/oc-20/pale-oak"
      }
    ]
  },
  {
    "slug": "edgecomb-gray-hc-173",
    "name": "Edgecomb Gray",
    "code": "HC-173",
    "brand": "Benjamin Moore",
    "hex": "#D9D3C4",
    "lrv": 63,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Soft greige",
    "published": "2026-12-04",
    "headline": "The go-to neutral for a welcoming home.",
    "dek": "Benjamin Moore calls it a go-to neutral that refreshes a space with a warm, welcoming feeling. It sits between beige and gray, so it fits almost any existing finish.",
    "metaDescription": "Edgecomb Gray HC-173 by Benjamin Moore, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/edgecomb-gray-hc-173/job.jpg",
    "roomCaption": "Color visualization of Edgecomb Gray on an Alvarez Painters job photo.",
    "feels": [
      "Warm, welcoming, classic.",
      "In north light: holds its warmth. In south or west light: soft, light beige.",
      "Watch out: with very yellow wood it can lean slightly green. Test next to the floors."
    ],
    "rooms": [
      {
        "room": "Living and stair halls",
        "note": "Eggshell."
      },
      {
        "room": "Bedrooms",
        "note": "Eggshell."
      },
      {
        "room": "Exterior trim (check HOA)",
        "note": "Satin."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Pure White",
        "code": "SW 7005",
        "hex": "#EDECE6",
        "role": "Trim"
      },
      {
        "name": "Accessible Beige",
        "code": "SW 7036",
        "hex": "#D1C7B8",
        "role": "Deeper wall"
      },
      {
        "name": "Pale Oak",
        "code": "OC-20",
        "hex": "#DDD9CE",
        "role": "Lighter room"
      }
    ],
    "whereToGet": "Ask for Edgecomb Gray HC-173 at a Benjamin Moore retailer. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Benjamin Moore: Edgecomb Gray HC-173",
        "url": "https://www.benjaminmoore.com/en-us/paint-colors/color/hc-173/edgecomb-gray"
      }
    ]
  },
  {
    "slug": "polar-bear-75",
    "name": "Polar Bear",
    "code": "Behr 75",
    "brand": "Behr",
    "hex": "#F5F4EC",
    "lrv": 90,
    "use": "Interior",
    "issue": "Color file",
    "tag": "Bright white",
    "published": "2026-12-04",
    "headline": "The bright white you can buy tonight.",
    "dek": "Behr calls it one of their most popular whites. Easy to find at The Home Depot, easy to match and easy to touch up. A strong standard white for rentals.",
    "metaDescription": "Polar Bear Behr 75 by Behr, explained by Alvarez Painters in Hampton Roads: how it feels, where to use it, what to pair it with, and how to test it before you paint.",
    "room": "/colors/polar-bear-75/job.jpg",
    "roomCaption": "Color visualization of Polar Bear on an Alvarez Painters job photo.",
    "feels": [
      "Bright, fresh, airy.",
      "In north light: can read slightly cool. Pair with warm lighting. In south or west light: clean and bright.",
      "Watch out: at LRV 90 it shows every smudge on walls in busy areas. Use satin in halls and kids' rooms."
    ],
    "rooms": [
      {
        "room": "Trim and doors",
        "note": "Semi-gloss."
      },
      {
        "room": "Ceilings",
        "note": "Flat."
      },
      {
        "room": "Rental walls",
        "note": "Eggshell or satin."
      }
    ],
    "pairingsNote": "How we pair it on our jobs. Trim, baseboards and doors stay Pure White SW 7005 semi-gloss unless the client asks otherwise.",
    "pairings": [
      {
        "name": "Silver Drop",
        "code": "Behr 790C-2",
        "hex": "#DDDACF",
        "role": "Walls"
      },
      {
        "name": "Agreeable Gray",
        "code": "SW 7029",
        "hex": "#D1CBC1",
        "role": "Walls"
      },
      {
        "name": "Sea Salt",
        "code": "SW 6204",
        "hex": "#CDD2CA",
        "role": "Bath"
      }
    ],
    "whereToGet": "Ask for Polar Bear Behr 75 at The Home Depot. We can also pick it up and match the sheen for you as part of your project.",
    "sources": [
      {
        "label": "Behr: Polar Bear Behr 75",
        "url": "https://www.behr.com/colors/color-detail/75"
      }
    ]
  }
];

const DEFAULT_TEST = [
  'Get a sample or a peel-and-stick swatch, at least 12 by 12 inches.',
  'Put it on two walls: one facing the window and one in shadow.',
  'Look at it in the morning, late afternoon and at night with your lamps on.',
  'Hold it next to what stays: floors, counters, trim and fabrics.',
  'Live with it for two or three days before you decide.'
];
for (const c of colors) if (!c.test) c.test = DEFAULT_TEST;

export function getColor(slug) {
  return colors.find((c) => c.slug === slug);
}
