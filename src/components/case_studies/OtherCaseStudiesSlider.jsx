import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import './OtherCaseStudiesSlider.css';

// ── ALL 7 CASE STUDIES DATA (EXACT TITLES & DETAILS MATCHING FIGMA / WEBSITE) ──
const caseStudiesList = [
  {
    id: 'mint-chocon',
    slug: 'product-launch',
    categoryLabel: 'PRODUCT LAUNCH',
    title: 'Mint ChocOn — National Celebrity Launch',
    tagline: 'Mint Nahi Hint Hai — Starring Bollywood Star Janhvi Kapoor',
    image: 'images/case_study/other_services/other_service_product_launch.jpg',
    alt: 'Product Launch — Mint ChocOn Starring Janhvi Kapoor',
  },
  {
    id: 'sebum-skincare',
    slug: 'packaging',
    categoryLabel: 'PACKAGING',
    title: 'Sebum — Modern Clinical Skincare Packaging',
    tagline: 'Modern clinical skincare packaging, dieline architecture & brand identity',
    image: 'images/case_study/other_services/other_service_packaging.jpg',
    alt: 'Packaging Design — Sebüm Simply Honest',
  },
  {
    id: 'apis-influencer',
    slug: 'influencer-campaign',
    categoryLabel: 'INFLUENCER CAMPAIGN',
    title: 'Apis — Influencer Phase 1 & Festive Case Study',
    tagline: '2.0M+ reach featuring Ranveer Brar, Zakir Khan & top food creators',
    image: 'images/case_study/other_services/other_service_influencer.jpg',
    alt: 'Influencer Marketing — Apis Himalaya Honey',
  },
  {
    id: 'tupperware-influencer',
    slug: 'tupperware',
    categoryLabel: 'INFLUENCER CAMPAIGN',
    title: 'Tupperware — The Great Tupperware Festival',
    tagline: 'Turning a festive sale into relatable, creator-led storytelling',
    image: 'images/case_study/other_services/other_service_tupperware.jpg',
    alt: 'Influencer Campaign — The Great Tupperware Festival',
  },
  {
    id: 'french-essence',
    slug: 'digital',
    categoryLabel: 'DIGITAL',
    title: 'French Essence — Luxury Fragrance Digital Evolution',
    tagline: 'Brand repositioning, high-fashion tabletop shoots & social content engine',
    image: 'images/case_study/other_services/other_service_digital.jpg',
    alt: 'Digital Marketing — French Essence Luxury Fragrance Digital Evolution',
  },
  {
    id: 'bikano-performance',
    slug: 'performance',
    categoryLabel: 'PERFORMANCE',
    title: 'Bikano — Scaled Performance & Festive Off-Take',
    tagline: 'Hyper-targeted festive ads, quick-commerce growth & ROAS maximization',
    image: 'images/case_study/other_services/other_service_performance.jpg',
    alt: 'Performance Marketing — Bikano Scaled Performance & Festive Off-Take',
  },
  {
    id: 'bonn-ai-video',
    slug: 'ai-video',
    categoryLabel: 'AI VIDEO',
    title: 'Bonn — Giving Product & USPs a Gen Z Beat',
    tagline: '682.9K views, distinctive product mascots & jingle-led AI video storytelling',
    image: 'images/case_study/other_services/other_service_ai_video.jpg',
    alt: 'AI Video Production — Bonn Gen Z Beat',
  },
  {
    id: 'gyan-dairy',
    slug: 'gyan-dairy',
    categoryLabel: 'SOCIAL MEDIA • PERFORMANCE',
    title: 'Gyan Dairy — Purity-Led Social & Performance Growth',
    tagline: '9.29M engagements, 920.9M impressions, 3.1x community & 4x quick-commerce sales',
    image: 'images/case_study/gyan_dairy/gyan-hero-banner.jpg',
    alt: 'Social Media & Performance Marketing — Gyan Dairy Case Study',
  },
  {
    id: 'bonn-quick-commerce',
    slug: 'bonn-quick-commerce',
    categoryLabel: 'QUICK COMMERCE • PERFORMANCE',
    title: 'Bonn — Quick Commerce Launch Across 4 Platforms',
    tagline: '10.2 Cr+ impressions, 19.7 L+ clicks at 1.93% CTR on Blinkit, Zepto, Flipkart Minutes & Swiggy Instamart',
    image: 'images/case_study/bonn_quick_commerce/desitwist_range.jpg',
    alt: 'Bonn Quick Commerce Launch — Desi Twist breads on Blinkit, Zepto, Flipkart Minutes & Swiggy Instamart',
  },
  {
    id: 'americana-world-coconut-day',
    slug: 'americana-world-coconut-day',
    categoryLabel: 'SOCIAL MEDIA • INFLUENCER',
    title: 'Americana — World Coconut Day: #TheCrunchOfIndia',
    tagline: '640M+ potential reach, 272 publications, 3.1M social reach and a national X trend',
    image: 'images/case_study/americana_world_coconut_day/kv_katrina.jpg',
    alt: 'Americana World Coconut Day — #TheCrunchOfIndia campaign',
  },
  {
    id: 'tupperware-diwali',
    slug: 'tupperware-har-diwali-tupperware-wali',
    categoryLabel: 'FESTIVE • CELEBRITY • PR',
    title: 'Tupperware — #HarDiwaliTupperwareWali Diwali Campaign',
    tagline: '3.55M social views, 380 publications and #HarDiwaliTupperwareWali trending on X',
    image: 'images/case_study/tupperware_har_diwali/hero_dia.jpg',
    alt: 'Tupperware Diwali campaign with Dia Mirza',
  },
];

