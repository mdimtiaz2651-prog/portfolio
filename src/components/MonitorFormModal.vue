<script setup>
import { reactive, ref } from 'vue'
import AppModal from './AppModal.vue'
import { useDevPulse } from '../data/store'

const emit = defineEmits(['close'])
const { addMonitor } = useDevPulse()
const error = ref('')
const form = reactive({
  name: '',
  url: '',
  method: 'GET',
  group: 'Platform',
  interval: '30s',
})

function submit() {
  if (!form.name.trim() || !form.url.trim()) {
    error.value = 'Give the monitor a name and a URL.'
    return
  }
  addMonitor({ ...form, name: form.name.trim(), url: form.url.trim() })
  emit('close')
}
</script>

<template>
  <AppModal title="Add a monitor" subtitle="Start checking a new endpoint. Checks begin from all six regions." @close="emit('close')">
    <form class="form-stack" @submit.prevent="submit">
      <div class="field-row">
        <label class="field">
          <span>Monitor name</span>
          <input v-model="form.name" type="text" placeholder="e.g. Billing API" autofocus />
        </label>
        <label class="field">
          <span>Group</span>
          <select v-model="form.group">
            <option>Platform</option>
            <option>Commerce</option>
            <option>Web</option>
            <option>Infrastructure</option>
          </select>
        </label>
      </div>
      <label class="field">
        <span>Check URL</span>
        <input v-model="form.url" type="text" placeholder="https://api.example.com/health" />
      </label>
      <div class="field-row">
        <label class="field">
          <span>Method</span>
          <select v-model="form.method">
            <option>GET</option>
            <option>POST</option>
            <option>TCP</option>
          </select>
        </label>
        <label class="field">
          <span>Interval</span>
          <select v-model="form.interval">
            <option>15s</option>
            <option>30s</option>
            <option>60s</option>
            <option>5m</option>
          </select>
        </label>
      </div>
      <p v-if="error" class="form-error">{{ error }}</p>
      <div class="modal-actions">
        <button type="button" class="button button--ghost" @click="emit('close')">Cancel</button>
        <button type="submit" class="button button--primary">Start monitoring</button>
      </div>
    </form>
  </AppModal>
</template>
