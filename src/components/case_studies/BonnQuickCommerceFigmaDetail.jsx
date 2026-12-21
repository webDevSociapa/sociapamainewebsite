import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './BonnQuickCommerceFigmaDetail.css';
import OtherCaseStudiesSlider from './OtherCaseStudiesSlider';

/* Bonn Quick Commerce Launch — converted from the standalone page handed over by the brand team.
   Images live in public/images/case_study/bonn_quick_commerce/. */
const GAL_IMGS = [
  ['zepto19_hero.jpg', '₹19 offer on Zepto'], ['zepto_desibreads.jpg', 'Desi Breads now live on Zepto'], ['zepto_ajwaini.jpg', 'Ajwaini Jeera on Zepto'],
  ['zepto_burger.jpg', 'Burger cravings? on Zepto'], ['zepto_pavbhaji.jpg', 'Pav Bhaji night? on Zepto'], ['blinkit_notransfat.jpg', 'No Trans Fat Pav on Blinkit'],
  ['blinkit_burger.jpg', 'Burger. But Better. on Blinkit'], ['yt_blinkit.jpg', 'YouTube to Blinkit'], ['flipkart_minutes.jpg', 'Pav on Flipkart Minutes'],
  ['india_first_desi.jpg', 'India’s first Desi Twist bread'], ['teen_breads_shahar.jpg', 'Teen Breads Shahar Mein'], ['lucknow_bolega.jpg', 'Lucknow bolega Bonn'],
  ['rumi_darwaaza.jpg', 'Rumi Darwaaza, Lucknow'], ['kashmir.jpg', 'Dal Lake, Kashmir'], ['jaipur.jpg', 'Hawa Mahal, Jaipur'],
  ['billboard.jpg', 'Desi Twist on the road'], ['love_no_height.jpg', 'Love for Bonn knows no height'], ['blinkit_review.jpg', '5-star ratings on Blinkit'],
];
const R_RESULTS = [
  { tab: 'Impressions', lbl: 'Campaign Impressions', big: '10.2 Cr+', note: 'Across Zepto, Blinkit, Flipkart Minutes and Swiggy Instamart', img: 'res_trio.png', alt: 'Bonn Desi Twist bread mascots' },
  { tab: 'Clicks', lbl: 'Clicks to Store Listings', big: '19.7 L+', note: 'Shoppers sent straight to Bonn on quick commerce', img: 'res_lehsuni.png', alt: 'Bonn Lehsuni Tadka bread mascot' },
  { tab: 'CTR', lbl: 'Campaign CTR', big: '1.93%', note: 'With product-led ads peaking at 6.75%', img: 'res_trio2.png', alt: 'Bonn Desi Twist bread mascots walking' },
  { tab: 'Platforms', lbl: 'Quick Commerce Platforms', big: '4', note: 'Zepto, Blinkit, Flipkart Minutes, Swiggy Instamart', img: 'res_lehsuni.png', alt: 'Bonn Lehsuni Tadka bread mascot' },
];
const GROWTH_S = {
  imp: { vals: [3618274, 5119884, 4270093, 5993424, 5291696, 10075801, 17664800, 49692188], unit: 'impressions' },
  clk: { vals: [147840, 249373, 188575, 394269, 323735, 200248, 203604, 262229], unit: 'clicks' },
};
const fmtBonn = (v) => (v >= 1e7 ? (v / 1e7).toFixed(2) + ' Cr' : v >= 1e5 ? (v / 1e5).toFixed(1) + ' L' : Math.round(v).toLocaleString('en-IN'));

