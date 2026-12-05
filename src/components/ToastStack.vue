<script setup>
import { state } from '../store'
import Icon from './Icon.vue'
</script>

<template>
  <div class="toast-stack" aria-live="polite">
    <TransitionGroup name="toast">
      <div v-for="toast in state.toasts" :key="toast.id" class="toast" :class="`toast--${toast.type}`">
        <span class="toast__icon"><Icon :name="toast.type === 'error' ? 'alert' : 'check'" :size="14" /></span>
        <span>{{ toast.message }}</span>
      </div>
    </TransitionGroup>
  </div>
</template>
