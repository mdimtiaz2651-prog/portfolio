<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  values: { type: Array, required: true },
  startLabel: { type: String, default: '—' },
  endLabel: { type: String, default: 'Now' },
  unit: { type: String, default: 'ms' },
})

const width = 720
const height = 252
const pad = { top: 16, right: 10, bottom: 28, left: 38 }
const hoverIndex = ref(null)

const bounds = computed(() => {
  const min = Math.min(...props.values)
  const max = Math.max(...props.values)
  const spread = max - min || 1
  return { min: Math.max(0, min - spread * 0.2), max: max + spread * 0.25 }
})

const coords = computed(() =>
  props.values.map((value, index) => {
    const x = pad.left + (index / (props.values.length - 1)) * (width - pad.left - pad.right)
    const y = pad.top + ((bounds.value.max - value) / (bounds.value.max - bounds.value.min)) * (height - pad.top - pad.bottom)
    return { x, y, value }
  }),
)

const line = computed(() => coords.value.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' '))

const area = computed(() => {
  const first = coords.value[0]
  const last = coords.value[coords.value.length - 1]
  return `${line.value} L${last.x.toFixed(1)} ${height - pad.bottom} L${first.x.toFixed(1)} ${height - pad.bottom} Z`
})

const yTicks = computed(() => {
  const { min, max } = bounds.value
  return [max, (max + min) / 2, min].map((value) => ({
    value: Math.round(value),
    y: pad.top + ((max - value) / (max - min)) * (height - pad.top - pad.bottom),
  }))
})

const hoverPoint = computed(() => (hoverIndex.value === null ? null : coords.value[hoverIndex.value]))

function onMove(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  const x = ((event.clientX - rect.left) / rect.width) * width
  const ratio = (x - pad.left) / (width - pad.left - pad.right)
  const index = Math.round(ratio * (props.values.length - 1))
  hoverIndex.value = Math.max(0, Math.min(props.values.length - 1, index))
}
</script>

<template>
  <div class="line-chart">
    <svg
      :viewBox="`0 0 ${width} ${height}`"
      role="img"
      aria-label="API latency over time"
      @mousemove="onMove"
      @mouseleave="hoverIndex = null"
    >
      <defs>
        <linearGradient id="devpulse-chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff5c35" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#ff5c35" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g class="chart-grid">
        <line v-for="tick in yTicks" :key="tick.value" :x1="pad.left" :x2="width - pad.right" :y1="tick.y" :y2="tick.y" />
      </g>
      <g class="chart-labels">
        <text v-for="tick in yTicks" :key="tick.value" :x="pad.left - 8" :y="tick.y + 3" text-anchor="end">{{ tick.value }}</text>
        <text :x="pad.left" :y="height - 7">{{ startLabel }}</text>
        <text :x="width - pad.right" :y="height - 7" text-anchor="end">{{ endLabel }}</text>
      </g>
      <path :d="area" fill="url(#devpulse-chart-fill)" />
      <path :d="line" class="chart-line" />
      <g v-if="hoverPoint" class="chart-hover">
        <line :x1="hoverPoint.x" :x2="hoverPoint.x" :y1="pad.top" :y2="height - pad.bottom" />
        <circle :cx="hoverPoint.x" :cy="hoverPoint.y" r="4" />
      </g>
    </svg>
    <div
      v-if="hoverPoint"
      class="chart-tooltip"
      :style="{ left: `${(hoverPoint.x / width) * 100}%`, top: `${(hoverPoint.y / height) * 100}%` }"
    >
      <strong>{{ hoverPoint.value }}{{ unit }}</strong>
      <span>p95 latency</span>
    </div>
  </div>
</template>
