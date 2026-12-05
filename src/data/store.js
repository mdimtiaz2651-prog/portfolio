import { computed, reactive, ref } from 'vue'

function seeded(seed) {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

function series(points, base, spread, seed) {
  const random = seeded(seed)
  let current = base
  return Array.from({ length: points }, (_, index) => {
    const drift = Math.sin(index / 5) * spread * 0.28
    current += (random() - 0.5) * spread
    current = Math.max(base - spread * 1.6, Math.min(base + spread * 1.8, current))
    return Math.round((current + drift) * 10) / 10
  })
}

function history(seed, badDay = -1) {
  const random = seeded(seed)
  return Array.from({ length: 90 }, (_, index) => {
    if (index === badDay) return random() > 0.55 ? 'outage' : 'degraded'
    if (random() > 0.985) return 'degraded'
    return 'operational'
  })
}

const monitorSeed = [
  {
    id: 'core-api',
    name: 'Core API',
    url: 'https://api.devpulse.dev/v1',
    method: 'GET',
    group: 'Platform',
    status: 'operational',
    latency: 142,
    uptime: 99.99,
    interval: '30s',
    lastCheck: '12s ago',
    seed: 11,
    badDay: 47,
  },
  {
    id: 'checkout',
    name: 'Checkout API',
    url: 'https://api.devpulse.dev/v1/checkout',
    method: 'POST',
    group: 'Commerce',
    status: 'degraded',
    latency: 412,
    uptime: 99.82,
    interval: '30s',
    lastCheck: '09s ago',
    seed: 23,
    badDay: 88,
  },
  {
    id: 'auth',
    name: 'Auth service',
    url: 'https://auth.devpulse.dev/health',
    method: 'GET',
    group: 'Platform',
    status: 'operational',
    latency: 96,
    uptime: 100,
    interval: '30s',
    lastCheck: '18s ago',
    seed: 31,
    badDay: -1,
  },
  {
    id: 'webhooks',
    name: 'Webhooks',
    url: 'https://hooks.devpulse.dev/health',
    method: 'GET',
    group: 'Platform',
    status: 'operational',
    latency: 208,
    uptime: 99.97,
    interval: '60s',
    lastCheck: '31s ago',
    seed: 47,
    badDay: 72,
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    url: 'https://app.devpulse.dev',
    method: 'GET',
    group: 'Web',
    status: 'operational',
    latency: 184,
    uptime: 99.99,
    interval: '60s',
    lastCheck: '24s ago',
    seed: 53,
    badDay: 39,
  },
  {
    id: 'database',
    name: 'Primary database',
    url: 'db-primary.internal:5432',
    method: 'TCP',
    group: 'Infrastructure',
    status: 'operational',
    latency: 12,
    uptime: 100,
    interval: '15s',
    lastCheck: '04s ago',
    seed: 61,
    badDay: -1,
  },
  {
    id: 'search',
    name: 'Search',
    url: 'https://search.devpulse.dev/health',
    method: 'GET',
    group: 'Platform',
    status: 'operational',
    latency: 76,
    uptime: 99.95,
    interval: '30s',
    lastCheck: '16s ago',
    seed: 71,
    badDay: 58,
  },
  {
    id: 'email',
    name: 'Email delivery',
    url: 'https://mail.devpulse.dev/health',
    method: 'GET',
    group: 'Infrastructure',
    status: 'operational',
    latency: 230,
    uptime: 99.93,
    interval: '60s',
    lastCheck: '42s ago',
    seed: 83,
    badDay: 65,
  },
]

function makeMonitor(item) {
  return {
    ...item,
    active: true,
    history: history(item.seed, item.badDay),
    spark: series(20, item.latency, Math.max(18, item.latency * 0.18), item.seed + 3),
  }
}

const monitorList = monitorSeed.map(makeMonitor)

const incidentSeed = [
  {
    id: 'INC-218',
    title: 'Elevated checkout latency',
    severity: 'major',
    status: 'monitoring',
    startedAt: 'Today, 09:42',
    duration: '26m',
    components: ['checkout'],
    summary:
      'Checkout p95 latency rose above 400ms after the morning traffic ramp. A database connection-pool resize is in place and latency is falling.',
    updates: [
      {
        at: '09:42',
        label: 'Investigating',
        text: 'We are investigating elevated response times on the checkout API. Payments are still completing.',
      },
      {
        at: '09:55',
        label: 'Identified',
        text: 'Connection-pool saturation on the checkout database. We are increasing the pool and draining stale connections.',
      },
      {
        at: '10:08',
        label: 'Monitoring',
        text: 'The pool resize is live. p95 has fallen from 940ms to 412ms; we are watching the next traffic window.',
      },
    ],
  },
  {
    id: 'INC-217',
    title: 'Webhook delivery delays',
    severity: 'minor',
    status: 'resolved',
    startedAt: 'Yesterday, 16:18',
    duration: '42m',
    components: ['webhooks'],
    summary:
      'A queue worker restart delayed outbound webhook delivery for a subset of customers. All queued events drained successfully.',
    updates: [
      { at: '16:18', label: 'Investigating', text: 'Webhook delivery is running behind. We are checking the queue workers.' },
      { at: '16:31', label: 'Identified', text: 'A worker pool restarted after a memory spike. We are scaling it back up.' },
      { at: '17:00', label: 'Resolved', text: 'All queued events have been delivered. No events were lost.' },
    ],
  },
  {
    id: 'INC-216',
    title: 'Dashboard login errors',
    severity: 'major',
    status: 'resolved',
    startedAt: '12 Nov, 11:06',
    duration: '18m',
    components: ['dashboard', 'auth'],
    summary:
      'A bad session-cookie configuration caused intermittent login failures for dashboard users. The configuration was reverted.',
    updates: [
      { at: '11:06', label: 'Investigating', text: 'Some users cannot complete sign-in. We are rolling back the latest config change.' },
      { at: '11:24', label: 'Resolved', text: 'The session configuration is reverted and sign-in is healthy.' },
    ],
  },
]

const state = reactive({
  monitors: monitorList,
  incidents: incidentSeed,
  settings: {
    interval: '30 seconds',
    email: 'oncall@devpulse.dev',
    emailAlerts: true,
    slackAlerts: true,
    recoveryAlerts: true,
    confirm: true,
    maintenance: false,
  },
  chartWindow: '24h',
  latency: {
    '24h': series(48, 168, 42, 101),
    '7d': series(56, 172, 30, 102),
    '30d': series(60, 176, 24, 103),
  },
  activity: [
    { at: '10:08', text: 'Checkout latency moved to monitoring', tone: 'amber' },
    { at: '09:55', text: 'Connection pool saturation identified', tone: 'red' },
    { at: '09:42', text: 'Incident INC-218 opened', tone: 'red' },
    { at: '08:12', text: 'Core API passed synthetic check from 6 regions', tone: 'green' },
    { at: '07:45', text: 'Nightly backup completed in 3m 12s', tone: 'green' },
  ],
})

const toast = ref(null)
let toastTimer = null

function notify(message, tone = 'success') {
  toast.value = { message, tone }
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toast.value = null
  }, 3200)
}

