# Vela — revenue intelligence, without the noise

Vela is a complete, opinionated SaaS workspace UI for a modern revenue team. It combines billing, product usage and CRM context into one calm command center: accounts, pipeline, automations, invoices, plan mix and the numbers that answer "where is growth actually coming from?"

Built with **Vue 3 + Vite**, no UI framework, no chart library — just a small design system, custom SVG charts and a lot of care for the details.

![Vela landing page](docs/landing.png)

## Screenshots

| Dashboard | Customers |
| --- | --- |
| ![Dashboard](docs/dashboard.png) | ![Customers](docs/customers.png) |

| Mobile landing | Mobile dashboard |
| --- | --- |
| ![Mobile landing](docs/mobile-landing.png) | ![Mobile dashboard](docs/mobile-app.png) |

## What is inside

- **Marketing site** — editorial landing page with product mock, feature grid, method section, metric band, quote, pricing and a final CTA.
- **Demo login** — email/password-shaped UI, one-click demo account and a `/demo` shortcut for instant access.
- **Overview** — MRR, active accounts, NRR, churn, revenue pulse chart, plan-mix donut, top accounts, pipeline health, recent activity and tasks.
- **Customers** — searchable/filterable table, health scores, detail drawer, account notes, action shortcuts and an add-customer modal with validation.
- **Pipeline** — four draggable stages, weighted forecast and per-stage totals. Drag a deal to update its stage.
- **Automations** — workflow cards, run stats, active/paused toggles, "run now" feedback, suggested play and guardrails.
- **Billing** — current plan, usage meters, invoice history, plan comparison and monthly/yearly toggle.
- **Settings** — profile, team, notifications and security sections with local persistence and toast confirmations.
- **Command palette** — `⌘ K` / `Ctrl K` search across customers, deals, pages and actions.
- **Responsive layout** — off-canvas navigation, single-column dashboards and touch-friendly controls down to 390px.

## Stack

| Layer | Choice |
| --- | --- |
| UI | Vue 3 (`<script setup>` + Composition API) |
| Build | Vite 6 |
| Routing | Small hash-free history router with route guards |
| State | Reactive store + `localStorage` persistence |
| Styling | Hand-written CSS, design tokens, no component library |
| Charts | Hand-built SVG (`AreaChart`, `Sparkline`, CSS donut) |
| Icons | Inline SVG sprite component |
| Deploy | Netlify config included (`netlify.toml`) |

## Run locally

```bash
git clone <repo-url>
cd vela-saas
npm install
npm run dev
```

Open the printed URL (Vite defaults to `http://localhost:5173`).

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Demo access

- Login page: `/login`
- Instant demo: `/demo` (creates a local demo session and redirects to `/app`)
- Demo email: `demo@vela.app`
- Any valid-looking email and any password also enter the local demo; there is no backend auth in this frontend-only showcase.

All edits (customers, deals, tasks, notes, profile changes) persist in `localStorage`. Use the sidebar sign-out icon to reset the session. To return to the original seed data, clear the `vela.state.v1` key from browser storage.

## Deploy to Netlify

1. Push this folder to a GitHub repository.
2. In Netlify choose **Add new site → Import an existing project** and select the repo.
3. Build command: `npm run build`; publish directory: `dist`.
4. `netlify.toml` already adds the SPA redirect so `/app/customers` works on refresh.

Any static host works — GitHub Pages, Cloudflare Pages, Vercel, S3. The app has no runtime environment variables.

## Project structure

```text
src/
├── App.vue                    # top-level route switch + demo shortcut
├── main.js                    # app bootstrap
├── router.js                  # tiny history router + route guard
├── store.js                   # reactive demo store, persistence, stats
├── data/seed.js               # deterministic demo data
├── style.css                  # design tokens, layout, components, responsive
├── components/
│   ├── AppShell.vue           # sidebar, topbar, mobile drawer
│   ├── AppModal.vue           # accessible modal shell
│   ├── AreaChart.vue          # SVG revenue chart
│   ├── Sparkline.vue          # KPI sparkline
│   ├── BrandMark.vue
│   ├── CommandPalette.vue
│   ├── CustomerDrawer.vue
│   ├── Icon.vue
│   └── ToastStack.vue
└── views/
    ├── LandingView.vue
    ├── LoginView.vue
    ├── DashboardView.vue
    ├── CustomersView.vue
    ├── PipelineView.vue
    ├── AutomationsView.vue
    ├── BillingView.vue
    ├── SettingsView.vue
    └── NotFoundView.vue
```

## Design notes

The visual language is deliberately restrained: near-black surfaces, one lime accent, a serif display face for editorial moments and a mono face for product metadata. Small details do the heavy lifting — grid textures, quiet borders, hand-drawn-ish charts, status chips, hover states and a command palette that feels native to the product.

The app is a frontend showcase. Payments, email, real authentication, automation execution and billing-provider sync are intentionally mocked. There is no secret, API key or backend dependency in the repository.

## License

MIT — use it, remix it, ship it.
