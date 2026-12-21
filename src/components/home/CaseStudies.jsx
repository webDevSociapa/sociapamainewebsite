import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { postApi } from '../../config/api';
import './CaseStudies.css';

const CASE_STUDIES = [
  {
    id: 'sebum-skincare',
    num: '01',
    client: 'SEBUM DERMATICS',
    categoryLabel: 'PACKAGING',
    title: 'PACKAGING DESIGN',
    kpi: 'Clinical Identity',
    categories: ['packaging'],
    img: 'images/case_study/sebum_packaging/group_56.png',
    imgPosition: 'center',
    desc: 'Modern clinical skincare packaging, vector dieline architecture & brand identity system engineered for Sebum Dermatics.',
    link: '/case-studies/packaging',
    download: {
      title: 'Sebum Skincare Packaging Portfolio',
      file: 'pdf/Sebum-Packaging-Case-Study.pdf',
      type: 'pdf',
      size: '2.1 MB',
    },
  },
  {
    id: 'mint-chocon',
    num: '02',
    client: 'MINT CHOCON • MAHAK',
    categoryLabel: 'PRODUCT LAUNCH',
    title: 'PRODUCT LAUNCH CAMPAIGN',
    kpi: '15M+ Impressions',
    categories: ['product_launch'],
    img: 'images/case_study/mint_choco_product_launch/mask_group_1.png',
    imgPosition: 'center 20%',
    desc: '15M+ impressions & viral national product launch starring Bollywood star Janhvi Kapoor (#MintNahiHintHai).',
    link: '/case-studies/product-launch',
    download: {
      title: 'Mint ChocOn - Product Launch Case Study',
      file: 'pdf/Mint-ChocOn-Product-Launch.pdf',
      type: 'pdf',
      size: '3.7 MB',
    },
  },
  {
    id: 'french-essence',
    num: '03',
    client: 'FRENCH ESSENCE',
    categoryLabel: 'DIGITAL',
    title: 'DIGITAL CAMPAIGN',
    kpi: '+180% D2C Orders',
    categories: ['digital'],
    img: 'images/case_study/french_essence_digital/group_111.png',
    imgPosition: 'center',
    desc: 'High-fashion tabletop photography, luxury fragrance repositioning & 180% surge in direct e-commerce orders.',
    link: '/case-studies/digital',
    download: {
      title: 'French Essence Digital & Creative Case Study',
      file: 'pdf/French-Essence-Digital-Case-Study.pdf',
      type: 'pdf',
      size: '1.8 MB',
    },
  },
  {
    id: 'apis-influencer',
    num: '04',
    client: 'APIS INDIA',
    categoryLabel: 'INFLUENCER CAMPAIGN',
    title: 'INFLUENCER CAMPAIGN',
    kpi: '2.0M+ Reach',
    categories: ['influencer'],
    img: 'images/case_study/apis_influencer/apis_brief_recipe_clean.png',
    imgPosition: 'center 75%',
    desc: '2.0M+ reach featuring Chef Ranveer Brar, Zakir Khan & top food creators across high-engagement festive campaigns.',
    link: '/case-studies/influencer-campaign',
    download: {
      title: 'Apis - Influencer Phase 1 Case Study',
      file: 'pdf/Apis-Influencer-Campaign.pdf',
      type: 'pdf',
      size: '3.8 MB',
    },
  },
  {
    id: 'bikano-performance',
    num: '05',
    client: 'BIKANO',
    categoryLabel: 'PERFORMANCE',
    title: 'PERFORMANCE MARKETING',
    kpi: '4.6x Verified ROAS',
    categories: ['performance'],
    img: 'images/case_study/performance_bikano/group_117.png',
    imgPosition: 'center',
    desc: 'Hyper-targeted festive video distribution, quick-commerce namkeen combos & 4.6x verified return on ad spend.',
    link: '/case-studies/performance',
    download: {
      title: 'Bikano Performance Marketing Overview',
      file: 'pdf/Bikano-Performance-Case-Study.pdf',
      type: 'pdf',
      size: '455 KB',
    },
  },
  {
    id: 'tupperware-influencer',
    num: '06',
    client: 'TUPPERWARE INDIA',
    categoryLabel: 'INFLUENCER CAMPAIGN',
    title: 'INFLUENCER PR CAMPAIGN',
    kpi: '975K+ UGC Views',
    categories: ['influencer'],
    img: 'images/case_study/tupperware/hero_banner.jpg',
    imgPosition: 'center',
    desc: '975K+ views across 10 creator UGC videos turning festive shopping into relatable household storytelling.',
    link: '/case-studies/tupperware',
    download: {
      title: 'Tupperware Campaign Report',
      file: 'pdf/Tupperware-Influencer-Case-Study.pdf',
      type: 'pdf',
      size: '1.4 MB',
    },
  },
  {
    id: 'bonn-ai-video',
    num: '07',
    client: 'BONN GROUP',
    categoryLabel: 'AI VIDEO',
    title: 'GEN Z AI VIDEO CAMPAIGN',
    kpi: '682.9K Views',
    categories: ['ai_video'],
    img: 'images/case_study/ai_video/hero_banner.png',
    imgPosition: 'center 35%',
    desc: '682.9K views, distinctive AI product mascots & jingle-led Gen Z video storytelling built for Bonn Group.',
    link: '/case-studies/ai-video',
    download: {
      title: 'Bonn AI Video Campaign Presentation',
      file: 'assets/case_studies/Sociapa_Bonn%20Social%20Media%20Launch.ppsx',
      type: 'ppsx',
      size: '35 MB',
    },
  },
  {
    id: 'gyan-dairy',
    num: '08',
    client: 'GYAN DAIRY',
    categoryLabel: 'SOCIAL MEDIA • PERFORMANCE',
    title: 'PURITY-LED FMCG GROWTH',
    kpi: '920.9M Impressions',
    categories: ['social_media', 'performance'],
    img: 'images/case_study/gyan_dairy/gyan-hero-banner.jpg',
    imgPosition: 'center',
    desc: '920.9M impressions, 9.29M engagements, 3.1x community growth & 4x quick-commerce sales across CTV and social.',
    link: '/case-studies/gyan-dairy',
    download: {
      title: 'Gyan Dairy Campaign Report',
      file: 'pdf/Gyan-Dairy-Case-Study.pdf',
      type: 'pdf',
      size: '2.2 MB',
    },
  },
  {
    id: 'bonn-quick-commerce',
    num: '09',
    client: 'BONN',
    categoryLabel: 'QUICK COMMERCE',
    title: 'QUICK COMMERCE LAUNCH',
    kpi: '10.2 Cr+ Impressions',
    categories: ['performance', 'social_media'],
    img: 'images/case_study/bonn_quick_commerce/desitwist_range.jpg',
    imgPosition: 'center',
    desc: 'Desi Twist breads launched city-by-city on Blinkit, Zepto, Flipkart Minutes & Swiggy Instamart — 10.2 Cr+ impressions at 1.93% CTR.',
    link: '/case-studies/bonn-quick-commerce',
    download: {
      title: 'Bonn Quick Commerce Launch Case Study',
      file: 'pdf/Bonn-Quick-Commerce-Case-Study.pdf',
      type: 'pdf',
      size: '5.3 MB',
    },
  },
  {
    id: 'americana-world-coconut-day',
    num: '10',
    client: 'AMERICANA',
    categoryLabel: 'SOCIAL MEDIA',
    title: 'WORLD COCONUT DAY',
    kpi: '640M+ Reach',
    categories: ['influencer', 'social_media'],
    img: 'images/case_study/americana_world_coconut_day/kv_katrina.jpg',
    imgPosition: 'center',
    desc: 'World Coconut Day owned with #TheCrunchOfIndia — 640M+ potential reach, 272 publications and a national X trend.',
    link: '/case-studies/americana-world-coconut-day',
    download: {
      title: 'Americana World Coconut Day Case Study',
      file: 'pdf/Americana-World-Coconut-Day-Case-Study.pdf',
      type: 'pdf',
      size: '3.0 MB',
    },
  },
  {
    id: 'tupperware-diwali',
    num: '11',
    client: 'TUPPERWARE',
    categoryLabel: 'FESTIVE • CELEBRITY • PR',
    title: 'DIWALI CAMPAIGN',
    kpi: '3.55M Views',
    categories: ['influencer', 'social_media'],
    img: 'images/case_study/tupperware_har_diwali/hero_dia.jpg',
    imgPosition: 'center',
    desc: '#HarDiwaliTupperwareWali — Dia Mirza film, 380 publications, 3.55M social views and a trending hashtag on X.',
    link: '/case-studies/tupperware-har-diwali-tupperware-wali',
    download: {
      title: 'Tupperware #HarDiwaliTupperwareWali Case Study',
      file: 'pdf/Tupperware-Har-Diwali-Case-Study.pdf',
      type: 'pdf',
      size: '1.8 MB',
    },
  },
];

