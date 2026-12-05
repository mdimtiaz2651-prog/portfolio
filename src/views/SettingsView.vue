<script setup>
import { reactive, ref } from 'vue'
import Icon from '../components/Icon.vue'
import { showToast, state } from '../store'

const profile = reactive({
  name: state.session?.fullName || state.session?.name || 'Demo User',
  email: state.session?.email || 'demo@vela.app',
  company: 'Vela Labs',
  timezone: 'Asia/Dhaka (GMT+6)',
})

const notifications = reactive({
  weeklyDigest: true,
  expansion: true,
  churn: true,
  product: false,
})

const inviteEmail = ref('')
const team = [
  { name: 'Maya Chen', email: 'maya@vela.app', role: 'Admin', initials: 'MC', tone: 'lime', status: 'Online' },
  { name: 'Omar Haddad', email: 'omar@vela.app', role: 'Analyst', initials: 'OH', tone: 'sky', status: 'Online' },
  { name: 'Priya Nair', email: 'priya@vela.app', role: 'Member', initials: 'PN', tone: 'peach', status: 'Away' },
  { name: 'Lucas Silva', email: 'lucas@vela.app', role: 'Member', initials: 'LS', tone: 'mint', status: 'Offline' },
]

function saveProfile() {
  state.session.fullName = profile.name
  state.session.company = profile.company
  showToast('Profile changes saved')
}

function invite() {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail.value)) {
    showToast('Enter a valid email to invite a teammate', 'error')
    return
  }
  showToast(`Invitation sent to ${inviteEmail.value}`)
  inviteEmail.value = ''
}

function saveNotifications() {
  showToast('Notification preferences updated')
}
</script>

<template>
  <div class="page settings-page">
    <header class="page-head">
      <div>
        <p class="eyebrow eyebrow--muted">Account · Settings</p>
        <h1>Settings</h1>
        <p class="page-lede">The small details that make the workspace feel like yours.</p>
      </div>
      <div class="page-actions"><span class="save-state"><span class="live-dot"></span> All changes saved</span></div>
    </header>

    <div class="settings-layout">
      <aside class="settings-nav">
        <a href="#profile" class="is-active"><Icon name="users" :size="16" /> Profile</a>
        <a href="#team"><Icon name="users" :size="16" /> Team</a>
        <a href="#notifications"><Icon name="bell" :size="16" /> Notifications</a>
        <a href="#security"><Icon name="shield" :size="16" /> Security</a>
      </aside>

      <div class="settings-content">
        <section id="profile" class="panel settings-card">
          <header class="settings-card__head"><div><h2>Profile</h2><p>How you show up across the workspace.</p></div></header>
          <div class="profile-row"><span class="avatar avatar--xl avatar--lime">{{ profile.name.split(' ').map((part) => part[0]).join('').slice(0, 2) }}</span><div><strong>{{ profile.name }}</strong><p>{{ profile.email }}</p><button class="text-button" @click="showToast('Avatar upload is a demo interaction', 'info')">Change photo</button></div></div>
          <form class="stack-form" @submit.prevent="saveProfile">
            <div class="field-grid"><label><span class="field-label">Full name</span><input v-model="profile.name" class="field" /></label><label><span class="field-label">Email</span><input v-model="profile.email" class="field" type="email" /></label></div>
            <div class="field-grid"><label><span class="field-label">Company</span><input v-model="profile.company" class="field" /></label><label><span class="field-label">Timezone</span><select v-model="profile.timezone" class="field"><option>Asia/Dhaka (GMT+6)</option><option>Europe/London (GMT+1)</option><option>America/New_York (GMT−4)</option></select></label></div>
            <div class="form-actions"><button type="submit" class="btn btn--lime">Save changes</button></div>
          </form>
        </section>

        <section id="team" class="panel settings-card">
          <header class="settings-card__head"><div><h2>Team</h2><p>People with access to this workspace.</p></div><span class="chip">{{ team.length }} members</span></header>
          <div class="team-list">
            <div v-for="member in team" :key="member.email" class="team-row"><span class="avatar" :class="`avatar--${member.tone}`">{{ member.initials }}</span><span class="team-row__main"><strong>{{ member.name }}</strong><small>{{ member.email }}</small></span><span class="team-status"><i :class="member.status.toLowerCase()"></i>{{ member.status }}</span><span class="chip chip--plain">{{ member.role }}</span><button class="icon-button" aria-label="Member options" @click="showToast('Member options are a demo interaction', 'info')"><Icon name="more" :size="15" /></button></div>
          </div>
          <form class="invite-row" @submit.prevent="invite"><Icon name="mail" :size="16" /><input v-model="inviteEmail" type="email" placeholder="teammate@company.com" /><button class="btn btn--ghost btn--sm" type="submit">Invite</button></form>
        </section>

        <section id="notifications" class="panel settings-card">
          <header class="settings-card__head"><div><h2>Notifications</h2><p>Choose what reaches you, and what waits.</p></div></header>
          <div class="toggle-list">
            <label class="toggle-row"><span><strong>Weekly revenue digest</strong><small>A Monday summary of the metrics that matter.</small></span><input v-model="notifications.weeklyDigest" type="checkbox" /><i></i></label>
            <label class="toggle-row"><span><strong>Expansion signals</strong><small>When an account crosses a usage threshold.</small></span><input v-model="notifications.expansion" type="checkbox" /><i></i></label>
            <label class="toggle-row"><span><strong>Churn risk alerts</strong><small>When an account's health drops below 50.</small></span><input v-model="notifications.churn" type="checkbox" /><i></i></label>
            <label class="toggle-row"><span><strong>Product updates</strong><small>New features and changelog notes.</small></span><input v-model="notifications.product" type="checkbox" /><i></i></label>
          </div>
          <div class="form-actions"><button class="btn btn--lime" @click="saveNotifications">Save preferences</button></div>
        </section>

        <section id="security" class="panel settings-card">
          <header class="settings-card__head"><div><h2>Security</h2><p>Keep the workspace protected.</p></div><span class="status-pill status-pill--active">Protected</span></header>
          <div class="security-row"><span class="stat-icon"><Icon name="shield" :size="17" /></span><div><strong>Two-factor authentication</strong><p>Add an extra layer of protection to your account.</p></div><button class="btn btn--ghost btn--sm" @click="showToast('Two-factor setup opened', 'info')">Enable</button></div>
          <div class="security-row"><span class="stat-icon"><Icon name="globe" :size="17" /></span><div><strong>Active sessions</strong><p>2 sessions across web and mobile.</p></div><button class="btn btn--ghost btn--sm" @click="showToast('Session manager is a demo interaction', 'info')">Review</button></div>
        </section>
      </div>
    </div>
  </div>
</template>
