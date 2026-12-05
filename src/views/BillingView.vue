<script setup>
import { computed, ref } from 'vue'
import Icon from '../components/Icon.vue'
import { money, showToast, state } from '../store'

const plans = [
  { name: 'Starter', price: 0, seats: '3 seats', detail: 'Core dashboard' },
  { name: 'Growth', price: 79, seats: '10 seats', detail: 'Customers & pipeline' },
  { name: 'Scale', price: 249, seats: 'Unlimited seats', detail: 'Forecasting & cohorts' },
]
const selectedPlan = ref('Scale')
const billingCycle = ref('monthly')

const paid = computed(() => state.invoices.filter((invoice) => invoice.status === 'paid').length)
const outstanding = computed(() => state.invoices.filter((invoice) => invoice.status !== 'paid').reduce((total, invoice) => total + invoice.amount, 0))
const nextInvoice = computed(() => state.invoices.filter((invoice) => invoice.status !== 'paid')[0])

function changePlan(plan) {
  selectedPlan.value = plan.name
  showToast(`${plan.name} selected — billing changes are a demo interaction`, 'info')
}

function statusLabel(status) {
  return { paid: 'Paid', open: 'Open', overdue: 'Overdue' }[status] || status
}
</script>

<template>
  <div class="page billing-page">
    <header class="page-head">
      <div>
        <p class="eyebrow eyebrow--muted">Account · Billing</p>
        <h1>Billing</h1>
        <p class="page-lede">A clean view of what you pay for, what you use and what comes next.</p>
      </div>
      <div class="page-actions"><button class="btn btn--ghost" @click="showToast('Opening the billing portal…', 'info')"><Icon name="external" :size="15" /> Billing portal</button><button class="btn btn--lime" @click="showToast('Payment method form opened', 'info')"><Icon name="card" :size="15" /> Update payment</button></div>
    </header>

    <section class="billing-grid">
      <article class="panel current-plan">
        <div class="panel-head"><div><h2>Current plan</h2><p>Renews on April 01, 2026</p></div><span class="status-pill status-pill--active">Active</span></div>
        <div class="current-plan__main"><div><p class="eyebrow eyebrow--muted">Scale</p><strong>{{ money(249) }}<small>/month</small></strong><p>For revenue teams operating at pace.</p></div><span class="plan-orb"><Icon name="spark" :size="24" /></span></div>
        <div class="current-plan__meta"><span><Icon name="users" :size="14" /> Unlimited seats</span><span><Icon name="layers" :size="14" /> Forecasting & cohorts</span><span><Icon name="shield" :size="14" /> Priority support</span></div>
        <div class="billing-cycle"><span>Billing cycle</span><div class="segmented"><button :class="{ 'is-active': billingCycle === 'monthly' }" @click="billingCycle = 'monthly'">Monthly</button><button :class="{ 'is-active': billingCycle === 'yearly' }" @click="billingCycle = 'yearly'">Yearly <small>−20%</small></button></div></div>
      </article>

      <article class="panel usage-card">
        <div class="panel-head"><div><h2>Usage this cycle</h2><p>Resets in 12 days</p></div><Icon name="clock" :size="17" /></div>
        <div class="usage-row"><div><span>Active seats</span><strong>12 <small>/ unlimited</small></strong></div><span class="usage-track"><i style="width: 24%"></i></span></div>
        <div class="usage-row"><div><span>Automation runs</span><strong>574 <small>/ 5,000</small></strong></div><span class="usage-track"><i style="width: 11%"></i></span></div>
        <div class="usage-row"><div><span>Data history</span><strong>18 mo <small>/ unlimited</small></strong></div><span class="usage-track"><i style="width: 42%"></i></span></div>
        <div class="usage-callout"><Icon name="spark" :size="14" /><span>You are comfortably inside your plan. Nice.</span></div>
      </article>
    </section>

    <section class="panel invoices-panel">
      <div class="panel-head"><div><h2>Invoices</h2><p>{{ paid }} paid · {{ money(outstanding) }} outstanding</p></div><button class="text-button" @click="showToast('All invoices exported')">Download all <Icon name="download" :size="14" /></button></div>
      <div class="invoice-list">
        <div v-for="invoice in state.invoices" :key="invoice.id" class="invoice-row">
          <span class="invoice-icon"><Icon name="card" :size="15" /></span>
          <span class="invoice-id">{{ invoice.id }}</span>
          <span class="invoice-company">{{ invoice.company }}</span>
          <span class="invoice-date">{{ invoice.date }}</span>
          <span class="invoice-amount">{{ money(invoice.amount) }}</span>
          <span class="status-pill" :class="invoice.status === 'paid' ? 'status-pill--active' : invoice.status === 'overdue' ? 'status-pill--at_risk' : 'status-pill--trial'">{{ statusLabel(invoice.status) }}</span>
          <button class="icon-button" aria-label="Download invoice" @click="showToast(`${invoice.id} downloaded`)"><Icon name="download" :size="15" /></button>
        </div>
      </div>
    </section>

    <section class="plans-row">
      <article v-for="plan in plans" :key="plan.name" class="mini-plan" :class="{ 'is-current': selectedPlan === plan.name }">
        <div class="mini-plan__head"><h3>{{ plan.name }}</h3><span v-if="selectedPlan === plan.name" class="current-tag">Current</span></div>
        <strong>{{ plan.price ? money(plan.price) : 'Free' }}<small v-if="plan.price">/mo</small></strong>
        <span>{{ plan.seats }} · {{ plan.detail }}</span>
        <button class="btn btn--sm" :class="selectedPlan === plan.name ? 'btn--ghost' : 'btn--lime'" :disabled="selectedPlan === plan.name" @click="changePlan(plan)">{{ selectedPlan === plan.name ? 'Your plan' : 'Choose plan' }}</button>
      </article>
    </section>
  </div>
</template>
