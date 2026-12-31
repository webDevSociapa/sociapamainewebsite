import { useState } from 'react'
import { Link } from 'react-router-dom'

const localCities = [
  { name: 'Delhi', slug: 'delhi' },
  { name: 'Noida', slug: 'noida' },
  { name: 'Gurgaon', slug: 'gurgaon' },
  { name: 'Faridabad', slug: 'faridabad' },
  { name: 'Ghaziabad', slug: 'ghaziabad' },
  { name: 'Mumbai', slug: 'mumbai' },
  { name: 'Bengaluru', slug: 'bengaluru' },
  { name: 'Hyderabad', slug: 'hyderabad' },
  { name: 'Jaipur', slug: 'jaipur' },
  { name: 'Kolkata', slug: 'kolkata' },
  { name: 'Lucknow', slug: 'lucknow' },
]

const localServices = [
  {
    makePath: (c) => `/digital-marketing/best-digital-marketing-agency-in-${c}`,
    makeLabel: (city) => `Digital Marketing · ${city}`,
  },
  {
    makePath: (c) => `/packaging-and-design/best-packaging-and-design-agency-in-${c}`,
    makeLabel: (city) => `Packaging Design · ${city}`,
  },
  {
    makePath: (c) => `/social-media-marketing/best-social-media-marketing-agency-in-${c}`,
    makeLabel: (city) => `Social Media · ${city}`,
  },
  {
    makePath: (c) => `/seo-aeo-geo/best-seo-aeo-geo-agency-in-${c}`,
    makeLabel: (city) => `SEO / AEO / GEO · ${city}`,
  },
  {
    makePath: (c) => `/website-design-and-development/best-website-design-and-development-agency-in-${c}`,
    makeLabel: (city) => `Web Design · ${city}`,
  },
  {
    makePath: (c) => `/video-production/best-video-production-agency-in-${c}`,
    makeLabel: (city) => `Video Production · ${city}`,
  },
]

