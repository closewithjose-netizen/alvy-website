// Visual extras for blog posts: topic label, header photo and accent color.
// Photos are our own job photos unless noted.
const META = {
  'celery-sw-6421-color-of-the-year-2027-hampton-roads': { topic: 'Color', img: '/colors/celery-sw-6421/celery-living-room.jpg', accent: '#B9BE8E' },
  'commercial-painting-in-winter-hampton-roads': { topic: 'Commercial', img: '/work/hotel-commercial-wide.jpg', accent: '#24518F' },
  'what-to-paint-before-selling-your-home': { topic: 'Selling', img: '/work/porch-exterior.jpg', accent: '#567A5C' },
  'medical-office-painting-what-to-know': { topic: 'Commercial', img: '/work/wainscot-wide.jpg', accent: '#1F8A8A' },
  'light-paint-colors-make-small-rooms-feel-bigger': { topic: 'Color', img: '/work/after-living.jpg', accent: '#E2A93A' },
  'staining-wood-color-change-without-losing-the-grain': { topic: 'Wood & stain', img: '/work/staircase-white-oak.jpg', accent: '#8A5A3B' }
};

export function postMeta(slug) {
  return META[slug] || { topic: 'Field notes', img: '/work/room-arch.jpg', accent: '#567A5C' };
}
