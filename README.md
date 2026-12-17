# RDC Cleaners – ALL in ONE (Multi-Page Website)

A complete, responsive 20-page static business website for **RDC Cleaners** (*ALL in ONE*), built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** — ready for direct browser viewing or static hosting deployment on **Hostinger**.

---

## Project Structure

```text
rdccleaners/
│
├── index.html
├── about.html
├── services.html
├── why-choose-us.html
├── gallery.html
├── faq.html
├── contact.html
├── booking.html
│
├── services/
│   ├── sofa-cleaning.html
│   ├── carpet-cleaning.html
│   ├── kitchen-cleaning.html
│   ├── bathroom-cleaning.html
│   ├── floor-cleaning.html
│   ├── home-cleaning.html
│   ├── office-cleaning.html
│   ├── commercial-cleaning.html
│   ├── window-cleaning.html
│   ├── mattress-cleaning.html
│   ├── move-in-move-out-cleaning.html
│   └── property-cleaning.html
│
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── logo.png
│   ├── favicon.png
│   └── ... (hero, about, service, and gallery photography)
└── README.md
```

---

## Brand Palette

- **Navy Blue:** `#062B62`
- **Royal Blue:** `#0878D1`
- **Emerald Green:** `#39B900`
- **White:** `#FFFFFF`
- **Light Background:** `#F5F8FC`

---

## Multi-Page Features

- **Consistent Header & Footer Across All 20 Pages:** Sticky navigation bar with `Home`, `About Us`, `Services`, `Why Choose Us`, `Gallery`, `FAQ`, `Contact Us`, highlighted `BOOK NOW` button, mobile hamburger drawer, floating WhatsApp button, and back-to-top button.
- **12 Dedicated Service Detail Pages (`services/*.html`):** Service-specific hero image, scope checklist, key benefits, service-specific FAQ accordion, related services, and direct `Book This Service` links that preselect the service on `booking.html`.
- **Interactive Gallery (`gallery.html`):** Category filtering (`All Photos`, `Home Cleaning`, `Sofa & Upholstery`, `Kitchen`, `Bathroom`, `Office & Commercial`, `Floor & Glass`) and lightbox modal with keyboard and button navigation.
- **Interactive FAQ (`faq.html`):** Vanilla JavaScript accordion covering services, booking enquiries, deep cleaning, and quotations.
- **Contact (`contact.html`) & Booking Enquiry (`booking.html`):** Client-side form validation, automatic `?service=...` query-parameter preselection, and configurable WhatsApp message generation. The Booking Enquiry page clearly notes that submissions prepare a WhatsApp enquiry pending team confirmation rather than an automated appointment confirmation.

---

## Customizing Placeholders Before Going Live

1. **Phone, WhatsApp, Email & Address:**
   Open `js/script.js` and edit `RDC_CONFIG`:
   ```js
   const RDC_CONFIG = {
     businessName: "RDC Cleaners",
     phoneDisplay: "+91 7357200433",
     phoneHref: "+917357200433",
     whatsappNumber: "917357200433",
     whatsappDisplay: "+91 7357200433",
     email: "rudradeepcleaners@gmail.com",
     address: "Surbhi Hospital, Morna, Sector 35, Noida, Uttar Pradesh 201307",
     plusCode: "H9H6+PG8, Noida, Uttar Pradesh",
     mapsUrl: "https://www.google.com/maps/search/?api=1&query=H9H6%2BPG8%2C+Noida%2C+Uttar+Pradesh"
   };
   ```
2. **Google Maps Embed:** Configured in `contact.html` using Plus Code `H9H6+PG8, Noida, Uttar Pradesh` and `RDC_CONFIG.mapsUrl`.
3. **Testimonials & Social Links:** Replace the placeholder reviews in `index.html` and social URLs in the shared `<footer>` across pages when live links are ready.

---

## Deploying to Hostinger

1. Compress or upload the contents of `rdccleaners/` (`index.html`, all `.html` files, `services/`, `css/`, `js/`, `images/`).
2. In **Hostinger hPanel** → **File Manager**, upload directly inside `public_html/`.
3. All links use clean relative paths (`css/style.css`, `../css/style.css`, etc.), so the site works out of the box at your root domain or inside a subfolder.
