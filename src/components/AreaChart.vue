<script setup>
import { computed } from 'vue'

const props = defineProps({
  series: { type: Array, required: true },
  height: { type: Number, default: 236 },
})

const gradientId = `vela-area-${Math.random().toString(36).slice(2, 8)}`
const width = 760
const viewHeight = 280
const pad = { top: 18, right: 8, bottom: 28, left: 52 }

const values = computed(() => props.series.map((point) => point.value))
const max = computed(() => Math.ceil(Math.max(...values.value) * 1.18))
const min = computed(() => Math.floor(Math.min(...values.value) * 0.82))
const range = computed(() => Math.max(max.value - min.value, 1))

function x(index) {
  return pad.left + (index / Math.max(props.series.length - 1, 1)) * (width - pad.left - pad.right)
}

function y(value) {
  return pad.top + (1 - (value - min.value) / range.value) * (viewHeight - pad.top - pad.bottom)
}

const points = computed(() => props.series.map((point, index) => ({ ...point, x: x(index), y: y(point.value) })))
const line = computed(() => points.value.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x},${point.y}`).join(' '))
const area = computed(() => `${line.value} L${x(props.series.length - 1)},${viewHeight - pad.bottom} L${x(0)},${viewHeight - pad.bottom} Z`)
const grid = computed(() => [0, 1, 2, 3].map((index) => {
  const value = min.value + (range.value / 3) * index
  return { value, y: y(value) }
}).reverse())
const labels = computed(() => props.series.filter((_, index) => index % 2 === 0 || index === props.series.length - 1))
</script>

<template>
  <div class="area-chart" :style="{ '--chart-height': `${height}px` }">
    <svg :viewBox="`0 0 ${width} ${viewHeight}`" role="img" aria-label="Revenue trend chart">
      <defs>
        <linearGradient :id="gradientId" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#c6ff63" stop-opacity=".28" />
          <stop offset="100%" stop-color="#c6ff63" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g class="chart-grid">
        <line v-for="line in grid" :key="line.value" :x1="pad.left" :x2="width - pad.right" :y1="line.y" :y2="line.y" />
      </g>
      <g class="chart-axis">
        <text v-for="line in grid" :key="`label-${line.value}`" :x="0" :y="line.y + 4">${{ Math.round(line.value) }}k</text>
      </g>
      <path :d="area" :fill="`url(#${gradientId})`" />
      <path :d="line" class="chart-line" />
      <g class="chart-dots">
        <circle v-for="point in points" :key="point.label" :cx="point.x" :cy="point.y" r="3" />
        <circle :cx="points[points.length - 1].x" :cy="points[points.length - 1].y" r="6" class="chart-dot--last" />
      </g>
      <g class="chart-x">
        <text v-for="point in labels" :key="point.label" :x="x(series.indexOf(point))" :y="viewHeight - 5" text-anchor="middle">{{ point.label }}</text>
      </g>
    </svg>
  </div>
</template>
