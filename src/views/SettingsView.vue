<script setup>
import { reactive, ref } from 'vue'
import Icon from '../components/Icon.vue'
import { useDevPulse } from '../data/store'

const { state, saveSettings, notify } = useDevPulse()
const form = reactive({ ...state.settings })
const saved = ref(false)

function save() {
  saveSettings(form)
  saved.value = true
  window.setTimeout(() => {
    saved.value = false
  }, 2200)
}

function copyKey() {
  navigator.clipboard?.writeText('dp_live_8f3a••••••••••••6b21')
  notify('API key copied')
}
</script>

<template>
  <div class="view">
    <header class="page-head">
      <div>
        <span class="eyebrow">Settings</span>
        <h1>Make the pager behave.</h1>
        <p>Check frequency, alert routing and the people who get woken up.</p>
      </div>
      <div class="head-actions">
        <button type="button" class="button button--primary" @click="save">
          <Icon :name="saved ? 'check' : 'settings'" :size="16" /> {{ saved ? 'Saved' : 'Save changes' }}
        </button>
      </div>
    </header>

    <div class="settings-grid">
      <section class="panel settings-panel">
        <header class="panel-head">
          <div>
            <span class="eyebrow">Monitoring</span>
            <h3>Check behaviour</h3>
          </div>
        </header>
        <label class="field">
          <span>Default check interval</span>
          <select v-model="form.interval">
            <option>15 seconds</option>
            <option>30 seconds</option>
            <option>60 seconds</option>
            <option>5 minutes</option>
          </select>
          <small>New monitors inherit this interval. Existing monitors keep their own.</small>
        </label>
        <div class="setting-row">
          <div>
            <strong>Confirm before alerting</strong>
            <span>Require two consecutive failures from different regions.</span>
          </div>
          <button type="button" class="toggle" :class="{ 'is-on': form.confirm }" role="switch" :aria-checked="form.confirm" @click="form.confirm = !form.confirm">
            <span></span>
          </button>
        </div>
        <div class="setting-row">
          <div>
            <strong>Maintenance mode</strong>
            <span>Pause alerts while a planned window is open.</span>
          </div>
          <button type="button" class="toggle" :class="{ 'is-on': form.maintenance }" role="switch" :aria-checked="form.maintenance" @click="form.maintenance = !form.maintenance"><span></span></button>
        </div>
        <div class="region-list">
          <span>Frankfurt</span><span>Virginia</span><span>Singapore</span><span>São Paulo</span><span>Mumbai</span><span>Sydney</span>
        </div>
      </section>

      <section class="panel settings-panel">
        <header class="panel-head">
          <div>
            <span class="eyebrow">Alerting</span>
            <h3>Where the signal goes</h3>
          </div>
        </header>
        <label class="field">
          <span>On-call email</span>
          <input v-model="form.email" type="email" />
        </label>
        <div class="setting-row">
          <div><strong>Email alerts</strong><span>Open, acknowledge and resolve events.</span></div>
          <button type="button" class="toggle" :class="{ 'is-on': form.emailAlerts }" role="switch" :aria-checked="form.emailAlerts" @click="form.emailAlerts = !form.emailAlerts"><span></span></button>
        </div>
        <div class="setting-row">
          <div><strong>Slack alerts</strong><span>Post to #devpulse-alerts.</span></div>
          <button type="button" class="toggle" :class="{ 'is-on': form.slackAlerts }" role="switch" :aria-checked="form.slackAlerts" @click="form.slackAlerts = !form.slackAlerts"><span></span></button>
        </div>
        <div class="setting-row">
          <div><strong>Recovery notices</strong><span>Tell the channel when a monitor recovers.</span></div>
          <button type="button" class="toggle" :class="{ 'is-on': form.recoveryAlerts }" role="switch" :aria-checked="form.recoveryAlerts" @click="form.recoveryAlerts = !form.recoveryAlerts"><span></span></button>
        </div>
      </section>
    </div>

    <section class="panel api-panel">
      <div class="api-copy">
        <span class="eyebrow">API access</span>
        <h3>Bring your own checks</h3>
        <p>Push custom events and read monitor state from the DevPulse API. Keys are scoped to this workspace.</p>
      </div>
      <div class="api-key">
        <code>dp_live_8f3a••••••••••••6b21</code>
        <button type="button" class="icon-button" aria-label="Copy API key" @click="copyKey"><Icon name="external" :size="16" /></button>
      </div>
    </section>

    <section class="plan-strip">
      <div>
        <span class="eyebrow">Workspace plan</span>
        <h3>Scale · $49/month</h3>
        <p>8 monitors, 6 regions, unlimited subscribers and 90-day retention.</p>
      </div>
      <button type="button" class="button button--ghost" @click="notify('Billing portal opened')">Manage billing</button>
    </section>
  </div>
</template>
