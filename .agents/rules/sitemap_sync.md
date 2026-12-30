# Sitemap, `llms.txt` & Route Discovery Sync Rule for Sociapa

## Core Rule: Every New or Updated Public URL MUST Be Added to All Discovery Files

Whenever ANY new public page, blog post, case study, portfolio viewer, or indexable URL is added or significantly updated in this repository:

### 1. Mandatory Files to Update Immediately
1. **`public/sitemap.xml`:**
   - Add a `<url>` entry with the exact canonical `https://sociapa.com/<route>`, current `<lastmod>` (`YYYY-MM-DD`), `<changefreq>`, and `<priority>` — or update `<lastmod>` on existing modified URLs.
2. **`public/llms.txt`:**
   - Add the matching markdown link & concise description under the relevant section so AI/LLM crawlers discover the page too.
3. **`src/pages/Sitemap.jsx`:**
   - Add the user-facing entry (`label`, `href`, `badge`, `desc`) under the appropriate category on the HTML `/sitemap` page.
4. **`scripts/generate-route-html.mjs`:**
   - Register the new static route (or verified data source for blogs/case studies/city pages) so pre-rendered route HTML (`dist/<route>/index.html`) is generated during build with proper meta/OG tags.

### 2. Implementation Checklist for Any New / Updated Route
- [ ] Added/updated in `public/sitemap.xml`
- [ ] Added/updated in `public/llms.txt`
- [ ] Added/updated in `src/pages/Sitemap.jsx`
- [ ] Registered in `scripts/generate-route-html.mjs` and built cleanly
- [ ] Verified `HTTP 200` on local `sitemap.xml`, `llms.txt`, and route URL before confirming to the user
