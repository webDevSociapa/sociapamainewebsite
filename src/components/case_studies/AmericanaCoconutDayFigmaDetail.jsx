import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './AmericanaCoconutDayFigmaDetail.css';
import OtherCaseStudiesSlider from './OtherCaseStudiesSlider';

/* AmericanaCoconutDayFigmaDetail — converted from the standalone page handed over by the brand team.
   Images live in public/images/case_study/americana_world_coconut_day/. */
export default function AmericanaCoconutDayFigmaDetail({ csItem, onDownloadClick }) {
  const base = import.meta.env.BASE_URL || '/';
  const imgBase = `${base}images/case_study/americana_world_coconut_day/`;
  const rootRef = useRef(null);
  const galRef = useRef(null);
  const galStep = (d) => {
    const g = galRef.current;
    if (g) g.scrollBy({ left: d * Math.max(260, g.clientWidth * 0.8), behavior: 'smooth' });
  };

  const TICK_WORDS = ['#TheCrunchOfIndia', 'Crunchh Bole Toh Americana Coconut Cookies', 'The OG Coconut Cookie', '#WorldCoconutDay', '640M+ potential reach', '272 publications', '9.2M X impressions', '84.1% positive'];
  const GAL_IMGS = [
    ['st_print.jpg', '<b>2 Sep</b> The print anchor'], ['st_coast.jpg', '<b>2 Sep</b> Where it begins'], ['st_cake.jpg', '<b>2 Sep</b> The Crunchh cake'], ['st_cutting.jpg', '<b>2 Sep</b> Celebrating the legacy'], ['st_voxpop.jpg', '<b>3 Sep</b> Voxpop teaser'], ['fb_carousel.jpg', 'Facebook carousel'], ['fb_reel.jpg', 'Facebook reel'], ['fb_voxpop.jpg', 'Voxpop video'], ['yt_film.jpg', 'YouTube miniature film'], ['yt_voxpop.jpg', 'YouTube voxpop film'], ['collage.jpg', 'Seven days of creative'],
  ];
  const R_RESULTS = [
    { tab: 'Reach', lbl: 'Total Potential Reach', big: '640M+', note: 'PR, X and social combined', img: 'print_ad.jpg', alt: 'Americana World Coconut Day print ad' },
    { tab: 'Social', lbl: 'Social Reach', big: '3.1M', note: '203,113 engagements at a 6.55% ER', img: 'st_voxpop.jpg', alt: 'Voxpop teaser story' },
    { tab: 'PR', lbl: 'Publications', big: '272', note: '630.2M potential audience, 10/10 placement', img: 'smd_frame.jpg', alt: 'Social Media Dissect feature' },
    { tab: 'X trend', lbl: 'Impressions on X', big: '9.2M', note: '#TheCrunchOfIndia, 84.1% positive', img: 'st_cake.jpg', alt: 'The Crunchh cake story' },
  ];
  const F_DATA = {
    r: [['Carousel', 1033354], ['Reel / video', 796286], ['Voxpop', 580055], ['Static & traffic', 431738], ['Post', 258515]],
    e: [['Reel / video', 13.53], ['Voxpop', 10.71], ['Carousel', 0.73]],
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

  const [fKey, setFKey] = useState('r');
  const [fInView, setFInView] = useState(false);
  const [donutOn, setDonutOn] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.querySelectorAll('#ideaBox .w').forEach((w, i) => { w.style.transitionDelay = `${i * 0.12}s`; });
    const fmtNum = (el, v) => {
      const d = +(el.dataset.dec || 0);
      let s = d ? v.toFixed(d) : Math.round(v).toString();
      if (el.dataset.sep) s = Math.round(v).toLocaleString('en-IN');
      el.textContent = s + (el.dataset.suf || '');
    };
    const countUp = (el) => {
      const to = +el.dataset.count;
      if (reduce) { fmtNum(el, to); return; }
      const t0 = performance.now();
      const tickFn = (t) => {
        const p = Math.min(1, (t - t0) / 1400);
        const e = 1 - Math.pow(1 - p, 3);
        fmtNum(el, to * e);
        if (p < 1) requestAnimationFrame(tickFn);
      };
      requestAnimationFrame(tickFn);
    };
    const targets = [...root.querySelectorAll('.rv, [data-count], #ideaBox, #band, #tl, #fmt, #sent')];
    if (!('IntersectionObserver' in window) || reduce) {
      targets.forEach((t) => t.classList.add('in'));
      targets.forEach((t) => { if (t.dataset.count) fmtNum(t, +t.dataset.count); });
      setFInView(true);
      setDonutOn(true);
      return undefined;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      el.classList.add('in');
      if (el.dataset.count) countUp(el);
      if (el.id === 'fmt') setFInView(true);
      if (el.id === 'sent') setDonutOn(true);
    }), { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const DONUT_C = 2 * Math.PI * 80;
  let donutOff = 0;
  const donutParts = [[84.1, '#1f7a3a'], [12.5, '#f4b740'], [3.4, '#c8282a']].map(([p, color]) => {
    const len = (DONUT_C * p) / 100;
    const part = { color, dash: donutOn ? `${len} ${DONUT_C}` : `0 ${DONUT_C}`, offset: -donutOff };
    donutOff += len;
    return part;
  });
  const fMax = Math.max(...F_DATA[fKey].map((r) => r[1]));

  return (
    <div className="amr-root" ref={rootRef}>
<header className="wrap">
  <section className="hero" aria-label="Campaign banner">
    <i className="nut n1"></i><i className="nut half n2"></i><i className="nut n3"></i><i className="nut half n4"></i>
    <div className="txt">
      <img className="logo-am" src={`${imgBase}americana_logo.png`} width="900" height="386" alt="Americana" />
      <span className="hash">#TheCrunchOfIndia</span>
      <p className="eyebrow">Crunchh bole toh <span>Americana Coconut Cookies</span></p>
      <p className="sub">World Coconut Day 2026. One line, seven channels, seven days, and an occasion the OG coconut cookie now owns.</p>
    </div>
    <div className="pic"><img src={`${imgBase}kv_katrina.jpg`} width="1280" height="720" alt="Americana Coconut Cookies World Coconut Day key visual" /></div>
  </section>
  <h1 className="title">Americana × World Coconut Day: How <em>the OG Coconut Cookie</em> Turned a One-Day Occasion into a Seven-Day Brand Story</h1>
  <div className="svc"><span>Moment Marketing</span><span>Social Media &amp; Paid Social</span><span>PR &amp; Wire</span><span>X Trending</span><span>Video &amp; Voxpop</span><span>Influencer &amp; Industry Voices</span></div>
  <div className="kpis">
    <div className="kpi card rv"><b data-count="640" data-suf="M+">640M+</b><small>total potential reach</small></div>
    <div className="kpi card rv d1"><b data-count="272">272</b><small>publications carried the story</small></div>
    <div className="kpi card rv d2"><b data-count="9.2" data-dec="1" data-suf="M">9.2M</b><small>impressions on X</small></div>
    <div className="kpi card rv d3"><b data-count="84.1" data-dec="1" data-suf="%">84.1%</b><small>positive sentiment</small></div>
  </div>
</header>


<div className="tkw"><div className="ticker" aria-hidden="true"><div className="tr">{[...TICK_WORDS, ...TICK_WORDS].map((w, i) => <span key={i}>{w}</span>)}</div></div></div>


<section className="sec wrap" id="overview">
  <div className="ov rv">
    <h2>Project <span>Overview</span></h2>
    <dl>
      <div><dt>Client:</dt><dd>Americana Biscuits (Bonn Group of Industries)</dd></div>
      <div><dt>Industry:</dt><dd>FMCG | Biscuits &amp; Cookies</dd></div>
      <div><dt>Campaign:</dt><dd>World Coconut Day 2026, "Crunchh Bole Toh Americana Coconut Cookies" · #TheCrunchOfIndia · 1 to 7 September 2026</dd></div>
      <div><dt>Channels:</dt><dd>Print, Facebook, Instagram, YouTube, X, PR &amp; wire, and e-commerce on Zepto, Swiggy, Amazon, Flipkart, BigBasket and Smart Bazaar</dd></div>
      <div><dt>Services:</dt><dd>Campaign Strategy, Moment Marketing, Paid &amp; Organic Social, Video &amp; Voxpop Production, PR &amp; Wire Distribution, X Trending, Industry Outreach, Reporting</dd></div>
    </dl>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="challenge">
  <h2 className="h2 rv">THE <em>CHALLENGE</em></h2><div className="rule"></div>
  <div className="lead rv"><p><b style={{ color: "var(--ink)" }}>Everyone loves coconut. But who got there first?</b> The coconut cookie shelf Americana helped open had become crowded. World Coconut Day was the one day of the year when being first is the story.</p></div>
  <div className="brief" style={{ marginTop: "26px" }}>
    <div className="bq">
      <div className="bi card rv"><i>01</i><div><h4>The category truth</h4><p>Every major biscuit brand now runs a coconut SKU, and the claims have converged: real coconut, crunchy bite, same promise.</p></div></div>
      <div className="bi card rv d1"><i>02</i><div><h4>The brand truth</h4><p>Americana has been in the segment for a decade and was among the first to bring coconut cookies to Indian consumers, with its deepest loyalty in North India.</p></div></div>
      <div className="bi card rv d2"><i>03</i><div><h4>The task</h4><p>Turn a generic ingredient day into a brand-owned occasion, without a new product, a new endorser or an outsized media budget.</p></div></div>
    </div>
    <div className="rv d2"><div className="frame"><img src={`${imgBase}print_ad.jpg`} width="875" height="1400" alt="Americana World Coconut Day full-page print ad, Crunchh Bole Toh" loading="lazy" /></div><p className="cap">The print anchor that set the claim every other channel repeated.</p></div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="idea">
  <div className="idea" id="ideaBox">
    <div className="grid">
      <div>
        <small>The big idea</small>
        <h3 id="ideaLine"><span className="w">Crunchh</span> <span className="w">Bole</span> <span className="w">Toh</span> <span className="w r">Americana</span> <span className="w r">Coconut</span> <span className="w r">Cookies</span></h3>
        <p>One line that works as a claim, a punchline and a headline, and every channel repeated it word for word. It doesn't argue that Americana is the best coconut cookie. It assumes "crunch" already means Americana and lets a decade of consumer habit do the rest.</p>
        <div className="quote">"Americana Coconut Cookies have been a part of the Indian cookie landscape for a decade now… real coconut, an unmistakable crunch, and a taste that keeps people coming back."<b>AMRINDER SINGH · DIRECTOR, BONN GROUP OF INDUSTRIES</b></div>
        <span className="og">"The OG Coconut Cookie."</span>
      </div>
      <div className="frame rv d1" style={{ background: "#fff" }}><img src={`${imgBase}kv_katrina.jpg`} width="1280" height="720" alt="Americana key visual used across print, digital, e-commerce and pack" loading="lazy" /></div>
    </div>
  </div>
</section>


<section className="sec wrap" id="strategy">
  <div className="band" id="band">
    <h2 className="h2">THE <em>STRATEGY</em></h2><div className="rule"></div>
    <div className="lead"><p>Seven surfaces, one sentence. Each layer handed momentum to the next: print and social first, then creators, then the PR wave on 5 and 6 September.</p></div>
    <div className="arch">
      <div className="fill"></div>
      <div className="st rv"><div className="n">1</div><h4>Print</h4><p>Full-page "The Crunch of India" creative that set the ownership claim.</p></div>
      <div className="st rv d1"><div className="n">2</div><h4>Social</h4><p>Facebook, Instagram, Threads and WhatsApp: carousel, reel, voxpop and boosted posts.</p></div>
      <div className="st rv d2"><div className="n">3</div><h4>YouTube</h4><p>Miniature film and voxpop film on the Bonn Group channel (149K subscribers).</p></div>
      <div className="st rv d3"><div className="n">4</div><h4>Industry voices</h4><p>Creators and the marketing press picked the idea up as a case, not an ad.</p></div>
      <div className="st rv d1"><div className="n">5</div><h4>On-ground voxpop</h4><p>Street interviews turned the claim into consumer language: "Crunchh bole toh?"</p></div>
      <div className="st rv d2"><div className="n">6</div><h4>PR &amp; wire</h4><p>272 publications, led by ANI syndication and Tribune India.</p></div>
      <div className="st rv d3"><div className="n">7</div><h4>E-commerce</h4><p>Zepto, Swiggy, Smart Bazaar, Amazon, Flipkart and BigBasket flagged on the creative.</p></div>
    </div>
    <div className="compound">The compounding effect: social carried the idea to <b>3.1M people</b>. PR carried the same idea to a potential <b>630.2M</b>, with third-party credibility paid media cannot buy.</div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="timeline">
  <h2 className="h2 rv">THE <em>SEQUENCE</em></h2><div className="rule"></div>
  <div className="tl" id="tl"><div className="bar"></div>
    <div className="tp rv"><b>2 Sep</b><p>World Coconut Day. Print and social go live; #TheCrunchOfIndia spikes to around 950 results in a single hour.</p></div>
    <div className="tp rv d1"><b>3 Sep</b><p>Release distributed. ANI, Tribune India, The Sentinel, afaqs! and Passionate in Marketing publish.</p></div>
    <div className="tp rv d2"><b>5–6 Sep</b><p>Amplification wave. Syndication and trade pickup widen the story to 272 publications.</p></div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="content">
  <h2 className="h2 rv">THE <em>CONTENT STORY</em></h2><div className="rule"></div>
  <div className="lead rv"><p>Three chapters, one arc: curiosity, legacy, proof. The origin of coconut, the origin of the cookie, and real consumers confirming both.</p></div>
  <div className="chap" style={{ marginTop: "26px" }}>
    <article className="ch card rv"><div className="im"><img src={`${imgBase}ch1_carousel.jpg`} width="1278" height="806" alt="Chapter 1 carousel, It all started with curiosity" loading="lazy" /></div><div className="bd"><small>CHAPTER 1 · CAROUSEL</small><h4>It all started with curiosity</h4><p>An illustrated origin story that reframed the day as a story about discovery, not an ingredient.</p><span className="lk">7,286+ likes</span></div></article>
    <article className="ch card rv d1"><div className="im"><img src={`${imgBase}ch2_reel.jpg`} width="1082" height="812" alt="Chapter 2 reel, From tropical treasure to India's crunch" loading="lazy" /></div><div className="bd"><small>CHAPTER 2 · REEL</small><h4>From tropical treasure to India's crunch</h4><p>The journey film: coconut travels from the coast into the Americana pack, "the original", visualised.</p><span className="lk">21K likes</span></div></article>
    <article className="ch card rv d2"><div className="im"><img src={`${imgBase}ch3_voxpop.jpg`} width="1078" height="808" alt="Chapter 3 voxpop, Crunchh bole toh?" loading="lazy" /></div><div className="bd"><small>CHAPTER 3 · VOXPOP</small><h4>Crunchh bole toh?</h4><p>Real people answering the campaign line: the proof layer that turned a claim into consumer language.</p><span className="lk">13.6K+ likes</span></div></article>
  </div>
  <p className="arrow rv">Curiosity → Legacy → Proof</p>
</section>


<section className="sec" style={{ paddingTop: "0", background: "linear-gradient(#fff,var(--cream))" }} id="creatives">
  <div className="wrap">
    <h2 className="h2 rv">THE <em>CREATIVES</em></h2><div className="rule"></div>
    <div className="lead rv"><p>Stories that made the day feel live, feed films, YouTube and the print ad: the same six words, every single time.</p></div>
    <div
      className="gal"
      ref={galRef}
      tabIndex={0}
      aria-label="Campaign creative gallery"
      style={{ marginTop: "24px" }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') galStep(1); if (e.key === 'ArrowLeft') galStep(-1); }}
    >
      {GAL_IMGS.map(([f, c]) => (
        <figure key={f}><div className="frame"><img loading="lazy" src={`${imgBase}${f}`} alt={c.replace(/<[^>]+>/g, '')} /></div><figcaption dangerouslySetInnerHTML={{ __html: c }} /></figure>
      ))}
    </div>
    <div className="gbtn"><button type="button" aria-label="Previous creatives" onClick={() => galStep(-1)}>←</button><button type="button" aria-label="Next creatives" onClick={() => galStep(1)}>→</button></div>
  </div>
</section>


<section className="sec wrap" id="results">
  <div className="res">
    <div className="rv">
      <div className="rcard" aria-live="polite">
        <div className="prod"><img src={`${imgBase}${R_RESULTS[rIdx].img}`} alt={R_RESULTS[rIdx].alt} width="875" height="1400" style={{ opacity: rFade ? 0 : 1 }} /></div>
        <div className="meta"><p className="lbl">{R_RESULTS[rIdx].lbl}</p><div className="big" style={{ opacity: rFade ? 0 : 1 }}>{R_RESULTS[rIdx].big}</div><p className="note">{R_RESULTS[rIdx].note}</p></div>
      </div>
      <div className="rtabs" role="tablist" aria-label="Campaign results">
        {R_RESULTS.map((r, i) => (
          <button key={r.tab} type="button" role="tab" aria-selected={i === rIdx} onClick={() => { rStoppedRef.current = true; showResult(i); }}>{r.tab}</button>
        ))}
      </div>
    </div>
    <div className="rtxt rv d1">
      <h2><em>THE</em> RESULTS</h2><div className="rl"></div>
      <p>In seven days the campaign reached a <b>640M+ total potential audience</b>. Paid and owned social reached <b>3.1M people</b> with <b>203,113 engagements</b> at a <b>6.55% engagement rate</b> and <b>1.89M video plays</b>.</p>
      <p><b>272 publications</b> carried the story, and <b>#TheCrunchOfIndia</b> trended on X with <b>9.2M impressions</b> and <b>84.1% positive sentiment</b>. Earned channels delivered 99% of the potential reach.</p>
    </div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="performance">
  <h2 className="h2 rv">CAMPAIGN <em>PERFORMANCE</em></h2><div className="rule"></div>
  <div className="lead rv"><p>Paid and owned social, 1 to 7 September 2026, across Instagram, Facebook, WhatsApp and Threads.</p></div>
  <div className="perf">
    <div className="pc card rv"><b data-count="3.1" data-dec="1" data-suf="M">3.1M</b><small>social reach</small></div>
    <div className="pc card rv d1"><b data-count="3.29" data-dec="2" data-suf="M">3.29M</b><small>social impressions</small></div>
    <div className="pc card rv d2"><b data-count="203113" data-sep="1">203,113</b><small>engagements</small></div>
    <div className="pc card rv d3"><b data-count="6.55" data-dec="2" data-suf="%">6.55%</b><small>engagement rate on reach</small></div>
    <div className="pc card rv"><b data-count="1.89" data-dec="2" data-suf="M">1.89M</b><small>video plays</small></div>
    <div className="pc card rv d1"><b data-count="57.3" data-dec="1" data-suf="%">57.3%</b><small>video view-through</small></div>
    <div className="pc card rv d2"><b data-count="23815" data-sep="1">23,815</b><small>clicks</small></div>
    <div className="pc card rv d3"><b data-count="1.06" data-dec="2">1.06</b><small>average frequency, near-zero fatigue</small></div>
  </div>
  <div className="plat">
    <div className="pl rv" style={{ background: "linear-gradient(135deg,#833ab4,#e1306c 55%,#f77737)" }}><h5>Instagram</h5><b>1.99M</b><div>reach · 130K engagements · 6.56% ER · 1.48M video plays</div></div>
    <div className="pl rv d1" style={{ background: "#1877f2" }}><h5>Facebook</h5><b>921K</b><div>reach · 60.7K engagements · 6.59% ER · one carousel hit 719,655</div></div>
    <div className="pl rv d2" style={{ background: "#128c4a" }}><h5>WhatsApp</h5><b>189K</b><div>reach · 11,768 engagements</div></div>
    <div className="pl rv d3" style={{ background: "#1a1a2e" }}><h5>YouTube</h5><b>2 films + TVC</b><div>miniature film and voxpop on the 149K-subscriber Bonn Group channel</div></div>
  </div>
  <div className="two">
    <div className="box card rv" id="fmt">
      <h4>Reach came from carousels. Engagement came from faces.</h4>
      <p className="sub">Same budget, five formats, an 18× spread in engagement rate.</p>
      <div className="tog" role="group" aria-label="Choose metric"><button type="button" aria-pressed={fKey === 'r'} data-k="r" onClick={() => setFKey('r')}>Reach</button><button type="button" aria-pressed={fKey === 'e'} data-k="e" onClick={() => setFKey('e')}>Engagement rate</button></div>
      <div className="fb" id="fbars">
        {F_DATA[fKey].map(([n, v]) => (
          <div className="fr" key={n}><span className="n">{n}</span><div className="t"><div className="f" style={{ width: fInView ? `${Math.max(2, (v / fMax) * 100).toFixed(1)}%` : '0%' }} /></div><span className="v">{fKey === 'r' ? `${(v / 1e5).toFixed(1)} L` : `${v}%`}</span></div>
        ))}
      </div>
      <p className="take2"><b style={{ color: "var(--red)" }}>Planning takeaway:</b> carousels buy the audience; video and voxpop turn it into conversation.</p>
    </div>
    <div className="box card rv d1" id="sent">
      <h4>84.1% positive, and the spike landed on the day</h4>
      <p className="sub">Sentiment on #TheCrunchOfIndia mentions on X.</p>
      <div className="donut">
        <svg viewBox="0 0 200 200" role="img" aria-label="Sentiment split: 84.1% positive, 12.5% neutral, 3.4% negative"><circle cx="100" cy="100" r="80" stroke="#f3e9e9"/><circle cx="100" cy="100" r="80" stroke={donutParts[0].color} strokeDasharray={donutParts[0].dash} strokeDashoffset={donutParts[0].offset} /><circle cx="100" cy="100" r="80" stroke={donutParts[1].color} strokeDasharray={donutParts[1].dash} strokeDashoffset={donutParts[1].offset} /><circle cx="100" cy="100" r="80" stroke={donutParts[2].color} strokeDasharray={donutParts[2].dash} strokeDashoffset={donutParts[2].offset} /><text x="100" y="98" textAnchor="middle" fontFamily="Outfit" fontWeight="900" fontSize="34" fill="#1a1a2e">84.1%</text><text x="100" y="122" textAnchor="middle" fontFamily="Inter" fontSize="12" fill="#4a4a68">positive</text></svg>
        <div className="leg"><span><i style={{ background: "#1f7a3a" }}></i><b>84.1%</b>Positive</span><span><i style={{ background: "#f4b740" }}></i><b>12.5%</b>Neutral</span><span><i style={{ background: "#c8282a" }}></i><b>3.4%</b>Negative</span></div>
      </div>
      <p className="take2">Heritage and nostalgia dominated the conversation: "we grew up on this". No product-quality complaints surfaced.</p>
    </div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="earned">
  <h2 className="h2 rv">EARNED MEDIA &amp; <em>THE CONVERSATION</em></h2><div className="rule"></div>
  <div className="sol">

    <div className="row">
      <div className="media three rv">
        <div className="frame"><img src={`${imgBase}ss_frame.jpg`} width="597" height="747" alt="Social Samosa carousel: Punjab gave it the roots" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}afaqs_frame.jpg`} width="810" height="807" alt="afaqs! carousel: Everyone loves coconut. But who got there first?" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}smd_frame.jpg`} width="649" height="800" alt="Social Media Dissect: Americana has found a way to own World Coconut Day" loading="lazy" /></div>
      </div>
      <div className="rv d1">
        <h3>The marketing press <em>told the story for us</em></h3><div className="rl"></div>
        <p>Social Samosa ran the campaign as an editorial case study ("Punjab gave it the roots. India gave it the appetite."), afaqs! framed it as a category-ownership question across a carousel and a same-day news story, and Social Media Dissect broke the strategy down frame by frame.</p>
        <p>That single Social Media Dissect post reached 139,436 accounts at zero media cost.</p>
        <div className="chips"><div className="chip"><b>166,470</b><span>views on one earned post</span></div><div className="chip"><b>7.3K</b><span>likes on Social Samosa</span></div><div className="chip"><b>2,174</b><span>likes on afaqs!</span></div></div>
      </div>
    </div>

    <div className="row flip">
      <div className="media rv"><div className="frame"><img src={`${imgBase}creator_sanjay.jpg`} width="1400" height="833" alt="Industry creator breakdown: Some brands become the occasion" loading="lazy" /></div></div>
      <div className="rv d1">
        <h3>Industry voices: <em>"some brands become the occasion"</em></h3><div className="rl"></div>
        <p>Marketing creator Sanjay Arora broke the campaign down for an audience of marketers, retailers and category buyers. He didn't review the cookie; he reviewed the strategy, and repeated the ownership claim in his own words.</p>
        <p>That is the difference between an occasion post and an occasion property: the second one gets explained by other people.</p>
      </div>
    </div>

    <div className="row">
      <div className="media rv"><div className="frame"><img src={`${imgBase}sentinel.jpg`} width="1366" height="768" alt="The Sentinel Assam business section carrying the Americana release" loading="lazy" /></div></div>
      <div className="rv d1">
        <h3>PR &amp; wire: <em>272 publications, one headline</em></h3><div className="rl"></div>
        <p>The release went out on 3 September and the amplification wave landed on 5 and 6 September, after social had built the story. Every tier-1 carry ran the same headline, "From the Original to the Most Loved", so 272 publications reinforced a single claim.</p>
        <div className="pubs"><span>ANI News</span><span>Tribune India</span><span>The Sentinel Assam</span><span>afaqs!</span><span>Passionate in Marketing</span><span>MARKETECH APAC</span><span>Google News</span><span>Yahoo News</span></div>
        <div className="chips"><div className="chip"><b>630.2M</b><span>potential audience</span></div><div className="chip"><b>74%</b><span>pickup in India</span></div><div className="chip"><b>10/10</b><span>placement score</span></div></div>
      </div>
    </div>

    <div className="row flip">
      <div className="media rv"><div className="frame"><img src={`${imgBase}google_serp.jpg`} width="1400" height="576" alt="Google search results for World Coconut Day dominated by Americana" loading="lazy" /></div></div>
      <div className="rv d1">
        <h3>Search: <em>World Coconut Day became Americana's day</em></h3><div className="rl"></div>
        <p>Days after the campaign, a Google search for the occasion returned a wall of Americana creative, coverage and campaign assets. The campaign ran for a week; the search page keeps answering for it.</p>
        <div className="chips"><div className="chip"><b>71,50,000</b><span>results returned</span></div><div className="chip"><b>9 of 10</b><span>top results are Americana</span></div><div className="chip"><b>9</b><span>domains carrying it</span></div></div>
      </div>
    </div>

    <div className="row">
      <div className="media two2 rv">
        <div className="frame"><img src={`${imgBase}x_sentiment.jpg`} width="1400" height="746" alt="#TheCrunchOfIndia volume and sentiment over time" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}india_map.jpg`} width="1115" height="1400" alt="Impressions by state heat map for #TheCrunchOfIndia" loading="lazy" /></div>
      </div>
      <div className="rv d1">
        <h3>X: <em>#TheCrunchOfIndia trended nationally</em></h3><div className="rl"></div>
        <p>2,252 tweets from 1,988 accounts, 89% of them original posts. The hashtag delivered 2.3× the reach of the entire paid and owned social programme, carried by verified voices and a national film celebrity the brand did not pay for.</p>
        <p>The trend concentrated in Americana's home market: Delhi, Haryana, Uttar Pradesh and Punjab together produced 36.7% of impressions.</p>
        <div className="chips"><div className="chip"><b>9.2M</b><span>impressions</span></div><div className="chip"><b>7.02M</b><span>reach</span></div><div className="chip"><b>2,252</b><span>tweets</span></div><div className="chip"><b>84.1%</b><span>positive</span></div></div>
      </div>
    </div>

  </div>
</section>


<section className="wrap" style={{ marginTop: "-20px" }}>
  <div className="cloud card rv">
    <div className="tags2"><span style={{ fontSize: "18px" }}>#coconutday</span><span style={{ fontSize: "22px" }}>#americana</span><span className="hot" style={{ fontSize: "clamp(28px,4.6vw,46px)" }}>#TheCrunchOfIndia</span><span style={{ fontSize: "24px" }}>#WorldCoconutDay</span><span style={{ fontSize: "17px" }}>#World_Coconut_Day</span><span style={{ fontSize: "20px" }}>Crunchh Bole Toh</span><span style={{ fontSize: "16px" }}>OG Coconut Cookie</span></div>
    <p className="cap" style={{ marginTop: "14px" }}>The brand hashtag sat at the centre of the day's conversation, beside the occasion tags, not behind them.</p>
  </div>
</section>


<section className="sec wrap" id="worked">
  <h2 className="h2 rv">WHAT <em>WORKED</em></h2><div className="rule"></div>
  <div className="ww">
    <div className="wi rv"><i>01</i><h4>Claim what only you can claim</h4><p>Every brand can post on World Coconut Day. Only one can say it was there first.</p></div>
    <div className="wi rv d1"><i>02</i><h4>Same six words, every channel</h4><p>One line worked as print headline, reel caption, street question and press subhead.</p></div>
    <div className="wi rv d2"><i>03</i><h4>Sequence, don't stack</h4><p>Social on 2 Sep, release on 3 Sep, amplification on 5–6 Sep: PR lifted an existing curve.</p></div>
    <div className="wi rv d3"><i>04</i><h4>Let real people close it</h4><p>Voxpop returned a 10.7% engagement rate against 0.73% for carousels.</p></div>
    <div className="wi rv d4"><i>05</i><h4>Make it worth reporting</h4><p>272 publications and 2,010 original tweets came free, because the idea was the story.</p></div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="playbook">
  <div className="play rv">
    <h2 className="h2">HOW SOCIAPA <em>HELPS BRANDS OWN A MOMENT</em></h2><div className="rule"></div>
    <div className="lead"><p>Occasion marketing that compounds: the playbook behind #TheCrunchOfIndia, ready for your brand's next day, festival or launch.</p></div>
    <div className="pg">
      <div className="pi"><h4>Find the defensible claim</h4><p>We dig into brand history and category data to find the one line only you can say.</p></div>
      <div className="pi"><h4>One idea, every surface</h4><p>Print, social, video, voxpop, e-commerce and PR all carry the same words.</p></div>
      <div className="pi"><h4>Paid social built to scale</h4><p>Awareness, traffic and engagement objectives run in parallel for scale, visits and conversation.</p></div>
      <div className="pi"><h4>PR &amp; wire that syndicates</h4><p>ANI and national wire distribution, trade features and search visibility for your headline.</p></div>
      <div className="pi"><h4>Trends that feel organic</h4><p>X hashtag campaigns led by verified voices, with sentiment tracked hour by hour.</p></div>
      <div className="pi"><h4>Reporting that proves it</h4><p>Consolidated scorecards across paid, owned and earned, with clear lessons for the next wave.</p></div>
    </div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="outcome">
  <h2 className="h2 rv">THE FINAL <em>OUTCOME</em></h2><div className="rule"></div>
  <div className="fo rv">
    <p>Americana didn't just participate in World Coconut Day; it claimed it. In seven days, one six-word line travelled through print, social, video, voxpop, e-commerce, PR and X to a 640M+ potential audience, with 272 publications, 9.2M X impressions and 84.1% positive sentiment.</p>
    <p>The campaign bought attention once and was given it many times over. Americana no longer has to argue that it belongs on World Coconut Day: 272 publications and 2,252 tweets already said it.</p>
  </div>
  <div className="take rv"><b>The takeaway:</b> Every brand can show up on a day. The brands that own it bring a claim only they can make, say it the same way everywhere, and give people a reason to repeat it.</div>
  <div className="cta rv" id="contact">
    <button type="button" className="btn c" onClick={(e) => { e.stopPropagation(); onDownloadClick?.(csItem, csItem.downloads?.[0]); }}>Download Case Study ↓</button>
    <Link className="btn c" to="/contact-us">Plan Your Moment Marketing Campaign</Link>
    <Link className="btn b" to="/best-social-media-marketing-agency-india">Explore Social Media &amp; PR Services →</Link>
    <Link className="btn a" to="/contact-us">Discuss Your Campaign With Us</Link>
  </div>
</section>


{/* Other Case Studies — same image slider as every other case-study detail page */}
<OtherCaseStudiesSlider currentId="americana-world-coconut-day" />
    </div>
  );
}
