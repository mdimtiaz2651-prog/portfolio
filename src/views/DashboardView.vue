<script setup>
import { computed } from 'vue'
import AreaChart from '../components/AreaChart.vue'
import Icon from '../components/Icon.vue'
import Sparkline from '../components/Sparkline.vue'
import { revenueSeries } from '../data/seed'
import { navigate } from '../router'
import { completeTask, money, showToast, state, workspaceStats } from '../store'

const stats = computed(() => workspaceStats())
const firstName = computed(() => {
  const name = state.session?.name?.split(' ')[0] || 'there'
  return name.endsWith('.') ? name : `${name}.`
})
const today = computed(() => new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }))

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
})

const topAccounts = computed(() => [...state.customers].sort((a, b) => b.mrr - a.mrr).slice(0, 5))

const stageTotals = computed(() => {
  const stages = ['Discovery', 'Demo', 'Proposal', 'Closing']
  return stages.map((stage) => {
    const deals = state.deals.filter((deal) => deal.stage === stage)
    return { stage, count: deals.length, value: deals.reduce((total, deal) => total + deal.value, 0) }
  })
})
const pipelineTotal = computed(() => state.deals.reduce((total, deal) => total + deal.value, 0))

const planTotal = computed(() => stats.value.planMix.reduce((total, plan) => total + plan.count, 0))
const scaleShare = computed(() => {
  const scale = state.customers.filter((customer) => customer.plan === 'Scale').reduce((total, customer) => total + customer.mrr, 0)
  const all = state.customers.reduce((total, customer) => total + customer.mrr, 0)
  return Math.round((scale / Math.max(all, 1)) * 100)
})
const planGradient = computed(() => {
  const colors = ['#c6ff63', '#6ee7f2', '#f6b98a']
  let cursor = 0
  const parts = stats.value.planMix.map((plan, index) => {
    const start = cursor
    cursor += (plan.count / Math.max(planTotal.value, 1)) * 100
    return `${colors[index]} ${start}% ${cursor}%`
  })
  return `conic-gradient(${parts.join(', ')})`
})

const openTasks = computed(() => state.tasks.filter((task) => !task.done).length)
const recentActivity = computed(() => state.activity.slice(0, 5))
</script>