// Series order: Bonn → Gyan → Apis → Americana → Tupperware (Festive), then the rest in original order
const CASE_STUDY_SERIES_ORDER = ['bonn-quick-commerce', 'gyan-dairy', 'apis-influencer', 'americana-world-coconut-day', 'tupperware-diwali'];
const orderedCaseStudiesList = [...caseStudiesList].sort((a, b) => {
  const ai = CASE_STUDY_SERIES_ORDER.indexOf(a.id);
  const bi = CASE_STUDY_SERIES_ORDER.indexOf(b.id);
  return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
});

export default function OtherCaseStudiesSlider({ currentId = '' }) {
  const base = import.meta.env.BASE_URL || '/';
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Update scroll arrow states and active slide dot
  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    // Compute approximate active card
    const cardEl = el.firstElementChild;
    if (cardEl) {
      const cardWidth = cardEl.offsetWidth + 28; // width + gap
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.max(0, Math.min(index, orderedCaseStudiesList.length - 1)));
    }
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    // If currentId is specified, scroll ONLY the slider track horizontally so the
    // current card is in view — never scroll the page itself (detail must open from top)
    const currentIndex = orderedCaseStudiesList.findIndex((item) => item.id === currentId);
    if (currentIndex > 0) {
      const cardEl = el.children[currentIndex];
      if (cardEl) {
        setTimeout(() => {
          const elRect = el.getBoundingClientRect();
          const cardRect = cardEl.getBoundingClientRect();
          const targetLeft = cardRect.left - elRect.left + el.scrollLeft - (el.clientWidth - cardEl.offsetWidth) / 2;
          el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }, 150);
      }
    }

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [currentId, updateScrollState]);

  const handleScrollByCards = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const cardEl = el.firstElementChild;
    const scrollAmount = cardEl ? (cardEl.offsetWidth + 28) * direction : 380 * direction;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const handleDotClick = (index) => {
    const el = trackRef.current;
    if (!el) return;
    const cardEl = el.children[index];
    if (cardEl) {
      const elRect = el.getBoundingClientRect();
      const cardRect = cardEl.getBoundingClientRect();
      const targetLeft = cardRect.left - elRect.left + el.scrollLeft;
      el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  };

  return (
    <section className="cs-slider-section" aria-label="Other Case Studies">
      <div className="cs-slider-container">
        {/* Section Heading matching Figma & User Reference */}
        <div className="cs-slider-header">
          <h2 className="cs-slider-heading">
            <span className="cs-slider-heading-dark">OTHER</span>{' '}
            <span className="cs-slider-heading-red">CASE STUDIES</span>
            <span className="cs-slider-heading-line"></span>
          </h2>
        </div>

        {/* Carousel Wrapper with Controls */}
        <div className="cs-slider-carousel-wrapper">
          {/* Prev Arrow */}
          <button
            type="button"
            className={`cs-slider-nav-btn prev${!canScrollLeft ? ' disabled' : ''}`}
            onClick={() => handleScrollByCards(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous case study"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Cards Track */}
          <div className="cs-slider-track" ref={trackRef}>
            {orderedCaseStudiesList.map((item) => {
              const isCurrent = item.id === currentId;

              const cardContent = (
                <article className={`cs-slider-card${isCurrent ? ' current' : ''}`}>
                  {/* Top Image Wrap */}
                  <div className="cs-slider-card-img-wrap">
                    <img
                      src={`${base}${item.image}`}
                      alt={item.alt}
                      className="cs-slider-card-img"
                      loading="lazy"
                      width="720"
                      height="720"
                    />
                    {isCurrent && (
                      <span className="cs-slider-current-badge">Currently Viewing</span>
                    )}
                  </div>

                  {/* Card Body — Exact Red Category & Black Bold Title Matching User Reference */}
                  <div className="cs-slider-card-body">
                    <div className="cs-slider-card-meta">
                      <span className="cs-slider-card-tag">{item.categoryLabel}</span>
                    </div>
                    <h3 className="cs-slider-card-title">{item.title}</h3>
                    <p className="cs-slider-card-tagline">{item.tagline}</p>
                  </div>

                  {/* Bottom Action Link / Button */}
                  <div className="cs-slider-card-footer">
                    <span className="cs-slider-card-btn-text">Details &amp; Results</span>
                    <span className="cs-slider-card-btn-arrow">→</span>
                  </div>
                </article>
              );

              return isCurrent ? (
                <div
                  key={item.id}
                  className="cs-slider-card-item current-item"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  title={`${item.title} (Current)`}
                  role="button"
                  tabIndex={0}
                >
                  {cardContent}
                </div>
              ) : (
                <Link
                  key={item.id}
                  to={`/case-studies/${item.slug}`}
                  className="cs-slider-card-item"
                  title={item.title}
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>

          {/* Next Arrow */}
          <button
            type="button"
            className={`cs-slider-nav-btn next${!canScrollRight ? ' disabled' : ''}`}
            onClick={() => handleScrollByCards(1)}
            disabled={!canScrollRight}
            aria-label="Next case study"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="cs-slider-dots-row" role="tablist" aria-label="Slider Pagination">
          {orderedCaseStudiesList.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`cs-slider-dot${idx === activeIndex ? ' active' : ''}`}
              onClick={() => handleDotClick(idx)}
              aria-label={`Go to slide ${idx + 1}: ${item.title}`}
              aria-selected={idx === activeIndex}
              role="tab"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
