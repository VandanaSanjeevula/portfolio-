# Vandana Sanjeevula — Clinical Dietitian Portfolio

Personal portfolio website for **Vandana Sanjeevula** (Clinical Dietitian, Hyderabad), showcasing hospital internships at **CARE Hospitals, Banjara Hills** and **Ankura Hospital for Women & Children**, five de-identified clinical nutrition case studies, postgraduate research on *Trianthema decandra* (IMPNPR-2026 Best Presentation Award), verified internship certificates, and a printable CV (`resume.html`).

## Structure

- `index.html` — Main single-page portfolio site with Open Graph metadata & clinical case modals
- `styles.css` — Clinical botanical editorial design system
- `app.js` — Specialty filter, interactive nutrition-plan modal, certificate lightbox, email copy & inquiry composer
- `resume.html` — Printable A4 CV view (`Print / Save as PDF`, clean URL `/resume` on Vercel)
- `vercel.json` — Vercel static hosting configuration (`cleanUrls`, caching, inline PDF headers, security headers)
- `favicon.svg` & `robots.txt` — Brand favicon and search crawler instructions
- `assets/` — Portrait photo, conference award & participation certificates, and internship certificate previews/PDFs

## Deploying on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `VandanaSanjeevula/portfolio-`.
2. Use the default static settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./`
   - **Build Command:** *(leave empty)*
   - **Output Directory:** `.`
3. Click **Deploy** — Vercel applies `vercel.json` automatically for `/resume` clean URLs, CDN asset caching, and inline certificate PDF previews.
