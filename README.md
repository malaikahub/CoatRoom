# Coat Room

Coat Room sells **leftover winter coats that are imported from outside Pakistan**, known locally as **landa**.
The coats are sorted, quality checked and labelled New, Like New or Pre-loved, and sold at affordable prices in PKR.

## Pages
- index.html (Home)
- shop.html (Shop)
- product.html (reusable product details, e.g. product.html?id=brown-coat)
- about.html, contact.html, blog.html

## Before going live
- Replace sample products in js/products.js with real inventory and put real photos in assets/
- Set WHATSAPP_NUMBER in js/products.js
- Replace placeholder email, phone, address and social links (search for coatroom.example, 0000000, href="#")
- Optional hero photo: assets/hero.jpg

## Mobile + Web (same site, installable app)
- One codebase: the same files run in a phone browser, a desktop browser, and as an installed app (PWA).
- Put the folder on any HTTPS host (Netlify, Vercel, GitHub Pages). Install and offline mode need https://.
- Android Chrome: menu > Install app. iPhone Safari: Share > Add to Home Screen. Desktop Chrome/Edge: install icon in the address bar.
- After you change any file, change VERSION in sw.js (for example coatroom-v2) so phones pick up the update.
- Images are WebP (about 1.7 MB in total instead of 18 MB).
- Known: product.html uses sample data in js/products.js and its coat images (.svg) do not exist. The shop page does not link to it.
