export const profile = {
  name: 'Md. Imtiaz',
  initials: 'MI',
  photo: '/imtiaz-portrait.webp',
  role: 'Full-stack developer',
  location: 'Dhaka, Bangladesh',
  email: 'developerimtiaz75@gmail.com',
  github: 'https://github.com/mdimtiaz2651-prog',
  linkedin: 'https://www.linkedin.com/in/mdimtiaz',
  availability: 'Available for select work',
  intro:
    'I build Laravel APIs and Vue interfaces with a bias for clean architecture, honest status codes, and tests that prove the thing actually works.',
  shortBio:
    'Full-stack developer focused on PHP, Laravel and Vue. I like the part of the job most people skip: authorization boundaries, query scopes, response contracts, and the quiet details that keep a product from falling over.',
}

export const stats = [
  { value: '05', label: 'shipped products' },
  { value: '58', label: 'tests passing' },
  { value: '100%', label: 'API-first builds' },
]

export const projects = [
  {
    id: 'lumen',
    index: '01',
    title: 'Lumen Store',
    subtitle: 'Passwordless commerce, end to end.',
    category: 'E-commerce / Full-stack',
    year: '2026',
    role: 'Solo build — API, database, storefront',
    summary:
      'A complete storefront with OTP sign-in, catalogue, cart, wishlist, checkout, demo payment and order history. Laravel 12 on the back, Vue 3 on the front, no password in sight.',
    description:
      'Lumen Store is a production-shaped ecommerce build: passwordless authentication, a real cart and checkout flow, a demo SSLCommerz payment step, and an order snapshot that survives later catalogue changes.',
    stack: ['Laravel 12', 'PHP 8.2+', 'Vue 3', 'MySQL 8', 'Sanctum', 'Vite'],
    metrics: [
      { value: '16', label: 'feature tests' },
      { value: '87', label: 'assertions' },
      { value: '30', label: 'seeded products' },
    ],
    links: [
      { label: 'Live store', href: 'https://work-2-tuabtlloamufwkjc.prod-runtime.all-hands.dev/', external: true },
      { label: 'GitHub', href: 'https://github.com/mdimtiaz2651-prog/assignment/tree/main', external: true },
    ],
    problem:
      'A storefront has to do three difficult things at once: authenticate without passwords, keep cart and checkout state trustworthy on the server, and never leak which email addresses have accounts.',
    approach: [
      'Six-digit OTPs are hashed with Hash::make(); the database never holds a readable code. Codes expire after five minutes, allow three failed attempts, and enforce a 60-second resend cooldown.',
      'Sanctum personal access tokens protect every private route. Logout revokes the current token, and password recovery deletes all existing tokens so old sessions die.',
      'Cart, wishlist and checkout totals are calculated server-side. The browser can suggest; the API decides.',
      'Every write endpoint has a dedicated Form Request, and every model leaves through an API Resource so a password hash cannot accidentally become JSON.',
    ],
    highlights: [
      'Unknown email and known email return the same response body and status.',
      'Demo SSLCommerz flow with a real order lifecycle and order snapshots.',
      'Vue 3 storefront with responsive catalogue, filters, cart drawer and order pages.',
      'Laravel Pint clean; meaningful commit history from scaffold to docs.',
    ],
  },
  {
    id: 'phd',
    index: '02',
    title: 'PhD Research Tracker',
    subtitle: 'Research operations without the admin problem.',
    category: 'SaaS / Role-based API',
    year: '2026',
    role: 'Solo build — schema, API, policies, Vue SPA',
    summary:
      'A research operations system for PhD candidates and their supervisors. Reading, experiments and writing share one timeline; supervisors see their own students and nobody else\'s.',
    description:
      'A Laravel 12 API and Vue 3 SPA for tracking research items, papers, progress logs and deadlines. The hard part is not CRUD; it is transitive visibility through users.supervisor_id without turning a supervisor into an administrator.',
    stack: ['Laravel 12', 'PHP 8.2+', 'Vue 3', 'MySQL 8', 'Sanctum', 'PHPUnit'],
    metrics: [
      { value: '42', label: 'tests passing' },
      { value: '277', label: 'assertions' },
      { value: '05', label: 'seeded researchers' },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/mdimtiaz2651-prog/assignment/tree/phd-tracker', external: true },
    ],
    problem:
      'Supervisors need oversight of the researchers they are responsible for. They are not administrators: another supervisor\'s students must be invisible, even if the caller sends a perfectly shaped request.',
    approach: [
      'Visibility is a query concern. ResearchItem::scopeVisibleTo($user) constrains the SQL query; the controller never fetches everything and filters a collection in PHP.',
      'A ResearchItemPolicy handles the action-level rules. The list endpoint is scoped at the database level, so a hostile researcher token cannot widen its own view.',
      'A record the caller may not see returns 404, not 403. A 403 would confirm the row exists and turn the endpoint into an existence oracle.',
      'Every write uses a Form Request with Rule::in() for enums, a real due date that cannot be in the past, and a researcher_id that must actually belong to a researcher.',
    ],
    highlights: [
      'Transitive supervisor access through users.supervisor_id — no shortcut column on research_items.',
      'Researcher_id in a researcher request body is ignored, not trusted.',
      'Query-count test proves the item list and supervisor dashboard do not develop N+1 queries.',
      'API Resources keep password hashes and tokens out of every response.',
    ],
  },
  {
    id: 'vela',
    index: '03',
    title: 'Vela',
    subtitle: 'Revenue intelligence without the noise.',
    category: 'SaaS / Product UI',
    year: '2026',
    role: 'Solo build — product design, Vue app, data layer',
    summary:
      'A revenue workspace for teams that need the signal before the spreadsheet. Accounts, pipeline, billing, automations and a dashboard that answers where growth is actually coming from.',
    description:
      'Vela is a frontend product study: a complete SaaS workspace with a marketing site, demo login, dashboard, customer table, pipeline board, automation controls, billing and settings. The demo data is deterministic, so the story holds together on every visit.',
    stack: ['Vue 3', 'Vite', 'JavaScript', 'CSS architecture', 'SVG charts'],
    metrics: [
      { value: '08', label: 'screens' },
      { value: '07', label: 'commits' },
      { value: '176', label: 'KB JS bundle' },
    ],
    links: [
      { label: 'Source preview', href: 'https://github.com/mdimtiaz2651-prog/portfolio/tree/vela-saas', external: true },
    ],
    problem:
      'Revenue tools tend to be either a wall of charts or a CRM with a reporting tab bolted on. Vela needed to make the commercial story legible in one pass: what changed, which accounts matter, and what needs attention next.',
    approach: [
      'A quiet dark visual system keeps the focus on numbers: one lime accent, serif display type for editorial moments, and monospace labels for product metadata.',
      'Every screen shares the same shell, table, modal, badge and form primitives, so the product feels like one system rather than eight disconnected pages.',
      'The demo store owns customers, deals, tasks and activity in one reactive layer with local persistence. Add a customer or move a deal and the dashboard updates.',
      'Charts are hand-built SVG rather than a chart dependency, which keeps the bundle small and the visual language consistent.',
    ],
    highlights: [
      'Marketing site, demo login and eight-screen application in one Vue 3 codebase.',
      'Command palette, customer drawer, pipeline drag-and-drop and mobile navigation.',
      'Responsive at 390px; no horizontal scroll on the core screens.',
      'Production build: 31 modules, 176 KB JS and 75 KB CSS.',
    ],
  },
  {
    id: 'nexdi',
    index: '04',
    title: 'Nexdi Team',
    subtitle: 'Workforce operations for a food business.',
    category: 'Client work / Operations',
    year: '2026',
    role: 'Full-stack — Flutter app, PHP API, admin panel',
    summary:
      'A workforce management and intelligence platform built for Nexdi Food: staff, sites, shifts, attendance and the operational picture a manager needs without chasing a spreadsheet.',
    description:
      'Nexdi Team is a private client build with three surfaces: a Flutter app for the people doing the work, a PHP 8 REST API and MySQL database behind it, and an admin panel for the team running the operation.',
    stack: ['Flutter', 'PHP 8', 'MySQL', 'REST API', 'Admin panel'],
    metrics: [
      { value: '03', label: 'surfaces' },
      { value: '01', label: 'client' },
      { value: 'RBAC', label: 'access model' },
    ],
    links: [],
    problem:
      'A growing food business ends up with attendance in one place, shift cover in a group chat, site issues in another, and no single view a manager can trust. The platform had to fit the way the team already works.',
    approach: [
      'A Flutter client gives staff a direct path to the work: shifts, attendance and site-level tasks without a desktop-first admin workflow.',
      'The PHP 8 API owns the domain rules and exposes a REST contract that the app and admin panel both consume.',
      'MySQL holds the operational record — people, sites, shifts and the events that connect them — so reporting is a query, not a reconstruction.',
      'Role-based access keeps each surface focused on the decisions its user is actually allowed to make.',
    ],
    highlights: [
      'Private client work — source and production links are intentionally not public.',
      'Three connected surfaces: mobile app, API and admin panel.',
      'Built around the daily workflow of a food operation, not a generic HR demo.',
    ],
  },
  {
    id: 'devpulse',
    index: '05',
    title: 'DevPulse',
    subtitle: 'Monitoring that reads like a sentence.',
    category: 'SaaS / Operations console',
    year: '2026',
    role: 'Solo build — product design, Vue app, SVG data viz',
    summary:
      'An API monitoring console with incident response, a public status page and a 90-day uptime record. Built to make an outage feel like a process rather than a panic.',
    description:
      'DevPulse is a frontend product study of the other half of shipping: knowing when the API is down, telling the team, and telling customers without sounding like a machine. A dark operations console shares one state with a light, customer-facing status page.',
    stack: ['Vue 3', 'Vite', 'JavaScript', 'SVG charts', 'CSS architecture'],
    metrics: [
      { value: '05', label: 'screens' },
      { value: '08', label: 'monitors' },
      { value: '90', label: 'day record' },
    ],
    links: [
      { label: 'Live demo', href: 'devpulse/index.html' },
      { label: 'Source preview', href: 'https://github.com/mdimtiaz2651-prog/portfolio/tree/devpulse', external: true },
    ],
    problem:
      'Monitoring screens tend to be graphs without a next action; incident tools tend to be forms without context. DevPulse needed one legible path from signal to status update: what is broken, who owns it, what was said, and what customers can already see.',
    approach: [
      'One reactive store owns monitors, incidents, settings and every derived figure. Declaring an incident updates the affected monitor, the overall banner and the public status page from a single action — no screen can disagree with another.',
      'The internal console uses a dark map-room palette and dense mono metadata. The public preview flips to warm paper and plain language, because customers need a sentence before they need a latency chart.',
      'Charts are hand-built SVG: a responsive latency line with hover tooltips and 90-day uptime bars with partial-day colours. No chart dependency, no fixed-size iframe.',
      'The shell, modals and toasts share focus handling and keyboard dismissal. At 390px the sidebar becomes a drawer and the tables become readable cards.',
    ],
    highlights: [
      'Five-screen console: overview, monitors, incidents, status page and settings.',
      'Incident creation, timeline updates and resolution propagate across the console and public page instantly.',
      'Custom SVG latency chart and 90-day uptime bars instead of a chart library.',
      'Production build: 48 KB gzipped JavaScript, responsive at 390px without horizontal scroll.',
    ],
  },

]

