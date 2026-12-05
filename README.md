# Kavindu Grand Banquet Hall (Next.js)

Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + GSAP + Lenis. Every page is prerendered to static
HTML at build time, so search engines and link previews see the full content. The enquiry form posts to a
server route (`/api/enquiry`) that sends email through Resend.

## Run it
```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```
Deploy to Vercel as-is (framework auto-detected). Set `SITE_URL` before the production build.

## Structure
```
src/app/                 routes (layout, one folder per page, not-found, sitemap, robots, api/enquiry)
src/views/               the page components used by each route
src/components/          header, footer, mobile menu, gallery, form, reviews, FAQ ...
src/data/siteContent.js  ALL business content and sample data: edit here
src/data/seo.js          titles, descriptions, structured data
src/lib/                 metadata helper, site URL
```
Note: the page components live in `src/views`, not `src/pages`, because Next.js reserves `pages/`.

## Replace before launch
Everything marked SAMPLE or "from public listing" in `src/data/siteContent.js`:
contact details, package inclusions (set `confirmed: true` when approved), Google review data and
`googleReviewUrl`, social links.

## Environment variables
`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, `SITE_URL`, optional `ENQUIRY_DRY_RUN=true`.
