import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './TupperwareDiwaliFigmaDetail.css';
import OtherCaseStudiesSlider from './OtherCaseStudiesSlider';

/* TupperwareDiwaliFigmaDetail — converted from the standalone page handed over by the brand team.
   Images live in public/images/case_study/tupperware_har_diwali/. */
export default function TupperwareDiwaliFigmaDetail({ csItem, onDownloadClick }) {
  const base = import.meta.env.BASE_URL || '/';
  const imgBase = `${base}images/case_study/tupperware_har_diwali/`;
  const galRef = useRef(null);
  const galStep = (d) => {
    const g = galRef.current;
    if (g) g.scrollBy({ left: d * Math.max(260, g.clientWidth * 0.8), behavior: 'smooth' });
  };

  const GAL_IMGS = [
    ['ugc1.jpg', 'Meet the festive range'], ['ugc2.jpg', 'Gifting with Tupperware'], ['ugc3.jpg', 'Diwali at home'], ['ugc4.jpg', 'Creator review'], ['ugc5.jpg', 'Festive table'], ['ugc6.jpg', 'Serving the celebration'], ['ugc7.jpg', 'Gift-ready range'], ['ugc8.jpg', 'Storage, festive edition'], ['ugc9.jpg', 'Unboxing'], ['ugc10.jpg', 'TUP Celebration Glassware'], ['ugc11.jpg', 'Glassware on the table'],
  ];
  const R_RESULTS = [
    { tab: 'Social views', lbl: 'Social Content Views', big: '3.55M', note: 'Across Facebook and Instagram', img: 'ugc10.jpg', alt: 'TUP Celebration Glassware' },
    { tab: 'Celebrity', lbl: 'Celebrity Video Views', big: '1.72M+', note: 'Dia Mirza content, three pieces', img: 'dia_portrait.jpg', alt: 'Dia Mirza in the Tupperware Diwali film' },
    { tab: 'PR', lbl: 'Online Publications', big: '380', note: '176 wire coverages + 204 distribution publishers', img: 'pr_afaqs.jpg', alt: 'afaqs! feature on the campaign' },
    { tab: 'X trend', lbl: 'Impressions on X', big: '4.62M', note: 'Trending on 12 Oct 2026, 80.4% positive', img: 'ugc6.jpg', alt: 'Creator serving with Tupperware during Diwali' },
  ];
  const RB_DATA = [['Google News', 547.8], ['Dailyhunt (Lokmat)', 232.76], ['Business Standard', 78.04], ['Dailyhunt', 70.0], ['LatestLY', 17.06], ['ThePrint', 16.24], ['ANI', 14.53], ['The Tribune', 12.09], ['Web India 123', 7.99], ['Jio News', 7.26], ['PTI', 6.31]];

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

  const rbRef = useRef(null);
  const [rbInView, setRbInView] = useState(false);
  useEffect(() => {
    const el = rbRef.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setRbInView(true); return undefined; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setRbInView(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="twd-root">
<header className="wrap">
  <section className="hero" aria-label="Campaign banner">
    <div className="txt">
      <span className="hash">#HarDiwaliTupperwareWali</span>
      <p className="eyebrow">An 80-year legacy <b>made for today's Diwali</b></p>
    </div>
    <div className="pic"><img src={`${imgBase}hero_dia.jpg`} width="650" height="528" alt="Dia Mirza in the Tupperware Diwali film, seated beside diyas and Tupperware glassware" /></div>
  </section>
  <h1 className="title">Tupperware #HarDiwaliTupperwareWali: One Festive Idea Amplified Across Celebrity, Newsrooms, Creators and X</h1>
  <div className="svc"><span>Celebrity Campaign</span><span>PR &amp; Earned Media</span><span>Influencer &amp; UGC</span><span>Social Media</span><span>Quick Commerce Launch</span></div>
  <div className="kpis">
    <div className="kpi card"><b>3.55M</b><small>content views on Facebook &amp; Instagram</small></div>
    <div className="kpi card"><b>380</b><small>online publications</small></div>
    <div className="kpi card"><b>4.62M</b><small>impressions as the hashtag trended on X</small></div>
    <div className="kpi card"><b>80.4%</b><small>positive sentiment on X</small></div>
  </div>
</header>


<section className="sec wrap" id="overview">
  <div className="ov">
    <h2>Project <span>Overview</span></h2>
    <dl>
      <div><dt>Client:</dt><dd>Tupperware India</dd></div>
      <div><dt>Industry:</dt><dd>Consumer Products | Kitchenware, Glassware &amp; Food Storage</dd></div>
      <div><dt>Campaign:</dt><dd>#HarDiwaliTupperwareWali, Diwali 2026, with the launch of TUP Celebration Glassware on Swiggy Instamart</dd></div>
      <div><dt>Channels:</dt><dd>Facebook, Instagram, YouTube, X, PTI &amp; ANI wires, digital publications and creator content</dd></div>
      <div><dt>Services:</dt><dd>Campaign Strategy, Celebrity Content, PR &amp; Media Relations, Influencer &amp; UGC, Social Media, Hashtag Trending, Reporting</dd></div>
    </dl>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="challenge">
  <h2 className="h2">THE <em>CHALLENGE</em></h2><div className="rule"></div>
  <div className="lead">
    <p>Tupperware has been part of Indian kitchens for generations. That legacy is its biggest strength, and also its biggest risk: younger consumers had started to see Tupperware as their parents' brand.</p>
    <p>Diwali, the most crowded advertising window of the year, was the moment to change that. The brand needed to feel relevant to a new generation, launch its TUP Celebration Glassware on quick commerce, and earn conversation, not just impressions.</p>
  </div>
  <div className="trio">
    <div className="tri card"><small>The Challenge</small><p>Young consumers saw Tupperware as their parents' brand.</p></div>
    <div className="tri card"><small>The Insight</small><p>Generations change, but some Diwali traditions simply stay.</p></div>
    <div className="tri card"><small>The Opportunity</small><p>Launch TUP Celebration Glassware on Instamart, for a new generation.</p></div>
  </div>
</section>

<section className="sec wrap" style={{ paddingTop: "0" }} id="insight">
  <div className="split">
    <div className="frame"><img src={`${imgBase}dia_portrait.jpg`} width="251" height="375" alt="Dia Mirza in the Tupperware Diwali film" loading="lazy" /></div>
    <div>
      <h3>THE <em>INSIGHT</em></h3><div className="rl"></div>
      <p>Every Indian family has a Diwali ritual that has survived every generation: the same sweets, the same diyas, the same box that comes out of the cupboard every year. More often than not, that box is a Tupperware.</p>
      <p>Instead of fighting its heritage, Tupperware could own it. The tradition becomes the bridge: what your mother trusted is what you now gift, serve and celebrate with.</p>
      <p style={{ color: "var(--ink)", fontWeight: "600" }}>#HarDiwaliTupperwareWali turned that idea into one line every audience could carry: every Diwali has a Tupperware story.</p>
    </div>
  </div>
</section>


<section className="sec wrap" id="strategy">
  <div className="band">
    <h2 className="h2">THE <em>STRATEGY</em></h2><div className="rule"></div>
    <div className="lead"><p>#HarDiwaliTupperwareWali carried one thought across the entire festive journey, with every channel playing a clear role.</p></div>
    <div className="steps">
      <div className="step"><i>01</i><h4>Celebrity Film</h4><p>Dia Mirza fronts the film, rooting the brand in Diwali traditions passed down across generations.</p></div>
      <div className="step"><i>02</i><h4>The Launch</h4><p>TUP Celebration Glassware launched on Swiggy Instamart's Quick India Movement 2026, a few taps away for festive shoppers.</p></div>
      <div className="step"><i>03</i><h4>Earned Media</h4><p>A PTI &amp; ANI wire release plus features on afaqs!, mid-day, EdTimes and HT Syndication.</p></div>
      <div className="step"><i>04</i><h4>Social &amp; X</h4><p>Facebook, Instagram, YouTube, creators and UGC, building to the hashtag trending on X.</p></div>
    </div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="solution">
  <h2 className="h2">THE <em>SOLUTION</em></h2><div className="rule"></div>
  <div className="sol">

    <div className="row">
      <div className="media">
        <div className="frame"><img src={`${imgBase}fb_posts.jpg`} width="942" height="390" alt="Best-performing Facebook posts from the Dia Mirza Diwali content" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}ig_posts.jpg`} width="1177" height="415" alt="Best-performing Instagram posts from the Diwali campaign" loading="lazy" /></div>
      </div>
      <div>
        <h3>Celebrity power: <em>Dia Mirza</em></h3><div className="rl"></div>
        <p>Dia Mirza brought warmth and credibility to the story, presenting Tupperware as part of the Diwali rituals that stay with families across generations. Her film and supporting content became the emotional anchor of the campaign.</p>
        <p>Three celebrity pieces alone delivered 1.72M+ video views, powering the strongest posts on both Facebook and Instagram.</p>
        <div className="chips"><div className="chip"><b>1.72M+</b><span>celebrity video views</span></div><div className="chip"><b>3</b><span>celebrity content pieces</span></div></div>
      </div>
    </div>

    <div className="row flip">
      <div className="media three">
        <div className="frame"><img src={`${imgBase}ugc2.jpg`} width="347" height="616" alt="Creator showcasing Tupperware festive range at home" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}ugc6.jpg`} width="402" height="720" alt="Creator serving with Tupperware during Diwali" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}ugc10.jpg`} width="230" height="408" alt="TUP Celebration Glassware tumblers at home" loading="lazy" /></div>
      </div>
      <div>
        <h3>Creators &amp; UGC: <em>real Indian homes</em></h3><div className="rl"></div>
        <p>Lifestyle and home creators brought the festive range into real Diwali settings, with diyas, rangoli, sweets and family gatherings. The glassware and storage range appeared exactly where it belongs: in the middle of the celebration.</p>
        <p>Creator content drove strong engagement and steady community conversation through the festive window.</p>
        <div className="chips"><div className="chip"><b>25.3K</b><span>influencer video views</span></div><div className="chip"><b>3.03%</b><span>influencer engagement rate</span></div><div className="chip"><b>1,198</b><span>community messages</span></div></div>
      </div>
    </div>

    <div className="row">
      <div className="media two">
        <div className="frame"><img src={`${imgBase}pr_afaqs.jpg`} width="745" height="650" alt="afaqs! feature: Tupperware celebrates Diwali traditions with Dia Mirza" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}pr_midday.jpg`} width="745" height="641" alt="mid-day feature on #HarDiwaliTupperwareWali" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}pr_edtimes.jpg`} width="745" height="650" alt="EdTimes feature on #HarDiwaliTupperwareWali" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}pr_ht.jpg`} width="745" height="641" alt="HT Syndication feature on #HarDiwaliTupperwareWali" loading="lazy" /></div>
      </div>
      <div>
        <h3>Earned media: <em>380 publications</em></h3><div className="rl"></div>
        <p>The Diwali story was released through the PTI and ANI wires between 10 and 12 October 2026 and picked up by Business Standard, The Tribune, ThePrint, The Wire, LatestLY and Lokmat Times, then aggregated on Google News, Dailyhunt and Jio News.</p>
        <p>Features on afaqs!, mid-day, EdTimes and HT Syndication carried the campaign to marketing decision-makers, metro readers and the young, digital-first audience the brand set out to win.</p>
        <div className="chips"><div className="chip"><b>176</b><span>wire coverages via PTI &amp; ANI</span></div><div className="chip"><b>204</b><span>publishers in distribution</span></div><div className="chip"><b>10.3 Cr+</b><span>monthly potential audience</span></div><div className="chip"><b>10/10</b><span>PR sentiment &amp; placement</span></div></div>
      </div>
    </div>

    <div className="row flip">
      <div className="media two">
        <div className="frame"><img src={`${imgBase}google_search.jpg`} width="925" height="957" alt="Google Search results ranking the campaign coverage" loading="lazy" /></div>
        <div className="frame"><img src={`${imgBase}google_news.jpg`} width="683" height="667" alt="Google News top stories carrying the campaign" loading="lazy" /></div>
      </div>
      <div>
        <h3>Search visibility: <em>owning the headline</em></h3><div className="rl"></div>
        <p>Coverage ranked for the campaign headline on Google, Google News Top Stories and Bing, so anyone searching for Tupperware this Diwali found the brand's own story first.</p>
        <p>Readership extended beyond India to the US, Nigeria, Singapore and Germany.</p>
        <div className="chips"><div className="chip"><b>3</b><span>search engines ranked</span></div><div className="chip"><b>17M+</b><span>tentative reach of top features</span></div></div>
      </div>
    </div>

    <div className="row">
      <div className="media">
        <div className="frame"><img src={`${imgBase}x_chart.jpg`} width="1400" height="754" alt="Conversation volume and net sentiment over time for #HarDiwaliTupperwareWali on X" loading="lazy" /></div>
      </div>
      <div>
        <h3>Trending on X: <em>#HarDiwaliTupperwareWali</em></h3><div className="rl"></div>
        <p>On 12 October 2026 the hashtag trended on X, with a sharp spike on launch day and net sentiment holding positive throughout. Conversation was led by Delhi, Gujarat and Maharashtra, with Haryana and Karnataka close behind.</p>
        <div className="chips"><div className="chip"><b>1,209</b><span>tweets</span></div><div className="chip"><b>1,073</b><span>accounts posting</span></div><div className="chip"><b>30.2 L</b><span>reach</span></div><div className="chip"><b>46.2 L</b><span>impressions</span></div><div className="chip"><b>80.4%</b><span>positive sentiment</span></div></div>
      </div>
    </div>

  </div>
