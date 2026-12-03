# Imara Physio: website

A static marketing site for **Imara Physio**, a physiotherapy and sports-rehab clinic in Westlands, Nairobi. It is plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: animated hero, approach, treatments, team, patient story, booking form |
| `treatments.html` | All treatments, with a working category filter, and an A–Z list of conditions |
| `sports-injury-rehab.html` | Treatment detail page with an FAQ accordion |
| `about.html` | Story, timeline, values, team (hover bios), clinic gallery, count-up stats |
| `pricing.html` | Prices in KES, other services, insurance and M-Pesa, billing FAQ |
| `journal.html` | Blog index |
| `acl-return-to-running.html` | Example article |
| `contact.html` | Contact options, booking form, map card, hours |

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Any static host works: GitHub Pages (Settings → Pages → deploy from `main`, root folder), Netlify, Vercel or Cloudflare Pages.

## Structure

```
assets/
  site.css      shared styles and animations
  site.js       hero knee animation, parallax, booking form, filters, FAQ, count-ups
  favicon.svg   logo mark
  img/          photos (Unsplash, free to use)
design/         design source files from the Claude design canvas (for reference only)
```

## Before launch

All of this content is **demo data** and must be replaced with the clinic's real details:

- Prices, the M-Pesa Paybill number, stats, reviews, the testimonial and the insurer list
- Therapist names, bios and photos (they are currently stock photos)
- The address, phone number, email and social links
- The map card is an illustration. Replace it with a Google Maps embed.
- The booking and newsletter forms are front-end only. Connect them to a backend, a form service such as Formspree, or the WhatsApp Business API (see the `TODO` in `assets/site.js`).
- Have a physiotherapist review the journal articles.

Photos come from [Unsplash](https://unsplash.com/license) and are free for commercial use.
