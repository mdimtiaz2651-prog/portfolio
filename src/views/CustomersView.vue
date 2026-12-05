<script setup>
import { computed, reactive, ref } from 'vue'
import AppModal from '../components/AppModal.vue'
import CustomerDrawer from '../components/CustomerDrawer.vue'
import Icon from '../components/Icon.vue'
import { addCustomer, money, state, showToast } from '../store'

const search = ref('')
const statusFilter = ref('all')
const planFilter = ref('all')
const selected = ref(null)
const addOpen = ref(false)
const error = ref('')

const form = reactive({
  company: '',
  contact: '',
  email: '',
  plan: 'Growth',
  mrr: '2400',
  status: 'trial',
})

const filtered = computed(() => {
  const term = search.value.trim().toLowerCase()
  return state.customers.filter((customer) => {
    const matchesTerm = !term || `${customer.company} ${customer.contact} ${customer.email}`.toLowerCase().includes(term)
    const matchesStatus = statusFilter.value === 'all' || customer.status === statusFilter.value
    const matchesPlan = planFilter.value === 'all' || customer.plan === planFilter.value
    return matchesTerm && matchesStatus && matchesPlan
  })
})

const counts = computed(() => ({
  active: state.customers.filter((customer) => customer.status === 'active').length,
  atRisk: state.customers.filter((customer) => customer.status === 'at_risk').length,
  trial: state.customers.filter((customer) => customer.status === 'trial').length,
}))

function statusLabel(status) {
  return { active: 'Active', at_risk: 'At risk', trial: 'Trial', churned: 'Churned' }[status] || status
}

function openAdd() {
  Object.assign(form, { company: '', contact: '', email: '', plan: 'Growth', mrr: '2400', status: 'trial' })
  error.value = ''
  addOpen.value = true
}

function submit() {
  if (!form.company || !form.contact || !form.email) {
    error.value = 'Company, contact name and email are required.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    error.value = 'Enter a valid email address.'
    return
  }
  addCustomer(form)
  addOpen.value = false
  showToast(`${form.company} added to your workspace`)
}

function resetFilters() {
  search.value = ''
  statusFilter.value = 'all'
  planFilter.value = 'all'
}
</script>

<template>
  <div class="page customers-page">
    <header class="page-head">
      <div>
        <p class="eyebrow eyebrow--muted">Workspace · Accounts</p>
        <h1>Customers</h1>
        <p class="page-lede">Every account, every signal, in one place. Keep your team close to the customers who matter.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn--ghost" @click="showToast('Customer CSV export queued')"><Icon name="download" :size="15" /> Export</button>
        <button class="btn btn--lime" @click="openAdd"><Icon name="plus" :size="16" /> Add customer</button>
      </div>
    </header>

    <section class="mini-stat-row">
      <article><span>Total accounts</span><strong>{{ state.customers.length }}</strong><small>Across all plans</small></article>
      <article><span>Active</span><strong>{{ counts.active }}</strong><small class="text-lime">Healthy and growing</small></article>
      <article><span>At risk</span><strong>{{ counts.atRisk }}</strong><small class="text-rose">Needs a touchpoint</small></article>
      <article><span>In trial</span><strong>{{ counts.trial }}</strong><small class="text-sky">Watch activation</small></article>
    </section>

    <section class="panel table-panel">
      <header class="table-toolbar">
        <div class="table-toolbar__left">
          <label class="table-search">
            <Icon name="search" :size="16" />
            <input v-model="search" placeholder="Search accounts, contacts, email…" />
            <button v-if="search" class="table-search__clear" aria-label="Clear search" @click="search = ''"><Icon name="close" :size="13" /></button>
          </label>
          <div class="filter-control">
            <Icon name="filter" :size="14" />
            <select v-model="statusFilter" aria-label="Filter by status">
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="at_risk">At risk</option>
              <option value="trial">Trial</option>
              <option value="churned">Churned</option>
            </select>
          </div>
          <div class="filter-control">
            <select v-model="planFilter" aria-label="Filter by plan">
              <option value="all">All plans</option>
              <option value="Scale">Scale</option>
              <option value="Growth">Growth</option>
              <option value="Starter">Starter</option>
            </select>
          </div>
        </div>
        <span class="table-count">{{ filtered.length }} of {{ state.customers.length }}</span>
      </header>

      <div v-if="filtered.length" class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Account</th><th>Plan</th><th>Status</th><th>Health</th><th class="align-right">MRR</th><th>Joined</th><th></th></tr></thead>
          <tbody>
            <tr v-for="customer in filtered" :key="customer.id" tabindex="0" @click="selected = customer" @keydown.enter="selected = customer">
              <td><div class="table-account"><span class="avatar" :class="`avatar--${customer.tone}`">{{ customer.initials }}</span><span><strong>{{ customer.company }}</strong><small>{{ customer.contact }} · {{ customer.email }}</small></span></div></td>
              <td><span class="chip chip--plain">{{ customer.plan }}</span></td>
              <td><span class="status-pill" :class="`status-pill--${customer.status}`">{{ statusLabel(customer.status) }}</span></td>
              <td><div class="health-cell"><span class="health-track"><i :style="{ width: `${customer.health}%` }" :class="customer.health < 60 ? 'is-rose' : 'is-lime'"></i></span><small>{{ customer.health }}</small></div></td>
              <td class="align-right mono-cell">{{ money(customer.mrr) }}</td>
              <td class="muted-cell">{{ customer.joined }}</td>
              <td><button class="icon-button" aria-label="Open account" @click.stop="selected = customer"><Icon name="chevron" :size="15" /></button></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="empty-state">
        <span class="empty-icon"><Icon name="search" :size="22" /></span>
        <h3>No accounts found</h3>
        <p>Try a different search, or clear the filters to see the whole workspace.</p>
        <button class="btn btn--ghost btn--sm" @click="resetFilters">Clear filters</button>
      </div>
    </section>

    <AppModal :open="addOpen" title="Add a customer" subtitle="New account" @close="addOpen = false">
      <form class="stack-form" @submit.prevent="submit">
        <div class="field-grid">
          <label><span class="field-label">Company</span><input v-model="form.company" class="field" placeholder="Acme Labs" /></label>
          <label><span class="field-label">Contact name</span><input v-model="form.contact" class="field" placeholder="Alex Morgan" /></label>
        </div>
        <label><span class="field-label">Work email</span><input v-model="form.email" class="field" type="email" placeholder="alex@acme.com" /></label>
        <div class="field-grid field-grid--three">
          <label><span class="field-label">Plan</span><select v-model="form.plan" class="field"><option>Starter</option><option>Growth</option><option>Scale</option></select></label>
          <label><span class="field-label">Monthly revenue</span><input v-model="form.mrr" class="field" type="number" min="0" /></label>
          <label><span class="field-label">Status</span><select v-model="form.status" class="field"><option value="trial">Trial</option><option value="active">Active</option><option value="at_risk">At risk</option></select></label>
        </div>
        <p v-if="error" class="form-error"><Icon name="alert" :size="13" /> {{ error }}</p>
        <div class="form-actions"><button type="button" class="btn btn--ghost" @click="addOpen = false">Cancel</button><button class="btn btn--lime" type="submit">Add customer</button></div>
      </form>
    </AppModal>

    <CustomerDrawer :customer="selected" @close="selected = null" />
  </div>
</template>