export const labNote = {
  index: '06',
  title: 'This portfolio',
  text: 'Vue 3, Vite, hand-written CSS. No template, no page builder, no component library pretending to be a design system.',
  meta: 'Design & build / 2026',
}

export const stackGroups = [
  {
    index: '01',
    title: 'Backend',
    caption: 'The part that has to be right.',
    items: ['PHP 8.2+', 'Laravel 12', 'Sanctum', 'Eloquent', 'MySQL 8', 'REST APIs'],
  },
  {
    index: '02',
    title: 'Frontend',
    caption: 'The part people actually touch.',
    items: ['Vue 3', 'Vue Router', 'Pinia', 'Vite', 'JavaScript', 'CSS architecture'],
  },
  {
    index: '03',
    title: 'Quality',
    caption: 'The part that lets me sleep.',
    items: ['PHPUnit', 'Laravel Pint', 'Form Requests', 'Policies', 'Postman', 'Git'],
  },
]

export const codeSample = `$items = ResearchItem::query()
    ->visibleTo($user)
    ->with(['researcher', 'papers'])
    ->latest()
    ->paginate(15);

// Visibility lives in the query.
// Not in a controller if-statement.`

export const notes = [
  {
    index: '01',
    tag: 'Security',
    title: '404 is a feature, not a failure.',
    excerpt:
      'When a supervisor asks for another supervisor\'s student record, the safest answer is the same 404 a missing row gets.',
    body: [
      'A 403 confirms that the record exists. That is fine when the caller already knows the record exists, but it is a leak when the caller is probing IDs. A supervisor could learn that item 41 belongs to someone else\'s student without ever seeing the item.',
      'In the PhD Research Tracker, out-of-scope records return 404 through a single authorizeVisible() path. When the caller can see the record but the specific action is forbidden — a supervisor trying to log hours, for example — the API returns 403. At that point the existence of the record is already known, and 403 is the clearer answer.',
      'The important part is consistency. One rule, one place, one status code per situation.',
    ],
  },
  {
    index: '02',
    tag: 'Authentication',
    title: 'Passwordless auth without account enumeration.',
    excerpt:
      'An unknown email and a known email must produce the same body and the same status code. Otherwise login becomes a user directory.',
    body: [
      'Lumen Store requests a six-digit code, hashes it with Hash::make(), and stores only the hash. The code expires after five minutes, allows three failed attempts, and cannot be reused after success.',
      'The response for an unknown email is identical to the response for a real account: same body, same status. The same applies during verification, where a wrong code and an unknown email are deliberately indistinguishable.',
      'A 60-second cooldown on sent_at stops resend abuse, and the route is throttled at five requests per minute. The database never contains a readable one-time code.',
    ],
  },
  {
    index: '03',
    tag: 'Architecture',
    title: 'The query is the authorization boundary.',
    excerpt:
      'Fetching everything and filtering in PHP gives the right JSON today and a slow, leaky endpoint next month.',
    body: [
      'A scopeVisibleTo($user) method on the model constrains the SQL query before any rows leave the database. A policy handles the action-level rules. The controller stays thin.',
      'This matters because authorization written in five controller methods is a rule that will eventually disagree with itself. One scope, one policy, one place to test.',
      'The query-count assertion is the proof: add rows, and the number of queries stays flat. Correctness and performance are not separate features.',
    ],
  },
]