export default function BonnQuickCommerceFigmaDetail({ csItem, onDownloadClick }) {
  const base = import.meta.env.BASE_URL || '/';
  const imgBase = `${base}images/case_study/bonn_quick_commerce/`;

  const galRef = useRef(null);
  const galStep = (d) => {
    const g = galRef.current;
    if (g) g.scrollBy({ left: d * Math.max(260, g.clientWidth * 0.8), behavior: 'smooth' });
  };

  const [rIdx, setRIdx] = useState(0);
  const [rFade, setRFade] = useState(false);
  const rStoppedRef = useRef(false);
  const showResult = (i) => {
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setRFade(true);
    setTimeout(() => { setRIdx(i); setRFade(false); }, reduce ? 0 : 220);
  };
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => { if (!rStoppedRef.current) showResult((rIdx + 1) % R_RESULTS.length); }, 4200);
    return () => clearInterval(t);
  }, [rIdx]);

  const figRef = useRef(null);
  const [figSize, setFigSize] = useState({ w: 0, h: 0 });
  const [gKey, setGKey] = useState('imp');
  const [gInView, setGInView] = useState(false);
  const [gVals, setGVals] = useState(null);
  const [tip, setTip] = useState(null);
  const [lineOn, setLineOn] = useState(false);

  useEffect(() => {
    const el = figRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => {
      setFigSize((prev) => {
        const w = el.clientWidth, h = el.clientHeight;
        return Math.abs(prev.w - w) > 1 || Math.abs(prev.h - h) > 1 ? { w, h } : prev;
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = figRef.current;
    if (!el || !('IntersectionObserver' in window)) { setGInView(true); return undefined; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setGInView(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const vals = GROWTH_S[gKey].vals;
    const a = vals[0], b = vals[vals.length - 1];
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!gInView || reduce) { setGVals({ start: a, end: b }); return undefined; }
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 900);
      const e = 1 - Math.pow(1 - p, 3);
      setGVals({ start: a * e, end: b * e });
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [gKey, gInView]);

  useEffect(() => {
    if (!gInView) return undefined;
    setLineOn(false);
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setLineOn(true)));
    return () => cancelAnimationFrame(raf);
  }, [gKey, gInView, figSize.w]);

  const gData = GROWTH_S[gKey];
  const gMax = Math.max(...gData.vals) * 1.08;
  const gPad = { l: 14, r: 14, t: 22, b: 22 };
  const gPts = figSize.w > 0
    ? gData.vals.map((v, i) => [gPad.l + (i * (figSize.w - gPad.l - gPad.r)) / (gData.vals.length - 1), figSize.h - gPad.b - (v / gMax) * (figSize.h - gPad.t - gPad.b)])
    : [];
  let gLine = '';
  let gArea = '';
  if (gPts.length > 1) {
    gLine = `M${gPts[0][0]},${gPts[0][1]}`;
    for (let i = 1; i < gPts.length; i++) {
      const [x0, y0] = gPts[i - 1], [x1, y1] = gPts[i], cx = (x0 + x1) / 2;
      gLine += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
    }
    gArea = `${gLine} L${gPts[gPts.length - 1][0]},${figSize.h - gPad.b} L${gPts[0][0]},${figSize.h - gPad.b} Z`;
  }
  const gMove = (ev) => {
    const svgEl = ev.currentTarget.ownerSVGElement || ev.currentTarget.closest('svg');
    if (!svgEl || !gPts.length) return;
    const r = svgEl.getBoundingClientRect();
    const cx = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left;
    const idx = Math.max(0, Math.min(gData.vals.length - 1, Math.round((cx - gPad.l) / ((figSize.w - gPad.l - gPad.r) / (gData.vals.length - 1)))));
    setTip({
      text: `${fmtBonn(gData.vals[idx])} ${gData.unit}`,
      left: Math.max(70, Math.min(figSize.w - 70, gPts[idx][0])),
      top: gPts[idx][1],
    });
  };
  const gMult = gData.vals[gData.vals.length - 1] / gData.vals[0];

  return (
    <div className="bqc-root">
<header className="wrap">
  <section className="hero" aria-label="Campaign banner">
    <div className="txt">
      <div className="rails"><span className="rail z">Zepto</span><span className="rail b">blinkit</span><span className="rail f">Flipkart Minutes</span><span className="rail s">Swiggy Instamart</span></div>
      <p className="eyebrow">Launching Bonn on quick commerce <b>city by city, shelf by shelf</b></p>
    </div>
    <div className="pic"><img src={`${imgBase}desitwist_range.jpg`} width="1120" height="784" alt="Bonn Desi Twist Bread range: Lehsuni Tadka, Missi and Digestive Ajwaini Jeera" /></div>
  </section>
  <h1 className="title">Taking India's First Desi Twist Breads from Launch Day to Four Quick Commerce Platforms</h1>
  <div className="svc"><span>Quick Commerce Promotion</span><span>Performance Marketing</span><span>Hyperlocal Geo-Targeting</span><span>Paid Media</span><span>Creative &amp; AI Video</span></div>
  <div className="kpis">
    <div className="kpi card"><b>10.2 Cr+</b><small>impressions</small></div>
    <div className="kpi card"><b>19.7 L+</b><small>clicks to store listings</small></div>
    <div className="kpi card"><b>1.93%</b><small>campaign CTR</small></div>
    <div className="kpi card"><b>4</b><small>quick commerce platforms</small></div>
  </div>
</header>


<section className="sec wrap" id="overview">
  <div className="ov">
    <h2>Project <span>Overview</span></h2>
    <dl>
      <div><dt>Client:</dt><dd>Bonn Group</dd></div>
      <div><dt>Industry:</dt><dd>FMCG | Bakery, Breads &amp; Buns</dd></div>
      <div><dt>Campaign:</dt><dd>Quick commerce launch and scale-up of the Desi Twist range, Protein Bread, Pav and Sesame Burger Buns</dd></div>
      <div><dt>Platforms:</dt><dd>Zepto, Blinkit, Flipkart Minutes and Swiggy Instamart, powered by Meta (Facebook + Instagram) and Google (Display, Search, Video, Demand Gen)</dd></div>
      <div><dt>Services:</dt><dd>Quick Commerce Promotion, Performance Marketing, City &amp; Pincode Targeting, Creative Production, AI Video, A/B Testing, Reporting</dd></div>
    </dl>
  </div>
</section>

<section className="sec wrap" style={{ paddingTop: "0" }} id="challenge">
  <h2 className="h2">THE <em>CHALLENGE</em></h2><div className="rule"></div>
  <div className="lead">
    <p>Bread is a daily, low-ticket, high-habit purchase. On quick commerce, the shopper decides in seconds, so a new flavour has to be seen, wanted and ordered before the next scroll.</p>
    <p>Bonn was introducing a range India had never seen on a shelf: Lehsuni Tadka, Missi and Digestive Ajwaini Jeera breads, along with Protein Bread, Pav and Sesame Burger Buns. The brand needed instant visibility on Zepto and Blinkit in its core markets, a reason to try at first glance, and a repeatable way to open new cities and new platforms with every rupee working hard.</p>
  </div>
  <div className="frame" style={{ marginTop: "34px", background: "#0e0e0e" }}><img src={`${imgBase}mascots.png`} width="1590" height="989" alt="Bonn Desi Twist bread mascots" loading="lazy" style={{ margin: "0 auto" }} /></div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="insight">
  <div className="split">
    <div className="frame"><img src={`${imgBase}hero_desitwist.jpg`} width="635" height="789" alt="Weather calls for a Desi Twist, Bonn creative available on Blinkit" loading="lazy" /></div>
    <div>
      <h3>THE <em>INSIGHT</em></h3><div className="rl"></div>
      <p>Quick commerce shoppers don't browse, they react. The ads that win look exactly like the product they are about to tap: the pack, the flavour, the offer and the store logo, all in one frame.</p>
      <p>And India eats local. Lucknow responds to "Lucknow bolega Bonn", Jaipur to "Khamma Ghani", the valley to Dal Lake. Place-led stories earn the attention; product-first ads turn that attention into an order.</p>
      <p style={{ color: "var(--ink)", fontWeight: "600" }}>So we paired hyperlocal storytelling at the top of the funnel with pincode-tight, product-first traffic at the bottom, only on the platforms where Bonn was live.</p>
    </div>
  </div>
</section>


<section className="sec wrap" id="strategy">
  <div className="band">
    <h2 className="h2">THE <em>STRATEGY</em></h2><div className="rule"></div>
    <div className="lead"><p>We built the launch as a four-stage engine: win one market, prove the hook, scale the platforms, then open the next city.</p></div>
    <div className="steps">
      <div className="step"><i>01</i><h4>Launch where the stock is</h4><p>Media ran only in cities and pincodes where Bonn SKUs were confirmed live, starting with Delhi NCR and Lucknow.</p></div>
      <div className="step"><i>02</i><h4>Product-first creative</h4><p>One SKU per ad, pack front and centre, platform logo and "Order now" in frame. Variant-level ads revealed which flavour each city wanted.</p></div>
      <div className="step"><i>03</i><h4>A price hook, tested</h4><p>A ₹19 Zepto offer was A/B tested across 7 cities and 223 pincodes to make the first try effortless.</p></div>
      <div className="step"><i>04</i><h4>Scale platform by platform</h4><p>Blinkit always-on, then Flipkart Minutes and Swiggy Instamart, each added once the previous one was delivering.</p></div>
    </div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="cities">
  <h2 className="h2">CITY BY CITY <em>ROLLOUT</em></h2><div className="rule"></div>
  <div className="lead"><p>Every market got its own story, its own creative and its own pincode list, so spend only reached shoppers who could order Bonn in minutes.</p></div>
  <div className="cities">
    <article className="city card"><div className="im"><img src={`${imgBase}delhi_map.png`} width="626" height="626" alt="Delhi NCR market map" loading="lazy" /></div><div className="bd"><h4>Delhi NCR</h4><small>Launch market · Zepto first</small><p>Delhi delivered over half of launch reach and the strongest regional CTR, with Noida, Gurugram, Ghaziabad and Faridabad close behind.</p></div></article>
    <article className="city card"><div className="im"><img src={`${imgBase}lucknow_bolega.jpg`} width="796" height="709" alt="Lucknow bolega Bonn creative" loading="lazy" /></div><div className="bd"><h4>Lucknow</h4><small>#1 city in both phases</small><p>28,358 Google clicks and 14.11 lakh impressions, with Display traffic sent straight to Bonn on Zepto.</p></div></article>
    <article className="city card"><div className="im"><img src={`${imgBase}jaipur.jpg`} width="184" height="322" alt="Hawa Mahal Jaipur city creative" loading="lazy" /></div><div className="bd"><h4>Jaipur</h4><small>New market · Khamma Ghani, Jaipur!</small><p>Opened with Hawa Mahal city creative and 22 targeted pincodes. Rajasthan posted the highest regional CTR at 5.41%.</p></div></article>
    <article className="city card"><div className="im"><img src={`${imgBase}kashmir.jpg`} width="621" height="1080" alt="Kashmir Dal Lake Bonn creative" loading="lazy" /></div><div className="bd"><h4>Jammu &amp; Kashmir</h4><small>New market · #BonnKashmir</small><p>A place-led entry: the Dal Lake film reached 2.7M views and built a 13 lakh audience for commerce campaigns to convert.</p></div></article>
  </div>
  <p className="lead" style={{ marginTop: "22px", fontSize: "15px" }}>Also activated: Ludhiana, Tricity (Chandigarh), Ambala, Dehradun and Himachal Pradesh.</p>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="solution">
  <h2 className="h2">THE <em>SOLUTION</em></h2><div className="rule"></div>
  <div className="sol">

    <div className="row">
      <div className="media three">
        <div className="frame"><img src={`${imgBase}zepto_missi.jpg`} width="332" height="582" alt="Missi Bread Zepto ad" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}zepto_lehsuni.jpg`} width="327" height="625" alt="Lehsuni Tadka Bread Zepto ad" loading="lazy" /></div>
        <div className="frame" style={{ background: "#111" }}><img src={`${imgBase}mascot_lehsuni.png`} width="514" height="1000" alt="Lehsuni Tadka bread mascot" loading="lazy" /></div>
      </div>
      <div>
        <h3>Zepto launch: <em>the Desi Twist range</em></h3><div className="rl"></div>
        <p>Four new variants went live on Zepto across Noida, Ghaziabad, Gurugram and Noida Extension, backed by a Meta traffic and awareness split and Google Display and Video.</p>
        <p>Product-level ads on Instagram delivered a 6.75% CTR, five times the broad brand creatives, while Google Display clocked a 12.41% CTR.</p>
        <div className="chips"><div className="chip"><b>37.5 L</b><span>reach, +167% vs plan</span></div><div className="chip"><b>52.2 L</b><span>impressions, +11% vs plan</span></div><div className="chip"><b>90,927</b><span>clicks, on budget</span></div></div>
      </div>
    </div>

    <div className="row flip">
      <div className="media"><div className="frame"><img src={`${imgBase}zepto19_grid.jpg`} width="1052" height="937" alt="Bonn ₹19 offer creatives for Zepto" loading="lazy" /></div></div>
      <div>
        <h3>The <em>₹19 Zepto</em> A/B test</h3><div className="rl"></div>
        <p>To turn curiosity into a first order, we tested a ₹19 price hook for the Desi Twist range, Pav and Sesame Burger Buns across Delhi NCR, Gurgaon, Noida, Faridabad, Lucknow, Jaipur and Dehradun: 223 pincodes where all five products were live.</p>
        <p>Food-moment hooks like "Burger cravings?" and "Pav Bhaji night?" placed the offer inside everyday occasions.</p>
        <div className="chips"><div className="chip"><b>2.7×</b><span>planned reach (21.48 L)</span></div><div className="chip"><b>+131%</b><span>Meta clicks vs plan</span></div><div className="chip"><b>18.88%</b><span>Google CTR</span></div></div>
      </div>
    </div>

    <div className="row">
      <div className="media two">
        <div className="frame"><img src={`${imgBase}blinkit_notransfat.jpg`} width="270" height="441" alt="Bonn Pav Bread ad, no trans fat, available on Blinkit" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}blinkit_burger.jpg`} width="279" height="327" alt="Bonn Burger Bun ad, Burger. But Better. on Blinkit" loading="lazy" /></div>
      </div>
      <div>
        <h3>Blinkit: <em>always-on demand</em></h3><div className="rl"></div>
        <p>On Blinkit, Bonn stayed always-on with clear health and taste claims: No Trans Fat Pav, Burger. But Better., Protein. No Compromise. Google Display and YouTube took shoppers straight to the Blinkit listing.</p>
        <p>Blinkit campaigns delivered 3.2 crore impressions and nearly 7 lakh clicks at a 2.16% CTR.</p>
        <div className="chips"><div className="chip"><b>3.2 Cr</b><span>impressions</span></div><div className="chip"><b>6.97 L</b><span>clicks</span></div><div className="chip"><b>2.16%</b><span>CTR</span></div></div>
      </div>
    </div>

    <div className="row flip">
      <div className="media two">
        <div className="frame"><img src={`${imgBase}flipkart_minutes.jpg`} width="238" height="420" alt="Bonn Pav ad on Flipkart Minutes" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}zepto19_hero.jpg`} width="508" height="632" alt="At a price you'll love, ₹19 Bonn ad" loading="lazy" /></div>
      </div>
      <div>
        <h3>New platforms: <em>Flipkart Minutes &amp; Swiggy Instamart</em></h3><div className="rl"></div>
        <p>With Zepto and Blinkit performing, we opened Flipkart Minutes and then Swiggy Instamart, reusing the winning product-first formats so every new platform started on proven creative.</p>
        <p>By the end of the campaign Bonn was live and advertised on four quick commerce platforms, with monthly reach scaling to 4.97 crore impressions.</p>
        <div className="chips"><div className="chip"><b>4</b><span>platforms live</span></div><div className="chip"><b>4.97 Cr</b><span>impressions in the final month</span></div><div className="chip"><b>2.62 L</b><span>clicks in the final month</span></div></div>
      </div>
    </div>

    <div className="row">
      <div className="media two">
        <div className="frame"><img src={`${imgBase}rumi_darwaaza.jpg`} width="624" height="1080" alt="Rumi Darwaaza Lucknow AI creative" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}find_bonn_store.jpg`} width="338" height="540" alt="Find Bonn Breads at your nearest store, Kashmir creative" loading="lazy" /></div>
      </div>
      <div>
        <h3>Hyperlocal <em>stories that sell</em></h3><div className="rl"></div>
        <p>City films and AI-led creative, Rumi Darwaaza for Lucknow, Dal Lake for Kashmir, Hawa Mahal for Jaipur and "Teen Breads Shahar Mein", gave every launch a local face. The bread mascots gave the range a personality people remember.</p>
        <p>Location storytelling became the organic growth lever: the Kashmir reel reached 2.7M views and the Lucknow reel 1.1M.</p>
        <div className="chips"><div className="chip"><b>2.7 M</b><span>Kashmir reel views</span></div><div className="chip"><b>1.1 M</b><span>Lucknow reel views</span></div><div className="chip"><b>26 L+</b><span>Lucknow campaign views</span></div></div>
      </div>
    </div>

  </div>
