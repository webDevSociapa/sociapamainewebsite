import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import './BrandGuidelines.css';

const BRAND_COLORS = [
  {
    name: 'Sociapa Red',
    hex: '#CE0308',
    rgb: 'RGB 206 3 8',
    cmyk: 'CMYK 0 99 96 19',
    role: 'Primary boxes, accents & brand backgrounds',
    textDark: false,
  },
  {
    name: 'Sociapa Grey',
    hex: '#6E6C6E',
    rgb: 'RGB 110 108 110',
    cmyk: 'CMYK 0 2 0 57',
    role: 'Orbital ring & secondary typography',
    textDark: false,
  },
  {
    name: 'Ink',
    hex: '#1D1B1C',
    rgb: 'RGB 29 27 28',
    cmyk: 'CMYK 0 7 3 89',
    role: 'Primary headlines, dark surfaces & text',
    textDark: false,
  },
  {
    name: 'Pure White',
    hex: '#FFFFFF',
    rgb: 'RGB 255 255 255',
    cmyk: 'CMYK 0 0 0 0',
    role: 'Clean page surfaces & reverse marks',
    textDark: true,
    bordered: true,
  },
  {
    name: 'Studio Yellow',
    hex: '#FFC400',
    rgb: 'RGB 255 196 0',
    cmyk: 'CMYK 0 23 100 0',
    role: 'Brand Studio exclusive accent',
    textDark: true,
  },
  {
    name: 'Studio Paper',
    hex: '#F6F1E6',
    rgb: 'RGB 246 241 230',
    cmyk: 'Warm Cream',
    role: 'Brand Studio editorial canvas',
    textDark: true,
    bordered: true,
  },
];

const FILE_MATRIX = [
  { where: 'White or light background', parent: 'logo -color', studio: 'horizontal -color' },
  { where: 'Ink or dark background', parent: 'logo -dark', studio: 'horizontal -color' },
  { where: 'Red background', parent: 'Sociapa: -outline · Others: -white', studio: 'horizontal -color' },
  { where: 'Busy photograph', parent: 'Place on white or ink strip', studio: 'horizontal -shadow' },
  { where: 'Stamp or one-colour print', parent: 'logo -black or logo -white', studio: 'horizontal -black / -white' },
  { where: 'Browser tab (favicon)', parent: 'Sociapa: globe with S', studio: 'B tag icon' },
];

