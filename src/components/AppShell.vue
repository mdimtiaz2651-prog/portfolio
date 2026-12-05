<script setup>
import { computed, ref } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  active: { type: String, default: 'overview' },
  openIncidents: { type: Number, default: 0 },
})

const emit = defineEmits(['navigate'])
const mobileOpen = ref(false)

const nav = [
  { id: 'overview', label: 'Overview', icon: 'grid', hint: 'Command center' },
  { id: 'monitors', label: 'Monitors', icon: 'monitor', hint: 'Endpoint health' },
  { id: 'incidents', label: 'Incidents', icon: 'alert', hint: 'Incident log' },
  { id: 'status', label: 'Status page', icon: 'globe', hint: 'Public view' },
  { id: 'settings', label: 'Settings', icon: 'settings', hint: 'Alerts & checks' },
]

const activeLabel = computed(() => nav.find((item) => item.id === props.active)?.label || 'Overview')

function go(id) {
  mobileOpen.value = false
  emit('navigate', id)
}
</script>

<template>
  <div class="shell">
    <aside class="sidebar" :class="{ 'sidebar--open': mobileOpen }">
      <div class="sidebar-brand">
        <span class="brand-symbol"><Icon name="pulse" :size="18" /></span>
        <div>
          <strong>DevPulse</strong>
          <span>Operations console</span>
        </div>
        <button type="button" class="sidebar-close" aria-label="Close navigation" @click="mobileOpen = false">
          <Icon name="close" :size="18" />
        </button>
      </div>

      <div class="workspace-switch">
        <span class="workspace-mark">DP</span>
        <div>
          <strong>DevPulse Cloud</strong>
          <span>Production workspace</span>
        </div>
        <Icon name="chevron" :size="14" />
      </div>

      <nav class="sidebar-nav" aria-label="Main navigation">
        <button
          v-for="item in nav"
          :key="item.id"
          type="button"
          :class="{ 'is-active': active === item.id }"
          @click="go(item.id)"
        >
          <Icon :name="item.icon" :size="17" />
          <span>{{ item.label }}</span>
          <em v-if="item.id === 'incidents' && openIncidents" class="nav-count">{{ openIncidents }}</em>
          <small v-else>{{ item.hint }}</small>
        </button>
      </nav>

      <div class="sidebar-foot">
        <div class="region-card">
          <span class="live-dot"></span>
          <div>
            <strong>6 regions reporting</strong>
            <span>Checks every 30 seconds</span>
          </div>
        </div>
        <div class="sidebar-user">
          <span class="avatar">MI</span>
          <div>
            <strong>Md. Imtiaz</strong>
            <span>Workspace owner</span>
          </div>
          <button type="button" class="icon-button icon-button--dark" aria-label="Account menu">
            <Icon name="chevron" :size="14" />
          </button>
        </div>
      </div>
    </aside>

    <div v-if="mobileOpen" class="sidebar-scrim" @click="mobileOpen = false"></div>

    <div class="shell-main">
      <header class="topbar">
        <button type="button" class="mobile-menu" aria-label="Open navigation" @click="mobileOpen = true">
          <span></span><span></span>
        </button>
        <div class="breadcrumb">
          <span>Workspace</span>
          <i>/</i>
          <strong>{{ activeLabel }}</strong>
        </div>
        <div class="topbar-actions">
          <span class="live-pill"><i></i> Live checks</span>
          <button type="button" class="icon-button has-dot" aria-label="Notifications">
            <Icon name="bell" :size="17" />
            <em></em>
          </button>
          <span class="topbar-avatar">MI</span>
        </div>
      </header>

      <main class="page">
        <slot />
      </main>
    </div>
  </div>
</template>