</section>


<section className="sec" style={{ paddingTop: "0", background: "linear-gradient(#fff,var(--pink))" }} id="creatives">
  <div className="wrap">
    <h2 className="h2">THE <em>CREATIVES</em></h2><div className="rule"></div>
    <div className="lead"><p>Product-first, platform-tagged and city-aware: a selection of the work that ran across Meta, Google and YouTube.</p></div>
    <div
      className="gal"
      ref={galRef}
      tabIndex={0}
      aria-label="Campaign creative gallery"
      style={{ marginTop: "24px" }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') galStep(1); if (e.key === 'ArrowLeft') galStep(-1); }}
    >
      {GAL_IMGS.map(([f, c]) => (
        <figure key={f}><div className="frame"><img loading="lazy" src={`${imgBase}${f}`} alt={c} /></div><figcaption>{c}</figcaption></figure>
      ))}
    </div>
    <div className="gbtn"><button type="button" aria-label="Previous creatives" onClick={() => galStep(-1)}>←</button><button type="button" aria-label="Next creatives" onClick={() => galStep(1)}>→</button></div>
  </div>
</section>


<section className="sec wrap" id="results">
  <div className="res">
    <div>
      <div className="rcard" aria-live="polite">
        <div className="prod"><img src={`${imgBase}${R_RESULTS[rIdx].img}`} alt={R_RESULTS[rIdx].alt} width="900" height="469" style={{ opacity: rFade ? 0 : 1 }} /></div>
        <div className="meta"><p className="lbl">{R_RESULTS[rIdx].lbl}</p><div className="big" style={{ opacity: rFade ? 0 : 1 }}>{R_RESULTS[rIdx].big}</div><p className="note">{R_RESULTS[rIdx].note}</p></div>
      </div>
      <div className="rtabs" role="tablist" aria-label="Campaign results">
        {R_RESULTS.map((r, i) => (
          <button key={r.tab} type="button" role="tab" aria-selected={i === rIdx} onClick={() => { rStoppedRef.current = true; showResult(i); }}>{r.tab}</button>
        ))}
      </div>
      </div>
    <div className="rtxt">
      <h2><em>THE</em> RESULTS</h2><div className="rl"></div>
      <p>Bonn's quick commerce campaigns delivered <b>10.2 Cr+ impressions</b> and <b>19.7 L+ clicks</b> to its store listings at a <b>1.93% CTR</b>, taking the Desi Twist range from a single-platform launch to <b>four quick commerce platforms</b>.</p>
      <p>Product-led ads peaked at a <b>6.75% CTR</b>, the ₹19 Zepto test delivered <b>2.7× the planned reach</b>, and monthly reach grew <b>14×</b> from the launch month to the final month of the campaign.</p>
    </div>
  </div>
</section>


<section className="sec wrap" id="performance">
  <h2 className="h2">CAMPAIGN <em>PERFORMANCE</em></h2><div className="rule"></div>
  <div className="lead"><p>The campaign reports recorded, across Meta and Google traffic to Bonn's quick commerce listings:</p></div>
  <div className="perf">
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg></div><b>10.2 Cr+</b><small>total impressions</small></div>
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><path d="M9 3l10 9-4 1 3 6-2 1-3-6-4 3z"/></svg></div><b>19.7 L+</b><small>clicks to store listings</small></div>
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg></div><b>1.93%</b><small>campaign CTR</small></div>
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg></div><b>8+</b><small>cities &amp; states activated</small></div>
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a4 4 0 018 0v2"/></svg></div><b>4</b><small>quick commerce platforms</small></div>
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><path d="M4 4h16v12H5l-1 4z"/></svg></div><b>6.75%</b><small>peak CTR on product-led ads</small></div>
  </div>

  <div className="grow card" id="growth">
    <div className="grow-top">
      <div><h4>From launch to scale</h4><p className="sub">Monthly reach of Bonn's quick commerce campaigns, from the first launch month to the final month of the campaign.</p></div>
      <div className="tog" role="group" aria-label="Choose metric">
        <button type="button" data-k="imp" aria-pressed={gKey === 'imp'} onClick={() => setGKey('imp')}>Impressions</button>
        <button type="button" data-k="clk" aria-pressed={gKey === 'clk'} onClick={() => setGKey('clk')}>Clicks</button>
      </div>
    </div>
    <div className="ends">
      <div className="end"><small>Launch month</small><b>{gVals ? fmtBonn(gVals.start) : fmtBonn(gData.vals[0])}</b><span>{gData.unit}</span></div>
      <div className="mult"><span>{gMult >= 10 ? Math.round(gMult) : gMult.toFixed(1)}×</span><small>growth</small></div>
      <div className="end r"><small>Final month</small><b>{gVals ? fmtBonn(gVals.end) : fmtBonn(gData.vals[gData.vals.length - 1])}</b><span>{gData.unit}</span></div>
    </div>
    <div className="fig" ref={figRef} id="bonn-growth-fig">
      {figSize.w > 0 && (
        <svg role="img" aria-label={`Growth curve of monthly quick commerce ${gData.unit}, from ${fmtBonn(gData.vals[0])} in the launch month to ${fmtBonn(gData.vals[gData.vals.length - 1])} in the final month`}>
          <defs><linearGradient id="bqc-ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8282a" stopOpacity=".28" /><stop offset="1" stopColor="#c8282a" stopOpacity="0" /></linearGradient></defs>
          <line x1={gPad.l} x2={figSize.w - gPad.r} y1={figSize.h - gPad.b} y2={figSize.h - gPad.b} stroke="#f1dede" />
          <path d={gArea} fill="url(#bqc-ga)" />
          <path d={gLine} fill="none" stroke="#c8282a" strokeWidth="3.5" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: lineOn ? 0 : 1, transition: lineOn ? 'stroke-dashoffset 1.2s ease' : 'none' }} />
          {gPts.map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r={i === 0 || i === gPts.length - 1 ? 7 : 4} fill={i === 0 || i === gPts.length - 1 ? '#c8282a' : '#fff'} stroke="#c8282a" strokeWidth="2.5" />
          ))}
          <text x={gPad.l} y={figSize.h - 4} fontFamily="Inter" fontSize="12" fontWeight="700" fill="#c8282a">LAUNCH</text>
          <text x={figSize.w - gPad.r} y={figSize.h - 4} textAnchor="end" fontFamily="Inter" fontSize="12" fontWeight="700" fill="#c8282a">SCALE-UP</text>
          <rect x="0" y="0" width={figSize.w} height={figSize.h} fill="transparent" onMouseMove={gMove} onTouchStart={gMove} onTouchMove={gMove} onMouseLeave={() => setTip(null)} />
        </svg>
      )}
      <div className="tip" style={tip ? { left: tip.left, top: tip.top, opacity: 1 } : { opacity: 0 }}>{tip ? tip.text : ''}</div>
    </div>
  </div>

  <div className="plat">
    <div className="pl" style={{ background: "#5b1fa6" }}><h5>Zepto</h5><b>4.3 Cr</b><div>impressions · 9.86 L clicks · 2.29% CTR</div></div>
    <div className="pl" style={{ background: "#f7c600", color: "#1a1a2e" }}><h5>Blinkit</h5><b>3.2 Cr</b><div>impressions · 6.97 L clicks · 2.16% CTR</div></div>
    <div className="pl" style={{ background: "#2874f0" }}><h5>Flipkart Minutes</h5><b>1.2 Cr</b><div>impressions · 50 K+ clicks</div></div>
    <div className="pl" style={{ background: "#fc8019" }}><h5>Swiggy Instamart</h5><b>1.1 Cr</b><div>impressions · 51 K+ clicks</div></div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="worked">
  <h2 className="h2">WHAT <em>WORKED</em></h2><div className="rule"></div>
  <div className="ww">
    <div className="wi"><h4>Ads that look like the shelf</h4><p>Pack, flavour, platform logo and "Order now" in one frame. Product-level ads beat broad brand creatives five times over on CTR.</p></div>
    <div className="wi"><h4>Pincode discipline</h4><p>Targeting only where stock was live meant every click could become an order in minutes, with no reach wasted on cities without listings.</p></div>
    <div className="wi"><h4>Offers tested, not assumed</h4><p>The ₹19 hook ran as an A/B test across 7 cities, delivering 2.7× the planned reach and 131% more Meta clicks than planned.</p></div>
    <div className="wi"><h4>Local stories open new cities</h4><p>Lucknow, Jaipur and Kashmir creative earned attention organically and built audiences that traffic campaigns then converted.</p></div>
    <div className="wi"><h4>Platforms added on evidence</h4><p>Flipkart Minutes and Swiggy Instamart joined one at a time, so scale came without losing control of performance.</p></div>
  </div>
