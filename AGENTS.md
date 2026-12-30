# Workspace Rules & Instructions for Sociapa

## Blog Creation & Updating Rule (CRITICAL)
Whenever a new blog is added or an existing blog is edited in this project (`src/data/blogsDetailData.json`, `src/data/blogsData.js`, or `src/pages/BlogDetail.jsx`):
1. **Mandatory Interlinking to Services:** You **MUST** automatically detect words/phrases related to Sociapa's services and interlink them using `<a href="/target-service" class="seo-interlink">anchor text</a>`.
2. **Standard Keyword to Service Mapping:**
   - **SEO / Search Engine Optimization / AEO / GEO** ➔ `/seo-aeo-geo`
   - **Digital Marketing / Performance Marketing** ➔ `/best-digital-marketing-services-india`
   - **Web Development / Website Design / E-commerce / D2C** ➔ `/best-web-development-agency-india`
   - **Social Media Marketing / SMM / Meta Ads / Instagram Ads** ➔ `/best-social-media-marketing-agency-india`
   - **PPC / Google Ads / Performance Ads** ➔ `/pay-per-click-ppc-services-india`
   - **Brand Strategy / Brand Positioning** ➔ `/brand-strategy`
   - **Brand Identity / Logo Design** ➔ `/brand-identity-design`
   - **Packaging Design** ➔ `/best-packaging-design-agency-india`
   - **Influencer Marketing / Creators** ➔ `/influencer-marketing-services`
   - **Video Production / Video Marketing** ➔ `/videos`
   - **Public Relations / ORM / Reputation Management** ➔ `/best-pr-agency-india`
   - **Content Designing / Content Strategy** ➔ `/content-designing`
   - **Product Unboxing / Experiential Marketing** ➔ `/product-unboxing-experience`
   - **Contact / Consultation / Talk to Experts** ➔ `/contact-us`
3. **Link Density:** Ensure 3–5 high-relevance contextual links per blog post, plus breadcrumbs and bottom CTA to `/contact-us`.

See detailed rule reference in [blog_interlinking.md](file:///.agents/rules/blog_interlinking.md).

## Page Heading Structure Rule (CRITICAL for SEO & Accessibility)
Whenever ANY new page is created or an existing page is edited in this project:
1. **1st Heading MUST be `<h1>`:** The first heading element rendered on the page must always be an `<h1>` tag.
2. **Clear Theme Description:** The `<h1>` must describe the page's core theme, primary offering, and targeted focus keyword clearly and concisely.
3. **Single `<h1>` Constraint:** Exactly ONE `<h1>` per page. Do not render multiple `<h1>` tags.
4. **Strict Hierarchy:** Follow the logical flow `<h1>` ➔ `<h2>` ➔ `<h3>` ➔ `<h4>`. Never render an `<h2>` or `<h3>` before the main `<h1>`.

See detailed rule reference in [heading_structure.md](file:///.agents/rules/heading_structure.md).

## Live Deployment & Git Push Rule (CRITICAL — Zero Unapproved Deploys)
1. **NEVER deploy to the live production server (`sociapa.com`) or push to Git (`origin/main`) without explicit user confirmation first.**
2. Always apply and test edits on **local (`src/` + local `dist/` at `http://localhost/sociapareact/`)** first, show the user what changed, and **explicitly ask for confirmation** before running any live server deployment, live file upload, or `git push`.
3. Even when the user says "fix this now" ("abhi k abhi sahi kro"), fix and verify **locally only** unless the user explicitly mentions deploying live / pushing to server & Git.
4. **Zero Production Breakage:** When live deployment IS explicitly approved, always create a server backup first, preserve server `.env`/Nginx configs (`/etc/nginx/sites-enabled/sociapa.com.conf`), check diffs/syntax cleanly, build on the server with production `/` base, restart Varnish/Nginx cache if needed, and verify live `HTTP 200` + assets on `https://sociapa.com/`.

## Single-Pipeline Sync Rule (Local = GitHub = Live Server — MANDATORY)
Whenever deployment is approved, **Local, GitHub (`origin/main`), and Live VPS (`/home/sociapa/htdocs/sociapa.com/`) MUST stay 100% in sync** through this strict 3-step pipeline:
1. **Check Parity Before Syncing:** Always diff local `src/`/`public/` against BOTH GitHub (`origin/main`) and live VPS (`/home/sociapa/htdocs/sociapa.com/`) before copying or deploying so no newer live code, components, images, or PDFs are ever overwritten by stale files (like an outdated `live-code/` copy).
2. **NEVER Upload `dist/` Directly to Live:** Never upload a prebuilt local `dist/` folder directly to production without pushing `src/`, `public/` (images, PDFs, `llms.txt`, `sitemap.xml`, `robots.txt`), `index.html` (`%BASE_URL%`), and `scripts/` to GitHub + VPS first.
3. **Always Update Both GitHub & Live Together:**
   - **Step A (GitHub):** Commit and push clean verified source/public changes (no unrelated temp edits/deletes) to `origin/main`.
   - **Step B (Live Server):** Sync those exact same verified files to VPS `/home/sociapa/htdocs/sociapa.com/`, run `npm run build` (`vite build && node scripts/generate-route-html.mjs` with `/` base + Varnish restart), verify `nginx -t` / live `HTTP 200` + assets + `301` redirects on `https://sociapa.com/`.
4. **Preserve Existing URLs & Functionality:** Never alter, remove, or break existing routes, redirects, case studies, forms, or APIs (`api.php` / `/admin/`) during any update.

## Sitemap, llms.txt & Route Discovery Rule (CRITICAL — Zero Missing URLs)
Whenever ANY new public page, blog post, case study, portfolio viewer, or URL is added or updated in this project:
1. **`public/sitemap.xml`:** MUST add the new canonical `https://sociapa.com/...` `<url>` entry immediately (or update `<lastmod>` for edited URLs). Never ship a new page/route without adding it to `sitemap.xml`.
2. **`public/llms.txt` & `src/pages/Sitemap.jsx`:** MUST also add/update the matching entry in `public/llms.txt` (AI discovery) and `src/pages/Sitemap.jsx` (HTML sitemap page).
3. **`scripts/generate-route-html.mjs`:** MUST ensure the route generates pre-rendered HTML during `npm run build` (`vite build && node scripts/generate-route-html.mjs`).

See detailed rule reference in [sitemap_sync.md](file:///.agents/rules/sitemap_sync.md).

