# Aheza Tours & Travel — Website

**"Memories That Stay"**

---

## Project Structure

```
aheza/
├── index.html              ← Main website (open this in browser)
├── README.md               ← This file
├── HOW_TO_CONNECT_EMAIL.md ← EmailJS setup guide
├── GOOGLE_SHEETS_REVIEWS_SETUP.md   ← Live reviews setup guide
├── GOOGLE_SHEETS_REVIEWS_SETUP.gs   ← Script to paste into Google Apps Script
├── assets/
    ├── css/
    │   └── style.css       ← All styles
    ├── js/
    │   ├── countries.js
    │   ├── form-logic.js   ← Shared form validation and selection logic
    │   └── main.js         ← Website interactions (blogs, gallery, forms, nav)
    ├── images/
    │   ├── logo.png        ← ⚠ Add your logo image
    │   ├── gorilla.jpg     ← ⚠ Add your images
    │   ├── akagera.jpg
    │   ├── kivu_boat.jpg
    │   ├── kigali1.jpg
    │   ├── kigali2.jpg
    │   ├── kigali3.jpg
    │   ├── kigali4.jpg
    │   ├── kivu2.jpg
    │   ├── nyungwe.jpg
    │   └── landscape.jpg
    └── hero.mp4            ← ⚠ Add your hero video
└── tests/
    └── forms.test.cjs      ← Form validation and selection tests

```

> **Note:** The `assets/images/` folder and `assets/hero.mp4` contain placeholder files.
> Replace them with your actual images and video before publishing.

---

## Features
- Hero video (autoplay, muted, looping)
- Scroll-reveal animations
- **About Us modal** — tells visitors about Aheza Tours & Travel (linked in nav + footer)
- Experience blog modals (Gorilla, Akagera, Lake Kivu, Kigali, Nyungwe)
- **Live guest reviews** — submitted by real visitors, saved permanently via Google Sheets, shown to every visitor automatically
- Contact enquiry form with travel type selector
- Auto-scrolling gallery strip with lightbox
- Travel tips section
- Plan Your Trip modal
- WhatsApp direct chat button
- Mobile responsive (hamburger menu)
- Toast notifications on all form actions

---

## How to Connect Email (EmailJS)

See `HOW_TO_CONNECT_EMAIL.md` for full step-by-step instructions.

In `assets/js/main.js`, replace:
- `'YOUR_SERVICE_ID'` with your EmailJS Service ID
- `'YOUR_TEMPLATE_ID'` with your EmailJS Template ID

In `index.html`, replace:
- `'YOUR_PUBLIC_KEY'` in the emailjs.init() call with your EmailJS Public Key

---

## How to Connect Live Reviews (Google Sheets)

See `GOOGLE_SHEETS_REVIEWS_SETUP.md` for full step-by-step instructions.

Without this setup, the Reviews section will show a "not yet connected" message.
Once connected, any review a visitor submits is saved permanently to your Google
Sheet and automatically shown to every visitor of the site — no manual work needed.

In `assets/js/main.js`, replace:
- `'PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'` with your deployed Apps Script Web App URL

---

## Running Tests

Requires Node.js 18 or newer. Run the form logic tests with:

```sh
node --test tests/forms.test.cjs
```

The tests cover experience selection, invalid inputs, email/date validation,
people-count/review-rating boundaries, spreadsheet header casing,
honeypot/rate-limit checks, and EmailJS error messages. They use Node's built-in
test runner and need no additional packages.

---

## How to View Locally

1. Unzip the folder
2. Add your images to `assets/images/` and your video as `assets/hero.mp4`
3. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari)

---

## How to Publish Online

### Option A — Netlify (Recommended, Free)
1. Go to https://netlify.com and sign up free
2. Drag and drop the entire `aheza` folder onto the Netlify dashboard
3. Your site is live instantly with a free URL

### Option B — GitHub Pages (Free)
1. Create a GitHub account at https://github.com
2. Create a new repository named `aheza-tours`
3. Upload all files maintaining the folder structure
4. Go to Settings > Pages > Deploy from main branch

### Option C — cPanel / Traditional Web Host
1. Log in to your hosting cPanel
2. Open File Manager → navigate to `public_html`
3. Upload all files from the `aheza` folder

---

## Contact Details
- **Phone:** +250 792 252 491
- **Email:** ahezatours.travel@gmail.com
- **Instagram:** @aheza.rw
- **WhatsApp:** https://wa.me/250792252491
- **Location:** Kigali, Rwanda

---

Built for **Aheza Tours & Travel**, Kigali, Rwanda — 2026