export default function BrandGuidelines() {
  const base = import.meta.env.BASE_URL || '/';
  const kit = `${base}brand-kit/`;
  const pdfUrl = `${kit}Sociapa-Group-Brand-Guidelines.pdf`;
  const masterZipUrl = `${kit}Sociapa-Group-Logo-Kit.zip`;

  const [activeTab, setActiveTab] = useState('all');
  const [copiedHex, setCopiedHex] = useState('');

  const handleCopyHex = (hex) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(''), 1600);
  };

  const brandSections = [
    {
      id: '1-sociapa',
      number: '01',
      name: 'Sociapa',
      subtitle: 'The Parent Company · Your Social Buddy',
      badge: 'Parent Brand',
      zipUrl: `${kit}1-sociapa.zip`,
      zipLabel: 'Download Sociapa Kit (.ZIP)',
      notes: 'Clear space: height of the "S" in SOCIAPA around all sides. Use globe-with-S for browser tabs.',
      items: [
        {
          title: 'Main Logo — Color (Light Backgrounds)',
          usage: 'White & light UI · Black ® mark',
          surface: 'light',
          preview: `${kit}1-sociapa/logo-png/logo-color.png`,
          files: [
            { label: 'PNG', href: `${kit}1-sociapa/logo-png/logo-color.png`, dl: 'sociapa-logo-color.png' },
            { label: 'SVG', href: `${kit}1-sociapa/logo-svg/logo-color.svg`, dl: 'sociapa-logo-color.svg' },
            { label: 'PDF', href: `${kit}1-sociapa/logo-pdf/logo-color.pdf`, dl: 'sociapa-logo-color.pdf' },
            { label: 'WEBP', href: `${kit}1-sociapa/sociapa-logo.webp`, dl: 'sociapa-logo.webp' },
          ],
        },
        {
          title: 'Dark Logo — White ® (Dark Backgrounds)',
          usage: 'Footer, dark UI & ink bands · White ® mark',
          surface: 'dark',
          preview: `${kit}1-sociapa/logo-png/logo-dark.png`,
          files: [
            { label: 'PNG', href: `${kit}1-sociapa/logo-png/logo-dark.png`, dl: 'sociapa-logo-dark.png' },
            { label: 'SVG', href: `${kit}1-sociapa/logo-svg/logo-dark.svg`, dl: 'sociapa-logo-dark.svg' },
            { label: 'PDF', href: `${kit}1-sociapa/logo-pdf/logo-dark.pdf`, dl: 'sociapa-logo-dark.pdf' },
          ],
        },
        {
          title: 'Outline Logo (Red & Photo Surfaces)',
          usage: 'Red backgrounds & busy photos',
          surface: 'red',
          preview: `${kit}1-sociapa/logo-png/logo-outline.png`,
          files: [
            { label: 'PNG', href: `${kit}1-sociapa/logo-png/logo-outline.png`, dl: 'sociapa-logo-outline.png' },
            { label: 'SVG', href: `${kit}1-sociapa/logo-svg/logo-outline.svg`, dl: 'sociapa-logo-outline.svg' },
            { label: 'PDF', href: `${kit}1-sociapa/logo-pdf/logo-outline.pdf`, dl: 'sociapa-logo-outline.pdf' },
          ],
        },
        {
          title: 'Black Monochrome (Print & Stamps)',
          usage: '1-colour print, stamps & documents',
          surface: 'light',
          preview: `${kit}1-sociapa/logo-png/logo-black.png`,
          files: [
            { label: 'PNG', href: `${kit}1-sociapa/logo-png/logo-black.png`, dl: 'sociapa-logo-black.png' },
            { label: 'SVG', href: `${kit}1-sociapa/logo-svg/logo-black.svg`, dl: 'sociapa-logo-black.svg' },
            { label: 'PDF', href: `${kit}1-sociapa/logo-pdf/logo-black.pdf`, dl: 'sociapa-logo-black.pdf' },
          ],
        },
        {
          title: 'White Monochrome (Engraving & Film)',
          usage: 'Engraving, foil, glass & dark overlays',
          surface: 'dark',
          preview: `${kit}1-sociapa/logo-png/logo-white.png`,
          files: [
            { label: 'PNG', href: `${kit}1-sociapa/logo-png/logo-white.png`, dl: 'sociapa-logo-white.png' },
            { label: 'SVG', href: `${kit}1-sociapa/logo-svg/logo-white.svg`, dl: 'sociapa-logo-white.svg' },
            { label: 'PDF', href: `${kit}1-sociapa/logo-pdf/logo-white.pdf`, dl: 'sociapa-logo-white.pdf' },
          ],
        },
        {
          title: 'Website Optimised & Browser Icons',
          usage: 'Header WebP, Footer WebP & S-Globe Favicons',
          surface: 'light',
          preview: `${kit}1-sociapa/browser-icon/icon-512.png`,
          isIconPreview: true,
          files: [
            { label: 'Header WebP', href: `${base}logo-sociapa-clean-3x.webp`, dl: 'logo-sociapa-header-3x.webp' },
            { label: 'Footer WebP', href: `${base}logo-sociapa-footer-2x.webp`, dl: 'logo-sociapa-footer-2x.webp' },
            { label: 'Web PNG', href: `${base}logonew.png`, dl: 'sociapa-logonew.png' },
            { label: 'ICO', href: `${kit}1-sociapa/browser-icon/favicon.ico`, dl: 'sociapa-favicon.ico' },
            { label: '32px', href: `${kit}1-sociapa/browser-icon/icon-32.png`, dl: 'sociapa-icon-32.png' },
            { label: '180px', href: `${kit}1-sociapa/browser-icon/icon-180.png`, dl: 'sociapa-icon-180.png' },
            { label: '512px', href: `${kit}1-sociapa/browser-icon/icon-512.png`, dl: 'sociapa-icon-512.png' },
          ],
        },
      ],
    },
    {
      id: '2-brand-studio',
      number: '02',
      name: 'Sociapa Brand Studio',
      subtitle: 'Branding, Packaging Design, Film & Photography',
      badge: 'Creative Studio',
      zipUrl: `${kit}2-brand-studio.zip`,
      zipLabel: 'Download Brand Studio Kit (.ZIP)',
      notes: 'Use horizontal logo (≥240 px). Switch to small logo without orbit dots below 240 px, and B tag icon below 140 px.',
      items: [
        {
          title: 'Horizontal Color (Primary Lockup)',
          usage: 'Main studio logo with white outline · Works on any bg',
          surface: 'light',
          preview: `${kit}2-brand-studio/logo-png/horizontal-color.png`,
          files: [
            { label: 'PNG', href: `${kit}2-brand-studio/logo-png/horizontal-color.png`, dl: 'brand-studio-horizontal-color.png' },
            { label: 'SVG', href: `${kit}2-brand-studio/logo-svg/horizontal-color.svg`, dl: 'brand-studio-horizontal-color.svg' },
            { label: 'PDF', href: `${kit}2-brand-studio/logo-pdf/horizontal-color.pdf`, dl: 'brand-studio-horizontal-color.pdf' },
          ],
        },
        {
          title: 'Horizontal Drop Shadow (Busy Photos)',
          usage: 'Recommended on photography & textured backdrops',
          surface: 'red',
          preview: `${kit}2-brand-studio/logo-png/horizontal-shadow.png`,
          files: [
            { label: 'PNG (Shadow)', href: `${kit}2-brand-studio/logo-png/horizontal-shadow.png`, dl: 'brand-studio-horizontal-shadow.png' },
            { label: 'PNG (Color)', href: `${kit}2-brand-studio/logo-png/horizontal-color.png`, dl: 'brand-studio-horizontal-color.png' },
          ],
        },
        {
          title: 'Stacked Logo (Square / Vertical Spaces)',
          usage: 'Compact square banners, cards & vertical lockups',
          surface: 'light',
          preview: `${kit}2-brand-studio/logo-png/stacked-color.png`,
          files: [
            { label: 'PNG', href: `${kit}2-brand-studio/logo-png/stacked-color.png`, dl: 'brand-studio-stacked-color.png' },
            { label: 'SVG', href: `${kit}2-brand-studio/logo-svg/stacked-color.svg`, dl: 'brand-studio-stacked-color.svg' },
            { label: 'PDF', href: `${kit}2-brand-studio/logo-pdf/stacked-color.pdf`, dl: 'brand-studio-stacked-color.pdf' },
            { label: 'Shadow PNG', href: `${kit}2-brand-studio/logo-png/stacked-shadow.png`, dl: 'brand-studio-stacked-shadow.png' },
          ],
        },
        {
          title: 'Small Logo (<240 px · No Orbit Dots)',
          usage: 'Headers, emails & compact web placements',
          surface: 'dark',
          preview: `${kit}2-brand-studio/logo-png/small-color.png`,
          files: [
            { label: 'PNG', href: `${kit}2-brand-studio/logo-png/small-color.png`, dl: 'brand-studio-small-color.png' },
            { label: 'SVG', href: `${kit}2-brand-studio/logo-svg/small-color.svg`, dl: 'brand-studio-small-color.svg' },
            { label: 'PDF', href: `${kit}2-brand-studio/logo-pdf/small-color.pdf`, dl: 'brand-studio-small-color.pdf' },
            { label: 'Shadow PNG', href: `${kit}2-brand-studio/logo-png/small-shadow.png`, dl: 'brand-studio-small-shadow.png' },
          ],
        },
        {
          title: 'Name Tags (Social Profile Mark)',
          usage: 'Profile pictures & standalone Studio badges',
          surface: 'yellow',
          preview: `${kit}2-brand-studio/logo-png/name-color.png`,
          files: [
            { label: 'PNG', href: `${kit}2-brand-studio/logo-png/name-color.png`, dl: 'brand-studio-name-color.png' },
            { label: 'SVG', href: `${kit}2-brand-studio/logo-svg/name-color.svg`, dl: 'brand-studio-name-color.svg' },
            { label: 'PDF', href: `${kit}2-brand-studio/logo-pdf/name-color.pdf`, dl: 'brand-studio-name-color.pdf' },
            { label: 'Shadow PNG', href: `${kit}2-brand-studio/logo-png/name-shadow.png`, dl: 'brand-studio-name-shadow.png' },
          ],
        },
        {
          title: 'Studio Monochrome & B-Tag Favicons',
          usage: 'Black/White print stamps & B-Tag browser icons',
          surface: 'dark',
          preview: `${kit}2-brand-studio/browser-icon/icon-512.png`,
          isIconPreview: true,
          files: [
            { label: 'White SVG', href: `${kit}2-brand-studio/logo-svg/horizontal-white.svg`, dl: 'brand-studio-horizontal-white.svg' },
            { label: 'Black SVG', href: `${kit}2-brand-studio/logo-svg/horizontal-black.svg`, dl: 'brand-studio-horizontal-black.svg' },
            { label: 'White PNG', href: `${kit}2-brand-studio/logo-png/horizontal-white.png`, dl: 'brand-studio-horizontal-white.png' },
            { label: 'Black PNG', href: `${kit}2-brand-studio/logo-png/horizontal-black.png`, dl: 'brand-studio-horizontal-black.png' },
            { label: 'ICO', href: `${kit}2-brand-studio/browser-icon/favicon.ico`, dl: 'brand-studio-favicon.ico' },
            { label: '180px', href: `${kit}2-brand-studio/browser-icon/icon-180.png`, dl: 'brand-studio-icon-180.png' },
            { label: '512px', href: `${kit}2-brand-studio/browser-icon/icon-512.png`, dl: 'brand-studio-icon-512.png' },
          ],
        },
      ],
    },
    {
      id: '3-news',
      number: '03',
      name: 'Sociapa News',
      subtitle: 'Your News Buddy · Media & Digital Journalism',
      badge: 'News Network',
      zipUrl: `${kit}3-news.zip`,
      zipLabel: 'Download News Kit (.ZIP)',
      notes: 'Uses the new master globe & Sociapa Red (#CE0308). Minimum width 200 px. Never let BUDDY disappear against dark bg.',
      items: [
        {
          title: 'Light Logo — Color (White Backgrounds)',
          usage: 'Website cards, press mastheads & light surfaces',
          surface: 'light',
          preview: `${kit}3-news/logo-png/logo-color.png`,
          files: [
            { label: 'PNG', href: `${kit}3-news/logo-png/logo-color.png`, dl: 'your-news-buddy-color.png' },
            { label: 'SVG', href: `${kit}3-news/logo-svg/logo-color.svg`, dl: 'your-news-buddy-color.svg' },
            { label: 'PDF', href: `${kit}3-news/logo-pdf/logo-color.pdf`, dl: 'your-news-buddy-color.pdf' },
          ],
        },
        {
          title: 'Dark Logo (Ink & Dark Backgrounds)',
          usage: 'Dark headers, videos & dark stories',
          surface: 'dark',
          preview: `${kit}3-news/logo-png/logo-dark.png`,
          files: [
            { label: 'PNG', href: `${kit}3-news/logo-png/logo-dark.png`, dl: 'your-news-buddy-dark.png' },
            { label: 'SVG', href: `${kit}3-news/logo-svg/logo-dark.svg`, dl: 'your-news-buddy-dark.svg' },
            { label: 'PDF', href: `${kit}3-news/logo-pdf/logo-dark.pdf`, dl: 'your-news-buddy-dark.pdf' },
          ],
        },
        {
          title: 'White Reverse Logo (Red Backgrounds)',
          usage: 'Mandatory on Sociapa Red so NEWS box stands out',
          surface: 'red',
          preview: `${kit}3-news/logo-png/logo-white.png`,
          files: [
            { label: 'PNG', href: `${kit}3-news/logo-png/logo-white.png`, dl: 'your-news-buddy-white.png' },
            { label: 'SVG', href: `${kit}3-news/logo-svg/logo-white.svg`, dl: 'your-news-buddy-white.svg' },
            { label: 'PDF', href: `${kit}3-news/logo-pdf/logo-white.pdf`, dl: 'your-news-buddy-white.pdf' },
          ],
        },
        {
          title: 'Black Monochrome (1-Colour Print)',
          usage: 'Newspaper ink stamps & monochrome media',
          surface: 'light',
          preview: `${kit}3-news/logo-png/logo-black.png`,
          files: [
            { label: 'PNG', href: `${kit}3-news/logo-png/logo-black.png`, dl: 'your-news-buddy-black.png' },
            { label: 'SVG', href: `${kit}3-news/logo-svg/logo-black.svg`, dl: 'your-news-buddy-black.svg' },
            { label: 'PDF', href: `${kit}3-news/logo-pdf/logo-black.pdf`, dl: 'your-news-buddy-black.pdf' },
          ],
        },
      ],
    },
    {
      id: '4-influencer-network',
      number: '04',
      name: 'Influencer Network',
      subtitle: 'Creators, Talent & Influencer Campaigns',
      badge: 'Creator Network',
      zipUrl: `${kit}4-influencer-network.zip`,
      zipLabel: 'Download Influencer Kit (.ZIP)',
      notes: 'Uses Sociapa Red (#CE0308) and #6E6C6E grey on light, or white NETWORK on dark backgrounds. Minimum width 160 px.',
      items: [
        {
          title: 'Light Logo — Color (White Backgrounds)',
          usage: 'Website ecosystem, decks & white headers',
          surface: 'light',
          preview: `${kit}4-influencer-network/logo-png/logo-color.png`,
          files: [
            { label: 'PNG', href: `${kit}4-influencer-network/logo-png/logo-color.png`, dl: 'influencer-network-color.png' },
            { label: 'SVG', href: `${kit}4-influencer-network/logo-svg/logo-color.svg`, dl: 'influencer-network-color.svg' },
            { label: 'PDF', href: `${kit}4-influencer-network/logo-pdf/logo-color.pdf`, dl: 'influencer-network-color.pdf' },
          ],
        },
        {
          title: 'Dark Logo (Ink & Dark Backgrounds)',
          usage: 'Dark decks, creator dashboards & dark banners',
          surface: 'dark',
          preview: `${kit}4-influencer-network/logo-png/logo-dark.png`,
          files: [
            { label: 'PNG', href: `${kit}4-influencer-network/logo-png/logo-dark.png`, dl: 'influencer-network-dark.png' },
            { label: 'SVG', href: `${kit}4-influencer-network/logo-svg/logo-dark.svg`, dl: 'influencer-network-dark.svg' },
            { label: 'PDF', href: `${kit}4-influencer-network/logo-pdf/logo-dark.pdf`, dl: 'influencer-network-dark.pdf' },
          ],
        },
        {
          title: 'White Reverse Logo (Red Backgrounds)',
          usage: 'Sociapa Red & solid colour surfaces',
          surface: 'red',
          preview: `${kit}4-influencer-network/logo-png/logo-white.png`,
          files: [
            { label: 'PNG', href: `${kit}4-influencer-network/logo-png/logo-white.png`, dl: 'influencer-network-white.png' },
            { label: 'SVG', href: `${kit}4-influencer-network/logo-svg/logo-white.svg`, dl: 'influencer-network-white.svg' },
            { label: 'PDF', href: `${kit}4-influencer-network/logo-pdf/logo-white.pdf`, dl: 'influencer-network-white.pdf' },
          ],
        },
        {
          title: 'Black Monochrome (1-Colour Print)',
          usage: 'Stamps, creator contracts & 1-colour print',
          surface: 'light',
          preview: `${kit}4-influencer-network/logo-png/logo-black.png`,
          files: [
            { label: 'PNG', href: `${kit}4-influencer-network/logo-png/logo-black.png`, dl: 'influencer-network-black.png' },
            { label: 'SVG', href: `${kit}4-influencer-network/logo-svg/logo-black.svg`, dl: 'influencer-network-black.svg' },
            { label: 'PDF', href: `${kit}4-influencer-network/logo-pdf/logo-black.pdf`, dl: 'influencer-network-black.pdf' },
          ],
        },
      ],
    },
  ];

  const visibleBrands = activeTab === 'all'
    ? brandSections
    : brandSections.filter((b) => b.id === activeTab);

  return (
    <div className="bgk-page">
      <Helmet>
        <title>Sociapa Group Brand Guidelines &amp; Official Logo Kit (PNG, SVG, PDF)</title>
        <meta
          name="description"
          content="Download the official Sociapa Group Brand Guidelines PDF and complete logo kit in PNG, SVG, PDF, WebP and favicon formats for Sociapa, Brand Studio, Sociapa News and Influencer Network."
        />
        <link rel="canonical" href="https://sociapa.com/brand-guidelines" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sociapa.com/brand-guidelines" />
        <meta property="og:title" content="Sociapa Group Brand Guidelines &amp; Official Logo Kit" />
        <meta
          property="og:description"
          content="One Parent. Three Brands. One Standard. Download official PNG, SVG, PDF, WebP logos and the 42-page Brand Guidelines Deck."
        />
        <meta property="og:image" content="https://sociapa.com/images/sociapa-og-preview.png" />
      </Helmet>

      {/* Hero Section */}
      <section className="bgk-hero">
        <div className="bgk-container">
          <div className="bgk-hero-inner">
            <div className="bgk-hero-copy">
              <span className="bgk-eyebrow">Official Brand Kit · Sociapa Group</span>
              <h1>Sociapa Group Brand Guidelines &amp; Logo Kit</h1>
              <p className="bgk-hero-sub">
                One Parent. Three Brands. One Standard. View the official 42-page brand manual and download print-ready (PDF), vector (SVG), high-resolution transparent (PNG), WebP, and favicon assets for every group brand.
              </p>
              <div className="bgk-hero-actions">
                <a
                  href={masterZipUrl}
                  download="Sociapa-Group-Logo-Kit.zip"
                  className="bgk-btn bgk-btn-red"
                >
                  <span aria-hidden="true">⬇</span> Download All Logos + PDF (.ZIP · 16.8 MB)
                </a>
                <a
                  href={pdfUrl}
                  download="Sociapa-Group-Brand-Guidelines.pdf"
                  className="bgk-btn bgk-btn-outline"
                >
                  Download Guidelines PDF (9.9 MB)
                </a>
                <a href="#guidelines-deck" className="bgk-btn bgk-btn-ghost">
                  Read Deck Below ↓
                </a>
              </div>
            </div>

            <div className="bgk-hero-cards" aria-label="Group brands summary">
              <div className="bgk-mini-brand bgk-mini-parent">
                <img src={`${kit}1-sociapa/logo-png/logo-dark.png`} alt="Sociapa Parent Logo" />
                <span>Parent Company</span>
              </div>
              <div className="bgk-mini-brand">
                <img src={`${kit}2-brand-studio/logo-png/horizontal-color.png`} alt="Sociapa Brand Studio Logo" />
                <span>Branding &amp; Studio</span>
              </div>
              <div className="bgk-mini-brand">
                <img src={`${kit}3-news/logo-png/logo-dark.png`} alt="Your News Buddy Logo" />
                <span>Your News Buddy</span>
              </div>
              <div className="bgk-mini-brand">
                <img src={`${kit}4-influencer-network/logo-png/logo-dark.png`} alt="Influencer Network Logo" />
                <span>Creator Network</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Downloads Matrix */}
      <section className="bgk-section" id="logo-vault">
        <div className="bgk-container">
          <div className="bgk-section-head">
            <div>
              <span className="bgk-kicker">MULTI-FORMAT ASSET VAULT</span>
              <h2>Download Official Logos in Every Format</h2>
              <p className="bgk-section-desc">
                Select any brand below to download individual PNG, SVG, PDF, WebP, or favicon files — or grab the complete ZIP package.
              </p>
            </div>
            <div className="bgk-filter-pills" role="tablist" aria-label="Filter logos by brand">
              {[
                { id: 'all', label: 'All 4 Brands' },
                { id: '1-sociapa', label: '1 · Sociapa' },
                { id: '2-brand-studio', label: '2 · Brand Studio' },
                { id: '3-news', label: '3 · News Buddy' },
                { id: '4-influencer-network', label: '4 · Influencer' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`bgk-pill ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bgk-brands-stack">
            {visibleBrands.map((brand) => (
              <div className="bgk-brand-block" key={brand.id} id={brand.id}>
                <div className="bgk-brand-header">
                  <div className="bgk-brand-title-wrap">
                    <span className="bgk-brand-num">{brand.number}</span>
                    <div>
                      <div className="bgk-brand-badge-row">
                        <h3>{brand.name}</h3>
                        <span className="bgk-brand-tag">{brand.badge}</span>
                      </div>
                      <p className="bgk-brand-sub">{brand.subtitle}</p>
                      <p className="bgk-brand-note">{brand.notes}</p>
                    </div>
                  </div>
                  <a
                    href={brand.zipUrl}
                    download={`${brand.id}.zip`}
                    className="bgk-btn bgk-btn-dark"
                  >
                    ⬇ {brand.zipLabel}
                  </a>
                </div>

                <div className="bgk-cards-grid">
                  {brand.items.map((item) => (
                    <div className="bgk-asset-card" key={item.title}>
                      <div className={`bgk-asset-stage bgk-surface-${item.surface} ${item.isIconPreview ? 'bgk-stage-icon' : ''}`}>
                        <img src={item.preview} alt={item.title} loading="lazy" />
                      </div>
                      <div className="bgk-asset-body">
                        <h4>{item.title}</h4>
                        <p>{item.usage}</p>
                        <div className="bgk-dl-row">
                          {item.files.map((f) => (
                            <a
                              key={f.label}
                              href={f.href}
                              download={f.dl}
                              className="bgk-dl-chip"
                              title={`Download ${item.title} (${f.label})`}
                            >
                              <span>{f.label}</span>
                              <span aria-hidden="true">↓</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Colours & Usage Rules */}
      <section className="bgk-section bgk-section-muted">
        <div className="bgk-container">
          <div className="bgk-section-head">
            <div>
              <span className="bgk-kicker">OFFICIAL SPECIFICATIONS</span>
              <h2>Brand Colours &amp; File Selection Rules</h2>
              <p className="bgk-section-desc">
                Click any colour swatch to copy its HEX code. Use SVG for websites, PDF for printers, and PNG for social media &amp; presentations.
              </p>
            </div>
          </div>

          <div className="bgk-swatches">
            {BRAND_COLORS.map((c) => (
              <button
                key={c.name}
                type="button"
                className={`bgk-swatch ${c.bordered ? 'bgk-swatch-bordered' : ''}`}
                onClick={() => handleCopyHex(c.hex)}
                title={`Click to copy ${c.hex}`}
              >
                <div className="bgk-swatch-color" style={{ background: c.hex }}>
                  <span style={{ color: c.textDark ? '#1D1B1C' : '#FFFFFF' }}>
                    {copiedHex === c.hex ? 'Copied!' : c.hex}
                  </span>
                </div>
                <div className="bgk-swatch-info">
                  <h3>{c.name}</h3>
                  <p className="bgk-swatch-codes">{c.rgb} · {c.cmyk}</p>
                  <p className="bgk-swatch-role">{c.role}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="bgk-rules-grid">
            <div className="bgk-rules-card">
              <h3>Which Logo File to Use</h3>
              <div className="bgk-table-wrap">
                <table className="bgk-table">
                  <thead>
                    <tr>
                      <th>Placement</th>
                      <th>Sociapa · News · Influencer</th>
                      <th>Brand Studio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FILE_MATRIX.map((row) => (
                      <tr key={row.where}>
                        <td>{row.where}</td>
                        <td><code>{row.parent}</code></td>
                        <td><code>{row.studio}</code></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bgk-rules-card">
              <h3>Mandatory Group Rules</h3>
              <ul className="bgk-rules-list">
                <li><strong>One Globe, Never Redrawn:</strong> Always use supplied kit files; never retype SOCIAPA or recreate the planet orb.</li>
                <li><strong>Fixed Proportions:</strong> Scale proportionally — never stretch, squash, rotate, or re-colour the globe.</li>
                <li><strong>Protect Clear Space:</strong> Keep an empty clear zone equal to the height of "S" (Sociapa) or half the BRAND box around logos.</li>
                <li><strong>Font Stack:</strong> <code>Montserrat ExtraBold</code> / <code>Outfit Bold</code> for display headlines and <code>Inter</code> for body copy.</li>
                <li><strong>Tagline Ownership:</strong> "Your Social Buddy" belongs exclusively to parent company Sociapa.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Brand Guidelines PDF Viewer */}
      <section className="bgk-section" id="guidelines-deck">
        <div className="bgk-container">
          <div className="bgk-deck-header">
            <div>
              <span className="bgk-kicker">42-PAGE OFFICIAL MANUAL</span>
              <h2>Sociapa Group Brand Guidelines Deck</h2>
              <p className="bgk-section-desc">
                Browse the complete golden-ratio grid specifications, social post sizes, covers, and email signature rules below.
              </p>
            </div>
            <div className="bgk-deck-actions">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bgk-btn bgk-btn-dark"
              >
                Open Full PDF ↗
              </a>
              <a
                href={pdfUrl}
                download="Sociapa-Group-Brand-Guidelines.pdf"
                className="bgk-btn bgk-btn-red"
              >
                ⬇ Download PDF (9.9 MB)
              </a>
            </div>
          </div>

          <div className="bgk-pdf-frame-wrap">
            <iframe
              src={`${pdfUrl}#view=FitH`}
              title="Sociapa Group Brand Guidelines 42-Page PDF"
              className="bgk-pdf-frame"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