<template>
  <div class="page dashboard-page">
    <header class="page-head">
      <div>
        <p class="eyebrow eyebrow--muted">{{ today }}</p>
        <h1>{{ greeting }}, {{ firstName }}</h1>
        <p class="page-lede">Here is the signal across your revenue workspace. You have <strong>{{ openTasks }} open tasks</strong> and one account that needs attention.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn--ghost" @click="showToast('Report queued — check your inbox')"><Icon name="download" :size="15" /> Export report</button>
        <button class="btn btn--lime" @click="navigate('/app/customers')"><Icon name="users" :size="15" /> View customers</button>
      </div>
    </header>

    <section class="stat-grid">
      <article class="stat-card stat-card--accent">
        <div class="stat-card__top"><span>Monthly recurring revenue</span><span class="stat-icon"><Icon name="card" :size="16" /></span></div>
        <strong class="stat-value">{{ money(stats.mrr) }}</strong>
        <div class="stat-card__foot"><span class="trend trend--up"><Icon name="arrowUpRight" :size="12" /> 12.4%</span><span>vs last month</span><Sparkline :values="[28, 34, 31, 42, 39, 47, 52, 50, 61, 66]" /></div>
      </article>
      <article class="stat-card">
        <div class="stat-card__top"><span>Active accounts</span><span class="stat-icon"><Icon name="users" :size="16" /></span></div>
        <strong class="stat-value">1,284</strong>
        <div class="stat-card__foot"><span class="trend trend--up"><Icon name="arrowUpRight" :size="12" /> 8.1%</span><span>vs last month</span><Sparkline :values="[38, 42, 41, 49, 46, 54, 58, 62, 60, 68]" /></div>
      </article>
      <article class="stat-card">
        <div class="stat-card__top"><span>Net revenue retention</span><span class="stat-icon"><Icon name="target" :size="16" /></span></div>
        <strong class="stat-value">118%</strong>
        <div class="stat-card__foot"><span class="trend trend--up"><Icon name="arrowUpRight" :size="12" /> 2.4%</span><span>vs last month</span><Sparkline :values="[52, 50, 55, 57, 54, 61, 63, 62, 68, 70]" /></div>
      </article>
      <article class="stat-card">
        <div class="stat-card__top"><span>Gross churn</span><span class="stat-icon"><Icon name="alert" :size="16" /></span></div>
        <strong class="stat-value">1.8%</strong>
        <div class="stat-card__foot"><span class="trend trend--good"><Icon name="arrowDown" :size="12" /> 0.4%</span><span>lower than February</span><Sparkline :values="[68, 64, 66, 59, 57, 52, 54, 48, 46, 42]" /></div>
      </article>
    </section>

    <section class="dashboard-grid dashboard-grid--primary">
      <article class="panel panel--chart">
        <header class="panel-head">
          <div><h2>Revenue pulse</h2><p>Recurring revenue across the workspace</p></div>
          <div class="panel-controls"><button class="mini-tab is-active">12 months</button><button class="mini-tab">30 days</button><button class="icon-button icon-button--bordered"><Icon name="more" :size="16" /></button></div>
        </header>
        <div class="chart-summary"><strong>{{ money(stats.mrr) }}</strong><span class="trend trend--up"><Icon name="arrowUpRight" :size="12" /> 12.4%</span><span>this month</span></div>
        <AreaChart :series="revenueSeries" />
        <div class="chart-legend"><span><i class="legend-dot legend-dot--lime"></i> Recurring revenue</span><span><i class="legend-dot legend-dot--muted"></i> Forecast</span></div>
      </article>

      <article class="panel panel--mix">
        <header class="panel-head"><div><h2>Plan mix</h2><p>Where revenue lives today</p></div><button class="icon-button icon-button--bordered"><Icon name="more" :size="16" /></button></header>
        <div class="mix-body">
          <div class="donut" :style="{ background: planGradient }"><span><strong>{{ planTotal }}</strong><small>accounts</small></span></div>
          <div class="mix-legend">
            <div><span><i class="legend-dot legend-dot--lime"></i> Scale</span><strong>{{ stats.planMix[0].count }}</strong></div>
            <div><span><i class="legend-dot legend-dot--sky"></i> Growth</span><strong>{{ stats.planMix[1].count }}</strong></div>
            <div><span><i class="legend-dot legend-dot--peach"></i> Starter</span><strong>{{ stats.planMix[2].count }}</strong></div>
          </div>
        </div>
        <div class="mix-note"><Icon name="spark" :size="14" /><span>Scale accounts now make up <strong>{{ scaleShare }}%</strong> of revenue.</span></div>
      </article>
    </section>

    <section class="dashboard-grid dashboard-grid--secondary">
      <article class="panel panel--accounts">
        <header class="panel-head"><div><h2>Top accounts</h2><p>By monthly recurring revenue</p></div><button class="text-button" @click="navigate('/app/customers')">View all <Icon name="arrowRight" :size="14" /></button></header>
        <div class="account-list">
          <button v-for="customer in topAccounts" :key="customer.id" class="account-row" @click="navigate('/app/customers')">
            <span class="avatar" :class="`avatar--${customer.tone}`">{{ customer.initials }}</span>
            <span class="account-row__main"><strong>{{ customer.company }}</strong><small>{{ customer.contact }} · {{ customer.plan }}</small></span>
            <span class="account-row__value">{{ money(customer.mrr) }}<small>/mo</small></span>
            <span class="health-pill" :class="customer.health < 60 ? 'health-pill--rose' : 'health-pill--lime'">{{ customer.health }}</span>
          </button>
        </div>
      </article>

      <article class="panel panel--pipeline">
        <header class="panel-head"><div><h2>Pipeline health</h2><p>{{ money(pipelineTotal, true) }} open pipeline</p></div><button class="text-button" @click="navigate('/app/pipeline')">Open board <Icon name="arrowRight" :size="14" /></button></header>
        <div class="stage-list">
          <div v-for="stage in stageTotals" :key="stage.stage" class="stage-row">
            <div class="stage-row__label"><span>{{ stage.stage }}</span><small>{{ stage.count }} deals</small></div>
            <div class="stage-track"><i :style="{ width: `${Math.max((stage.value / Math.max(...stageTotals.map((item) => item.value))) * 100, 8)}%` }"></i></div>
            <strong>{{ money(stage.value, true) }}</strong>
          </div>
        </div>
        <div class="pipeline-foot"><span><span class="live-dot"></span> Updated 2m ago</span><button class="text-button" @click="navigate('/app/pipeline')">Review board</button></div>
      </article>
    </section>

    <section class="dashboard-grid dashboard-grid--tertiary">
      <article class="panel panel--activity">
        <header class="panel-head"><div><h2>Latest activity</h2><p>Across your workspace</p></div><button class="icon-button icon-button--bordered" @click="showToast('Activity feed is live', 'info')"><Icon name="more" :size="16" /></button></header>
        <div class="activity-list">
          <div v-for="item in recentActivity" :key="item.id" class="activity-row">
            <span class="activity-icon" :class="`activity-icon--${item.tone}`"><Icon :name="item.type === 'payment' ? 'card' : item.type === 'trial' ? 'spark' : item.type === 'deal' ? 'funnel' : item.type === 'automation' ? 'bolt' : item.type === 'note' ? 'edit' : 'arrowUpRight'" :size="13" /></span>
            <span class="activity-row__text">{{ item.text }}</span>
            <small>{{ item.time }}</small>
          </div>
        </div>
      </article>

      <article class="panel panel--tasks">
        <header class="panel-head"><div><h2>Your focus</h2><p>{{ openTasks }} tasks left this week</p></div><button class="icon-button icon-button--bordered" @click="showToast('Task added to your focus list', 'info')"><Icon name="plus" :size="16" /></button></header>
        <div class="task-list">
          <label v-for="task in state.tasks" :key="task.id" class="task-row" :class="{ 'is-done': task.done }">
            <input type="checkbox" :checked="task.done" @change="completeTask(task)" />
            <span class="task-check"><Icon v-if="task.done" name="check" :size="11" /></span>
            <span class="task-title">{{ task.title }}</span>
            <small>{{ task.due }}</small>
          </label>
        </div>
        <button class="task-add" @click="showToast('Quick add is a demo interaction', 'info')"><Icon name="plus" :size="14" /> Add a task</button>
      </article>
    </section>
  </div>
</template>
