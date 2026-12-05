<script setup>
import { computed, ref } from 'vue'
import Icon from '../components/Icon.vue'
import StatusPill from '../components/StatusPill.vue'
import IncidentFormModal from '../components/IncidentFormModal.vue'
import IncidentDetailModal from '../components/IncidentDetailModal.vue'
import { useDevPulse } from '../data/store'

const { state, openIncidents, notify } = useDevPulse()
const showForm = ref(false)
const selected = ref(null)
const filter = ref('all')

const filtered = computed(() => {
  if (filter.value === 'open') return state.incidents.filter((incident) => incident.status !== 'resolved')
  if (filter.value === 'resolved') return state.incidents.filter((incident) => incident.status === 'resolved')
  return state.incidents
})

const resolved = computed(() => state.incidents.filter((incident) => incident.status === 'resolved').length)

const followUps = [
  { id: 'INC-218', title: 'Checkout connection pool', owner: 'MI', due: 'Due 6 Dec', tag: 'In review' },
  { id: 'INC-217', title: 'Webhook worker autoscaling', owner: 'MI', due: 'Due 9 Dec', tag: 'Todo' },
]
</script>

<template>
  <div class="view">
    <header class="page-head">
      <div>
        <span class="eyebrow">Incidents</span>
        <h1>Calm is a process.</h1>
        <p>A single log for detection, response and the update customers actually read.</p>
      </div>
      <div class="head-actions">
        <button type="button" class="button button--primary" @click="showForm = true">
          <Icon name="plus" :size="16" /> Declare incident
        </button>
      </div>
    </header>

    <div class="incident-summary">
      <article class="incident-summary__lead" :class="{ 'is-warning': openIncidents.length }">
        <span class="eyebrow">Open now</span>
        <strong>{{ openIncidents.length }}</strong>
        <p v-if="openIncidents.length">{{ openIncidents[0].title }}</p>
        <p v-else>Nothing is on fire.</p>
      </article>
      <article><span>Resolved</span><strong>{{ resolved }}</strong><small>last 30 days</small></article>
      <article><span>Median MTTR</span><strong>24m</strong><small>time to resolve</small></article>
      <article><span>Updates sent</span><strong>12</strong><small>to subscribers</small></article>
    </div>

    <section class="panel">
      <header class="panel-head">
        <div>
          <span class="eyebrow">Incident log</span>
          <h3>Recent activity</h3>
        </div>
        <div class="segmented" role="group" aria-label="Filter incidents">
          <button v-for="option in ['all', 'open', 'resolved']" :key="option" type="button" :class="{ 'is-active': filter === option }" @click="filter = option">
            {{ option === 'all' ? 'All' : option === 'open' ? 'Open' : 'Resolved' }}
          </button>
        </div>
      </header>

      <div class="incident-list">
        <button v-for="incident in filtered" :key="incident.id" type="button" class="incident-card" @click="selected = incident">
          <div class="incident-card__side">
            <span class="incident-id">{{ incident.id }}</span>
            <StatusPill :status="incident.status" />
            <span class="severity-tag" :class="`severity-tag--${incident.severity}`">{{ incident.severity }}</span>
          </div>
          <div class="incident-card__main">
            <h4>{{ incident.title }}</h4>
            <p>{{ incident.summary }}</p>
            <div class="incident-meta">
              <span><Icon name="clock" :size="13" /> {{ incident.startedAt }}</span>
              <span>{{ incident.duration }}</span>
              <span>{{ incident.updates.length }} updates</span>
            </div>
          </div>
          <Icon name="arrow" :size="18" class="incident-arrow" />
        </button>
        <p v-if="!filtered.length" class="empty-row">No incidents in this view.</p>
      </div>
    </section>

    <div class="incident-extras">
      <section class="panel followup-panel">
        <header class="panel-head">
          <div>
            <span class="eyebrow">Follow-up</span>
            <h3>Postmortem queue</h3>
          </div>
          <span class="mono muted">2 open</span>
        </header>
        <div class="followup-list">
          <div v-for="item in followUps" :key="item.id" class="followup-row">
            <span class="followup-mark"><Icon name="check" :size="14" /></span>
            <div>
              <strong>{{ item.title }}</strong>
              <span>{{ item.id }} · owner {{ item.owner }} · {{ item.due }}</span>
            </div>
            <span class="followup-tag">{{ item.tag }}</span>
          </div>
        </div>
      </section>

      <section class="panel oncall-panel">
        <header class="panel-head">
          <div>
            <span class="eyebrow">On-call</span>
            <h3>Who gets the page</h3>
          </div>
        </header>
        <div class="oncall-person">
          <span class="avatar">MI</span>
          <div><strong>Md. Imtiaz</strong><span>Primary · until 18:00</span></div>
          <span class="oncall-live"><i></i> On call</span>
        </div>
        <div class="oncall-person">
          <span class="avatar avatar--alt">AR</span>
          <div><strong>Amina Rahman</strong><span>Backup · next rotation</span></div>
        </div>
        <div class="oncall-policy"><span>Escalation</span><strong>Slack → phone · 5m</strong></div>
        <button type="button" class="button button--ghost button--small" @click="notify('Runbook opened')">
          <Icon name="external" :size="14" /> Open runbook
        </button>
      </section>
    </div>

    <IncidentFormModal v-if="showForm" @close="showForm = false" />
    <IncidentDetailModal v-if="selected" :incident="selected" @close="selected = null" />
  </div>
</template>
