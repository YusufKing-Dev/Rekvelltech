# Rekvell Technologies: SEO implementation notes

Preferred domain: https://www.rekvelltechnologies.com.ng (canonical, sitemap, Open Graph and schema all use it).

## What was done
- Every public page is now prerendered to real HTML (content, title, description, canonical, Open Graph, Twitter, JSON-LD). The React app hydrates on top, so design, animations, routes, Supabase and the admin are unchanged.
- One source of truth for page metadata, breadcrumbs, schema and sitemap: `src/seo.js` (used by the browser and the build scripts).
- Seven dedicated service pages added under `/services/<slug>`, written only from what the site already says Rekvell does. No prices, timelines, results, ratings or reviews are stated.
- Single JSON-LD `@graph` per page: ProfessionalService (Ilorin, Kwara State, NG; no street address, hours, ratings or registration numbers), WebSite, WebPage types, BreadcrumbList, Service + FAQPage on service pages, BlogPosting on articles.
- Case studies with no problem/solution/results text are `noindex, follow` and excluded from the sitemap until real content is added in the admin.
- `/admin` is `noindex, nofollow` (meta + X-Robots-Tag header + robots.txt). Unknown URLs return a real 404 (`404.html`), marked noindex.
- `vercel.json`: apex to www permanent redirect (host-conditional, no loop), clean URLs, no trailing slash, rewrites only for `/admin`, `/work/:slug`, `/blog/:slug` (new content published after a deploy), cache headers.
- Performance: fonts load without blocking render, Admin and Supabase load on demand, smaller logo and founder images, explicit image dimensions.

## Titles, descriptions and primary keywords
| Page | Title | Primary keyword |
|---|---|---|
| / | Rekvell Technologies \| Website Design, SEO & Digital Marketing in Nigeria | website design and development company in Nigeria |
| /services | Web Design, SEO & Ads Services in Nigeria | web design services Nigeria |
| /services/business-website-design | Business Website Design in Nigeria | business website design |
| /services/ecommerce-website-development | E-commerce Website Development in Nigeria | e-commerce website development in Nigeria |
| /services/landing-page-development | Landing Page Development in Nigeria | landing page development |
| /services/portfolio-website-development | Portfolio Website Development in Nigeria | portfolio website development |
| /services/seo-services | SEO Services in Nigeria | SEO services in Nigeria |
| /services/digital-marketing-and-advertising | Digital Marketing & Paid Ads in Nigeria | paid advertising in Nigeria |
| /services/custom-web-applications | Custom Web Applications in Nigeria | custom web application development |
| /products | School Management, E-commerce & POS Systems | school management system Nigeria |
| /solutions | Digital Solutions for Nigerian Businesses | digital solutions for businesses |
| /work | Our Work: Websites and Web Projects | website portfolio |
| /about | About Rekvell Technologies \| Web Design Company in Ilorin | web design company in Ilorin |
| /contact | Contact Rekvell Technologies \| Website Designers in Ilorin | website designers in Ilorin |
| /faq | FAQ: Website Design, SEO & Advertising | website development FAQ |
| /blog | Website & SEO Blog for Nigerian Businesses | website tips Nigeria |

Descriptions are unique per page and 129 to 160 characters; the exact text is in `src/seo.js` and `src/services.js`.

## Needs your attention
1. Case studies (NGOAT, POSAA XRP, Solid Bright Academy, God Our Saviour Academy) have no problem/solution text, so they stay noindex. Fill them in under Admin > Projects with only true details.
2. Add a real LinkedIn link, Google Business Profile and verified reviews when they exist; none were invented.
3. Blog ideas (do not publish unsupported statistics): why Nigerian businesses need websites, how to choose a developer, e-commerce for Nigerian businesses, SEO basics, how websites bring customers, website design costs in Nigeria (no invented prices).
4. Submit `/sitemap.xml` in Google Search Console and request indexing for the home page and service pages.
5. Run Google's Rich Results Test and PageSpeed Insights on the live URL. These were not run.

## Vercel
- Set `VITE_SITE_URL=https://www.rekvelltechnologies.com.ng` (already in `.env`).
- Keep `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as they are.
- In Vercel > Domains, make `www.rekvelltechnologies.com.ng` the primary domain; the apex redirects to it. Do not also add a redirect in the dashboard (it would loop).
