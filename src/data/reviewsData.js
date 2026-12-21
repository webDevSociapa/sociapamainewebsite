/**
 * Verified client testimonials, Google-compliant Review JSON-LD builder,
 * and route eligibility helper shared across React and static HTML prerender.
 */

export const CLIENT_REVIEWS = [
  {
    id: 'surjya-meher',
    author: 'Surjya Meher',
    role: 'Chief Executive Officer — Tatva Health & Wellness (Kesari)',
    brand: 'Tatva / Kesari',
    datePublished: '2023-11-28',
    rating: 5,
    headline: 'IITF New Delhi Brand Stall & Marketing Synergy',
    quote:
      "Congratulation to Team Tatva for putting up such an amazing effort setting up our beautiful brand stall at the IITF'23, New Delhi. Special mention to our Sales & Marketing team and not to forget team Sociapa. This reflects our absolute synergy of our brand resonance.",
    image: 'images/review.jpg',
    alt: 'Surjya Meher appreciation post for Team Sociapa — Tatva Kesari IITF 23',
  },
  {
    id: 'sukhpreet-naz',
    author: 'Sukhpreet Naz',
    role: 'Brand Manager — Bonn Nutrients (Americana Coconut)',
    brand: 'Bonn Group / Americana',
    datePublished: '2024-06-15',
    rating: 5,
    headline: 'Inspiring Creative & CG Video Collaboration',
    quote:
      'It always inspires me to work with new projects day to day. Presenting our first CG video with Americana Coconut — thanks Team Sociapa and Dawinder Pal sir.',
    image: 'images/review2.jpg',
    alt: 'Sukhpreet Naz LinkedIn appreciation post for Team Sociapa — Americana Coconut',
  },
  {
    id: 'abhinav-chaubey',
    author: 'Abhinav Chaubey',
    role: 'L&D & Digital Marketing — Cool & Care SAS',
    brand: 'Cool & Care SAS',
    datePublished: '2025-02-10',
    rating: 5,
    headline: 'Exemplary Creative Design Delivery Under Stringent Timelines',
    quote:
      'On behalf of Cool & Care SAS, I would like to extend our sincere gratitude to the entire Creative Team at Sociapa for the exemplary work delivered on our recent design mandates — including the stunning artworks, meticulously crafted brochures, and other creative assets.',
    image: 'images/review3.jpg',
    alt: 'Abhinav Chaubey appreciation letter for Creative Team at Sociapa — Cool & Care SAS',
  },
  {
    id: 'harpriya-bains',
    author: 'Harpriya Bains',
    role: "Creator & Comedian — Nutrela × Sociapa Mother's Day Campaign",
    brand: 'Nutrela / Patanjali',
    datePublished: '2025-05-12',
    rating: 5,
    headline: 'Meaningful Brand Storytelling & Influencer Collaboration',
    quote:
      "It was an absolute pleasure to be a part of the Nutrela x Sociapa Mother's Day campaign. I'm so grateful to @sociapa.official and @mynutrela for choosing my voice for this meaningful narrative.",
    image: 'images/review4.png',
    alt: "Harpriya Bains testimonial for Nutrela x Sociapa Mother's Day campaign",
  },
];

export const REVIEW_ELIGIBLE_STATIC_PATHS = new Set([
  '/',
  '/about',
  '/our-services',
  '/best-creative-and-digital-agency-award',
  '/case-studies',
  '/pay-per-click-ppc-services-india',
  '/aggregator-platform-service',
  '/brand-identity-design',
  '/brand-strategy',
  '/consultation-idea',
  '/content-designing',
  '/creative-designing',
  '/best-digital-marketing-services-india',
  '/email-marketing-services',
  '/go-to-market',
  '/influencer-marketing-services',
  '/influencers-marketplace',
  '/best-packaging-design-agency-india',
  '/best-photography-services',
  '/product-unboxing-experience',
  '/best-pr-agency-india',
  '/gst-company-registration-services',
  '/registration-services',
  '/seo-aeo-geo',
  '/best-seo-agency-india',
  '/best-social-media-marketing-agency-india',
  '/videos',
  '/best-web-development-agency-india',
  '/geofencing',
  '/polygon',
  '/influencer-need',
  '/services-app-development',
  '/business-process-consultation',
  '/pay-per-click-advertising',
]);

const ELIGIBLE_CITY_SERVICE_PREFIXES = new Set([
  'digital-marketing',
  'packaging-and-design',
  'social-media-marketing',
  'seo-aeo-geo',
  'website-design-and-development',
  'video-production',
]);

export function normalizeAppPath(rawPath) {
  let clean = String(rawPath || '/').trim();
  clean = clean.replace(/^https?:\/\/[^/]+/i, '');
  clean = clean.replace(/^\/sociapareact(?=\/|$)/i, '');
  clean = clean.split('?')[0].split('#')[0];
  clean = clean.replace(/\/+$/, '') || '/';
  if (!clean.startsWith('/')) clean = `/${clean}`;
  return clean.toLowerCase();
}

export function isReviewEligiblePath(rawPath, citySlugSet = null) {
  const norm = normalizeAppPath(rawPath);

  if (REVIEW_ELIGIBLE_STATIC_PATHS.has(norm)) return true;
  if (norm.startsWith('/case-studies/')) return true;

  const parts = norm.slice(1).split('/').filter(Boolean);
  if (parts.length === 1 && norm.includes('-agency-in-')) {
    return true;
  }
  if (parts.length === 2 && ELIGIBLE_CITY_SERVICE_PREFIXES.has(parts[0])) {
    return true;
  }

  if (citySlugSet && citySlugSet.has(norm)) {
    return true;
  }

  return false;
}

export function buildReviewJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://sociapa.com/#reviews-entity',
    name: 'Sociapa — Digital Marketing & Creative Agency',
    url: 'https://sociapa.com/',
    image: 'https://sociapa.com/images/sociapa-og-preview.png',
    telephone: '+91-120-313-0443',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'BL-02, Sector 116',
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201306',
      addressCountry: 'IN',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      bestRating: '5',
      worstRating: '1',
      ratingCount: String(CLIENT_REVIEWS.length),
      reviewCount: String(CLIENT_REVIEWS.length),
    },
    review: CLIENT_REVIEWS.map((r) => ({
      '@type': 'Review',
      name: r.headline,
      datePublished: r.datePublished,
      reviewBody: r.quote,
      author: {
        '@type': 'Person',
        name: r.author,
        jobTitle: r.role,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
    })),
  };
}
