<script setup>
import { computed } from 'vue'

const props = defineProps({
  values: { type: Array, required: true },
  width: { type: Number, default: 84 },
  height: { type: Number, default: 26 },
  tone: { type: String, default: 'green' },
})

const points = computed(() => {
  const min = Math.min(...props.values)
  const max = Math.max(...props.values)
  const span = max - min || 1
  return props.values
    .map((value, index) => {
      const x = (index / (props.values.length - 1)) * (props.width - 2) + 1
      const y = props.height - 2 - ((value - min) / span) * (props.height - 4)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
})
</script>

<template>
  <svg
    class="sparkline"
    :class="`sparkline--${tone}`"
    :width="width"
    :height="height"
    :viewBox="`0 0 ${width} ${height}`"
    aria-hidden="true"
  >
    <polyline :points="points" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>
