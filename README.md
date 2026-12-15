# Abdul Khaliq: portfolio

The personal portfolio of Abdul Khaliq (AK Dev), web developer. React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

Design: deep navy-black with the AK Dev logo blue, sky blue and cyan gradients, Space Grotesk and JetBrains Mono, and motion that is there to help (it all stops with *reduce motion*).

## What is in it
- Boot-sequence intro (skippable) and a neon curtain page transition when you use the dock.
- Floating dock navigation (top on desktop, bottom on phones) with a spring-animated active pill.
- Animated aurora background, perspective grid, film grain and a cursor glow.
- Hero with scrambling text, a rotating role line, a portrait framed by a slowly turning ring with floating stack chips on wide screens, and a stack marquee.
- Skills as an interactive constellation map (SVG): hover stars, filter by group, plus an accessible text list.
- Project gallery: drag or scroll horizontally, 3D tilt cards and a shared-element modal; work projects as "classified" cards with a glitch hover.
- Experience as a vertical timeline that fills while you scroll, a real contact form and a WhatsApp chat widget (see below).

## Tested
Browser tests (Playwright, Chromium and Firefox) cover the intro, the dock, the skills map, the gallery and its modal, the contact form (valid and invalid input, a refused submit), the hero on 12 phone and tablet sizes, the footer, keyboard focus, reduced motion, console errors and sideways scroll. The security headers were checked in a browser against the rules in `vercel.json`. Safari was not tested.

## Tech
React 18, Vite 7, Tailwind CSS 4 (CSS-first config), Framer Motion 11, lucide-react, simple-icons, self-hosted fonts (Fontsource), no CDN requests. `npm audit` reports 0 vulnerabilities.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

Requires Node 20.19 or newer.

## Edit the content

Everything personal (name, role, links, experience, stack, projects) is in **`src/data/content.js`**. Change it there and the whole site follows. The values in this repository are the real details of the owner; replace them to reuse the template for someone else.

- Project images are **real screenshots** of the owner's live demo sites (`public/img/`).
- Work projects at InboxX.ai are shown by **name and description only** (no links, screenshots, code or client data).
- The repositories of the personal projects are private, so no GitHub button is shown. Set `repo` in `content.js` to show one.
- **Contact form** (name, email, phone with digits only, message and a text captcha) posts to a Google Apps Script that saves each message to a Google Sheet and emails it to the site owner. The Send button stays disabled until every field and the code are valid. **Before deploying**, add this site's host name (for example `my-portfolio.vercel.app`) to the `TABS` list inside the script and deploy a **new version**, otherwise the script answers "Unknown website". On `127.0.0.1` messages go to the "Test" tab.
- A **WhatsApp chat widget** (bottom right) opens a small chat card with a Start chat link to `wa.me`. Edit the number in `content.js`.
- The résumé is `public/Abdul_Khaliq_CV.pdf`. Replace the file to update it.
- SEO: the `<title>`, description, canonical URL, Open Graph tags and JSON-LD are in `index.html`, and `public/sitemap.xml` and `public/robots.txt` use the same address. If the deployed address is not `https://abdulkhaliq-portfolio-ak.vercel.app/`, change it in those three files.

## Deploy

Push to GitHub and import the repository in Vercel (framework preset **Vite**, build `npm run build`, output `dist`). `vercel.json` already sets the security headers (including a Content-Security-Policy that only allows this site and the contact form's Google Apps Script), caching for the assets, and a single-page-app rewrite. Any static host works.

## Windows note

If `vite build` stops with *"An Application Control policy has blocked this file"* (Windows Smart App Control), keep the `overrides` entry in `package.json` that pins `rollup` to `4.67.5`, and stay on Vite 7. Vite 8 uses a native engine (rolldown) that Smart App Control blocked on the machine this was built on. On Vercel (Linux) this does not matter.
