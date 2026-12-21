import { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  normalizeAppPath,
  isReviewEligiblePath,
  buildReviewJsonLd,
} from '../data/reviewsData';

const REVIEW_SCHEMA_OBJ = buildReviewJsonLd();

/**
 * Injects Review & AggregateRating JSON-LD schema on eligible business/service/city pages
 * without rendering the repetitive review cards section above the footer.
 * Home (/) keeps its dedicated ClientTestimonials carousel section.
 */
export default function ClientReviewsStrip({ pathname }) {
  const normPath = normalizeAppPath(pathname);
  const eligible = useMemo(() => isReviewEligiblePath(normPath), [normPath]);

  if (!eligible) return null;

  return (
    <Helmet>
      <script type="application/ld+json" data-sociapa-reviews="true">
        {JSON.stringify(REVIEW_SCHEMA_OBJ)}
      </script>
    </Helmet>
  );
}
