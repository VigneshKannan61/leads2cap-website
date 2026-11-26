# Leads2Cap Marketing Website

Official static marketing website for **Leads2Cap**, a founder-managed CRM and AI-powered lead management platform.

## 1. Project Overview

Leads2Cap helps businesses handle inbound inquiries, organize leads and customer contacts, recover missed calls, and streamline appointment workflows through a founder-managed platform and client dashboard.

## 2. Six-Page Website Structure

- `index.html` — Home (Hero with illustrative dashboard preview, Platform Overview, Key Capabilities, How It Works, Final CTA)
- `features.html` — Features (CRM, AI Receptionist, Missed-Call Recovery, Follow-Ups & Scheduling)
- `how-it-works.html` — How It Works (Discovery, Configuration, Client Dashboard Access, Ongoing Support)
- `pricing.html` — Pricing ($500 one-time setup + $759/month managed service, FAQ)
- `about.html` — About (Managed-platform philosophy)
- `contact.html` — Contact / Book a Demo

## 3. Technology Stack

- **Markup**: Semantic HTML5
- **Styling**: Modern CSS3 (Cascade Layers, Custom Properties, `clamp()`, Grid/Flexbox)
- **Scripting**: Vanilla JavaScript (`defer`)
- **Assets**: Original SVG logo (`assets/logo/Leads2Cap-logo.svg`) and favicon (`assets/logo/favicon.svg`)
- **Hosting**: Cloudflare Pages (static deployment from repository root)

## 4. Local Preview Instructions

Run a local static server from the repository root:

```sh
python -m http.server 4173
```

Then open `http://localhost:4173/index.html` in your browser.

## 5. Production Configuration Placeholders

Before launching, replace the following placeholders in `js/main.js`:

- `BOOKING_URL`: Currently `'#BOOKING_URL_PLACEHOLDER'`. Replace with your live scheduling/booking URL.
- `CONTACT_EMAIL`: Currently `'#CONTACT_EMAIL_PLACEHOLDER'`. Replace with your business contact email address.

While unconfigured, `js/main.js` marks `[data-booking-cta]` and `[data-contact-email]` links with `aria-disabled="true"` and prevents navigation so visitors do not hit broken links.

## 6. GitHub Setup Instructions

If this folder is not yet initialized as a Git repository:

```sh
git init
git add .
git commit -m "Initial Leads2Cap static website"
git branch -M main
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main
```

## 7. Cloudflare Pages Deployment Instructions

1. Push the project to your GitHub repository.
2. Open the **Cloudflare Dashboard** and navigate to **Workers & Pages**.
3. Create a new **Pages** project and connect your GitHub repository.
4. Select your production branch (e.g., `main`).
5. Configure the static build settings:
   - **Framework preset**: `None`
   - **Build command**: *(leave empty)*
   - **Build output directory**: `/` *(repository root)*
6. Save and deploy once production configuration placeholders are updated.
7. Cloudflare will provide a generated `*.pages.dev` URL.

## 8. Post-Deployment Verification Checklist

- Open all six pages (`index.html`, `features.html`, `how-it-works.html`, `pricing.html`, `about.html`, `contact.html`) on the deployed URL.
- Verify the logo and `favicon.svg` load cleanly.
- Test mobile navigation (menu toggle, `Escape` key, link click, outside click).
- Test `Book a Demo` and `Contact` links after replacing placeholders.
- Check mobile (`320px`, `390px`), tablet (`768px`), and desktop (`1440px`) layouts.

## 9. Future Custom-Domain Configuration

Once you have a custom domain:

1. Connect it in **Cloudflare Pages → Custom domains**.
2. Add a `sitemap.xml` at the repository root using your real production domain, and reference it in `robots.txt`.

## 10. Known Limitations & Launch Blockers

- `BOOKING_URL` and `CONTACT_EMAIL` in `js/main.js` are still unconfigured placeholders.
- Live browser viewport testing was blocked in this environment because Chrome remote debugging (`DevToolsActivePort`) was not enabled.