const footerLinks = {
  "Brand & Design": [
    { label: "Brand Identity Design", href: "/brand-identity-design" },
    { label: "Brand Strategy & Positioning", href: "/brand-strategy" },
    { label: "Packaging & Label Design", href: "/best-packaging-design-agency-india" },
    { label: "Creative Designing", href: "/creative-designing" },
    { label: "Go-To-Market Strategy", href: "/go-to-market" },
    { label: "Product Unboxing Design", href: "/product-unboxing-experience" },
    { label: "Brand Foundation & Governance", href: "/gst-company-registration-services" },
  ],
  "Digital Marketing": [
    { label: "Social Media Marketing", href: "/best-social-media-marketing-agency-india" },
    { label: "Search Engine Optimisation (SEO)", href: "https://www.seoaeogeoservices.com/" },
    { label: "Answer Engine Optimisation (AEO)", href: "https://www.seoaeogeoservices.com/" },
    { label: "Generative Engine Optimisation (GEO)", href: "https://www.seoaeogeoservices.com/" },
    { label: "Meta & Google Ads", href: "/pay-per-click-ppc-services-india" },
    { label: "Pay Per Click (PPC) Advertising", href: "/pay-per-click-ppc-services-india" },
    { label: "Email & WhatsApp Marketing", href: "/email-marketing-services" },
    { label: "Influencer Marketing", href: "/influencer-marketing-services" },
  ],
  "Creative & Technology": [
    { label: "Video Production & Editing", href: "/videos" },
    { label: "Product Photography", href: "/best-photography-services" },
    { label: "Reels & Short-Form Content", href: "/videos" },
    { label: "PR & Media Relations", href: "/best-pr-agency-india" },
    { label: "Content Marketing", href: "/content-designing" },
    { label: "Website Development", href: "/best-web-development-agency-india" },
    { label: "App Development", href: "/best-web-development-agency-india" },
  ],
  "Company & Resources": [
    { label: "About Sociapa", href: "/about" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights & Blog", href: "/blog" },
    { label: "Awards & Recognition", href: "/best-creative-and-digital-agency-award" },
    { label: "Press Release", href: "/sociapas-press-release" },
    { label: "Brand Guidelines Deck", href: "/brand-guidelines" },
    { label: "ChatGPT Ads Playbook", href: "pdf/ChatGPT_Ads_India_FMCG_Playbook_Sociapa.pdf", isPdf: true, isNew: true },
    { label: "Contact Us", href: "/contact-us" },
  ],
}

const socials = [
  {
    label: "Facebook",
    brand: "facebook",
    href: "https://www.facebook.com/sociapa",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    brand: "instagram",
    href: "https://www.instagram.com/sociapa.official",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    brand: "youtube",
    href: "https://www.youtube.com/@sociapa",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    brand: "linkedin",
    href: "https://www.linkedin.com/company/sociapa",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    brand: "x",
    href: "https://twitter.com/sociapa",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Snapchat",
    brand: "snapchat",
    href: "https://www.snapchat.com/add/sociapa?share_id=z-HBGa37PO4&locale=en-GB",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#FFFFFF"
          stroke="#000000"
          strokeWidth="1.4"
          strokeLinejoin="round"
          d="M12.001 2.4c-2.95 0-5.18 2.04-5.18 4.83 0 .72.17 1.64.4 2.25.1.28.03.47-.18.63-.34.24-.91.5-1.5.76-.42.18-.63.47-.42.85.24.43.9.64 1.41.78.28.08.45.24.41.53-.09.65-.68 3-1.55 3.33-.4.15-.73.1-.97-.14-.26-.25-.51-.38-.84-.26-.39.14-.53.58-.33.92.3.52.99 1 1.95 1.19.43.09.79.26 1.01.64.28.49.82.71 1.5.59.65-.11 1.41-.35 2.1-.55.61-.17.98-.08 1.27.22.47.48 1.02.48 1.49 0 .29-.3.66-.39 1.27-.22.7.2 1.45.44 2.1.55.67.11 1.21-.1 1.5-.59.22-.38.58-.55 1.01-.64.95-.19 1.64-.67 1.95-1.19.2-.35.07-.78-.33-.92-.33-.12-.58 0-.84.26-.24.23-.57.29-.97.14-.87-.33-1.46-2.68-1.55-3.33-.04-.3.13-.46.41-.53.51-.14 1.17-.35 1.41-.78.21-.38 0-.66-.42-.85-.59-.25-1.16-.51-1.5-.76-.22-.16-.29-.35-.18-.63.22-.61.4-1.53.4-2.25 0-2.79-2.23-4.83-5.18-4.83z"
        />
      </svg>
    ),
  },
]

