<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import Icon from './Icon.vue'
import { navigate } from '../router'
import { signOut, state, showToast } from '../store'

const query = ref('')
const activeIndex = ref(0)
const input = ref(null)

const actions = [
  { label: 'Go to overview', hint: 'Dashboard', icon: 'grid', run: () => navigate('/app') },
  { label: 'Open customers', hint: 'Workspace', icon: 'users', run: () => navigate('/app/customers') },
  { label: 'Open pipeline', hint: 'Workspace', icon: 'funnel', run: () => navigate('/app/pipeline') },
  { label: 'Open automations', hint: 'Workspace', icon: 'bolt', run: () => navigate('/app/automations') },
  { label: 'Review billing', hint: 'Account', icon: 'card', run: () => navigate('/app/billing') },
  { label: 'Open settings', hint: 'Account', icon: 'settings', run: () => navigate('/app/settings') },
  {
    label: 'Add a customer',
    hint: 'Action',
    icon: 'plus',
    run: () => {
      navigate('/app/customers')
      showToast('Use “Add customer” to create an account', 'info')
    },
  },
  {
    label: 'Copy demo sign-in',
    hint: 'Action',
    icon: 'mail',
    run: async () => {
      await navigator.clipboard?.writeText('demo@vela.app')
      showToast('demo@vela.app copied to clipboard')
    },
  },
  { label: 'Sign out', hint: 'Session', icon: 'logout', run: () => { signOut(); navigate('/') } },
]

const filtered = computed(() => {
  const term = query.value.trim().toLowerCase()
  if (!term) return actions
  return actions.filter((action) => `${action.label} ${action.hint}`.toLowerCase().includes(term))
})

function close() {
  state.paletteOpen = false
  query.value = ''
  activeIndex.value = 0
}

function execute(action) {
  if (!action) return
  close()
  action.run()
}

function onKeydown(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    state.paletteOpen = !state.paletteOpen
    return
  }
  if (!state.paletteOpen) return
  if (event.key === 'Escape') close()
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % Math.max(filtered.value.length, 1)
  }
  if (event.key === 'ArrowUp') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + filtered.value.length) % Math.max(filtered.value.length, 1)
  }
  if (event.key === 'Enter') execute(filtered.value[activeIndex.value])
}

watch(
  () => state.paletteOpen,
  async (open) => {
    if (open) {
      await nextTick()
      input.value?.focus()
    }
  },
)

watch(query, () => {
  activeIndex.value = 0
})

onMounted(() => window.addEventListener('keydown', onKeydown))
</script>

<template>
  <Transition name="palette">
    <div v-if="state.paletteOpen" class="palette-backdrop" @click.self="close">
      <section class="palette" role="dialog" aria-modal="true" aria-label="Command palette">
        <div class="palette__search">
          <Icon name="search" :size="18" />
          <input ref="input" v-model="query" placeholder="Search actions, pages, customers…" />
          <kbd>esc</kbd>
        </div>
        <div v-if="filtered.length" class="palette__list">
          <button
            v-for="(action, index) in filtered"
            :key="action.label"
            class="palette__item"
            :class="{ 'is-active': index === activeIndex }"
            @mouseenter="activeIndex = index"
            @click="execute(action)"
          >
            <span class="palette__icon"><Icon :name="action.icon" :size="16" /></span>
            <span class="palette__label">{{ action.label }}</span>
            <span class="palette__hint">{{ action.hint }}</span>
          </button>
        </div>
        <div v-else class="palette__empty">No actions match “{{ query }}”.</div>
        <footer class="palette__footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>⌘</kbd><kbd>K</kbd> toggle</span>
        </footer>
      </section>
    </div>
  </Transition>
</template>