// Series order: Bonn → Gyan → Apis → Americana → Tupperware (Festive), then the rest in original order
const CASE_STUDY_SERIES_ORDER = ['bonn-quick-commerce', 'gyan-dairy', 'apis-influencer', 'americana-world-coconut-day', 'tupperware-diwali'];
const ORDERED_CASE_STUDIES = [...CASE_STUDIES].sort((a, b) => {
  const ai = CASE_STUDY_SERIES_ORDER.indexOf(a.id);
  const bi = CASE_STUDY_SERIES_ORDER.indexOf(b.id);
  return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
});

const FILTER_TABS = [
  { id: 'all', label: 'All Case Studies' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'influencer', label: 'Influencer Campaign' },
  { id: 'product_launch', label: 'Product Launch' },
  { id: 'digital', label: 'Digital' },
  { id: 'performance', label: 'Performance' },
  { id: 'social_media', label: 'Social Media' },
  { id: 'ai_video', label: 'AI Video' },
];

function triggerDocDownload(fileUrl, fileName) {
  const link = document.createElement('a');
  link.href = fileUrl;
  link.rel = 'noopener noreferrer';
  const urlBaseName = decodeURIComponent((fileUrl.split('/').pop() || '').split('?')[0]);
  link.download = urlBaseName || fileName || 'Sociapa-Case-Study';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function CoverflowLeadModal({ csItem, doc, onClose, onSuccess }) {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isSubmitting) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, isSubmitting]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const cleanName = formData.name.trim();
    const cleanPhone = formData.phone.trim();
    const cleanEmail = formData.email.trim();
    const phoneDigits = cleanPhone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d][\d\s\-()]{6,19}$/.test(cleanPhone) || phoneDigits.length < 7) {
      setError('Please enter a valid mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    const payload = {
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      address: 'Homepage Case Study Lead',
      case_study_title: doc ? doc.title : csItem.title,
      case_study_file: doc ? doc.file : csItem.id,
    };

    try {
      const res = await postApi('/case-studies', payload);
      const resData = await res.json().catch(() => ({ success: false }));
      if (!res.ok || !resData.success || (resData.db_saved !== true && !resData.duplicate_ignored)) {
        setError(resData.message || 'Unable to save your details right now. Please try again.');
        return;
      }
      try {
        localStorage.setItem(
          'sociapa_case_study_lead',
          JSON.stringify({ name: cleanName, phone: cleanPhone, email: cleanEmail })
        );
      } catch {
        // Ignore storage quota errors
      }
      onSuccess(doc);
    } catch {
      setError('Unable to submit your details right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const docTitle = doc ? doc.title : csItem.title;
  const docMeta =
    doc && (doc.type || doc.size)
      ? `${(doc.type || 'FILE').toUpperCase()}${doc.size ? ` · ${doc.size}` : ''}`
      : '';

  return (
    <div
      className="cs-cov-modal-backdrop"
      onClick={() => !isSubmitting && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cs-cov-modal-heading"
    >
      <div className="cs-cov-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="cs-cov-modal-close"
          onClick={() => !isSubmitting && onClose()}
          disabled={isSubmitting}
          aria-label="Close modal"
        >
          ✕
        </button>

        <div className="cs-cov-modal-header">
          <div className="cs-cov-modal-tags">
            <span className="cs-cov-modal-badge">{csItem.categoryLabel}</span>
            {docMeta && <span className="cs-cov-modal-filepill">{docMeta}</span>}
          </div>
          <h3 id="cs-cov-modal-heading" className="cs-cov-modal-title">
            Unlock Case Study Deck
          </h3>
          <p className="cs-cov-modal-sub">
            Get instant access to <strong>{docTitle}</strong>
          </p>
        </div>

        <div className="cs-cov-modal-strip">
          <span>✦ Verified ROI Data</span>
          <span>📊 Full Strategy Deck</span>
          <span>⚡ Instant Download</span>
        </div>

        <form className="cs-cov-modal-form" onSubmit={handleSubmit}>
          {error && (
            <div className="cs-cov-modal-error" role="alert">
              {error}
            </div>
          )}

          <div className="cs-cov-form-group">
            <label htmlFor="cs-cov-name">
              Full Name <span>*</span>
            </label>
            <div className="cs-cov-input-wrap">
              <span className="cs-cov-input-icon" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <input
                id="cs-cov-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                required
                autoFocus
              />
            </div>
          </div>

          <div className="cs-cov-form-group">
            <label htmlFor="cs-cov-phone">
              Mobile Number <span>*</span>
            </label>
            <div className="cs-cov-input-wrap">
              <span className="cs-cov-input-icon" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <input
                id="cs-cov-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +91 98765 43210"
                required
              />
            </div>
          </div>

          <div className="cs-cov-form-group">
            <label htmlFor="cs-cov-email">
              Work Email <span>*</span>
            </label>
            <div className="cs-cov-input-wrap">
              <span className="cs-cov-input-icon" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </span>
              <input
                id="cs-cov-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. rahul@brand.com"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="cs-cov-modal-btn"
            disabled={isSubmitting}
            style={{ opacity: isSubmitting ? 0.75 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
          >
            {isSubmitting ? 'Unlocking Case Study...' : 'Download Case Study Now ↓'}
          </button>

          <p className="cs-cov-modal-privacy">
            🔒 100% Confidential · Trusted by 100+ Leading FMCG &amp; D2C Brands
          </p>
        </form>
      </div>
    </div>
  );
}

export default function CaseStudies() {
  const BASE = import.meta.env.BASE_URL || '/';
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedDownload, setSelectedDownload] = useState(null);
  const touchStartX = useRef(null);
  const stageRef = useRef(null);

  // Series starts from the first case study (Bonn) whenever the section comes into view
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { setActiveIdx(0); io.disconnect(); }
    }), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const filteredStudies =
    activeCat === 'all'
      ? ORDERED_CASE_STUDIES
      : ORDERED_CASE_STUDIES.filter((item) => item.categories.includes(activeCat));

  const total = filteredStudies.length;

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  const handleFilterChange = (catId) => {
    setActiveCat(catId);
    setActiveIdx(0);
  };

  useEffect(() => {
    if (isPaused || selectedDownload || total <= 1) return undefined;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isPaused, selectedDownload, total]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const handleDownloadClick = (e, csItem) => {
    e.stopPropagation();
    const doc = csItem.download;
    if (!doc) return;
    let saved = null;
    try {
      const raw =
        localStorage.getItem('sociapa_case_study_lead') ||
        sessionStorage.getItem('sociapa_case_study_lead');
      if (raw) saved = JSON.parse(raw);
    } catch {
      saved = null;
    }

    const fileUrl = `${BASE}${doc.file}`;
    if (saved && saved.name && (saved.phone || saved.email)) {
      triggerDocDownload(fileUrl, doc.title);
      postApi('/case-studies', {
        name: saved.name,
        phone: saved.phone,
        email: saved.email,
        address: saved.company || 'Direct Download',
        case_study_title: doc.title,
        case_study_file: doc.file,
      }).catch(() => {});
      return;
    }

    setSelectedDownload({ csItem, doc, fileUrl });
  };

  const handleModalSuccess = (doc) => {
    if (selectedDownload) {
      triggerDocDownload(selectedDownload.fileUrl, doc.title);
      setSelectedDownload(null);
    }
  };

  return (
    <section
      className="cs-cov-section"
      id="casestudies"
      aria-label="Case Studies Showcase"
    >
      <div className="cs-cov-container">
        {/* Header Row */}
        <div className="cs-cov-header animate-on-scroll">
          <div className="cs-cov-header-left">
            <span className="cs-cov-eyebrow">FEATURED PORTFOLIO</span>
            <h2 className="cs-cov-heading">CASE STUDIES</h2>
            <p className="cs-cov-sub">
              We combine strategic brand storytelling with cutting-edge design to build market leaders across India.
            </p>
          </div>

          <div className="cs-cov-actions">
            <button
              type="button"
              className="cs-cov-nav-btn"
              onClick={goPrev}
              aria-label="Previous case study"
            >
              ←
            </button>
            <button
              type="button"
              className="cs-cov-nav-btn"
              onClick={goNext}
              aria-label="Next case study"
            >
              →
            </button>
            <Link to="/case-studies" className="cs-cov-viewall">
              View All →
            </Link>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="cs-cov-filters" role="tablist" aria-label="Filter case studies">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeCat === tab.id}
              className={`cs-cov-filter-btn ${activeCat === tab.id ? 'is-active' : ''}`}
              onClick={() => handleFilterChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 3D Coverflow Stage */}
        <div
          className="cs-cov-stage animate-on-scroll delay-1"
          ref={stageRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {filteredStudies.map((cs, i) => {
            let diff = i - activeIdx;
            if (total > 2) {
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;
            }

            let transform = 'translate3d(0, 0, 0) scale(0.72)';
            let opacity = 0;
            let zIndex = 1;
            let pointerEvents = 'none';

            if (diff === 0) {
              transform = 'translate3d(0, 0, 0) scale(1) rotateY(0deg)';
              opacity = 1;
              zIndex = 10;
              pointerEvents = 'auto';
            } else if (diff === -1) {
              transform = 'translate3d(-55%, 0, -40px) scale(0.85) rotateY(6deg)';
              opacity = 0.92;
              zIndex = 6;
              pointerEvents = 'auto';
            } else if (diff === 1) {
              transform = 'translate3d(55%, 0, -40px) scale(0.85) rotateY(-6deg)';
              opacity = 0.92;
              zIndex = 6;
              pointerEvents = 'auto';
            } else if (diff <= -2) {
              transform = 'translate3d(-96%, 0, -100px) scale(0.72) rotateY(10deg)';
              opacity = 0;
              zIndex = 2;
            } else if (diff >= 2) {
              transform = 'translate3d(96%, 0, -100px) scale(0.72) rotateY(-10deg)';
              opacity = 0;
              zIndex = 2;
            }

            const isCenter = diff === 0;
            const isSide = Math.abs(diff) === 1;
            const isNear = Math.abs(diff) <= 1;

            return (
              <article
                key={cs.id}
                className={`cs-cov-card ${isCenter ? 'is-center' : isSide ? 'is-side' : ''}`}
                style={{ transform, opacity, zIndex, pointerEvents }}
                onClick={(e) => {
                  if (e.target.closest('a, button')) return;
                  if (!isCenter) {
                    e.preventDefault();
                    setActiveIdx(i);
                  } else {
                    navigate(cs.link);
                  }
                }}
                aria-hidden={!isNear}
              >
                <div
                  className="cs-cov-media-box"
                  style={{ '--cs-img': `url("${BASE}${cs.img}")` }}
                >
                  <img
                    src={`${BASE}${cs.img}`}
                    alt={`${cs.client} — ${cs.title}`}
                    className="cs-cov-img"
                    style={{ objectPosition: cs.imgPosition }}
                    width="640"
                    height="276"
                    loading={isNear ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <div className="cs-cov-card-top">
                    <span className="cs-cov-num-badge">
                      {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                    </span>
                    <span className="cs-cov-kpi-badge">{cs.kpi}</span>
                  </div>
                </div>

                <div className="cs-cov-body">
                  <div>
                    <div className="cs-cov-meta-row">
                      <span className="cs-cov-client">{cs.client}</span>
                      <span className="cs-cov-cat-tag">{cs.categoryLabel}</span>
                    </div>
                    <h3 className="cs-cov-title">{cs.title}</h3>
                    <p className="cs-cov-desc">{cs.desc}</p>
                  </div>

                  <div className="cs-cov-foot">
                    <Link
                      to={cs.link}
                      className="cs-cov-details-link"
                      tabIndex={isCenter ? 0 : -1}
                    >
                      <span>Details &amp; Results</span>
                      <span className="cs-cov-details-arrow" aria-hidden="true">→</span>
                    </Link>

                    {cs.download && (
                      <button
                        type="button"
                        className="cs-cov-download-btn"
                        tabIndex={isCenter ? 0 : -1}
                        onClick={(e) => handleDownloadClick(e, cs)}
                      >
                        <span>Download</span>
                        <span aria-hidden="true">↓</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dots */}
        {total > 1 && (
          <div className="cs-cov-dots" aria-label="Case study pagination">
            {filteredStudies.map((cs, i) => (
              <button
                key={cs.id}
                type="button"
                className={`cs-cov-dot ${i === activeIdx ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(i)}
                aria-label={`View ${cs.client} case study`}
                aria-current={i === activeIdx ? 'true' : undefined}
              />
            ))}
          </div>
        )}
      </div>

      {/* Lead Download Modal (Matching /case-studies page) */}
      {selectedDownload && (
        <CoverflowLeadModal
          csItem={selectedDownload.csItem}
          doc={selectedDownload.doc}
          onClose={() => setSelectedDownload(null)}
          onSuccess={handleModalSuccess}
        />
      )}
    </section>
  );
}