export const principles = [
  'Authorization belongs in the query, not in a controller if-statement.',
  'A response envelope is a contract. Keep it boring and consistent.',
  'Tests are the receipt. If it is not tested, it is not finished.',
  'No secrets in the repository. No readable OTPs in the database.',
]

export const timeline = [
  {
    year: '2026',
    title: 'DevPulse',
    text: 'Shipped an API monitoring and incident response console with a public status page, built around one shared state.',
  },
  {
    year: '2026',
    title: 'Vela',
    text: 'Designed and built a full revenue-intelligence workspace: dashboard, accounts, pipeline, billing and automations.',
  },
  {
    year: '2026',
    title: 'Nexdi Team',
    text: 'Delivered a private workforce management platform across a Flutter app, PHP API and admin panel.',
  },
  {
    year: '2026',
    title: 'Lumen Store',
    text: 'Shipped a passwordless ecommerce build with OTP auth, checkout, demo payment and a Vue 3 storefront.',
  },
  {
    year: '2026',
    title: 'PhD Research Tracker',
    text: 'Built a role-scoped research operations API where supervisor visibility is transitive and hostile requests are refused.',
  },
  {
    year: '2025',
    title: 'The Laravel / Vue deep dive',
    text: 'Moved from making pages to designing schemas, policies, query scopes and API contracts.',
  },
  {
    year: '2024',
    title: 'Started building in public',
    text: 'Full-stack projects, small tools, and a habit of writing down what broke and why.',
  },
]
