<script setup>
import { computed, onMounted, watchEffect } from 'vue'
import AppShell from './components/AppShell.vue'
import ToastStack from './components/ToastStack.vue'
import LandingView from './views/LandingView.vue'
import LoginView from './views/LoginView.vue'
import DashboardView from './views/DashboardView.vue'
import CustomersView from './views/CustomersView.vue'
import PipelineView from './views/PipelineView.vue'
import AutomationsView from './views/AutomationsView.vue'
import BillingView from './views/BillingView.vue'
import SettingsView from './views/SettingsView.vue'
import NotFoundView from './views/NotFoundView.vue'
import { isAppRoute, navigate, route } from './router'
import { signIn, state } from './store'

const appViews = {
  '/app': DashboardView,
  '/app/customers': CustomersView,
  '/app/pipeline': PipelineView,
  '/app/automations': AutomationsView,
  '/app/billing': BillingView,
  '/app/settings': SettingsView,
}

const appView = computed(() => appViews[route.value] || NotFoundView)

watchEffect(() => {
  if (isAppRoute.value && !state.session) navigate('/login', { replace: true })
  if (route.value === '/login' && state.session) navigate('/app', { replace: true })
})

onMounted(() => {
  if (route.value === '/demo') {
    signIn('demo@vela.app')
    const next = new URLSearchParams(window.location.search).get('next')
    navigate(next?.startsWith('/app') ? next : '/app', { replace: true })
  }
})
</script>

<template>
  <LandingView v-if="route === '/'" />
  <LoginView v-else-if="route === '/login'" />
  <AppShell v-else-if="isAppRoute && state.session">
    <component :is="appView" />
  </AppShell>
  <div v-else-if="route === '/demo'" class="route-loading">Opening the demo…</div>
  <NotFoundView v-else />
  <ToastStack />
</template>
