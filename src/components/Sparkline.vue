<script setup>
import { computed } from 'vue'

const props = defineProps({
  values: { type: Array, required: true },
  positive: { type: Boolean, default: true },
})

const path = computed(() => {
  const max = Math.max(...props.values)
  const min = Math.min(...props.values)
  const range = Math.max(max - min, 1)
  return props.values
    .map((value, index) => {
      const x = (index / Math.max(props.values.length - 1, 1)) * 88 + 3
      const y = 25 - ((value - min) / range) * 20
      return `${index === 0 ? 'M' : 'L'}${x},${y}`
    })
    .join(' ')
})
</script>

<template>
  <svg class="sparkline" :class="{ 'is-negative': !positive }" viewBox="0 0 94 30" aria-hidden="true">
    <path :d="path" />
  </svg>
</template>
