<script setup>
import { computed, ref } from 'vue'
import Icon from '../components/Icon.vue'
import Sparkline from '../components/Sparkline.vue'
import StatusPill from '../components/StatusPill.vue'
import MonitorFormModal from '../components/MonitorFormModal.vue'
import { useDevPulse } from '../data/store'

const { state, statusCounts, toggleMonitor } = useDevPulse()
const showForm = ref(false)
const activeGroup = ref('All')
const query = ref('')

const groups = computed(() => ['All', ...new Set(state.monitors.map((monitor) => monitor.group))])
const filtered = computed(() =>
  state.monitors.filter((monitor) => {
    const matchesGroup = activeGroup.value === 'All' || monitor.group === activeGroup.value
    const matchesQuery =
      !query.value ||
      monitor.name.toLowerCase().includes(query.value.toLowerCase()) ||
      monitor.url.toLowerCase().includes(query.value.toLowerCase())
    return matchesGroup && matchesQuery
  }),
)
</script>

<template>
  <div class="view">
    <header class="page-head">
      <div>
        <span class="eyebrow">Monitors</span>
        <h1>Every endpoint, one pulse.</h1>
        <p>HTTP and TCP checks from six regions, with a rolling 90-day record behind each one.</p>
      </div>
      <div class="head-actions">
        <button type="button" class="button button--primary" @click="showForm = true">
          <Icon name="plus" :size="16" /> Add monitor
        </button>
      </div>
    </header>

    <div class="monitor-summary">
      <article><span>Active monitors</span><strong>{{ state.monitors.filter((m) => m.active).length }}</strong><small>of {{ state.monitors.length }} configured</small></article>
      <article><span>Operational</span><strong class="success-text">{{ statusCounts.operational }}</strong><small>passing every region</small></article>
      <article><span>Degraded</span><strong class="warning-text">{{ statusCounts.degraded }}</strong><small>needs a human</small></article>
      <article><span>Global uptime</span><strong>99.98%</strong><small>last 30 days</small></article>
    </div>

    <section class="panel">
      <div class="toolbar">
        <div class="filter-tabs" role="tablist" aria-label="Filter by group">
          <button
            v-for="group in groups"
            :key="group"
            type="button"
            :class="{ 'is-active': activeGroup === group }"
            @click="activeGroup = group"
          >
            {{ group }}
          </button>
        </div>
        <label class="search-box">
          <Icon name="search" :size="16" />
          <input v-model="query" type="search" placeholder="Search monitor or URL" aria-label="Search monitors" />
        </label>
      </div>

      <div class="monitor-table">
        <div class="monitor-row monitor-row--head">
          <span>Monitor</span><span>Status</span><span>Latency</span><span>Uptime</span><span>Interval</span><span>Trend</span><span></span>
        </div>
        <div v-for="monitor in filtered" :key="monitor.id" class="monitor-row" :class="{ 'is-paused': !monitor.active }">
          <div class="monitor-name">
            <span class="monitor-icon" :class="monitor.status === 'degraded' ? 'monitor-icon--warn' : ''">
              <Icon :name="monitor.group === 'Infrastructure' ? 'server' : 'monitor'" :size="16" />
            </span>
            <div>
              <strong>{{ monitor.name }}</strong>
              <span>{{ monitor.url }}</span>
            </div>
          </div>
          <StatusPill :status="monitor.active ? monitor.status : 'maintenance'" :label="monitor.active ? '' : 'Paused'" />
          <span class="mono">{{ monitor.latency }}ms</span>
          <span class="mono">{{ monitor.uptime }}%</span>
          <span class="mono muted">{{ monitor.interval }}</span>
          <Sparkline :values="monitor.spark" :tone="monitor.status === 'degraded' ? 'orange' : 'green'" :width="72" :height="22" />
          <button type="button" class="row-action" @click="toggleMonitor(monitor.id)">
            {{ monitor.active ? 'Pause' : 'Resume' }}
          </button>
        </div>
        <p v-if="!filtered.length" class="empty-row">No monitors match that filter.</p>
      </div>
    </section>

    <section class="note-strip">
      <Icon name="clock" :size="18" />
      <div>
        <strong>Synthetic checks run from six regions</strong>
        <span>Frankfurt, Virginia, Singapore, São Paulo, Mumbai and Sydney. A monitor is marked degraded after two consecutive failures.</span>
      </div>
    </section>

    <MonitorFormModal v-if="showForm" @close="showForm = false" />
  </div>
</template>
