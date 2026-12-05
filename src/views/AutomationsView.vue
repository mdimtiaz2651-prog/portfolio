<script setup>
import { computed, reactive, ref } from 'vue'
import AppModal from '../components/AppModal.vue'
import Icon from '../components/Icon.vue'
import { addAutomation, showToast, state, toggleAutomation } from '../store'

const addOpen = ref(false)
const error = ref('')
const form = reactive({ name: '', description: '', trigger: '', action: '' })

const activeCount = computed(() => state.automations.filter((automation) => automation.active).length)
const totalRuns = computed(() => state.automations.reduce((total, automation) => total + automation.runs, 0))

function openAdd() {
  Object.assign(form, { name: '', description: '', trigger: '', action: '' })
  error.value = ''
  addOpen.value = true
}

function submit() {
  if (!form.name) {
    error.value = 'Give your automation a name.'
    return
  }
  addAutomation(form)
  addOpen.value = false
  showToast(`${form.name} is live`)
}
</script>

<template>
  <div class="page automations-page">
    <header class="page-head">
      <div>
        <p class="eyebrow eyebrow--muted">Workspace · Workflows</p>
        <h1>Automations</h1>
        <p class="page-lede">Small, deliberate workflows that keep revenue moving while your team does the human work.</p>
      </div>
      <div class="page-actions"><button class="btn btn--lime" @click="openAdd"><Icon name="plus" :size="16" /> New automation</button></div>
    </header>

    <section class="automation-stats">
      <article><span class="stat-icon"><Icon name="bolt" :size="16" /></span><div><strong>{{ activeCount }}</strong><span>Active workflows</span></div></article>
      <article><span class="stat-icon"><Icon name="play" :size="16" /></span><div><strong>{{ totalRuns }}</strong><span>Runs this month</span></div></article>
      <article><span class="stat-icon"><Icon name="clock" :size="16" /></span><div><strong>46h</strong><span>Time saved</span></div></article>
      <article><span class="stat-icon"><Icon name="shield" :size="16" /></span><div><strong>99.8%</strong><span>Success rate</span></div></article>
    </section>

    <section class="automation-layout">
      <div class="automation-list">
        <article v-for="automation in state.automations" :key="automation.id" class="automation-card" :class="{ 'is-paused': !automation.active }">
          <div class="automation-card__icon"><Icon name="bolt" :size="18" /></div>
          <div class="automation-card__main">
            <div class="automation-card__title"><h3>{{ automation.name }}</h3><span class="automation-state" :class="{ 'is-on': automation.active }">{{ automation.active ? 'Active' : 'Paused' }}</span></div>
            <p>{{ automation.description }}</p>
            <div class="automation-flow">
              <span class="flow-chip"><Icon name="play" :size="11" /> {{ automation.trigger }}</span>
              <Icon name="arrowRight" :size="13" />
              <span class="flow-chip flow-chip--action"><Icon name="bolt" :size="11" /> {{ automation.action }}</span>
            </div>
            <div class="automation-card__foot"><span>{{ automation.runs }} runs</span><span>·</span><span>Saved {{ automation.saved }}</span><button class="text-button" @click="showToast(`${automation.name} queued to run now`)"><Icon name="play" :size="12" /> Run now</button></div>
          </div>
          <button class="toggle" :class="{ 'is-on': automation.active }" :aria-label="`${automation.active ? 'Pause' : 'Activate'} ${automation.name}`" @click="toggleAutomation(automation.id)"><span></span></button>
        </article>
      </div>

      <aside class="automation-aside">
        <article class="panel playbook-card">
          <span class="playbook-icon"><Icon name="spark" :size="18" /></span>
          <p class="eyebrow eyebrow--muted">Suggested play</p>
          <h2>Win back quiet accounts.</h2>
          <p>Accounts with a 40% drop in weekly activity are 3× more likely to churn. Start a save sequence before the renewal window.</p>
          <button class="btn btn--ghost btn--sm" @click="openAdd"><Icon name="plus" :size="14" /> Build this workflow</button>
        </article>
        <article class="panel guardrail-card">
          <div class="guardrail-head"><span class="stat-icon"><Icon name="shield" :size="16" /></span><h3>Guardrails</h3></div>
          <p>Every automation respects your workspace permissions and sends a full audit trail.</p>
          <div class="guardrail-list"><span><Icon name="check" :size="13" /> Human approval for billing</span><span><Icon name="check" :size="13" /> Quiet hours respected</span><span><Icon name="check" :size="13" /> Slack + email fallback</span></div>
        </article>
      </aside>
    </section>

    <AppModal :open="addOpen" title="New automation" subtitle="Workflow builder" @close="addOpen = false">
      <form class="stack-form" @submit.prevent="submit">
        <label><span class="field-label">Name</span><input v-model="form.name" class="field" placeholder="Expansion signal" /></label>
        <label><span class="field-label">Description</span><textarea v-model="form.description" class="field" rows="3" placeholder="What should this workflow watch for?"></textarea></label>
        <div class="field-grid">
          <label><span class="field-label">When</span><input v-model="form.trigger" class="field" placeholder="Usage > 80% for 7 days" /></label>
          <label><span class="field-label">Then</span><input v-model="form.action" class="field" placeholder="Create task for CSM" /></label>
        </div>
        <p v-if="error" class="form-error"><Icon name="alert" :size="13" /> {{ error }}</p>
        <div class="form-actions"><button type="button" class="btn btn--ghost" @click="addOpen = false">Cancel</button><button class="btn btn--lime" type="submit">Create automation</button></div>
      </form>
    </AppModal>
  </div>
</template>
