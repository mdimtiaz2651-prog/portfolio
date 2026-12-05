# Md. Imtiaz — Portfolio

A hand-built portfolio for Md. Imtiaz, a full-stack developer working with **Laravel, PHP, Vue and MySQL**. The site is a Vue 3 + Vite single-page application with hand-written CSS, real project screenshots, accessible case-study dialogs and a deliberately restrained white-and-cobalt visual system.

**Live site:** https://mdimtiaz2651-prog.github.io/portfolio/  
**GitHub:** https://github.com/mdimtiaz2651-prog

![Release](https://img.shields.io/github/v/release/mdimtiaz2651-prog/portfolio?label=release&style=flat-square)
![GitHub Pages](https://img.shields.io/badge/live-GitHub%20Pages-2ea44f?style=flat-square)
![Vue 3](https://img.shields.io/badge/Vue-3-42B883?style=flat-square&logo=vue.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)

| Home | DevPulse case study |
| --- | --- |
| ![Portfolio home](docs/preview-home.png) | ![DevPulse case study](docs/preview-devpulse.png) |

| Mobile |
| --- |
| <img src="docs/preview-mobile.png" alt="Portfolio on a 390px viewport" width="260" /> |

## Selected work

| Project | What it is | Stack |
| --- | --- | --- |
| **Lumen Store** | Passwordless ecommerce: catalogue, cart, wishlist, checkout, demo payment and order history. | Laravel 12, Vue 3, MySQL, Sanctum |
| **Fieldnotes** | PhD research tracker with transitive supervisor visibility, OTP auth and a Vue client. | Laravel 12, Vue 3, MySQL, PHPUnit |
| **Vela** | Revenue-intelligence workspace with dashboard, pipeline, billing and automations. | Vue 3, Vite, SVG, CSS |
| **Nexdi Team** | Private workforce operations platform spanning Flutter, PHP and an admin panel. | Flutter, PHP 8, MySQL |
| **DevPulse** | API monitoring, incident response and a public status page sharing one calm state. | Vue 3, Vite, SVG, CSS |

- **Lumen Store source:** https://github.com/mdimtiaz2651-prog/assignment/tree/main
- **Fieldnotes source:** https://github.com/mdimtiaz2651-prog/assignment/tree/phd-tracker
- **DevPulse source:** https://github.com/mdimtiaz2651-prog/portfolio/tree/devpulse
- **Vela source:** https://github.com/mdimtiaz2651-prog/portfolio/tree/vela-saas

## What is in the build

- Five project case studies with problem, approach, stack, metrics and source links.
- A dark/light product visual for each project, built from real screenshots and CSS.
- Hash-based section navigation, scroll reveals, a mobile menu, and a keyboard-accessible dialog.
- SEO metadata, Open Graph/Twitter cards, JSON-LD, a web manifest, sitemap and robots file.
- Reduced-motion support, visible focus styles, skip link and lazy-loaded imagery.
- A static DevPulse demo served at `/devpulse/` inside the portfolio.

## Stack

| Layer | Choice |
| --- | --- |
| UI | Vue 3, Vite |
| Styling | Hand-written CSS, custom properties, no UI framework |
| Type | Instrument Serif, Manrope, IBM Plex Mono |
| Data | Static content module in `src/data/content.js` |
| Hosting | GitHub Pages (`gh-pages` branch) |

## Run locally

```bash
npm install
npm run dev
```

Vite serves the site at `http://localhost:5173`.

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

The production bundle uses the repository subpath when `GITHUB_PAGES=true`:

```bash
GITHUB_PAGES=true npm run build
```

The generated `dist/` is published from the `gh-pages` branch at:

```
https://mdimtiaz2651-prog.github.io/portfolio/
```

## Structure

```text
src/
  App.vue                  page composition and reveal observer
  data/content.js          profile, projects, stack, notes and timeline copy
  style.css                tokens, layout, components and responsive rules
  components/
    SiteHeader.vue         fixed navigation and mobile menu
    HeroSection.vue        opening statement, portrait and hero stats
    WorkSection.vue        selected work and case-study triggers
    ProjectVisual.vue      product mockups built from screenshots and CSS
    StackSection.vue       stack rows and code sample
    NotesSection.vue       expandable field notes
    AboutSection.vue       bio, profile card and timeline
    ContactSection.vue     direct links and mailto enquiry form
    CaseStudyModal.vue     accessible case-study dialog
public/
  imtiaz-portrait.webp     optimised portrait used by the page
  imtiaz-portrait.jpg      social preview image
  work/                    project screenshots
  devpulse/                static DevPulse demo
  favicon.svg
  site.webmanifest
  sitemap.xml
docs/                      README screenshots
```

## Edit content

Most copy lives in `src/data/content.js`:

- `profile` — name, initials, photo, role, location, email, GitHub, LinkedIn and availability.
- `stats` — the three hero figures.
- `projects` — cards, metrics, stack, links, problem and approach.
- `stackGroups` — backend, frontend and quality rows.
- `notes` — expandable field notes.
- `principles`, `timeline` and `codeSample` — About and Stack sections.

Design tokens are at the top of `src/style.css` under `:root`. Project screenshots live in `public/work/`.

## Accessibility and performance

- Skip link, visible focus and semantic landmarks.
- Keyboard-operable menu and dialog; `Escape` closes both.
- `aria-expanded`, `aria-controls`, `aria-modal` and labelled dialogs.
- `prefers-reduced-motion` disables reveal and marquee animation.
- Lazy images and async decoding.
- Checked at 320, 390, 768 and 1440 px with no horizontal scroll.

## License

MIT — see [LICENSE](LICENSE).