</section>


<section className="sec" style={{ paddingTop: "0", background: "linear-gradient(#fff,var(--pink))" }} id="creatives">
  <div className="wrap">
    <h2 className="h2">THE <em>CREATIVES</em></h2><div className="rule"></div>
    <div className="lead"><p>Creator-led and festive by design: a selection of the content that took Tupperware into Diwali homes.</p></div>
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
        <div className="prod"><img src={`${imgBase}${R_RESULTS[rIdx].img}`} alt={R_RESULTS[rIdx].alt} width="230" height="408" style={{ opacity: rFade ? 0 : 1 }} /></div>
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
      <p>#HarDiwaliTupperwareWali generated <b>3.55M content views</b> and <b>63,281 engagements</b> across Facebook and Instagram, with <b>1.72M+ views</b> on Dia Mirza's celebrity content.</p>
      <p>The story appeared in <b>380 online publications</b> with a <b>10.3 Cr+ monthly potential audience</b>, and the hashtag trended on X with <b>46.2 lakh impressions</b> and <b>80.4% positive sentiment</b>.</p>
    </div>
  </div>
</section>


<section className="sec wrap" id="performance">
  <h2 className="h2">CAMPAIGN <em>PERFORMANCE</em></h2><div className="rule"></div>
  <div className="lead"><p>The campaign reports recorded, across social, earned media and X:</p></div>
  <div className="perf">
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg></div><b>3.55M</b><small>content views (FB + IG)</small></div>
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/></svg></div><b>63,281</b><small>social engagements</small></div>
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg></div><b>1.72M+</b><small>celebrity video views</small></div>
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><path d="M4 22h16a2 2 0 002-2V4a2 2 0 00-2-2H8a2 2 0 00-2 2v16a2 2 0 01-2 2zm0 0a2 2 0 01-2-2v-9h4"/><path d="M10 6h8M10 10h8M10 14h5"/></svg></div><b>380</b><small>online publications</small></div>
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20"/></svg></div><b>4.62M</b><small>impressions on X</small></div>
    <div className="pc card"><div className="ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/></svg></div><b>80.4%</b><small>positive sentiment on X</small></div>
  </div>

  <div className="plat">
    <div className="pl" style={{ background: "#1877f2" }}><h5>Facebook</h5><b>2.07M</b><div>views · 56,386 engagements · 2.7% engagement rate</div></div>
    <div className="pl" style={{ background: "linear-gradient(135deg,#833ab4,#e1306c 55%,#f77737)" }}><h5>Instagram</h5><b>1.48M</b><div>views · 6,895 engagements · 1,055 organic shares</div></div>
    <div className="pl" style={{ background: "#e62117" }}><h5>YouTube</h5><b>365.3K</b><div>views · 1,027 watch hours · 4.23% CTR</div></div>
  </div>

  <div className="reach card" id="reach" ref={rbRef}>
    <h4>Where the PR audience came from</h4>
    <p className="sub">Monthly potential audience of the outlets that carried the story, in lakh visits. Hover or tap a bar for detail.</p>
    <div className="rb" id="rb">
      {RB_DATA.map(([n, v]) => (
        <div className="rbr" key={n} tabIndex={0} title={`${n}: ${v} lakh monthly visits`}><span className="n">{n}</span><div className="t"><div className="f" style={{ width: rbInView ? `${Math.max(1.5, (v / RB_DATA[0][1]) * 100).toFixed(1)}%` : '0%' }} /></div><span className="v">{v.toLocaleString('en-IN')} L</span></div>
      ))}
    </div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="worked">
  <h2 className="h2">WHAT <em>WORKED</em></h2><div className="rule"></div>
  <div className="ww">
    <div className="wi"><h4>Reach</h4><p>3.55M social views, 1.72M+ celebrity video views and 46.2 lakh impressions on X put the campaign in front of the festive audience at scale.</p></div>
    <div className="wi"><h4>Credibility</h4><p>380 publications, PTI and ANI wires and four top-tier features gave the story the weight of earned media.</p></div>
    <div className="wi"><h4>Conversation</h4><p>1,209 tweets from 1,073 accounts with 80.4% positive sentiment turned a brand line into a public conversation.</p></div>
    <div className="wi"><h4>Commerce</h4><p>With TUP Celebration Glassware live on Swiggy Instamart, every moment of attention was only a few taps from purchase.</p></div>
    <div className="wi"><h4>Heritage as a hook</h4><p>Leaning into tradition, rather than away from it, made an 80-year-old brand feel personal to a new generation.</p></div>
  </div>
