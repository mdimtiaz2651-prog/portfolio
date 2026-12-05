<script setup>
import { computed, ref } from 'vue'
import Icon from '../components/Icon.vue'
import AppModal from '../components/AppModal.vue'
import StatusPill from '../components/StatusPill.vue'
import { useDevPulse } from '../data/store'

const { state, overall, groupedMonitors, notify, subscribe } = useDevPulse()
const showSubscribe = ref(false)
const email = ref('')
const copied = ref(false)

const activeIncident = computed(() => state.incidents.find((incident) => incident.status !== 'resolved'))

function copyLink() {
  navigator.clipboard?.writeText('https://status.devpulse.dev')
  copied.value = true
  notify('Status page link copied')
  window.setTimeout(() => {
    copied.value = false
  }, 2000)
}

function submitSubscribe() {
  if (!email.value.includes('@')) return
  subscribe(email.value.trim())
  email.value = ''
  showSubscribe.value = false
}
</script>

<template>
  <div class="view">
    <header class="page-head">
      <div>
        <span class="eyebrow">Status page · Public preview</span>
        <h1>The page your customers read.</h1>
        <p>Clear component health, a 90-day record and incident updates without the internal noise.</p>
      </div>
      <div class="head-actions">
        <button type="button" class="button button--ghost" @click="copyLink">
          <Icon name="external" :size="15" /> {{ copied ? 'Copied' : 'Copy link' }}
        </button>
        <button type="button" class="button button--primary" @click="showSubscribe = true">
          <Icon name="bell" :size="15" /> Subscribe
        </button>
      </div>
    </header>

    <div class="status-preview">
      <div class="status-page">
        <header class="status-brand">
          <span class="brand-symbol"><Icon name="pulse" :size="18" /></span>
          <div>
            <strong>DevPulse</strong>
            <span>Platform status</span>
          </div>
          <span class="status-live"><i></i> Live</span>
        </header>

        <section class="status-hero" :class="`status-hero--${overall.tone}`">
          <span class="status-hero__icon"><Icon :name="overall.tone === 'green' ? 'check' : 'alert'" :size="22" /></span>
          <div>
            <span class="eyebrow">Current status</span>
            <h2>{{ overall.label }}</h2>
            <p>Last updated just now · checked from 6 regions</p>
          </div>
        </section>

        <div v-if="activeIncident" class="status-incident">
          <StatusPill :status="activeIncident.status" />
          <div>
            <strong>{{ activeIncident.title }}</strong>
            <p>{{ activeIncident.updates[activeIncident.updates.length - 1].text }}</p>
          </div>
          <span class="mono">{{ activeIncident.startedAt }}</span>
        </div>

        <section v-for="group in groupedMonitors" :key="group.name" class="status-group">
          <h3>{{ group.name }}</h3>
          <div v-for="monitor in group.monitors" :key="monitor.id" class="status-component">
            <div class="status-component__name">
              <span class="service-mark"></span>
              <strong>{{ monitor.name }}</strong>
              <span class="mono">{{ monitor.uptime }}%</span>
            </div>
            <div class="status-bars" :aria-label="`90 day uptime for ${monitor.name}`">
              <span
                v-for="(day, index) in monitor.history"
                :key="index"
                class="status-bar"
                :class="`status-bar--${day}`"
                :title="`Day ${index + 1}: ${day}`"
              ></span>
            </div>
            <StatusPill :status="monitor.active ? monitor.status : 'maintenance'" :label="monitor.active ? '' : 'Paused'" />
          </div>
        </section>

        <footer class="status-footer">
          <div class="status-legend">
            <span><i class="legend-dot legend-dot--operational"></i> Operational</span>
            <span><i class="legend-dot legend-dot--degraded"></i> Degraded</span>
            <span><i class="legend-dot legend-dot--outage"></i> Outage</span>
          </div>
          <span class="mono">90 days ago · Today</span>
        </footer>
      </div>
    </div>

    <AppModal v-if="showSubscribe" title="Subscribe to updates" subtitle="Get an email when a component changes state or an incident is opened." @close="showSubscribe = false">
      <form class="form-stack" @submit.prevent="submitSubscribe">
        <label class="field">
          <span>Email address</span>
          <input v-model="email" type="email" placeholder="you@company.com" autofocus required />
        </label>
        <p class="form-note">No account needed. You can unsubscribe from any update.</p>
        <div class="modal-actions">
          <button type="button" class="button button--ghost" @click="showSubscribe = false">Cancel</button>
          <button type="submit" class="button button--primary">Subscribe</button>
        </div>
      </form>
    </AppModal>
  </div>
</template>
