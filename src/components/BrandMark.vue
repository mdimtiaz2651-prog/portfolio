<script setup>
defineProps({
  light: { type: Boolean, default: false },
  compact: { type: Boolean, default: false },
})
</script>

<template>
  <span class="brand" :class="{ 'brand--light': light }">
    <span class="brand__mark">
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M6 7h6.4l3.6 11.2L19.6 7H26L17.6 27h-5.2L6 7Z" fill="currentColor" />
        <circle cx="25.5" cy="7.5" r="2.5" fill="#0b0f0e" />
      </svg>
    </span>
    <span v-if="!compact" class="brand__word">vela</span>
  </span>
</template>
