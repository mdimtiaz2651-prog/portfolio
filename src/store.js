import { reactive, watch } from 'vue'
import {
  seedActivity,
  seedAutomations,
  seedCustomers,
  seedDeals,
  seedInvoices,
  seedTasks,
} from './data/seed'

const STORAGE_KEY = 'vela-workspace-v1'

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
  } catch {
    return null
  }
}

const saved = loadSaved()

if (saved?.session?.email === 'demo@vela.app') {
  saved.session.name = 'Imtiaz'
  saved.session.fullName = 'Md. Imtiaz'
}

export const state = reactive({
  session: saved?.session ?? null,
  customers: saved?.customers ?? seedCustomers,
  deals: saved?.deals ?? seedDeals,
  automations: saved?.automations ?? seedAutomations,
  invoices: saved?.invoices ?? seedInvoices,
  activity: seedActivity,
  tasks: saved?.tasks ?? seedTasks,
  toasts: [],
  paletteOpen: false,
})

function persist() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      session: state.session,
      customers: state.customers,
      deals: state.deals,
      automations: state.automations,
      tasks: state.tasks,
    }),
  )
}

watch(
  () => [state.session, state.customers, state.deals, state.automations, state.tasks],
  persist,
  { deep: true },
)

export function signIn(email) {
  const name = email.split('@')[0].replace(/[._-]/g, ' ')
  const displayName = name.replace(/\b\w/g, (letter) => letter.toUpperCase())
  const demo = email.toLowerCase() === 'demo@vela.app'
  state.session = {
    email,
    name: demo ? 'Imtiaz' : displayName,
    fullName: demo ? 'Md. Imtiaz' : displayName,
    company: 'Vela Labs',
    plan: 'Scale',
  }
}

export function signOut() {
  state.session = null
  state.paletteOpen = false
}

export function addCustomer(payload) {
  const company = payload.company.trim()
  const contact = payload.contact.trim()
  state.customers.unshift({
    id: `cus_${Date.now()}`,
    company,
    contact,
    email: payload.email.trim(),
    plan: payload.plan || 'Growth',
    mrr: Number(payload.mrr) || 0,
    status: payload.status || 'trial',
    health: payload.status === 'at_risk' ? 45 : 72,
    joined: 'Today',
    initials: company
      .split(' ')
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
    tone: 'lime',
    note: 'New account added from the customer workspace.',
  })
}

export function moveDeal(dealId, stage) {
  const deal = state.deals.find((item) => item.id === dealId)
  if (!deal || deal.stage === stage) return
  deal.stage = stage
  showToast(`${deal.company} moved to ${stage}`)
}

export function toggleAutomation(id) {
  const automation = state.automations.find((item) => item.id === id)
  if (!automation) return
  automation.active = !automation.active
  showToast(`${automation.name} ${automation.active ? 'activated' : 'paused'}`)
}

export function addAutomation(payload) {
  state.automations.unshift({
    id: `auto_${Date.now()}`,
    name: payload.name,
    description: payload.description || 'A new workflow for the revenue team.',
    trigger: payload.trigger || 'Manual trigger',
    action: payload.action || 'Notify the team',
    active: true,
    runs: 0,
    saved: '0h',
  })
}

export function completeTask(task) {
  task.done = !task.done
}

export function showToast(message, type = 'success') {
  const id = Date.now() + Math.random()
  state.toasts.push({ id, message, type })
  window.setTimeout(() => {
    state.toasts = state.toasts.filter((toast) => toast.id !== id)
  }, 3600)
}

export function money(value, compact = false) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
    notation: compact ? 'compact' : 'standard',
  }).format(value)
}

export function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function workspaceStats() {
  const customers = state.customers
  const mrr = customers
    .filter((customer) => customer.status !== 'churned')
    .reduce((total, customer) => total + customer.mrr, 0)
  const active = customers.filter((customer) => customer.status === 'active').length
  const atRisk = customers.filter((customer) => customer.status === 'at_risk').length
  const trials = customers.filter((customer) => customer.status === 'trial').length
  const planMix = ['Scale', 'Growth', 'Starter'].map((plan) => ({
    plan,
    count: customers.filter((customer) => customer.plan === plan).length,
  }))
  return { mrr, active, atRisk, trials, planMix, total: customers.length }
}
