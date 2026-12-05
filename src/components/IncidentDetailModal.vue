<script setup>
import { computed, ref } from 'vue'
import AppModal from './AppModal.vue'
import StatusPill from './StatusPill.vue'
import { useDevPulse } from '../data/store'

const props = defineProps({
  incident: { type: Object, required: true },
})

const emit = defineEmits(['close'])
const { state, resolveIncident, addIncidentUpdate } = useDevPulse()
const update = ref('')

const members = computed(() =>
  props.incident.components.map((id) => state.monitors.find((monitor) => monitor.id === id)?.name || id),
)

function postUpdate() {
  if (!update.value.trim()) return
  addIncidentUpdate(props.incident.id, update.value)
  update.value = ''
}

function resolve() {
  resolveIncident(props.incident.id)
  emit('close')
}
</script>

<template>
  <AppModal
    :title="incident.title"
    :subtitle="`${incident.id} · started ${incident.startedAt}`"
    wide
    @close="emit('close')"
  >
    <div class="incident-detail-top">
      <div class="incident-badges">
        <StatusPill :status="incident.status" />
        <span class="severity-tag" :class="`severity-tag--${incident.severity}`">{{ incident.severity }}</span>
        <span class="mono muted">{{ incident.duration }}</span>
      </div>
      <div class="incident-components">
        <span>Affected</span>
        <strong v-for="member in members" :key="member">{{ member }}</strong>
      </div>
    </div>

    <p class="incident-detail-summary">{{ incident.summary }}</p>

    <div class="incident-timeline">
      <div class="timeline-head">
        <span class="eyebrow">Timeline</span>
        <span class="mono muted">{{ incident.updates.length }} updates</span>
      </div>
      <ol>
        <li v-for="(entry, index) in [...incident.updates].reverse()" :key="`${entry.at}-${index}`">
          <span class="timeline-dot" :class="{ 'is-current': index === 0 && incident.status !== 'resolved' }"></span>
          <div>
            <div class="timeline-meta"><strong>{{ entry.label }}</strong><span>{{ entry.at }}</span></div>
            <p>{{ entry.text }}</p>
          </div>
        </li>
      </ol>
    </div>

    <div v-if="incident.status !== 'resolved'" class="update-box">
      <label class="field">
        <span>Post an update</span>
        <textarea v-model="update" rows="3" placeholder="What changed since the last update?"></textarea>
      </label>
      <button type="button" class="button button--ghost button--small" @click="postUpdate">Post update</button>
    </div>

    <template #footer>
      <button type="button" class="button button--ghost" @click="emit('close')">Close</button>
      <button v-if="incident.status !== 'resolved'" type="button" class="button button--primary" @click="resolve">
        Mark resolved
      </button>
    </template>
  </AppModal>
</template>
