<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AppShell from './components/AppShell.vue'
import AppToast from './components/AppToast.vue'
import OverviewView from './views/OverviewView.vue'
import MonitorsView from './views/MonitorsView.vue'
import IncidentsView from './views/IncidentsView.vue'
import StatusPageView from './views/StatusPageView.vue'
import SettingsView from './views/SettingsView.vue'
import { useDevPulse } from './data/store'

const { state, toast, openIncidents } = useDevPulse()
const views = {
  overview: OverviewView,
  monitors: MonitorsView,
  incidents: IncidentsView,
  status: StatusPageView,
  settings: SettingsView,
}
const route = ref(readRoute())
const currentView = computed(() => views[route.value] || OverviewView)
let timer = null

function readRoute() {
  const value = window.location.hash.replace(/^#\/?/, '')
  return views[value] ? value : 'overview'
}

function navigate(id) {
  if (!views[id]) return
  window.location.hash = id
  route.value = id
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onHashChange() {
  route.value = readRoute()
}

function simulate() {
  state.monitors.forEach((monitor) => {
    if (!monitor.active) return
    const drift = Math.round((Math.random() - 0.5) * 8)
    monitor.latency = Math.max(8, monitor.latency + drift)
    monitor.lastCheck = `${Math.floor(Math.random() * 24) + 3}s ago`
  })
}

onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  timer = window.setInterval(simulate, 7000)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', onHashChange)
  window.clearInterval(timer)
})
</script>

<template>
  <AppShell :active="route" :open-incidents="openIncidents.length" @navigate="navigate">
    <component :is="currentView" :key="route" @navigate="navigate" />
  </AppShell>
  <AppToast :toast="toast" />
</template>