const overall = computed(() => {
  if (state.incidents.some((incident) => incident.status !== 'resolved' && incident.severity === 'critical')) {
    return { label: 'Major outage', tone: 'red' }
  }
  if (state.incidents.some((incident) => incident.status !== 'resolved')) {
    return { label: 'Degraded performance', tone: 'amber' }
  }
  if (state.monitors.some((monitor) => monitor.status === 'degraded')) {
    return { label: 'Degraded performance', tone: 'amber' }
  }
  return { label: 'All systems operational', tone: 'green' }
})

const openIncidents = computed(() => state.incidents.filter((incident) => incident.status !== 'resolved'))

const statusCounts = computed(() => {
  const counts = { operational: 0, degraded: 0, outage: 0, maintenance: 0 }
  state.monitors.forEach((monitor) => {
    if (monitor.active) counts[monitor.status] = (counts[monitor.status] || 0) + 1
  })
  return counts
})

const groupedMonitors = computed(() =>
  state.monitors.reduce((groups, monitor) => {
    const group = groups.find((item) => item.name === monitor.group)
    if (group) group.monitors.push(monitor)
    else groups.push({ name: monitor.group, monitors: [monitor] })
    return groups
  }, []),
)

const chartData = computed(() => state.latency[state.chartWindow])

const chartStats = computed(() => {
  const data = chartData.value
  return {
    peak: Math.max(...data),
    average: Math.round(data.reduce((sum, value) => sum + value, 0) / data.length),
    low: Math.min(...data),
  }
})

