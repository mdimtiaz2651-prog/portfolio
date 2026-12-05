<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, default: 'operational' },
  label: { type: String, default: '' },
})

const tone = computed(() => {
  if (['operational', 'resolved', 'success'].includes(props.status)) return 'green'
  if (['degraded', 'monitoring', 'minor', 'investigating'].includes(props.status)) return 'amber'
  return 'red'
})

const text = computed(
  () =>
    props.label ||
    {
      operational: 'Operational',
      degraded: 'Degraded',
      outage: 'Outage',
      maintenance: 'Maintenance',
      resolved: 'Resolved',
      monitoring: 'Monitoring',
      investigating: 'Investigating',
      identified: 'Identified',
      minor: 'Minor',
      major: 'Major',
      critical: 'Critical',
    }[props.status] ||
    props.status,
)
</script>

<template>
  <span class="status-pill" :class="`status-pill--${tone}`">
    <i aria-hidden="true"></i>
    {{ text }}
  </span>
</template>