</section>


<section className="sec wrap" id="playbook">
  <div className="play">
    <h2 className="h2">HOW SOCIAPA <em>LAUNCHES BRANDS</em> ON QUICK COMMERCE</h2><div className="rule"></div>
    <div className="lead"><p>The playbook that took Bonn to four platforms is ready for your next launch on Blinkit, Zepto, Swiggy Instamart, Flipkart Minutes, BigBasket or Amazon Fresh.</p></div>
    <div className="pg">
      <div className="pi"><h4>Availability-mapped targeting</h4><p>City and pincode plans built around where your SKUs are actually live, so media always follows stock.</p></div>
      <div className="pi"><h4>Platform-native creative</h4><p>Product-first statics, dark ads, video and AI films designed for the two-second quick commerce decision.</p></div>
      <div className="pi"><h4>Full-funnel media</h4><p>Meta traffic and awareness, Google Display, Search, Demand Gen and YouTube, each with a clear role in the funnel.</p></div>
      <div className="pi"><h4>Offer &amp; A/B testing</h4><p>Price hooks, flavours, formats and cities tested against plan, with winners scaled within the same month.</p></div>
      <div className="pi"><h4>City launch packs</h4><p>Hyperlocal storytelling for every new market: local language, landmarks and food moments.</p></div>
      <div className="pi"><h4>Transparent reporting</h4><p>Monthly dashboards by platform, city, SKU and creative, with impressions, clicks, CTR and clear next steps.</p></div>
    </div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="outcome">
  <h2 className="h2">THE FINAL <em>OUTCOME</em></h2><div className="rule"></div>
  <div className="fo">
    <p>Bonn went from a brand-new range on one platform in Delhi NCR to a four-platform quick commerce presence across North India. The campaigns delivered 10.2 crore+ impressions and 19.7 lakh+ clicks to Bonn's listings at a 1.93% CTR, with monthly reach growing 14× from launch to the final month.</p>
    <p>City-first planning, product-first creative and test-before-scale discipline turned a single launch into a repeatable growth engine. Every new city and every new platform started on proven formats, and every rupee went where Bonn could be ordered in minutes.</p>
  </div>
  <div className="take"><b>The takeaway:</b> On quick commerce, attention is local and decisions are instant. The brands that win show the right pack, in the right pincode, on the right platform, at the moment of craving.</div>
  <div className="cta" id="contact">
    <button type="button" className="btn c" onClick={(e) => { e.stopPropagation(); onDownloadClick?.(csItem, csItem.downloads?.[0]); }}>Download Case Study ↓</button>
    <Link className="btn c" to="/contact-us">Plan Your Quick Commerce Launch</Link>
    <Link className="btn b" to="/best-digital-marketing-services-india">Explore Performance Marketing Services →</Link>
    <Link className="btn a" to="/contact-us">Discuss Your Campaign With Us</Link>
  </div>
</section>


{/* Other Case Studies — same image slider as every other case-study detail page */}
<OtherCaseStudiesSlider currentId="bonn-quick-commerce" />
    </div>
  );
}
