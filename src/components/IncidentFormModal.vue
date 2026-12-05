<script setup>
import { reactive, ref } from 'vue'
import AppModal from './AppModal.vue'
import { useDevPulse } from '../data/store'

const emit = defineEmits(['close'])
const { state, createIncident } = useDevPulse()
const error = ref('')
const form = reactive({
  title: '',
  severity: 'major',
  component: state.monitors[0]?.id || '',
  summary: '',
})

function submit() {
  if (!form.title.trim() || !form.component) {
    error.value = 'A title and affected component are required.'
    return
  }
  createIncident({ ...form, title: form.title.trim(), summary: form.summary.trim() })
  emit('close')
}
</script>

<template>
  <AppModal title="Declare an incident" subtitle="Open a record, mark the affected service and tell the team what you know." @close="emit('close')">
    <form class="form-stack" @submit.prevent="submit">
      <label class="field">
        <span>Incident title</span>
        <input v-model="form.title" type="text" placeholder="e.g. Elevated checkout latency" autofocus />
      </label>
      <div class="field-row">
        <label class="field">
          <span>Severity</span>
          <select v-model="form.severity">
            <option value="minor">Minor</option>
            <option value="major">Major</option>
            <option value="critical">Critical</option>
          </select>
        </label>
        <label class="field">
          <span>Affected component</span>
          <select v-model="form.component">
            <option v-for="monitor in state.monitors" :key="monitor.id" :value="monitor.id">{{ monitor.name }}</option>
          </select>
        </label>
      </div>
      <label class="field">
        <span>First update</span>
        <textarea v-model="form.summary" rows="4" placeholder="What is happening, and what are you doing about it?"></textarea>
      </label>
      <p v-if="error" class="form-error">{{ error }}</p>
      <div class="modal-actions">
        <button type="button" class="button button--ghost" @click="emit('close')">Cancel</button>
        <button type="submit" class="button button--primary">Open incident</button>
      </div>
    </form>
  </AppModal>
</template>