function createIncident(payload) {
  const nextNumber = Math.max(...state.incidents.map((incident) => Number(incident.id.split('-')[1]) || 0)) + 1
  const id = `INC-${nextNumber}`
  const monitor = state.monitors.find((item) => item.id === payload.component)
  if (monitor) monitor.status = payload.severity === 'critical' ? 'outage' : 'degraded'
  state.incidents.unshift({
    id,
    title: payload.title,
    severity: payload.severity,
    status: 'investigating',
    startedAt: 'Just now',
    duration: '1m',
    components: [payload.component],
    summary: payload.summary || 'The team is investigating this issue.',
    updates: [{ at: 'Now', label: 'Investigating', text: payload.summary || 'The team is investigating this issue.' }],
  })
  state.activity.unshift({ at: 'Now', text: `Incident ${id} opened`, tone: 'red' })
  notify(`${id} opened`)
}

function resolveIncident(id) {
  const incident = state.incidents.find((item) => item.id === id)
  if (!incident) return
  incident.status = 'resolved'
  incident.duration = 'Resolved just now'
  incident.updates.push({ at: 'Now', label: 'Resolved', text: 'The service is healthy and the incident is closed.' })
  state.monitors.forEach((monitor) => {
    if (incident.components.includes(monitor.id)) monitor.status = 'operational'
  })
  state.activity.unshift({ at: 'Now', text: `${id} resolved`, tone: 'green' })
  notify(`${id} resolved`)
}

function addIncidentUpdate(id, text) {
  const incident = state.incidents.find((item) => item.id === id)
  if (!incident || !text.trim()) return
  incident.updates.push({ at: 'Now', label: 'Update', text: text.trim() })
  notify(`Update posted to ${id}`)
}

function addMonitor(payload) {
  const id = payload.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  state.monitors.push({
    id,
    name: payload.name,
    url: payload.url,
    method: payload.method,
    group: payload.group,
    status: 'operational',
    latency: 120,
    uptime: 100,
    interval: payload.interval,
    lastCheck: 'just now',
    active: true,
    history: history(Date.now() % 1000, -1),
    spark: series(20, 120, 22, Date.now() % 1000),
  })
  state.activity.unshift({ at: 'Now', text: `${payload.name} monitor added`, tone: 'green' })
  notify(`${payload.name} monitor added`)
}

function toggleMonitor(id) {
  const monitor = state.monitors.find((item) => item.id === id)
  if (!monitor) return
  monitor.active = !monitor.active
  notify(`${monitor.name} ${monitor.active ? 'resumed' : 'paused'}`, monitor.active ? 'success' : 'neutral')
}

function saveSettings(payload) {
  Object.assign(state.settings, payload)
  notify('Alert settings saved')
}

function subscribe(email) {
  state.activity.unshift({ at: 'Now', text: `${email} subscribed to status updates`, tone: 'green' })
  notify('Subscribed to status updates')
}

export function useDevPulse() {
  return {
    state,
    toast,
    overall,
    openIncidents,
    statusCounts,
    groupedMonitors,
    chartData,
    chartStats,
    createIncident,
    resolveIncident,
    addIncidentUpdate,
    addMonitor,
    toggleMonitor,
    saveSettings,
    subscribe,
    notify,
  }
}
