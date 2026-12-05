# DevPulse

**API monitoring, incident response and a public status page in one calm operations console.**

[Live demo](https://work-1-tuabtlloamufwkjc.prod-runtime.all-hands.dev/devpulse/index.html) · [Portfolio case study](https://github.com/mdimtiaz2651-prog/portfolio)

DevPulse is a front-end product demo built with Vue 3 and Vite. It gives an engineering team a single place to watch endpoint health, run an incident timeline and publish the status page customers actually read — without a dashboard full of noise.

![DevPulse overview](docs/overview.png)

> This is a self-contained front-end demonstration. Checks are simulated, data lives in memory and refreshing resets the workspace. No requests are sent to the example endpoints.

---

## What is inside

- **Operations overview** — uptime, p95 latency, request volume, error rate, a range-switchable latency chart and a live activity feed.
- **Monitors** — eight HTTP/TCP checks grouped by platform, commerce, web and infrastructure. Filter, search, pause or add a monitor.
- **Incidents** — severity, status, affected components, a full update timeline and a postmortem queue.
- **Public status page** — grouped component health, 90-day uptime bars, an active incident banner and email subscription.
- **Settings** — check interval, alert channels, maintenance mode, API key preview and plan card.
- **Responsive shell** — a desktop console and a mobile drawer, built without a UI library.

| Monitors | Incidents |
| --- | --- |
| ![Monitors](docs/monitors.png) | ![Incidents](docs/incidents.png) |

| Public status page | Settings |
| --- | --- |
| ![Status page](docs/status.png) | ![Settings](docs/settings.png) |

<p align="center">
  <img src="docs/mobile.png" width="390" alt="DevPulse on a 390px viewport" />
</p>

---

## Demo flow

1. Open **Overview** and switch the latency chart between 24h, 7d and 30d.
2. Go to **Monitors**, search for `checkout`, then pause and resume a monitor.
3. Add a monitor from the top-right button; it appears immediately in the table and status page.
4. Open **Incidents**, click the open checkout incident, post an update and mark it resolved.
5. Declare a new incident from any page header; the overall banner and status page follow the state.
6. Open **Status page**, copy the public link and subscribe an email address.
7. In **Settings**, change the check interval and save; a toast confirms the change.

---

## Screens

| Route | Screen |
| --- | --- |
| `/` or `#overview` | Operations overview |
| `#monitors` | Monitor list and filters |
| `#incidents` | Incident log, detail and follow-ups |
| `#status` | Public status page preview |
| `#settings` | Workspace settings |

The demo uses hash routes so it can be served from any static host, including a GitHub branch or a subfolder.

---

## Run it locally

```bash
npm install
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`.

Production build:

```bash
npm run build
npm run preview
```

The build is static and has no server-side requirements.

---

## Stack

| Layer | Choice |
| --- | --- |
| UI | Vue 3 (`<script setup>`) |
| Build | Vite 6 |
| Styling | Hand-written CSS with design tokens |
| Charts | Inline SVG, no chart dependency |
| State | A small reactive store in `src/data/store.js` |
| Fonts | Space Grotesk + IBM Plex Mono |

---

## How it is put together

```text
src/
  App.vue                 hash router, live-check simulation, shell
  data/store.js           monitors, incidents, settings, derived state, actions
  components/
    AppShell.vue          sidebar, top bar, mobile drawer
    AppModal.vue          accessible dialog shell
    LineChart.vue         responsive SVG chart with hover tooltip
    Sparkline.vue         compact trend line
    StatusPill.vue        status and severity vocabulary
    IncidentFormModal.vue incident creation form
    IncidentDetailModal.vue timeline, updates and resolve action
    MonitorFormModal.vue  monitor creation form
    AppToast.vue          single toast surface
  views/
    OverviewView.vue
    MonitorsView.vue
    IncidentsView.vue
    StatusPageView.vue
    SettingsView.vue
  style.css               tokens, layout, components, responsive rules
```

### Design decisions

- **One store, no duplicated rules.** Derived values such as `overall`, `statusCounts` and `groupedMonitors` are computed once and reused by every view. Creating an incident updates the affected monitor and the status page from the same action.
- **Charts without a chart library.** `LineChart.vue` builds a path from a numeric series, draws the area, grid and axes and exposes a hover tooltip. It keeps the bundle small and makes the visual language consistent with the rest of the UI.
- **Simulation is explicit.** The top bar says “Live checks” and the overview updates last-check times and latency every seven seconds. Nothing pretends to hit a real endpoint.
- **Status page as a first-class screen.** It is not a separate app. The same monitors and incidents feed both the internal console and the public preview.
- **Mobile is a layout, not an afterthought.** The sidebar becomes a drawer, tables become cards and the 90-day bars keep their reading order.

---

## What I would add next

- A real API and persistence layer.
- Authentication, workspaces and role-based access.
- Scheduled checks with server-side regions and alert delivery.
- Incident subscriber emails and webhook delivery.
- A proper test suite around the store actions and status computations.

---

## License

MIT.
