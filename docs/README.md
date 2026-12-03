# KhaoPio Mast Raho — website (demo)

A demo restaurant website made with the [YouStable AI Website Builder Prompt](https://github.com/youstable/cmd2website). KhaoPio Mast Raho is a **fictional** business. The Part A input used is in [`examples/sample-input-restaurant.md`](../examples/sample-input-restaurant.md).

**Live demo:** https://youstable.github.io/cmd2website/

> GitHub Pages only serves static files, so on the demo the enquiry form doesn't send. It shows an honest notice instead. On PHP hosting, `contact.php` sends the enquiry by email.

## Design brief
- **Palette:** warm paper `#F7F3EC` (background), card `#FDFBF7`, surface step `#EFE8DC`, ink `#1F1B16` (text), secondary `#5A5046`, muted `#776D61`, one accent sindoor `#A8321C` for actions only. Green/brown only for the veg/non-veg marks.
- **Fonts:** Tiro Devanagari Hindi (regular weight) for headings and Hindi words; Mukta 400/500/600 for body text.
- **Layout motif:** the printed menu card (dotted price leaders, veg/non-veg marks) is the signature; hairline rows, quiet surfaces, one accent.
- **Image style:** real photos of the restaurant's own food and rooms, in plain arch or rectangle frames.
- **Tone:** warm, proud, unhurried.

## Pages
| File | Purpose |
|---|---|
| `index.html` | Hero + WhatsApp reservation, 3 differentiators, menu highlights, services teaser |
| `about.html` | What the restaurant is, how the kitchen works, who it's for |
| `services.html` | Dine-in, takeaway, party bookings, catering — each with a pre-filled WhatsApp and form enquiry |
| `menu.html` | 20 dishes in 6 sections, veg/non-veg marks, filters, FAQ |
| `contact.html` | Enquiry form, WhatsApp, phone, email, map link, hours |
| `privacy.html`, `404.html`, `thank-you.html` | Utility pages |

## Edit checklist
| Placeholder | Where |
|---|---|
| `[[EDIT: WhatsApp number]]` | `js/main.js` → `WA_NUMBER` (digits with country code, e.g. `919876543210`). Until it's set, WhatsApp buttons open WhatsApp with the message ready and the visitor picks the chat. |
| `[[EDIT: phone]]` and `tel:[[EDIT-phone]]` | Header CTA band (home), contact page, footer of every page |
| `[[EDIT: email]]` and `mailto:[[EDIT-email]]` | Contact page, footer of every page, privacy page |
| `[[EDIT: restaurant address, Lucknow]]` | Contact page, footer of every page |
| `[[EDIT: area, Lucknow]]` | Home hero |
| `[[EDIT: confirm whether prices include GST]]` | Menu page |
| `[[EDIT: your domain]]` | `<link rel="canonical">` and Open Graph URLs on every page, home JSON-LD `hasMenu`, `sitemap.xml`, `robots.txt` |
| `[[EDIT: date]]`, `[[EDIT: registered business name and address, Lucknow]]`, `[[EDIT: e.g. 12 months]]`, `[[EDIT: email provider]]`, `[[EDIT: number]]` | `privacy.html` |
| Demo ribbon (`<p class="demo-ribbon">`) | Delete from every page before going live |

### Image slots
Save these in `images/`, then replace each `<figure class="slot …">` with an `<img src="…" width="…" height="…" alt="…" loading="lazy">` (no `loading="lazy"` on the hero).

| File | Size | Shows |
|---|---|---|
| `hero-1200x1500.jpg` | 1200×1500 | Kebabs on the charcoal grill, smoke rising |
| `dining-room-1200x900.jpg` | 1200×900 | The dining room with family tables |
| `kitchen-1200x1500.jpg` | 1200×1500 | The kitchen team at the charcoal grill |
| `dine-in-800x1000.jpg` | 800×1000 | Family tables in the dining room |
| `takeaway-800x1000.jpg` | 800×1000 | Packed takeaway order at the counter |
| `party-800x1000.jpg` | 800×1000 | A long table set for a birthday group |
| `catering-800x1000.jpg` | 800×1000 | Biryani handis being served at a home function |
| `map-or-storefront-800x600.jpg` | 800×600 | Restaurant entrance / storefront |
| `og-1200x630.jpg` | 1200×630 | Social-share image (logo + a hero dish) |

Only use your own photos of your own food and premises. Export as WebP or JPEG under ~200 KB each.

## Customising
- **Colours and fonts:** CSS variables at the top of `css/style.css`.
- **Text and menu:** edit the HTML files directly. Menu dishes are in `menu.html` (one `<div class="dish">` per dish).

## Form setup
1. Create a mailbox for the website in DirectAdmin (e.g. `website@yourdomain.com`).
2. Copy `config.example.php` to `config.php` **one level above `public_html`** (e.g. `/home/USER/domains/yourdomain.com/config.php`). Fill in the SMTP host, port, username, password and recipient email.
3. Optional but recommended: add PHPMailer in `public_html/vendor/` (`composer require phpmailer/phpmailer`, or copy its `src/` folder to `vendor/PHPMailer/src/`). Without it, the form falls back to PHP `mail()`.
4. Send a test enquiry. You should land on `thank-you.html` and get the email.

Spam protection: honeypot field, a 3-second minimum time-to-submit, and max 5 submissions per IP per hour (stored in `form-ratelimit/` above `public_html`).

## Deploying on YouStable
1. Upload everything in this folder **except** `README.md` and `config.example.php` to `public_html/` (File Manager or FTP).
2. Put `config.php` one level above `public_html`.
3. Point your domain to the hosting and enable free SSL. `.htaccess` then forces HTTPS.
4. Test the form, the WhatsApp buttons and a broken URL (should show `404.html`).

## Shared blocks
The header (`<header class="site-header">`), demo ribbon and footer (`<footer class="site-footer">`) are written identically on all 8 HTML pages. Update every page when you change them.

## Limitations
- No online payment, live table-availability calendar or delivery-app integration. These need an external service (e.g. a booking platform or payment gateway).
- Fonts load from Google Fonts.

## What was tested
Tested in headless Chromium at 360, 390, 768, 1024 and 1440 px: no horizontal scroll, one `<h1>` per page, no script errors. Also tested: the menu filters and their result count, opening and closing the mobile menu (including Escape), pre-filled WhatsApp links, enquiry type pre-fill from `?type=`, and front-end validation.

`contact.php` passed a PHP syntax check (`php -l`). Sending real email over SMTP was **not** tested because no mail server was available. Screen readers were not tested.

---
Built with the YouStable AI Website Builder Prompt v2.0 · [Powered by YouStable AI](https://www.youstable.com/youdesign)
