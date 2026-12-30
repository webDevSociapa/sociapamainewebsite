/**
 * Post-build prerender script for route-specific SEO metadata, semantic H1/content, and 404.html.
 * Generates dist/<route>/index.html for all legacy, city, blog, case study, and app routes
 * so crawlers and initial HTTP requests receive exact single meta tags + H1/content before JS boots.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cityServicePagesData } from '../src/data/cityServicePagesData.js';
import { isReviewEligiblePath, buildReviewJsonLd, normalizeAppPath } from '../src/data/reviewsData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  throw new Error(`Base dist/index.html not found at ${baseHtmlPath}`);
}

let baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
const basePrefix = baseHtml.includes('/sociapareact/assets/') ? '/sociapareact/' : '/';
if (baseHtml.includes('%BASE_URL%')) {
  baseHtml = baseHtml.replace(/%BASE_URL%/g, basePrefix);
  fs.writeFileSync(baseHtmlPath, baseHtml, 'utf8');
}

// Read Vite manifest so each pre-rendered route preloads its exact JS/CSS chunk in <head>
let viteManifest = null;
const manifestPath = path.join(distDir, '.vite', 'manifest.json');
if (fs.existsSync(manifestPath)) {
  try {
    viteManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch {
    viteManifest = null;
  }
}

const slugToManifestEntry = {
  about: 'src/pages/AboutUs.jsx',
  'our-services': 'src/pages/Services.jsx',
  'contact-us': 'src/pages/ContactUs.jsx',
  contact: 'src/pages/ContactUs.jsx',
  'influencers-marketplace': 'src/pages/Influencer.jsx',
  blog: 'src/pages/Blog.jsx',
  career: 'src/pages/Career.jsx',
  'best-creative-and-digital-agency-award': 'src/pages/Awards.jsx',
  'sociapas-press-release': 'src/pages/PressRelease.jsx',
  'free-website-audit': 'src/pages/Audit.jsx',
  stories: 'src/pages/Stories.jsx',
  'case-studies': 'src/pages/CaseStudies.jsx',
  2026: 'src/pages/Calendar2026.jsx',
  'calendar-2026': 'src/pages/CalendarViewer.jsx',
  'sociapa-profile': 'src/pages/CompanyProfile.jsx',
  'ecommerce-profile': 'src/pages/EcommerceProfile.jsx',
  'brand-guidelines': 'src/pages/BrandGuidelines.jsx',
  'pay-per-click-ppc-services-india': 'src/pages/AdExperience.jsx',
  'aggregator-platform-service': 'src/pages/AggregatorPlatform.jsx',
  'brand-identity-design': 'src/pages/BrandIdentityDesign.jsx',
  'brand-strategy': 'src/pages/BrandStrategy.jsx',
  'consultation-idea': 'src/pages/ConsultationIdea.jsx',
  'content-designing': 'src/pages/ContentDevelopment.jsx',
  'creative-designing': 'src/pages/CreativeDesigning.jsx',
  'best-digital-marketing-services-india': 'src/pages/DigitalMarketing.jsx',
  'email-marketing-services': 'src/pages/EmailMarketing.jsx',
  'go-to-market': 'src/pages/GoToMarket.jsx',
  'influencer-marketing-services': 'src/pages/InfluencerMarketing.jsx',
  'best-packaging-design-agency-india': 'src/pages/PackagingDesign.jsx',
  'best-photography-services': 'src/pages/Photography.jsx',
  'product-unboxing-experience': 'src/pages/ProductUnboxing.jsx',
  'best-pr-agency-india': 'src/pages/PublicRelation.jsx',
  'gst-company-registration-services': 'src/pages/RegistrationServices.jsx',
  'registration-services': 'src/pages/RegistrationServices.jsx',
  'seo-aeo-geo': 'src/pages/SeoAeoGeo.jsx',
  'best-seo-agency-india': 'src/pages/SeoAeoGeo.jsx',
  'best-social-media-marketing-agency-india': 'src/pages/SocialMediaMarketing.jsx',
  videos: 'src/pages/VideoProduction.jsx',
  'best-web-development-agency-india': 'src/pages/WebDevelopment.jsx',
  geofencing: 'src/pages/Geofencing.jsx',
  polygon: 'src/pages/Polygon.jsx',
  'influencer-need': 'src/pages/InfluencerNeed.jsx',
  'services-app-development': 'src/pages/AppDevelopment.jsx',
  'privacy-policy': 'src/pages/PrivacyPolicy.jsx',
  'terms-condition': 'src/pages/TermsCondition.jsx',
  sitemap: 'src/pages/Sitemap.jsx',
};

function resolveManifestEntryForSlug(slug) {
  if (slugToManifestEntry[slug]) return slugToManifestEntry[slug];
  if (slug === 'case-studies' || slug.startsWith('case-studies/')) return 'src/pages/CaseStudies.jsx';
  if (slug.startsWith('blog/')) return 'src/pages/BlogDetail.jsx';
  const parts = slug.split('/').filter(Boolean);
  if (parts.length === 2) return 'src/pages/CityServicePage.jsx';
  return 'src/components/DynamicRouteHandler.jsx';
}

function getRouteAssetTags(slug) {
  if (!viteManifest) return '';
  const entryKey = resolveManifestEntryForSlug(slug);
  const visited = new Set();
  const jsFiles = new Set();
  const cssFiles = new Set();

  function walk(key) {
    if (!key || visited.has(key) || !viteManifest[key]) return;
    visited.add(key);
    const chunk = viteManifest[key];
    if (chunk.file) jsFiles.add(chunk.file);
    if (Array.isArray(chunk.css)) chunk.css.forEach((c) => cssFiles.add(c));
    if (Array.isArray(chunk.imports)) chunk.imports.forEach(walk);
  }
  walk(entryKey);

  const tags = [];
  for (const css of cssFiles) {
    const href = `${basePrefix}${css}`;
    if (!baseHtml.includes(href)) {
      tags.push(`  <link rel="stylesheet" crossorigin href="${href}" />`);
    }
  }
  for (const js of jsFiles) {
    const href = `${basePrefix}${js}`;
    if (!baseHtml.includes(href)) {
      tags.push(`  <link rel="modulepreload" crossorigin href="${href}" />`);
    }
  }
  return tags.length ? `\n${tags.join('\n')}` : '';
}

function readJson(relPath) {
  const fullPath = path.join(rootDir, relPath);
  const raw = fs.readFileSync(fullPath, 'utf8').replace(/^\uFEFF/, '');
  return JSON.parse(raw);
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function cleanCanonical(url, fallbackSlug) {
  const raw = (url || `https://sociapa.com/${fallbackSlug}`).trim();
  const nonWww = raw.replace('https://www.sociapa.com', 'https://sociapa.com');
  return nonWww === 'https://sociapa.com/' ? nonWww : nonWww.replace(/\/+$/, '');
}

function deriveH1(explicitH1, title) {
  if (explicitH1 && String(explicitH1).trim()) return String(explicitH1).trim();
  return String(title || 'Sociapa — Digital Marketing & Brand Agency')
    .replace(/\s*[|\-—–]\s*Sociapa.*$/i, '')
    .trim();
}

function injectPrerenderBody(html, h1Text, descText, is404 = false) {
  const escapedH1 = escapeHtml(h1Text);
  const escapedDesc = escapeHtml(descText);
  const srOnlyStyle = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;';
  const bodyHtml = is404
    ? `    <main id="prerender-route-shell" style="max-width:960px;margin:0 auto;padding:120px 24px 64px;font-family:Inter,Outfit,system-ui,sans-serif;color:#111827;text-align:center;">
      <h1 style="font-size:2.5rem;line-height:1.2;font-weight:800;margin:0 0 16px;color:#D20C0C;">${escapedH1}</h1>
      <p style="font-size:1.05rem;line-height:1.7;color:#4b5563;margin:0 0 28px;">${escapedDesc}</p>
      <a href="${basePrefix}" style="display:inline-block;background:#D20C0C;color:#fff;padding:12px 26px;border-radius:999px;font-weight:700;text-decoration:none;">Return to Home</a>
    </main>`
    : `    <main id="prerender-route-shell" aria-busy="true" style="min-height:75vh;display:flex;align-items:center;justify-content:center;">
      <div style="position:fixed;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#c10306 0%,#ff3b30 50%,#c10306 100%);z-index:999999;pointer-events:none;"></div>
      <div aria-hidden="true" style="width:34px;height:34px;border-radius:50%;border:3px solid rgba(210,12,12,0.15);border-top-color:#d20c0c;animation:shellSpin 0.7s linear infinite;"></div>
      <style>@keyframes shellSpin{to{transform:rotate(360deg)}}</style>
      <h1 style="${srOnlyStyle}">${escapedH1}</h1>
      <p style="${srOnlyStyle}">${escapedDesc}</p>
      <nav aria-label="Primary links" style="${srOnlyStyle}">
        <a href="${basePrefix}">Home</a>
        <a href="${basePrefix}our-services">Services</a>
        <a href="${basePrefix}case-studies">Case Studies</a>
        <a href="${basePrefix}blog">Blog</a>
        <a href="${basePrefix}contact-us">Contact Us</a>
      </nav>
    </main>`;

  let out = html.replace(/<div class="critical-shell-hero">[\s\S]*?<\/div>/i, bodyHtml);
  out = out.replace(/class="critical-shell-logo"/i, 'class="critical-shell-logo" style="color:transparent;"');
  return out;
}

const legacyMeta = readJson('src/data/legacySeoMeta.json');
const cities = readJson('src/data/citiesData.json');
const blogs = readJson('src/data/blogsDetailData.json');
const cityPathSet = new Set(cities.map((c) => normalizeAppPath(c.path || '')).filter((p) => p && p !== '/'));
const reviewSchemaScriptTag = `\n  <script type="application/ld+json" data-rh="true" data-sociapa-reviews="true">${JSON.stringify(buildReviewJsonLd())}</script>`;

const routes = new Map();

// 1. Legacy routes
for (const [key, entry] of Object.entries(legacyMeta)) {
  if (key === 'index' || key === '/') continue;
  const slug = key.trim().replace(/^\/+/, '');
  if (!slug) continue;
  const title = (entry.title || '').trim();
  const description = (entry.description || '').trim();
  routes.set(slug, {
    slug,
    title,
    description,
    h1: deriveH1(entry.h1, title),
    canonical: cleanCanonical(entry.canonical, slug),
    ogTitle: (entry.ogTitle || title).trim(),
    ogDescription: (entry.ogDescription || description).trim(),
  });
}

// 2. City pages
for (const city of cities) {
  const slug = (city.path || '').trim().replace(/^\/+/, '');
  if (slug && !routes.has(slug)) {
    const title = (city.title || '').trim();
    const description = (city.description || '').trim();
    routes.set(slug, {
      slug,
      title,
      description,
      h1: deriveH1(city.h1, title),
      canonical: `https://sociapa.com/${slug}`,
      ogTitle: title,
      ogDescription: description,
    });
  }
}

// 3. Blog detail pages (both /<slug> and /blog/<slug>)
for (const [key, blog] of Object.entries(blogs)) {
  const slug = key.trim().replace(/^\/+/, '');
  if (!slug) continue;
  const title = (blog.meta_title || blog.seo?.title || blog.title || 'Sociapa Blog Insights').trim();
  const description = (
    blog.meta_description ||
    blog.seo?.metaDescription ||
    blog.description ||
    'Read industry insights and digital marketing strategies from Sociapa experts.'
  ).trim();
  const h1 = (blog.title || deriveH1('', title)).trim();

  if (!routes.has(slug)) {
    routes.set(slug, {
      slug,
      title,
      description,
      h1,
      canonical: `https://sociapa.com/${slug}`,
      ogTitle: title,
      ogDescription: description,
    });
  }

  const blogRouteSlug = `blog/${slug}`;
  routes.set(blogRouteSlug, {
    slug: blogRouteSlug,
    title,
    description,
    h1,
    canonical: `https://sociapa.com/${slug}`,
    ogTitle: title,
    ogDescription: description,
  });
}

// 4. Case Studies detail pages & App routes
const extraPages = {
  'case-studies': {
    title: 'Proven FMCG & Digital Marketing Case Studies — Sociapa',
    h1: 'Proven FMCG & Digital Marketing Case Studies',
    description:
      'Explore how Sociapa transforms brands and delivers results. Real case studies across FMCG, celebrity launches, packaging design, and performance marketing.',
    canonical: 'https://sociapa.com/case-studies',
  },
  'case-studies/product-launch': {
    title: 'Mint ChocOn National Celebrity Launch Case Study — Sociapa',
    h1: 'Mint ChocOn — National Celebrity Launch Case Study',
    description: 'Mint Nahi Hint Hai campaign starring Janhvi Kapoor — nationwide product launch & integrated marketing by Sociapa.',
    canonical: 'https://sociapa.com/case-studies/product-launch',
  },
  'case-studies/packaging': {
    title: 'Sebum Clinical Skincare Packaging Design Case Study — Sociapa',
    h1: 'Sebum — Modern Clinical Skincare Packaging Case Study',
    description: 'Clinical skincare packaging architecture, dieline engineering, and brand identity design by Sociapa.',
    canonical: 'https://sociapa.com/case-studies/packaging',
  },
  'case-studies/influencer-campaign': {
    title: 'Apis India Celebrity & Influencer Campaign Case Study — Sociapa',
    h1: 'Apis — Influencer Phase 1 & Festive Case Study',
    description: '2.0M+ reach featuring Ranveer Brar, Zakir Khan & top food creators crafted by Sociapa.',
    canonical: 'https://sociapa.com/case-studies/influencer-campaign',
  },
  'case-studies/tupperware': {
    title: 'Tupperware Festive Influencer Campaign Case Study — Sociapa',
    h1: 'Tupperware — The Great Tupperware Festival Case Study',
    description: 'Creator-led storytelling turning a festive sale into viral household engagement by Sociapa.',
    canonical: 'https://sociapa.com/case-studies/tupperware',
  },
  'case-studies/digital': {
    title: 'French Essence Digital Marketing Case Study — Sociapa',
    h1: 'French Essence — Digital Transformation Case Study',
    description: 'Integrated digital brand building, social media growth, and fragrance storytelling by Sociapa.',
    canonical: 'https://sociapa.com/case-studies/digital',
  },
  'case-studies/performance': {
    title: 'Bikano Performance Marketing & ROI Case Study — Sociapa',
    h1: 'Bikano — High-ROAS Performance Marketing Case Study',
    description: 'Scalable e-commerce and marketplace growth performance campaigns by Sociapa.',
    canonical: 'https://sociapa.com/case-studies/performance',
  },
  'case-studies/ai-video': {
    title: 'Bonn Group AI Video Commercial Case Study — Sociapa',
    h1: 'Bonn — Award-Winning AI Video Production Case Study',
    description: 'MADEX Gold winning AI-generated advertising commercial engineered by Sociapa.',
    canonical: 'https://sociapa.com/case-studies/ai-video',
  },
  'case-studies/gyan-dairy': {
    title: 'Dairy Brand Social Media Marketing Case Study: Gyan Dairy | Sociapa',
    h1: 'Gyan Dairy Case Study: How a Dairy Brand Turned a Purity Claim into Proof',
    description: 'How Sociapa grew Gyan Dairy’s social community 3.1x with 9.29M engagements, 920.9M impressions, and 4x quick-commerce sales.',
    canonical: 'https://sociapa.com/case-studies/gyan-dairy',
  },
  'case-studies/social-media': {
    title: 'Social Media Marketing Case Study: Gyan Dairy | Sociapa',
    h1: 'Gyan Dairy — Social Media & Performance Case Study',
    description: 'Education-led social media & performance growth: 9.29M engagements, 124.4M video views and 3.1x community growth in 13 months.',
    canonical: 'https://sociapa.com/case-studies/gyan-dairy',
  },
  'case-studies/bonn-quick-commerce': {
    title: 'Bonn Quick Commerce Launch Case Study | Blinkit, Zepto, Swiggy Instamart & Flipkart Minutes | Sociapa',
    h1: 'Taking India’s First Desi Twist Breads from Launch Day to Four Quick Commerce Platforms',
    description: 'See how Sociapa launched Bonn’s Desi Twist breads on Blinkit, Zepto, Flipkart Minutes and Swiggy Instamart across 8+ cities, delivering 10.2 Cr+ impressions and 19.7 L+ clicks at a 1.93% CTR.',
    canonical: 'https://sociapa.com/case-studies/bonn-quick-commerce',
  },
  'case-studies/americana-world-coconut-day': {
    title: 'Americana World Coconut Day Campaign Case Study | #TheCrunchOfIndia | Sociapa',
    h1: 'Americana × World Coconut Day: How the OG Coconut Cookie Turned a One-Day Occasion into a Seven-Day Brand Story',
    description: 'How Sociapa helped Americana own World Coconut Day: 640M+ potential reach, 272 publications, 3.1M social reach and #TheCrunchOfIndia trending on X with 9.2M impressions and 84.1% positive sentiment.',
    canonical: 'https://sociapa.com/case-studies/americana-world-coconut-day',
  },
  'case-studies/tupperware-har-diwali-tupperware-wali': {
    title: 'Tupperware #HarDiwaliTupperwareWali Diwali Campaign Case Study | Celebrity, PR & Social | Sociapa',
    h1: 'Tupperware #HarDiwaliTupperwareWali: One Festive Idea Amplified Across Celebrity, Newsrooms, Creators and X',
    description: 'How Sociapa made Tupperware’s 80-year legacy feel relevant this Diwali: Dia Mirza film, Instamart launch, 380 publications, 3.55M social views and #HarDiwaliTupperwareWali trending on X.',
    canonical: 'https://sociapa.com/case-studies/tupperware-har-diwali-tupperware-wali',
  },
  'calendar-2026': {
    title: 'Sociapa – Social Media & Marketing Calendar 2027 | Digital Marketing Agency India',
    h1: 'Social Media & Marketing Calendar 2027',
    description:
      "Explore Sociapa's complete 2027 Social Media & Marketing Calendar. Month-by-month guide to important dates, festivals, campaigns, and commercial moments for brands in India.",
    canonical: 'https://sociapa.com/calendar-2026',
  },
  'sociapa-profile': {
    title: 'Sociapa – Brand & Creative Portfolio 2026 | Digital Marketing Agency India',
    h1: 'Sociapa — Brand & Creative Portfolio 2026',
    description:
      'Full-service brand & creative agency – digital marketing, social media, packaging, photography, SEO/AEO/GEO and PR. 100+ brands. 7+ years.',
    canonical: 'https://sociapa.com/sociapa-profile',
  },
  'ecommerce-profile': {
    title: 'Sociapa – E-commerce & Quick Commerce Portfolio 2026 | Quick Commerce Listing',
    h1: 'Sociapa E-commerce & Quick Commerce Portfolio 2026 – Quick Commerce Listing',
    description:
      "Sociapa's e-commerce and quick commerce creative portfolio: listing images, A+ and B+ content, PDP banners and performance ads for Blinkit, Zepto, Swiggy Instamart, Amazon, Flipkart, BigBasket and Tata 1mg.",
    canonical: 'https://sociapa.com/ecommerce-profile',
  },
  'brand-guidelines': {
    title: 'Sociapa Group Brand Guidelines & Official Logo Kit (PNG, SVG, PDF)',
    h1: 'Sociapa Group Brand Guidelines & Logo Kit',
    description:
      'Download the official Sociapa Group Brand Guidelines PDF and complete logo kit in PNG, SVG, PDF, WebP and favicon formats for Sociapa, Brand Studio, Sociapa News and Influencer Network.',
    canonical: 'https://sociapa.com/brand-guidelines',
  },
  '2026': {
    title: 'Social Media Calendar 2026 | Upcoming Dates & Campaigns | Sociapa',
    h1: 'Social Media Calendar 2026',
    description:
      'Stay tuned for the Sociapa 2026 Social Media Calendar – your complete guide to important dates, festivals, events, and campaign opportunities for brands in India.',
    canonical: 'https://sociapa.com/2026',
  },
};

const csAliases = {
  'case-studies/mint-chocon': extraPages['case-studies/product-launch'],
  'case-studies/sebum-skincare': extraPages['case-studies/packaging'],
  'case-studies/apis-influencer': extraPages['case-studies/influencer-campaign'],
  'case-studies/tupperware-influencer': extraPages['case-studies/tupperware'],
  'case-studies/french-essence': extraPages['case-studies/digital'],
  'case-studies/bikano-performance': extraPages['case-studies/performance'],
  'case-studies/bonn-ai-video': extraPages['case-studies/ai-video'],
  'case-studies/gyan': extraPages['case-studies/gyan-dairy'],
  'case-studies/social_media': extraPages['case-studies/social-media'],
  'case-studies/bonn-ecommerce': extraPages['case-studies/bonn-quick-commerce'],
  'case-studies/americana': extraPages['case-studies/americana-world-coconut-day'],
  'case-studies/tupperware-diwali': extraPages['case-studies/tupperware-har-diwali-tupperware-wali'],
};

for (const [slug, page] of Object.entries({ ...extraPages, ...csAliases })) {
  routes.set(slug, {
    slug,
    title: page.title,
    h1: page.h1,
    description: page.description,
    canonical: page.canonical,
    ogTitle: page.title,
    ogDescription: page.description,
  });
}

// 5. Nested Service x City SEO landing pages (66 routes)
for (const [routePath, page] of Object.entries(cityServicePagesData)) {
  const slug = String(routePath || '').trim().replace(/^\/+/, '');
  if (!slug || routes.has(slug)) continue;
  const title = (page.title || '').trim();
  const description = (page.description || '').trim();
  routes.set(slug, {
    slug,
    title,
    h1: deriveH1(page.h1, title),
    description,
    canonical: cleanCanonical(page.canonical, slug),
    ogTitle: title,
    ogDescription: description,
  });
}

let generatedCount = 0;

for (const info of routes.values()) {
  if (info.slug === 'admin') continue;

  const targetDir = path.join(distDir, info.slug);
  fs.mkdirSync(targetDir, { recursive: true });
  const targetFile = path.join(targetDir, 'index.html');

  const escapedTitle = escapeHtml(info.title);
  const escapedDesc = escapeHtml(info.description);
  const escapedOgTitle = escapeHtml(info.ogTitle || info.title);
  const escapedOgDesc = escapeHtml(info.ogDescription || info.description);
  const canonicalUrl = escapeHtml(info.canonical);

  let html = baseHtml;
  html = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title data-rh="true">${escapedTitle}</title>`);
  html = html.replace(/<meta\b[^>]*name=["']description["'][^>]*>/i, `<meta data-rh="true" name="description" content="${escapedDesc}" />`);
  html = html.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/i, `<link data-rh="true" rel="canonical" href="${canonicalUrl}" />`);
  html = html.replace(/<meta\b[^>]*property=["']og:title["'][^>]*>/i, `<meta data-rh="true" property="og:title" content="${escapedOgTitle}" />`);
  html = html.replace(/<meta\b[^>]*property=["']og:description["'][^>]*>/i, `<meta data-rh="true" property="og:description" content="${escapedOgDesc}" />`);
  html = html.replace(/<meta\b[^>]*property=["']og:url["'][^>]*>/i, `<meta data-rh="true" property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta\b[^>]*name=["']twitter:title["'][^>]*>/i, `<meta data-rh="true" name="twitter:title" content="${escapedOgTitle}" />`);
  html = html.replace(/<meta\b[^>]*name=["']twitter:description["'][^>]*>/i, `<meta data-rh="true" name="twitter:description" content="${escapedOgDesc}" />`);
  if (info.slug === 'sitemap') {
    if (/<meta\b[^>]*name=["']robots["'][^>]*>/i.test(html)) {
      html = html.replace(/<meta\b[^>]*name=["']robots["'][^>]*>/i, '<meta data-rh="true" name="robots" content="noindex, follow" />');
    } else {
      html = html.replace(/(<meta\b[^>]*name=["']description["'][^>]*>)/i, '$1\n  <meta data-rh="true" name="robots" content="noindex, follow" />');
    }
  }
  html = injectPrerenderBody(html, info.h1, info.description, false);
  const routeAssetTags = getRouteAssetTags(info.slug);
  if (routeAssetTags) {
    html = html.replace('</head>', `${routeAssetTags}\n</head>`);
  }
  if (isReviewEligiblePath(`/${info.slug}`, cityPathSet)) {
    html = html.replace('</head>', `${reviewSchemaScriptTag}\n</head>`);
  }

  fs.writeFileSync(targetFile, html, 'utf8');
  generatedCount++;
}

// Inject verified Review schema into root Home HTML (dist/index.html)
if (!baseHtml.includes('data-sociapa-reviews="true"')) {
  const homeHtml = baseHtml.replace('</head>', `${reviewSchemaScriptTag}\n</head>`);
  fs.writeFileSync(baseHtmlPath, homeHtml, 'utf8');
}

// 5. Generate real dist/404.html for HTTP 404 responses (prevents soft-404)
let notFoundHtml = baseHtml;
notFoundHtml = notFoundHtml.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, '<title data-rh="true">404 — Page Not Found | Sociapa</title>');
notFoundHtml = notFoundHtml.replace(/<meta\b[^>]*name=["']description["'][^>]*>/i, '<meta data-rh="true" name="description" content="The requested page could not be found on Sociapa." />');
notFoundHtml = notFoundHtml.replace(/\s*<link\b[^>]*rel=["']canonical["'][^>]*>/i, '');
if (/<meta\b[^>]*name=["']robots["'][^>]*>/i.test(notFoundHtml)) {
  notFoundHtml = notFoundHtml.replace(/<meta\b[^>]*name=["']robots["'][^>]*>/i, '<meta data-rh="true" name="robots" content="noindex, follow" />');
} else {
  notFoundHtml = notFoundHtml.replace(/(<meta\b[^>]*name=["']description["'][^>]*>)/i, '$1\n  <meta data-rh="true" name="robots" content="noindex, follow" />');
}
notFoundHtml = injectPrerenderBody(notFoundHtml, '404 — Page Not Found', 'Sorry, the page you are looking for does not exist or may have been moved.', true);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(`[generate-route-html] Generated ${generatedCount} route HTML files + dist/404.html.`);
