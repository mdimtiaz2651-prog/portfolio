<script setup>
import { computed, ref, watch } from 'vue'
import BrandMark from './BrandMark.vue'
import CommandPalette from './CommandPalette.vue'
import Icon from './Icon.vue'
import { navigate, route } from '../router'
import { showToast, signOut, state } from '../store'

const sidebarOpen = ref(false)

const links = [
  { label: 'Overview', to: '/app', icon: 'grid', group: 'Workspace' },
  { label: 'Customers', to: '/app/customers', icon: 'users', group: 'Workspace' },
  { label: 'Pipeline', to: '/app/pipeline', icon: 'funnel', group: 'Workspace' },
  { label: 'Automations', to: '/app/automations', icon: 'bolt', group: 'Workspace' },
  { label: 'Billing', to: '/app/billing', icon: 'card', group: 'Account' },
  { label: 'Settings', to: '/app/settings', icon: 'settings', group: 'Account' },
]

const titles = {
  '/app': 'Overview',
  '/app/customers': 'Customers',
  '/app/pipeline': 'Pipeline',
  '/app/automations': 'Automations',
  '/app/billing': 'Billing',
  '/app/settings': 'Settings',
}

const title = computed(() => titles[route.value] || 'Workspace')
const userInitials = computed(() => {
  const name = state.session?.fullName || state.session?.name || 'Demo User'
  return name.split(' ').filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
})

function go(to) {
  sidebarOpen.value = false
  navigate(to)
}

function logout() {
  signOut()
  navigate('/')
}

watch(route, () => { sidebarOpen.value = false })
</script>

<template>
  <div class="app-frame">
    <aside class="app-sidebar" :class="{ 'is-open': sidebarOpen }">
      <div class="sidebar-head">
        <button class="brand-button" @click="go('/app')"><BrandMark light /></button>
        <button class="icon-button sidebar-close" aria-label="Close menu" @click="sidebarOpen = false">
          <Icon name="close" :size="18" />
        </button>
      </div>

      <button class="workspace-switcher" @click="showToast('Workspace switching is a demo interaction', 'info')">
        <span class="workspace-avatar">VL</span>
        <span class="workspace-copy">
          <strong>Vela Labs</strong>
          <small>Scale plan</small>
        </span>
        <Icon name="chevronDown" :size="14" />
      </button>

      <nav class="sidebar-nav" aria-label="Workspace">
        <template v-for="group in ['Workspace', 'Account']" :key="group">
          <p class="sidebar-label">{{ group }}</p>
          <button
            v-for="link in links.filter((item) => item.group === group)"
            :key="link.to"
            class="sidebar-link"
            :class="{ 'is-active': route === link.to }"
            @click="go(link.to)"
          >
            <Icon :name="link.icon" :size="17" />
            <span>{{ link.label }}</span>
            <span v-if="link.label === 'Automations'" class="sidebar-dot"></span>
          </button>
        </template>
      </nav>

      <div class="sidebar-foot">
        <div class="upgrade-card">
          <span class="upgrade-card__icon"><Icon name="spark" :size="17" /></span>
          <strong>Unlock more signal</strong>
          <p>Forecasts, custom roles and unlimited history.</p>
          <button @click="go('/app/billing')">Explore Scale</button>
        </div>
        <div class="sidebar-user">
          <span class="avatar avatar--lime">{{ userInitials }}</span>
          <span class="sidebar-user__copy">
            <strong>{{ state.session.fullName || state.session.name }}</strong>
            <small>{{ state.session.email }}</small>
          </span>
          <button class="icon-button" aria-label="Sign out" title="Sign out" @click="logout">
            <Icon name="logout" :size="16" />
          </button>
        </div>
      </div>
    </aside>

    <div v-if="sidebarOpen" class="sidebar-scrim" @click="sidebarOpen = false"></div>

    <div class="app-body">
      <header class="app-topbar">
        <div class="topbar-left">
          <button class="icon-button mobile-menu" aria-label="Open menu" @click="sidebarOpen = true">
            <Icon name="menu" :size="19" />
          </button>
          <div class="breadcrumb">
            <span>Workspace</span>
            <Icon name="chevron" :size="12" />
            <strong>{{ title }}</strong>
          </div>
        </div>
        <div class="topbar-actions">
          <button class="search-trigger" @click="state.paletteOpen = true">
            <Icon name="search" :size="16" />
            <span>Search anything</span>
            <kbd>⌘ K</kbd>
          </button>
          <button class="icon-button notification-button" aria-label="Notifications" @click="showToast('You are all caught up', 'info')">
            <Icon name="bell" :size="18" />
            <span class="notification-dot"></span>
          </button>
          <button class="topbar-avatar" aria-label="Account" @click="go('/app/settings')">{{ userInitials }}</button>
        </div>
      </header>

      <main class="app-main">
        <slot />
      </main>
    </div>
  </div>
  <CommandPalette />
</template>
