<script setup>
import { computed, ref } from 'vue'
import Icon from '../components/Icon.vue'
import LineChart from '../components/LineChart.vue'
import Sparkline from '../components/Sparkline.vue'
import StatusPill from '../components/StatusPill.vue'
import IncidentFormModal from '../components/IncidentFormModal.vue'
import { useDevPulse } from '../data/store'

defineEmits(['navigate'])

const { state, overall, openIncidents, chartData, chartStats, notify } = useDevPulse()
const showIncidentModal = ref(false)

const activeIncident = computed(() => openIncidents.value[0])
const windowLabel = computed(() => ({
  '24h': { start: '00:00', end: 'Now' },
  '7d': { start: '7 days ago', end: 'Now' },
  '30d': { start: '30 days ago', end: 'Now' },
})[state.chartWindow])

const uptimeSpark = [99.9, 99.94, 99.92, 99.97, 99.96, 99.99, 99.98, 100, 99.98, 99.99, 99.97, 99.99]
const requestSpark = [42, 44, 41, 48, 51, 49, 55, 58, 54, 61, 64, 67]
const errorSpark = [18, 14, 20, 16, 12, 15, 10, 13, 9, 11, 8, 7]
const latencySpark = [210, 196, 204, 188, 192, 174, 180, 169, 178, 164, 171, 160]

const metrics = computed(() => [
  { label: 'Uptime', value: '99.98%', delta: '+0.02%', direction: 'good', note: '30-day window', values: uptimeSpark, tone: 'green' },
  { label: 'p95 latency', value: `${chartStats.value.average}ms`, delta: '−12ms', direction: 'good', note: 'across all monitors', values: latencySpark, tone: 'orange' },
  { label: 'Requests', value: '4.8M', delta: '+8.4%', direction: 'good', note: 'last 24 hours', values: requestSpark, tone: 'blue' },
  { label: 'Error rate', value: '0.12%', delta: '−0.03%', direction: 'good', note: '5xx responses', values: errorSpark, tone: 'green' },
])
</script>

<template>
  <div class="view">
    <header class="page-head">
      <div>
        <span class="eyebrow">Overview · Production</span>
        <h1>Good morning, Imtiaz.</h1>
        <p>The platform is holding. One checkout issue is being watched.</p>
      </div>
      <div class="head-actions">
        <button type="button" class="button button--ghost" @click="notify('Report exported as PDF')">
          <Icon name="external" :size="15" /> Export report
        </button>
        <button type="button" class="button button--primary" @click="showIncidentModal = true">
          <Icon name="plus" :size="16" /> Declare incident
        </button>
      </div>
    </header>

    <section class="overall-banner" :class="`overall-banner--${overall.tone}`">
      <span class="overall-icon"><Icon name="pulse" :size="24" /></span>
      <div>
        <span class="eyebrow">Current state</span>
        <h2>{{ overall.label }}</h2>
        <p v-if="activeIncident">
          {{ activeIncident.title }} · {{ activeIncident.id }} · started {{ activeIncident.startedAt }}
        </p>
        <p v-else>All eight monitors are passing from six regions.</p>
      </div>
      <button type="button" class="text-button" @click="$emit('navigate', activeIncident ? 'incidents' : 'monitors')">
        {{ activeIncident ? 'Open incident' : 'View monitors' }} <Icon name="arrow" :size="15" />
      </button>
    </section>

    <div class="metric-grid">
      <article v-for="metric in metrics" :key="metric.label" class="metric-card">
        <div class="metric-top">
          <span>{{ metric.label }}</span>
          <span class="delta delta--good">{{ metric.delta }}</span>
        </div>
        <strong>{{ metric.value }}</strong>
        <div class="metric-foot">
          <span>{{ metric.note }}</span>
          <Sparkline :values="metric.values" :tone="metric.tone" :width="76" :height="24" />
        </div>
      </article>
    </div>

    <div class="overview-grid">
      <section class="panel chart-panel">
        <header class="panel-head">
          <div>
            <span class="eyebrow">Response time</span>
            <h3>p95 latency</h3>
          </div>
          <div class="segmented" role="group" aria-label="Chart range">
            <button
              v-for="range in ['24h', '7d', '30d']"
              :key="range"
              type="button"
              :class="{ 'is-active': state.chartWindow === range }"
              @click="state.chartWindow = range"
            >
              {{ range }}
            </button>
          </div>
        </header>
        <div class="chart-meta">
          <span><strong>{{ chartStats.average }}ms</strong> average</span>
          <span><strong>{{ chartStats.peak }}ms</strong> peak</span>
          <span class="muted">Threshold 500ms</span>
        </div>
        <LineChart :values="chartData" :start-label="windowLabel.start" :end-label="windowLabel.end" />
      </section>

      <section class="panel side-panel">
        <header class="panel-head">
          <div>
            <span class="eyebrow">Live feed</span>
            <h3>What just happened</h3>
          </div>
          <span class="live-pill"><i></i> live</span>
        </header>
        <ol class="activity-list">
          <li v-for="item in state.activity" :key="`${item.at}-${item.text}`">
            <span class="activity-dot" :class="`activity-dot--${item.tone}`"></span>
            <div>
              <p>{{ item.text }}</p>
              <span>{{ item.at }}</span>
            </div>
          </li>
        </ol>
        <button v-if="activeIncident" type="button" class="incident-strip" @click="$emit('navigate', 'incidents')">
          <StatusPill :status="activeIncident.status" />
          <span>{{ activeIncident.title }}</span>
          <Icon name="arrow" :size="14" />
        </button>
      </section>
    </div>

    <section class="panel services-panel">
      <header class="panel-head">
        <div>
          <span class="eyebrow">Service health</span>
          <h3>Eight monitors · six regions</h3>
        </div>
        <button type="button" class="text-button" @click="$emit('navigate', 'monitors')">All monitors <Icon name="arrow" :size="14" /></button>
      </header>
      <div class="service-table">
        <div class="service-row service-row--head">
          <span>Service</span><span>Status</span><span>p95</span><span>Uptime</span><span>Last check</span><span></span>
        </div>
        <button
          v-for="monitor in state.monitors.slice(0, 6)"
          :key="monitor.id"
          type="button"
          class="service-row"
          @click="$emit('navigate', 'monitors')"
        >
          <span class="service-name"><i class="service-mark"></i><span class="service-name__text"><strong>{{ monitor.name }}</strong><small>{{ monitor.url }}</small></span></span>
          <StatusPill :status="monitor.status" />
          <span class="mono">{{ monitor.latency }}ms</span>
          <span class="mono">{{ monitor.uptime }}%</span>
          <span class="muted">{{ monitor.lastCheck }}</span>
          <Sparkline :values="monitor.spark" :tone="monitor.status === 'degraded' ? 'orange' : 'green'" :width="64" :height="20" />
        </button>
      </div>
    </section>

    <IncidentFormModal v-if="showIncidentModal" @close="showIncidentModal = false" />
  </div>
</template>
