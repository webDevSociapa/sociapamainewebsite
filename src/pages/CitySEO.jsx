import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import legacySeoMeta from '../data/legacySeoMeta.json';
import './CitySEO.css';

const CitySEO = ({ seoData }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!seoData) {
    return (
      <div className="container mt-5 text-center cityseo-not-found">
        <h1>Content Not Found</h1>
      </div>
    );
  }

  const cleanPath = (seoData.path || '').trim();
  const slug = cleanPath.replace(/^\//, '');
  const legacy = legacySeoMeta[slug] || legacySeoMeta[slug.toLowerCase()];
  const pageTitle = (legacy && legacy.title) || seoData.title || 'Digital Marketing Agency | Sociapa';
  const pageDesc = (legacy && legacy.description) || seoData.description || '';
  const pageCanon = `https://sociapa.com${cleanPath}`;

  // Design 3 (Bold Brand Red Band): page title lives in the band — drop the
  // duplicate h1 from the migrated content so exactly one h1 remains (in the band).
  const contentHtml = (() => {
    const raw = (seoData.contentHtml || '').replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, '');
    const faqIdx = raw.indexOf('Frequently Asked Questions');
    if (faqIdx === -1) return raw;
    const head = raw.slice(0, faqIdx);
    const tail = raw.slice(faqIdx).replace(
      /<p[^>]*>\s*<b>([\s\S]*?)<\/b>\s*<br\s*\/?>([\s\S]*?)<\/p>/g,
      (m, q, a) => `<div class="city-faq-item"><button type="button" class="city-faq-q" aria-expanded="false"><span>${q}</span><span class="city-faq-icon" aria-hidden="true">+</span></button><div class="city-faq-a"><p>${a}</p></div></div>`,
    );
    return head + tail;
  })();

  const handleCityFaqClick = (e) => {
    const btn = e.target.closest('.city-faq-q');
    if (!btn) return;
    const item = btn.closest('.city-faq-item');
    const panel = item?.querySelector('.city-faq-a');
    if (!item || !panel) return;
    const willOpen = !item.classList.contains('open');
    item.parentElement?.querySelectorAll('.city-faq-item.open').forEach((other) => {
      if (other !== item) {
        other.classList.remove('open');
        const ob = other.querySelector('.city-faq-q');
        const op = other.querySelector('.city-faq-a');
        ob?.setAttribute('aria-expanded', 'false');
        if (op) op.style.maxHeight = '0px';
      }
    });
    item.classList.toggle('open', willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
    panel.style.maxHeight = willOpen ? `${panel.scrollHeight}px` : '0px';
  };

  const CITY_SERVICE_STATS = {
    'digital-marketing': [
      { num: '250+', label: 'Campaigns Scaled' },
      { num: '4.5×', label: 'Average ROAS Lift' },
      { num: '₹50Cr+', label: 'Media Budget Managed' },
      { num: '8+ Yrs', label: 'Performance Excellence' },
    ],
    'packaging-and-design': [
      { num: '300+', label: 'Packaging SKUs Designed' },
      { num: '50+', label: 'FMCG Brands Transformed' },
      { num: '100%', label: 'Shelf & FSSAI Compliance' },
      { num: '8+', label: 'Design Excellence Awards' },
    ],
    'social-media-marketing': [
      { num: '5M+', label: 'Followers Grown for Clients' },
      { num: '80+', label: 'Active Brand Accounts' },
      { num: '12×', label: 'Average Engagement Lift' },
      { num: '8+ Yrs', label: 'Social Media Leadership' },
    ],
    'seo-aeo-geo': [
      { num: '200+', label: 'Brands Ranked #1' },
      { num: '4.8×', label: 'Organic Traffic Multiplier' },
      { num: '100K+', label: 'Page 1 Ranked Keywords' },
      { num: '95%', label: 'Long-Term Client Retention' },
    ],
    'website-design-and-development': [
      { num: '150+', label: 'Web Platforms Engineered' },
      { num: '<1.2s', label: 'Average Core Web Vitals' },
      { num: '99.9%', label: 'Uptime & Reliability' },
      { num: '100%', label: 'Mobile-First Responsive' },
    ],
    'video-production': [
      { num: '500+', label: 'Commercial Brand Films' },
      { num: '10M+', label: 'Organic Video Views' },
      { num: '4K/8K', label: 'Cinema Camera Gear' },
      { num: '10+', label: 'In-House Directors & VFX Crew' },
    ],
  };
  const slugLower = slug.toLowerCase();
  const serviceKey = slugLower.includes('packaging')
    ? 'packaging-and-design'
    : slugLower.includes('social-media')
      ? 'social-media-marketing'
      : slugLower.includes('seo')
        ? 'seo-aeo-geo'
        : slugLower.includes('website')
          ? 'website-design-and-development'
          : slugLower.includes('video')
            ? 'video-production'
            : 'digital-marketing';
  const bandStats = CITY_SERVICE_STATS[serviceKey] || CITY_SERVICE_STATS['digital-marketing'];
  const bandEyebrow = slugLower.includes('pr-agency') || slugLower.includes('public-relations')
    ? 'Public Relations Agency India'
    : slugLower.includes('branding')
      ? 'Branding Agency India'
      : ({
        'digital-marketing': 'Digital Marketing Agency India',
        'packaging-and-design': 'Packaging Design Agency India',
        'social-media-marketing': 'Social Media Marketing Agency India',
        'seo-aeo-geo': 'SEO Agency India',
        'website-design-and-development': 'Web Development Agency India',
        'video-production': 'Video Production Agency India',
      }[serviceKey] || 'Digital Marketing Agency India');

  // The extracted HTML from the old site typically includes h1, h3, p tags.
  // We wrap it in a clean container and apply sociapa styling.

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        {seoData.keywords && <meta name="keywords" content={seoData.keywords} />}
        <link rel="canonical" href={pageCanon} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

        {/* Open Graph */}
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={pageCanon} />
        <meta property="og:site_name" content="SOCIAPA" />
        <meta property="og:image" content="https://sociapa.com/images/sociapa-og-preview.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@sociapa" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content="https://sociapa.com/images/sociapa-og-preview.png" />

        {/* BreadcrumbList Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Sociapa",
                "item": "https://sociapa.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": seoData.title || "Services in India",
                "item": `https://sociapa.com${seoData.path}`
              }
            ]
          })}
        </script>
      </Helmet>

      <section className="mt-5 cityseo-section">
        <div className="container">
          <div className="cityseo-hero cityseo-hero--band">
            <p className="cityseo-hero-eyebrow">Sociapa — {bandEyebrow}</p>
            <h1 className="cityseo-band-title">{pageTitle}</h1>
            <p className="cityseo-hero-sub">{pageDesc}</p>
            <div className="cityseo-band-stats">
              {bandStats.map((s) => (
                <div className="cityseo-band-stat" key={s.label}><b>{s.num}</b><span>{s.label}</span></div>
              ))}
            </div>
          </div>
          <div className="row">
            <div className="col s12">
              {/* Dangerously set inner HTML because we extracted full semantic HTML tags from the old PHP site */}
              <div
                className="seo-city-content"
                onClick={handleCityFaqClick}
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CitySEO;
