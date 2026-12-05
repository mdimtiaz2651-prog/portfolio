<script setup>
import Icon from './Icon.vue'

defineProps({
  toast: { type: Object, default: null },
})
</script>

<template>
  <Transition name="toast">
    <div v-if="toast" class="toast" :class="`toast--${toast.tone}`" role="status">
      <span class="toast-icon">
        <Icon :name="toast.tone === 'success' ? 'check' : 'pulse'" :size="16" />
      </span>
      {{ toast.message }}
    </div>
  </Transition>
</template>