</section>


<section className="sec wrap" id="playbook">
  <div className="play">
    <h2 className="h2">HOW SOCIAPA <em>BUILDS FESTIVE CAMPAIGNS</em></h2><div className="rule"></div>
    <div className="lead"><p>One idea, every channel, one festive window. The same approach is ready for your next Diwali, Raksha Bandhan, Holi or launch moment.</p></div>
    <div className="pg">
      <div className="pi"><h4>One big idea</h4><p>A single insight and hashtag that every channel can carry, from the film to the last tweet.</p></div>
      <div className="pi"><h4>Celebrity content</h4><p>Talent partnerships and films that add warmth and credibility to the brand's story.</p></div>
      <div className="pi"><h4>PR &amp; earned media</h4><p>Wire releases, top-tier features and search visibility for the campaign headline.</p></div>
      <div className="pi"><h4>Creators &amp; UGC</h4><p>Lifestyle and home creators who place your product inside real celebrations.</p></div>
      <div className="pi"><h4>Hashtag trending</h4><p>Planned conversation on X with sentiment tracking from launch day onwards.</p></div>
      <div className="pi"><h4>Commerce-ready</h4><p>Launches on Swiggy Instamart, Blinkit, Zepto and more, so attention converts in minutes.</p></div>
    </div>
  </div>