export default function Footer() {
  const baseUrl = import.meta.env.BASE_URL || '/'
  const currentYear = new Date().getFullYear()
  const [activeCity, setActiveCity] = useState('delhi')
  const selectedCity = localCities.find((c) => c.slug === activeCity) || localCities[0]

  return (
    <footer className="sf footer" itemScope itemType="https://schema.org/LocalBusiness">
      <meta itemProp="name" content="Sociapa" />
      <meta itemProp="url" content="https://sociapa.com" />
      <meta itemProp="telephone" content="+917082801075" />
      <meta itemProp="email" content="mail@sociapa.com" />

      <div className="sf-about-wrap">
        <div className="sf-about footer-about">
          <div className="sf-about__content footer-about-text">
            <div className="sf-about__label footer-about-label">About Sociapa</div>
            <p>
              <strong>Sociapa</strong> is a full-service creative digital marketing agency headquartered in{" "}
              <strong>Delhi NCR, India</strong>, with offices in <strong>Dubai, UAE</strong> and{" "}
              <strong>London, UK</strong>. We partner with startups, scale-ups, and established enterprises across FMCG, F&amp;B, fashion, real estate, healthcare, and technology sectors to build powerful brands and drive measurable digital growth. Our capabilities span{" "}
              <strong>brand identity design</strong>, <strong>packaging design</strong>,{" "}
              <strong>brand strategy &amp; positioning</strong>, <strong>performance marketing</strong>{" "}
              (Meta &amp; Google Ads), <strong>social media management</strong>,{" "}
              <strong>search engine optimisation (SEO)</strong>,{" "}
              <strong>answer engine optimisation (AEO)</strong>,{" "}
              <strong>generative engine optimisation (GEO)</strong>,{" "}
              <strong>photography &amp; videography</strong>, <strong>PR &amp; media relations</strong>,{" "}
              <strong>influencer marketing</strong>, <strong>website development</strong>,{" "}
              <strong>app development</strong>, and <strong>content marketing</strong> — all under one roof.
            </p>
          </div>
          <div className="sf-about__google">
            <a
              href="https://www.google.com/partners/agency?id=9183309111"
              target="_blank"
              rel="noopener noreferrer"
              title="Sociapa - Official Google Partner Agency"
              aria-label="Google Partner Badge"
            >
              <img
                src="https://www.gstatic.com/partners/badge/images/2026/PartnerBadgeClickable.svg"
                alt="Google Partner Agency Badge"
                width="145"
                height="140"
                loading="lazy"
                onError={(i) => {
                  i.target.onerror = null
                  i.target.src = `${baseUrl}images/PartnerBadgeClickable.svg`
                }}
              />
            </a>
          </div>
        </div>
      </div>

      <div className="sf-grid-wrap">
        <div className="sf-grid footer-grid">
          <div className="sf-logo-wrap footer-brand">
            <img
              src={`${baseUrl}logo-sociapa-footer-1x.webp?v=65`}
              srcSet={`${baseUrl}logo-sociapa-footer-1x.webp?v=65 1x, ${baseUrl}logo-sociapa-footer-2x.webp?v=65 2x`}
              alt="Sociapa Creative Agency"
              width="113"
              height="84"
              loading="lazy"
              decoding="async"
              className="sf-logo-img"
              onError={(i) => {
                i.target.onerror = null
                i.target.src = `${baseUrl}images/sociapa-register-footer-logo.png?v=65`
              }}
            />
            <p className="sf-tagline footer-tagline">
              An eminent creative digital marketing agency in Delhi NCR. Strategy-led. Design-obsessed. Results-driven.
            </p>
            <div className="sf-social footer-social">
              {socials.map((i) => (
                <a
                  key={i.label}
                  href={i.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-btn social-btn--${i.brand}`}
                  aria-label={i.label}
                  title={i.label}
                >
                  {i.icon}
                  <span className="sr-only">{i.label}</span>
                </a>
              ))}
            </div>
            <div className="sf-contact footer-contact">
              <a href="mailto:mail@sociapa.com" itemProp="email" className="sf-contact-item">
                <span className="sf-contact-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="sf-contact-val">mail@sociapa.com</span>
              </a>
              <a href="tel:01203130443" className="sf-contact-item">
                <span className="sf-contact-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="sf-contact-val">0120 313 0443</span>
              </a>
              <a
                href="https://maps.google.com/?q=BL-02+Sector+116+Noida+India"
                rel="noopener noreferrer"
                target="_blank"
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
                className="sf-contact-item"
              >
                <meta itemProp="streetAddress" content="BL-02, Sector 116" />
                <meta itemProp="addressLocality" content="Noida" />
                <meta itemProp="addressRegion" content="Uttar Pradesh" />
                <meta itemProp="postalCode" content="201305" />
                <meta itemProp="addressCountry" content="IN" />
                <span className="sf-contact-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="sf-contact-val">BL-02, Sector 116, Noida, India</span>
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div className="sf-col footer-col" key={title}>
              <h4>{title}</h4>
              <ul>
                {links.map((link, idx) => {
                  if (link.href.startsWith("http") || link.href.endsWith(".pdf") || link.isPdf) {
                    const href = link.href.startsWith("http")
                      ? link.href
                      : `${baseUrl}${link.href.replace(/^\//, "")}`
                    return (
                      <li key={`${link.href}-${idx}`}>
                        <a href={href} target="_blank" rel="noopener noreferrer" className="footer-link-item">
                          <span>{link.label}</span>
                          {link.isNew && <span className="sf-badge-new">NEW</span>}
                        </a>
                      </li>
                    )
                  }
                  return (
                    <li key={`${link.href}-${idx}`}>
                      <Link to={link.href} className="footer-link-item">
                        <span>{link.label}</span>
                        {link.isNew && <span className="sf-badge-new">NEW</span>}
                      </Link>
                    </li>
                  )
                })}
              </ul>
              {title === "Company & Resources" && (
                <div className="sf-col-offices">
                  <h4>Our Offices</h4>
                  <ul>
                    <li><Link to="/contact-us" className="footer-link-item">Noida — Delhi (Head Office)</Link></li>
                    <li><Link to="/contact-us" className="footer-link-item">Dubai, UAE</Link></li>
                    <li><Link to="/contact-us" className="footer-link-item">London, UK</Link></li>
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="sf-tags-wrap">
        <div className="sf-tags-inner">
          <div className="sf-local-topbar">
            <div className="sf-tags-header">
              <span>Local Services</span>
            </div>
            <div className="sf-city-pills" role="tablist" aria-label="Select city for local services">
              {localCities.map((city) => (
                <button
                  key={city.slug}
                  type="button"
                  role="tab"
                  aria-selected={activeCity === city.slug}
                  className={`sf-city-btn${activeCity === city.slug ? ' active' : ''}`}
                  onClick={() => setActiveCity(city.slug)}
                >
                  {city.name}
                </button>
              ))}
            </div>
          </div>
          <div className="sf-local-pills">
            {localServices.map((svc) => {
              const path = svc.makePath(selectedCity.slug)
              return (
                <Link key={path} to={path} className="sf-local-pill">
                  <span>{svc.makeLabel(selectedCity.name)}</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </Link>
              )
            })}
          </div>

          <div className="sf-global-regions">
            <div className="sf-tags-header">
              <span>Popular Services &amp; Global Regions</span>
            </div>
            <div className="sf-tags">
              <Link to="/brand-identity-design">Branding Agency in Delhi</Link>
              <Link to="/best-digital-marketing-services-india">Digital Marketing Agency Delhi NCR</Link>
              <Link to="/creative-designing">Creative Agency in Noida</Link>
              <Link to="/pay-per-click-ppc-services-india">Advertising Agency Noida Sector 116</Link>
              <Link to="/best-digital-marketing-services-india">Marketing Agency in Delhi</Link>
              <Link to="/our-services">Branding Agency Delhi NCR</Link>
              <Link to="/seo-aeo-geo">SEO Agency Delhi</Link>
              <Link to="/best-social-media-marketing-agency-india">Social Media Agency Delhi</Link>
              <Link to="/best-packaging-design-agency-india">Packaging Design Agency India</Link>
              <Link to="/our-services">Performance Marketing Agency Delhi</Link>
              <Link to="/best-pr-agency-india">PR Agency Delhi NCR</Link>
              <Link to="/seo-aeo-geo">AEO &amp; GEO Agency India</Link>
              <Link to="/best-digital-marketing-services-india">Digital Marketing Agency Dubai UAE</Link>
              <Link to="/contact-us">Branding Agency London UK</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="sf-bottom-wrap">
        <div className="sf-bottom footer-bottom">
          <span className="sf-copyright">
            © 2019-{currentYear} Sociapa. All rights reserved. Creative Digital Marketing Agency — Noida · Delhi NCR · Dubai · London
          </span>
          <div className="sf-bottom-links footer-bottom-links">
            <Link to="/sociapa-profile" state={{ autoDownload: true }}>Creative Profile</Link>
            <Link to="/sociapa-profile">Company Profile</Link>
            <Link to="/ecommerce-profile">Quick Commerce Listing</Link>
            <Link to="/career">Career</Link>
            <Link to="/contact-us">Contact Us</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-condition">Terms &amp; Condition</Link>
            <Link to="/sitemap">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
