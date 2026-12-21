import { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  CLIENT_REVIEWS,
  normalizeAppPath,
  isReviewEligiblePath,
  buildReviewJsonLd,
} from '../data/reviewsData';
import './ClientReviewsStrip.css';

const REVIEW_SCHEMA_OBJ = buildReviewJsonLd();

/**
 * Renders Google-compliant Review JSON-LD on eligible business/service/city pages
 * and shows a compact visible Verified Client Reviews strip above the footer on
 * eligible non-home pages (Home already displays the full ClientTestimonials carousel).
 */
export default function ClientReviewsStrip({ pathname }) {
  const normPath = normalizeAppPath(pathname);
  const eligible = useMemo(() => isReviewEligiblePath(normPath), [normPath]);

  if (!eligible) return null;

  const isHome = normPath === '/';

  return (
    <>
      <Helmet>
        <script type="application/ld+json" data-sociapa-reviews="true">
          {JSON.stringify(REVIEW_SCHEMA_OBJ)}
        </script>
      </Helmet>

      {!isHome && (
        <section
          className="crs-section"
          aria-labelledby="crs-heading"
          id="client-reviews"
        >
          <div className="crs-container">
            <div className="crs-topbar">
              <div className="crs-title-wrap">
                <span className="crs-rating-pill" aria-label="Rated 5.0 out of 5 based on 4 verified client reviews">
                  <span className="crs-stars" aria-hidden="true">★★★★★</span>
                  <span>5.0 / 5 · 4 Verified Client Reviews</span>
                </span>
                <h2 id="crs-heading" className="crs-heading">
                  Client Appreciation &amp; Verified Reviews
                </h2>
              </div>
              <p className="crs-sub">
                Feedback from brand leaders &amp; creators partnered with Sociapa.
              </p>
            </div>

            <div className="crs-grid">
              {CLIENT_REVIEWS.map((item) => (
                <article key={item.id} className="crs-card">
                  <div className="crs-card-top">
                    <span className="crs-card-stars" aria-label={`${item.rating} out of 5 stars`}>
                      ★★★★★
                    </span>
                    <span className="crs-card-brand">{item.brand}</span>
                  </div>
                  <blockquote className="crs-quote">“{item.quote}”</blockquote>
                  <footer className="crs-author">
                    <strong className="crs-author-name">{item.author}</strong>
                    <span className="crs-author-role">{item.role}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