</section>


<section className="sec wrap" style={{ paddingTop: "0" }} id="outcome">
  <h2 className="h2">THE FINAL <em>OUTCOME</em></h2><div className="rule"></div>
  <div className="fo">
    <p>#HarDiwaliTupperwareWali made an 80-year legacy feel like a Diwali tradition worth passing on. A single festive idea travelled from Dia Mirza's film to 380 newsrooms, creators' homes and the X trending list, delivering 3.55M social views, 46.2 lakh impressions on X and 80.4% positive sentiment.</p>
    <p>With TUP Celebration Glassware live on Swiggy Instamart, the campaign connected heritage, conversation and commerce in one festive window.</p>
  </div>
  <div className="take"><b>The takeaway:</b> A legacy brand doesn't need to hide its age. When tradition becomes the story, heritage turns into a reason for a new generation to choose you.</div>
  <div className="cta" id="contact">
    <button type="button" className="btn c" onClick={(e) => { e.stopPropagation(); onDownloadClick?.(csItem, csItem.downloads?.[0]); }}>Download Case Study ↓</button>
    <Link className="btn c" to="/contact-us">Plan Your Festive Campaign</Link>
    <Link className="btn b" to="/influencer-marketing-services">Explore Influencer Marketing Services →</Link>
    <Link className="btn a" to="/contact-us">Discuss Your Campaign With Us</Link>
  </div>
</section>


{/* Other Case Studies — same image slider as every other case-study detail page */}
<OtherCaseStudiesSlider currentId="tupperware-diwali" />
    </div>
  );
}
