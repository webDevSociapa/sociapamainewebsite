import React from 'react';
import { Link } from 'react-router-dom';
import OtherCaseStudiesSlider from './OtherCaseStudiesSlider';
import './TupperwareFigmaDetail.css';
import './GyanDairyFigmaDetail.css';

export default function GyanDairyFigmaDetail({ csItem, onDownloadClick }) {
  const base = import.meta.env.BASE_URL || '/';
  const imgBase = `${base}images/case_study/gyan_dairy/`;

  return (
    <article className="tup-figma-case-study">

      {/* ── 1. CATEGORY PILLS BAR ── */}
      <nav className="tup-category-pills-bar" aria-label="Case Study Categories">
        <div className="tup-container">
          <div className="tup-pills-wrapper">
            <Link to="/case-studies/packaging" className="tup-cat-pill">
              PACKAGING
            </Link>
            <Link to="/case-studies/influencer-campaign" className="tup-cat-pill">
              INFLUENCER CAMPAIGN
            </Link>
            <Link to="/case-studies/product-launch" className="tup-cat-pill">
              PRODUCT LAUNCH
            </Link>
            <Link to="/case-studies/digital" className="tup-cat-pill">
              DIGITAL
            </Link>
            <Link to="/case-studies/performance" className="tup-cat-pill">
              PERFORMANCE
            </Link>
            <span className="tup-cat-pill active">
              GYAN DAIRY
            </span>
            <Link to="/case-studies/ai-video" className="tup-cat-pill">
              AI VIDEO
            </Link>
          </div>
        </div>
      </nav>

      {/* ── 2. HERO BANNER SECTION ── */}
      <section className="tup-hero-section">
        <div className="tup-container">
          <div className="tup-hero-card">
            <img
              src={`${imgBase}gyan-hero-banner.jpg`}
              alt="Gyan Dairy dairy brand social media marketing case study by Sociapa"
              className="tup-hero-banner-img"
              width="1672"
              height="770"
              fetchpriority="high"
            />
            <h1 className="tup-sr-only">
              Gyan Dairy Case Study: How a Dairy Brand Turned a Purity Claim into Proof with Education-Led Social Media Marketing
            </h1>
          </div>
        </div>
      </section>

      {/* ── 3. TAG PILLS ROW ── */}
      <section className="tup-tags-section">
        <div className="tup-container">
          <div className="tup-tags-pills-row">
            <Link to="/best-social-media-marketing-agency-india" className="tup-tag-pill seo-interlink">
              Social Media Marketing
            </Link>
            <Link to="/content-designing" className="tup-tag-pill seo-interlink">
              Content Marketing
            </Link>
            <Link to="/videos" className="tup-tag-pill seo-interlink">
              Video Production
            </Link>
            <Link to="/influencer-marketing-services" className="tup-tag-pill seo-interlink">
              Influencer Marketing
            </Link>
            <Link to="/pay-per-click-ppc-services-india" className="tup-tag-pill seo-interlink">
              Paid Media
            </Link>
            <Link to="/best-digital-marketing-services-india" className="tup-tag-pill seo-interlink">
              Programmatic &amp; CTV
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. PROJECT OVERVIEW SECTION ── */}
      <section className="tup-overview-section">
        <div className="tup-container">
          <div className="tup-overview-grid">
            <div className="tup-overview-left">
              <h2 className="tup-overview-title">
                <span className="tup-red-underlined">
                  Project
                  <span className="tup-red-bar" aria-hidden="true"></span>
                </span>{' '}
                <span className="tup-serif-dark">Overview</span>
              </h2>
            </div>
            <div className="tup-overview-right">
              <div className="tup-meta-pair">
                <span className="tup-meta-key">Client:</span>
                <span className="tup-meta-val">Gyan Dairy</span>
              </div>
              <div className="tup-meta-pair">
                <span className="tup-meta-key">Industry:</span>
                <span className="tup-meta-val">FMCG | Dairy &amp; Dairy Products</span>
              </div>
              <div className="tup-meta-pair">
                <span className="tup-meta-key">Campaign:</span>
                <span className="tup-meta-val">Vishwaas se Bhara: Education-Led Social &amp; Digital</span>
              </div>
              <div className="tup-meta-pair">
                <span className="tup-meta-key">Duration:</span>
                <span className="tup-meta-val">13 months · Jul 2025 to Jul 2026</span>
              </div>
              <div className="tup-meta-pair">
                <span className="tup-meta-key">Platforms:</span>
                <span className="tup-meta-val">Facebook, Instagram, YouTube, Programmatic, Connected TV</span>
              </div>
              <div className="tup-meta-pair">
                <span className="tup-meta-key">Services:</span>
                <span className="tup-meta-val">Content Strategy, Podcast &amp; Film Production, Social Media Management, Creator Collaborations, Paid Amplification</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. THE CHALLENGE SECTION ── */}
      <section className="tup-challenge-section">
        <div className="tup-container">
          <div className="tup-center-header">
            <h2 className="tup-section-heading">
              <span className="tup-serif-dark">The</span>{' '}
              <span className="tup-red-underlined">
                Challenge
                <span className="tup-red-bar" aria-hidden="true"></span>
              </span>
            </h2>
          </div>
          <div className="tup-challenge-narrative">
            <p>Every dairy brand claims purity. After repeated stories of analogue paneer and adulterated ghee, consumers had stopped believing those claims.</p>
            <p>Gyan had real proof: 3,100+ village collection centres, four modern plants and in-house labs. None of it was visible online, and offer-led posts were not earning engagement.</p>
            <p>The objective was to make Gyan the most trusted, education-led dairy brand in North India and grow an active digital community around it.</p>
          </div>
          <div className="tup-challenge-visual-wrap">
            <img
              className="tup-full-rounded-img"
              src={`${imgBase}gyan-challenge-strip.jpg`}
              width="1672"
              height="640"
              alt="Gyan's Quality Head, paneer plant and dairy farmer"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── 6. THE INSIGHT SECTION ── */}
      <section className="tup-insight-section">
        <div className="tup-container">
          <div className="tup-insight-grid">
            <div className="tup-insight-visual-col">
              <img
                className="tup-col-rounded-img"
                src={`${imgBase}purity.jpg`}
                alt="The journey of Gyan milk from farm to pack"
                loading="lazy"
              />
            </div>
            <div className="tup-insight-content-col">
              <h2 className="tup-side-heading">
                <span className="tup-serif-dark">The</span>{' '}
                <span className="tup-serif-red">Insight</span>
                <span className="tup-heading-underline-left red"></span>
              </h2>
              <div className="tup-insight-narrative">
                <p>Consumers believe purity when they can see it. The most credible voices were already inside Gyan: the quality team, the farmers and the plant floor.</p>
                <p>Showing that proof, alongside the festivals and recipes people already engage with, could build trust and engagement together.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. THE STRATEGY SECTION ── */}
      <section className="tup-strategy-section">
        <div className="tup-container">
          <div className="tup-strategy-card">
            <div className="tup-strategy-header">
              <h2 className="tup-strategy-title">
                <span className="tup-serif-dark">The</span>{' '}
                <span className="tup-serif-white">Strategy</span>
                <span className="tup-heading-underline white"></span>
              </h2>
              <p className="tup-strategy-subtitle">Shift the communication from product claims to visible proof.</p>
              <p className="tup-strategy-lead">The strategy rested on three content pillars:</p>
            </div>
            <div className="tup-strategy-subcards-grid">
              <div className="tup-strategy-subcard">
                <div className="tup-subcard-number">01</div>
                <h3 className="tup-subcard-title">Expert voices</h3>
                <p className="tup-subcard-desc">Quality Head and MD explain how purity is tested.</p>
              </div>
              <div className="tup-strategy-subcard">
                <div className="tup-subcard-number">02</div>
                <h3 className="tup-subcard-title">Open the doors</h3>
                <p className="tup-subcard-desc">Plant walkthroughs and farmer stories show the supply chain.</p>
              </div>
              <div className="tup-strategy-subcard">
                <div className="tup-subcard-number">03</div>
                <h3 className="tup-subcard-title">Festivals &amp; creators</h3>
                <p className="tup-subcard-desc">Festive recipes with chefs and creators drive saves and shares.</p>
              </div>
            </div>
            <p className="tup-strategy-footer-note">Delivered through 621 video-first posts across Facebook, Instagram and YouTube.</p>
          </div>
        </div>
      </section>

      {/* ── 8. THE STRATEGIC FRAMEWORK TABLE ── */}
      <section className="tup-what-worked-section">
        <div className="tup-container">
          <div className="tup-center-header">
            <h2 className="tup-section-heading">
              <span className="tup-serif-dark">The Strategic</span>{' '}
              <span className="tup-serif-red">Framework</span>
              <span className="tup-heading-underline red"></span>
            </h2>
            <p className="tup-perf-subtitle">Each objective was mapped to a content lever and a measured result.</p>
          </div>
          <div className="gy-frame">
            <div className="gy-frame-head">
              <span>Business objective</span>
              <span>Strategic lever</span>
              <span>Measured outcome</span>
            </div>
            <div className="gy-frame-row">
              <div className="gy-obj">Build trust in purity</div>
              <div>Expert podcasts, factory and farmer films</div>
              <div className="gy-res"><b>4.7M</b> YouTube views from the expert and plant films</div>
            </div>
            <div className="gy-frame-row">
              <div className="gy-obj">Earn engagement, not just reach</div>
              <div>Festive, chef and creator content</div>
              <div className="gy-res"><b>+203%</b> engagements vs <b>+87%</b> impressions</div>
            </div>
            <div className="gy-frame-row">
              <div className="gy-obj">Grow an owned community</div>
              <div>Video-first publishing on 3 platforms</div>
              <div className="gy-res"><b>3.1x</b> audience: 182K → 567K</div>
            </div>
            <div className="gy-frame-row">
              <div className="gy-obj">Start two-way conversations</div>
              <div>Always-on community management</div>
              <div className="gy-res"><b>35,723</b> inbound messages (+576%)</div>
            </div>
            <div className="gy-frame-row">
              <div className="gy-obj">Scale reach efficiently</div>
              <div>Programmatic and CTV with proven creatives</div>
              <div className="gy-res"><b>135%</b> of plan · <b>97.1%</b> CTV completion</div>
            </div>
            <div className="gy-frame-row">
              <div className="gy-obj">Support sales</div>
              <div>Product-led recipes for ghee, paneer and dahi</div>
              <div className="gy-res"><b>4x</b> quick-commerce sales, FY25 → FY26</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. THE SOLUTION SECTION ── */}
      <section className="tup-solution-section">
        <div className="tup-container">
          <div className="tup-center-header">
            <h2 className="tup-section-heading">
              <span className="tup-serif-dark">The</span>{' '}
              <span className="tup-serif-red">Solution</span>
              <span className="tup-heading-underline red"></span>
            </h2>
          </div>
          <div className="tup-solution-rows-list">
            <div className="tup-sol-row">
              <div className="tup-sol-text-col">
                <h3 className="tup-sol-subheading">
                  <span className="tup-serif-dark">Gyan Talks</span><br />
                  <span className="tup-serif-red">Expert Podcasts</span>
                  <span className="tup-heading-underline-left red"></span>
                </h3>
                <p className="tup-sol-desc">Produced expert conversations with Dr. Anindya Mukherjee (Quality Head) and Jai Agarwal (MD). The episode “Say No to Analogue Paneer” addressed the category’s biggest concern directly.</p>
                <div className="gy-metrics">
                  <div className="gy-metric"><b>2.4M</b><span>YouTube views, one episode</span></div>
                  <div className="gy-metric"><b>127K</b><span>Instagram engagements</span></div>
                </div>
              </div>
              <div className="tup-sol-img-col">
                <img className="tup-sol-img" src={`${imgBase}podcast.jpg`} alt="Gyan Talks podcast with the Quality Head" loading="lazy" />
              </div>
            </div>

            <div className="tup-sol-row reverse">
              <div className="tup-sol-text-col">
                <h3 className="tup-sol-subheading">
                  <span className="tup-serif-dark">Factory</span><br />
                  <span className="tup-serif-red">Walkthrough Films</span>
                  <span className="tup-heading-underline-left red"></span>
                </h3>
                <p className="tup-sol-desc">Filmed inside North India’s largest paneer plant to show how Gyan paneer is made, hygienically and at scale.</p>
                <div className="gy-metrics">
                  <div className="gy-metric"><b>2.29M</b><span>YouTube views, two films</span></div>
                  <div className="gy-metric"><b>90.1%</b><span>average viewed</span></div>
                </div>
              </div>
              <div className="tup-sol-img-col">
                <img className="tup-sol-img" src={`${imgBase}factory-fb.jpg`} alt="Gyan factory walkthrough" loading="lazy" />
              </div>
            </div>

            <div className="tup-sol-row">
              <div className="tup-sol-text-col">
                <h3 className="tup-sol-subheading">
                  <span className="tup-serif-dark">Farmer &amp;</span><br />
                  <span className="tup-serif-red">Women in Dairy</span>
                  <span className="tup-heading-underline-left red"></span>
                </h3>
                <p className="tup-sol-desc">Scripted and shot success stories from Gyan’s farmer network, putting real faces behind every litre.</p>
                <div className="gy-metrics">
                  <div className="gy-metric"><b>538K</b><span>YouTube views, three stories</span></div>
                  <div className="gy-metric"><b>383K</b><span>views on one farmer film</span></div>
                </div>
              </div>
              <div className="tup-sol-img-col">
                <img className="tup-sol-img" src={`${imgBase}farmer-2.jpg`} alt="Farmer story film" loading="lazy" />
              </div>
            </div>

            <div className="tup-sol-row reverse">
              <div className="tup-sol-text-col">
                <h3 className="tup-sol-subheading">
                  <span className="tup-serif-dark">Festivals, Chefs</span><br />
                  <span className="tup-serif-red">&amp; Creators</span>
                  <span className="tup-heading-underline-left red"></span>
                </h3>
                <p className="tup-sol-desc">Built festive and recipe content with chefs and creators such as @princebchef, using Gyan ghee, paneer, dahi and milk in every dish.</p>
                <div className="gy-metrics">
                  <div className="gy-metric"><b>297K</b><span>engagements, four chef reels</span></div>
                  <div className="gy-metric"><b>158.6K</b><span>engagements, #1 Instagram post</span></div>
                </div>
              </div>
              <div className="tup-sol-img-col">
                <img className="tup-sol-img" src={`${imgBase}festive.jpg`} alt="Gyan Gulab Jamun festive post" loading="lazy" />
              </div>
            </div>

            <div className="tup-sol-row">
              <div className="tup-sol-text-col">
                <h3 className="tup-sol-subheading">
                  <span className="tup-serif-dark">Programmatic &amp;</span><br />
                  <span className="tup-serif-red">Connected TV</span>
                  <span className="tup-heading-underline-left red"></span>
                </h3>
                <p className="tup-sol-desc">Extended proven creatives to new screens in Bihar and UP: programmatic for Ghee, Google + Meta + MX Player for TCS, and connected TV for Dahi.</p>
                <div className="gy-metrics">
                  <div className="gy-metric"><b>14.43 Cr</b><span>TCS impressions</span></div>
                  <div className="gy-metric"><b>97.1%</b><span>MX CTV completion</span></div>
                  <div className="gy-metric"><b>135%</b><span>of Ghee impression plan</span></div>
                </div>
              </div>
              <div className="tup-sol-img-col">
                <img className="tup-sol-img" src={`${imgBase}ctv.jpg`} alt="Gyan Dahi ad on connected TV" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. CAMPAIGN PERFORMANCE STATS ── */}
      <section className="tup-performance-section">
        <div className="tup-container">
          <div className="tup-center-header">
            <h2 className="tup-section-heading">
              <span className="tup-serif-dark">Campaign</span>{' '}
              <span className="tup-serif-red">Performance</span>
              <span className="tup-heading-underline red"></span>
            </h2>
            <p className="tup-perf-subtitle">Results for Jul 2025 to Jul 2026, compared with the previous 13 months:</p>
          </div>
          <div className="tup-stats-grid">
            <div className="tup-stat-card">
              <div className="tup-stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8282A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </div>
              <div className="tup-stat-val">920.9M</div>
              <div className="tup-stat-label">impressions</div>
              <span className="tup-stat-delta">▲ 87%</span>
            </div>
            <div className="tup-stat-card">
              <div className="tup-stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8282A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg>
              </div>
              <div className="tup-stat-val">9.29M</div>
              <div className="tup-stat-label">engagements</div>
              <span className="tup-stat-delta">▲ 203%</span>
            </div>
            <div className="tup-stat-card">
              <div className="tup-stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8282A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"></rect><polygon points="10 9 15 12 10 15 10 9"></polygon></svg>
              </div>
              <div className="tup-stat-val">124.4M</div>
              <div className="tup-stat-label">video views</div>
              <span className="tup-stat-delta">▲ 51%</span>
            </div>
            <div className="tup-stat-card">
              <div className="tup-stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8282A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
              <div className="tup-stat-val">567,359</div>
              <div className="tup-stat-label">community members</div>
              <span className="tup-stat-delta">▲ 3.1x since Jul 2025</span>
            </div>
            <div className="tup-stat-card">
              <div className="tup-stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8282A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              </div>
              <div className="tup-stat-val">35,723</div>
              <div className="tup-stat-label">inbound messages</div>
              <span className="tup-stat-delta">▲ 576%</span>
            </div>
            <div className="tup-stat-card">
              <div className="tup-stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8282A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M19 8v6"></path><path d="M22 11h-6"></path></svg>
              </div>
              <div className="tup-stat-val">385,316</div>
              <div className="tup-stat-label">net new followers</div>
              <span className="tup-stat-delta">▲ 458%</span>
            </div>
            <div className="tup-stat-card">
              <div className="tup-stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8282A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="M8.6 13.5l6.8 4"></path><path d="M15.4 6.5l-6.8 4"></path></svg>
              </div>
              <div className="tup-stat-val">127,388</div>
              <div className="tup-stat-label">shares</div>
              <span className="tup-stat-delta">▲ 36%</span>
            </div>
            <div className="tup-stat-card">
              <div className="tup-stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8282A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"></path><path d="M7 15l4-4 3 3 6-6"></path></svg>
              </div>
              <div className="tup-stat-val">70th</div>
              <div className="tup-stat-label">percentile instagram engagement rate</div>
              <span className="tup-stat-delta">▲ 64 points</span>
            </div>
            <div className="tup-stat-card">
              <div className="tup-stat-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8282A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"></path></svg>
              </div>
              <div className="tup-stat-val">4x</div>
              <div className="tup-stat-label">quick-commerce sales, fy25 → fy26</div>
              <span className="tup-stat-delta">₹8.3 Cr → ₹33.0 Cr</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 11. TOP PERFORMING CONTENT ── */}
      <section className="tup-performance-section">
        <div className="tup-container">
          <div className="tup-center-header">
            <h2 className="tup-section-heading">
              <span className="tup-serif-dark">Top</span>{' '}
              <span className="tup-serif-red">Performing Content</span>
              <span className="tup-heading-underline red"></span>
            </h2>
          </div>
          <div className="gy-posts">
            <div className="gy-post">
              <div className="gy-post-img">
                <img src={`${imgBase}t-bharosa.jpg`} alt="Bharosa trust film" loading="lazy" />
                <span className="gy-post-tag">Instagram</span>
              </div>
              <div className="gy-post-body">
                <b>158,599</b>
                <small>engagements · #1 post</small>
                <p>“Jahan shraddha ho gehri”: the bharosa film</p>
              </div>
            </div>
            <div className="gy-post">
              <div className="gy-post-img">
                <img src={`${imgBase}t-gyantalks.jpg`} alt="Gyan Talks reel" loading="lazy" />
                <span className="gy-post-tag">Instagram</span>
              </div>
              <div className="gy-post-body">
                <b>127,167</b>
                <small>engagements</small>
                <p>Gyan Talks: Say No to Analogue Paneer</p>
              </div>
            </div>
            <div className="gy-post">
              <div className="gy-post-img">
                <img src={`${imgBase}t-chef.jpg`} alt="Chef collaboration reel" loading="lazy" />
                <span className="gy-post-tag">Instagram</span>
              </div>
              <div className="gy-post-body">
                <b>102,477</b>
                <small>engagements</small>
                <p>Ghee recipe with @princebchef</p>
              </div>
            </div>
            <div className="gy-post">
              <div className="gy-post-img">
                <img src={`${imgBase}festive.jpg`} alt="Gulab jamun post" loading="lazy" />
                <span className="gy-post-tag">Facebook</span>
              </div>
              <div className="gy-post-body">
                <b>89,174</b>
                <small>engagements · #1 post</small>
                <p>Because every meal deserves a sweet ending</p>
              </div>
            </div>
            <div className="gy-post">
              <div className="gy-post-img">
                <img src={`${imgBase}podcast.jpg`} alt="Quality Head podcast" loading="lazy" />
                <span className="gy-post-tag">YouTube</span>
              </div>
              <div className="gy-post-body">
                <b>2.4M</b>
                <small>views</small>
                <p>Say No to Analogue Paneer, with Dr. Anindya Mukherjee</p>
              </div>
            </div>
            <div className="gy-post">
              <div className="gy-post-img">
                <img src={`${imgBase}factory.jpg`} alt="Making of Gyan paneer" loading="lazy" />
                <span className="gy-post-tag">YouTube</span>
              </div>
              <div className="gy-post-body">
                <b>2.15M</b>
                <small>views</small>
                <p>The Making of Gyan Paneer</p>
              </div>
            </div>
            <div className="gy-post">
              <div className="gy-post-img">
                <img src={`${imgBase}t-holi.jpg`} alt="Holi gujiya post" loading="lazy" />
                <span className="gy-post-tag">Instagram</span>
              </div>
              <div className="gy-post-body">
                <b>84,257</b>
                <small>engagements</small>
                <p>Holi: the first bite of a warm gujiya</p>
              </div>
            </div>
            <div className="gy-post">
              <div className="gy-post-img">
                <img src={`${imgBase}t-neha.jpg`} alt="Creator collaboration" loading="lazy" />
                <span className="gy-post-tag">Instagram</span>
              </div>
              <div className="gy-post-body">
                <b>29,991</b>
                <small>shares</small>
                <p>Festive traditions with @live_with_neha</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 12. WHAT WORKED ── */}
      <section className="tup-what-worked-section">
        <div className="tup-container">
          <div className="tup-center-header">
            <h2 className="tup-section-heading">
              <span className="tup-serif-dark">What</span>{' '}
              <span className="tup-red-underlined">
                Worked
                <span className="tup-red-bar" aria-hidden="true"></span>
              </span>
            </h2>
          </div>
          <div className="tup-what-worked-list">
            <div className="tup-worked-card">
              <div className="tup-worked-left">Expert voices outperformed claims</div>
              <div className="tup-worked-right">One Quality Head episode earned 2.4M YouTube views.</div>
            </div>
            <div className="tup-worked-card">
              <div className="tup-worked-left">Transparency built belief</div>
              <div className="tup-worked-right">Plant films held attention, with up to 90% of a film viewed.</div>
            </div>
            <div className="tup-worked-card">
              <div className="tup-worked-left">Recipes and festivals sustained engagement</div>
              <div className="tup-worked-right">Chef and creator content drove saves, shares and repeat visits.</div>
            </div>
            <div className="tup-worked-card">
              <div className="tup-worked-left">Engagement outpaced reach</div>
              <div className="tup-worked-right">Impressions grew 87%, engagements 203% and inbound messages 576%.</div>
            </div>
            <div className="tup-worked-card">
              <div className="tup-worked-left">Proven creatives were scaled</div>
              <div className="tup-worked-right">Programmatic and CTV beat plan on impressions, reach and clicks.</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 13. THE DAIRY BRAND PLAYBOOK ── */}
      <section className="tup-strategy-section">
        <div className="tup-container">
          <div className="tup-strategy-card">
            <div className="tup-strategy-header">
              <h2 className="tup-strategy-title">
                <span className="tup-serif-white">The Dairy</span>{' '}
                <span className="tup-serif-white">Brand Playbook</span>
                <span className="tup-heading-underline white"></span>
              </h2>
              <p className="tup-strategy-subtitle">Four lessons for milk, ghee, paneer and FMCG brands.</p>
            </div>
            <div className="tup-strategy-subcards-grid gy-grid-4">
              <div className="tup-strategy-subcard">
                <div className="tup-subcard-number">01</div>
                <h3 className="tup-subcard-title">Turn quality into content</h3>
                <p className="tup-subcard-desc">Quality experts are the most credible creators.</p>
              </div>
              <div className="tup-strategy-subcard">
                <div className="tup-subcard-number">02</div>
                <h3 className="tup-subcard-title">Make your supply chain the story</h3>
                <p className="tup-subcard-desc">Farmers and plants prove what ads claim.</p>
              </div>
              <div className="tup-strategy-subcard">
                <div className="tup-subcard-number">03</div>
                <h3 className="tup-subcard-title">Own festive kitchens</h3>
                <p className="tup-subcard-desc">Recipes keep the product in use and the community active.</p>
              </div>
              <div className="tup-strategy-subcard">
                <div className="tup-subcard-number">04</div>
                <h3 className="tup-subcard-title">Scale what already wins</h3>
                <p className="tup-subcard-desc">Take proven films to programmatic and CTV.</p>
              </div>
            </div>
            <p className="tup-strategy-footer-note">
              Building a dairy or FMCG brand?{' '}
              <Link to="/contact-us" style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
                Get a free social media audit for your brand →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── 14. DAIRY MARKETING FAQS ── */}
      <section className="tup-what-worked-section">
        <div className="tup-container">
          <div className="tup-center-header">
            <h2 className="tup-section-heading">
              <span className="tup-serif-dark">Dairy Marketing</span>{' '}
              <span className="tup-red-underlined">
                FAQs
                <span className="tup-red-bar" aria-hidden="true"></span>
              </span>
            </h2>
          </div>
          <div className="tup-what-worked-list">
            <details className="tup-worked-card gy-faq">
              <summary className="tup-worked-left">How can a dairy brand grow on social media?</summary>
              <div className="tup-worked-right">Show proof, not claims. For Gyan Dairy, expert, plant and farmer content plus festive recipes grew engagement 203% and the community 3.1x in 13 months.</div>
            </details>
            <details className="tup-worked-card gy-faq">
              <summary className="tup-worked-left">What content works best for milk, ghee and paneer brands?</summary>
              <div className="tup-worked-right">Expert purity explainers, plant films, farmer stories and festive recipes. Gyan’s analogue paneer episode earned 2.4M YouTube views.</div>
            </details>
            <details className="tup-worked-card gy-faq">
              <summary className="tup-worked-left">Does Sociapa work with dairy and FMCG brands?</summary>
              <div className="tup-worked-right">Yes. We run social media, influencer, video, programmatic and CTV campaigns for dairy and FMCG brands across India.</div>
            </details>
            <details className="tup-worked-card gy-faq">
              <summary className="tup-worked-left">Can social media impact a dairy brand’s sales?</summary>
              <div className="tup-worked-right">Alongside the campaign, Gyan’s quick-commerce sales grew 4x from FY25 to FY26.</div>
            </details>
          </div>
        </div>
      </section>

      {/* ── 15. THE FINAL OUTCOME & DOWNLOAD CTA ── */}
      <section className="tup-outcome-section">
        <div className="tup-container">
          <div className="tup-center-header">
            <h2 className="tup-section-heading">
              <span className="tup-serif-dark">The Final</span>{' '}
              <span className="tup-red-underlined">
                Outcome
                <span className="tup-red-bar" aria-hidden="true"></span>
              </span>
            </h2>
          </div>
          <div className="tup-outcome-narrative">
            <p>In 13 months, Gyan moved from claiming purity to proving it: 920.9M impressions, 9.29M engagements, 124.4M video views and a community that grew 3.1x to 567,359.</p>
            <p>Consumers also started conversations, with 35,723 inbound messages (+576%). Gyan now ranks second in social audience among leading Indian dairy brands.</p>
            <p className="tup-takeaway-highlight">
              <strong>The takeaway:</strong> In a category where everyone claims purity, showing the proof earns both trust and engagement.
            </p>
          </div>
          <div className="tup-bottom-cta-wrap">
            <button
              type="button"
              className="tup-btn-primary"
              onClick={() => onDownloadClick && onDownloadClick(csItem?.downloads?.[0] || {
                title: 'Gyan Dairy Campaign Report',
                file: 'pdf/Gyan-Dairy-Case-Study.pdf',
                type: 'pdf',
                size: '2.2 MB',
              })}
            >
              Download Gyan Campaign Report ↓
            </button>
            <Link to="/best-social-media-marketing-agency-india" className="tup-btn-secondary seo-interlink">
              Explore Social Media Marketing Services →
            </Link>
            <Link to="/contact-us" className="tup-btn-outline seo-interlink">
              Discuss Your Dairy Brand With Us
            </Link>
          </div>
        </div>
      </section>

      {/* ── OTHER CASE STUDIES SLIDER ── */}
      <OtherCaseStudiesSlider currentId="gyan-dairy" />

    </article>
  );
}
