# Rekvell Technologies website

React + Vite + React Router, with Supabase for the admin and enquiries.

## Run it
```
npm install
npm run dev        # local preview
npm run build      # production build in /dist
```

## Turn on the admin and the contact form
1. Create a free project at supabase.com.
2. In its SQL Editor, run the whole of `supabase.sql`. It is safe to run again, and it also sets up table permissions, enquiry size limits and the `site-media` image storage bucket.
3. Authentication > Users: add your admin email and password, then turn off public sign-ups.
4. Copy `.env.example` to `.env` and fill in the project URL and anon key.
5. On your host (Vercel or Netlify), add the same two variables.

Open the admin by double-tapping (or double-clicking) the logo. Single tap still goes Home. Without Supabase the site still works with its built-in content, and the contact form falls back to WhatsApp.

## What the admin edits
Text, Team (with an optional personal-site link such as YusufTech), Projects (including case-study fields: client, problem, solution, tools, verified results), Testimonials, links and enquiries. Images upload to Supabase Storage. If you have old inline images, open Projects and press "Move old inline images to Storage", then Save changes.

Testimonials stay hidden until you add a real one and tick Show on site. Each shown project gets a case-study page at /work/<project-name>.

## Spam protection
The enquiry form has a hidden trap field, a minimum fill time and a small per-browser limit, and the database rejects oversized enquiries.

## SEO
- Set `VITE_SITE_URL` (your live address, e.g. https://yourdomain.com) in `.env` and on your host. `npm run build` then writes the correct `sitemap.xml` and `robots.txt` automatically.
- Every page sets its own title, description, canonical link, Open Graph and Twitter tags. The admin and 404 pages are marked noindex.
- `npm run build` also runs `scripts/prerender.mjs`, which writes a copy of the page for each route with its own title, description and social-preview tags. Set `VITE_SITE_URL` first so the links are absolute.
- Organization and service structured data (JSON-LD) is added from the admin content.
- Optional: set `VITE_GSC_VERIFICATION` (Google Search Console) and `VITE_GA_ID` (Google Analytics).
- After launch, submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

## Before launch
- Confirm the NGOAT and POSAA XRP categories and descriptions in the admin (Projects).
- Add LinkedIn in the admin when the company page exists.
- Fill in the case-study fields for each project, add real testimonials, and add the YusufTech link under Team.
- Have the Privacy Policy and Terms of Service (src/pages/Legal.jsx) reviewed before relying on them.
- Add a Google Analytics or Search Console tag to `index.html` when ready.
- Add Cafenaija, Devshade and StonkBiz NFT in the admin once you have their URLs.

## Credits
Loader: Uiverse.io by uxRakhal (MIT). Menu button: Uiverse.io by Mohsinech (MIT). Icons: react-icons (Font Awesome 6).
