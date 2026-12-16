<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/logo-on-dark.png">
    <img src="public/brand/logo-on-light.png" alt="AK Dev" width="240">
  </picture>
</p>

<h1 align="center">Abdul Khaliq: Developer Portfolio</h1>

<p align="center">
  A dark, interactive portfolio for a full stack developer: React on the front end, ASP.NET Core and AI automation behind the products it shows.
</p>

<p align="center">
  <a href="https://abdulkhaliq-dev.vercel.app/"><strong>abdulkhaliq-dev.vercel.app</strong></a>
</p>

---

## Overview

This is the personal website of **Abdul Khaliq** (AK Dev), a web developer at InboxX.ai based in Faisalabad, Pakistan. It presents his skills, selected projects, experience and education, and lets visitors contact him directly.

It is a single-page React application with a skippable boot intro, a floating dock for navigation, and motion that only supports the content (all of it stops when the visitor asks for reduced motion).

## Features

- **Boot intro and page transitions.** A short, skippable start screen and a curtain transition when moving between sections.
- **Floating dock.** Navigation at the top on desktop and at the bottom on phones, with an animated active state.
- **Hero.** Scrambling name, a rotating role line, a framed portrait with a slowly turning ring, and floating stack chips on wide screens.
- **Skills map.** The tools Abdul uses, laid out as an interactive constellation (SVG) with group filters, plus an accessible text list.
- **Project gallery.** Five personal projects as a horizontal, draggable gallery with a detail view. Work done at InboxX.ai is shown by name and description only.
- **Timeline.** Experience and education as a vertical timeline that fills as you scroll.
- **Contact form.** Name, email, phone (digits only), message and a text captcha, with inline validation. The Send button stays disabled until everything is valid.
- **WhatsApp chat widget.** A small card that opens a WhatsApp conversation.
- **Résumé download** and links to GitHub, LinkedIn, Instagram, Facebook, X and a Linktree page.
- **Responsive and accessible by default.** Layouts from 320 px up, semantic landmarks, visible keyboard focus, labelled controls, and `prefers-reduced-motion` support.

## Tech stack

| Area | Tools |
|---|---|
| Framework | React 18 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 (CSS-first configuration) |
| Motion | Framer Motion 11 |
| Icons | lucide-react, simple-icons |
| Fonts | Space Grotesk and JetBrains Mono, self-hosted with Fontsource (no CDN requests) |
| Contact backend | Google Apps Script (saves to a Google Sheet and sends an email) |
| Hosting | Vercel |

## Project structure

```
.
├── public/                  Static files: favicons, brand logos, project images, résumé, robots.txt, sitemap.xml
├── src/
│   ├── components/          Boot, Dock, Hero, Constellation, Gallery, Log, Contact, ContactForm, Footer, WhatsAppWidget, ...
│   ├── data/content.js      All personal content: profile, experience, education, stack, projects, social links
│   ├── lib/
│   │   ├── constellation.js Layout of the skills map
│   │   └── contact.js       Validation, captcha and the request to the Apps Script
│   ├── App.jsx
│   ├── index.css            Theme tokens and shared styles
│   └── main.jsx
├── index.html               Metadata, Open Graph tags and JSON-LD
├── vercel.json              Security headers, caching and the single-page-app rewrite
└── vite.config.js
```

## Getting started

Requirements: **Node.js 20.19 or newer** and npm.

```bash
git clone https://github.com/AbdulKhaliqdevv/abdulkhaliq-dev.git
cd abdulkhaliq-dev
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Configuration

### Content

Everything personal lives in [`src/data/content.js`](src/data/content.js): name, role, links, experience, education, skills, projects and work. Change it there and the whole site follows.

- Project images are screenshots of Abdul's own demo sites (`public/img/`).
- Work at InboxX.ai appears as a name and a short description only. No links, screenshots, code or client data are published.
- The résumé is `public/Abdul_Khaliq_CV.pdf`. Replace the file to update it.

### Contact form

The form posts JSON to a Google Apps Script web app (`ENDPOINT` in [`src/lib/contact.js`](src/lib/contact.js)). The script writes each message to a Google Sheet tab and emails it to Abdul.

The script only accepts messages from host names listed in its `TABS` object. When this site is deployed on a new address, add that host name (for example `abdulkhaliq-dev.vercel.app`) to `TABS` and publish a **new version** of the script, otherwise it answers "Unknown website".

The captcha and the hidden honeypot field only deter simple bots. They are not server-side protection.

### WhatsApp

The chat widget uses the number in `src/data/content.js`.

### SEO

The title, description, canonical URL, Open Graph and Twitter tags and the JSON-LD (a `Person` entry with true facts only) are in [`index.html`](index.html). `public/sitemap.xml` and `public/robots.txt` use the same address. If the site is served from a different address, change it in those three files.

## Deployment

The site is deployed on **Vercel** from this repository.

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | none |

[`vercel.json`](vercel.json) adds the security headers (Content-Security-Policy, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), long-term caching for built assets and images, and the rewrite that serves `index.html` for the single page. The Content-Security-Policy only allows this site and the Google Apps Script used by the contact form. Any other static host works too, but then the headers need to be set there.

## Windows note

If `vite build` stops with *"An Application Control policy has blocked this file"* (Windows Smart App Control), keep the `overrides` entry in `package.json` that pins `rollup` to `4.67.5` and stay on Vite 7. Vite 8 uses a native engine that Smart App Control blocked on the machine this was developed on. Builds on Vercel (Linux) are not affected.

## Author

**Abdul Khaliq**, web developer at InboxX.ai, BS Data Science student at the University of Agriculture, Faisalabad.

- Email: [abdulkhaliqdevv@gmail.com](mailto:abdulkhaliqdevv@gmail.com)
- LinkedIn: [abdulkhaliq-dev](https://www.linkedin.com/in/abdulkhaliq-dev)
- GitHub: [AbdulKhaliqdevv](https://github.com/AbdulKhaliqdevv)
- Instagram: [@abdulkhaliq.dev](https://www.instagram.com/abdulkhaliq.dev)
- X: [@abdulkhaliq_dev](https://x.com/abdulkhaliq_dev)

## License

Copyright (c) 2026 Abdul Khaliq. All rights reserved.
