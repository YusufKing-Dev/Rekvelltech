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
2. In its SQL Editor, run `supabase.sql`.
3. Authentication > Users: add your admin email and password, then turn off public sign-ups.
4. Copy `.env.example` to `.env` and fill in the project URL and anon key.
5. On your host (Vercel or Netlify), add the same two variables.

Open the admin by double-tapping (or double-clicking) the logo. Single tap still goes Home. Without Supabase the site still works with its built-in content, and the contact form falls back to WhatsApp.

## SEO
- Set `VITE_SITE_URL` (your live address, e.g. https://yourdomain.com) in `.env` and on your host. `npm run build` then writes the correct `sitemap.xml` and `robots.txt` automatically.
- Every page sets its own title, description, canonical link, Open Graph and Twitter tags. The admin and 404 pages are marked noindex.
- Organization and service structured data (JSON-LD) is added from the admin content.
- Optional: set `VITE_GSC_VERIFICATION` (Google Search Console) and `VITE_GA_ID` (Google Analytics).
- After launch, submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

## Before launch
- Confirm the NGOAT and POSAA XRP categories and descriptions in the admin (Projects).
- Add LinkedIn in the admin when the company page exists.
- Add a Google Analytics or Search Console tag to `index.html` when ready.
- Add Cafenaija, Devshade and StonkBiz NFT in the admin once you have their URLs.

## Credits
Loader: Uiverse.io by uxRakhal (MIT). Menu button: Uiverse.io by Mohsinech (MIT). Icons: react-icons (Font Awesome 6).
