<script setup>
defineProps({
  type: { type: String, required: true },
})

const researchers = [
  { name: 'Rina Das', items: 8, tone: 'acid', width: '72%' },
  { name: 'Mizan Hossain', items: 6, tone: 'orange', width: '54%' },
  { name: 'Farhana Akter', items: 5, tone: 'cream', width: '45%' },
]

const rows = [
  { title: 'Transformer robustness', status: 'In progress', tone: 'progress', due: '12 Jun' },
  { title: 'Ablation study — v2', status: 'Blocked', tone: 'blocked', due: '18 Jun' },
  { title: 'Literature review', status: 'Done', tone: 'done', due: '02 Jun' },
]
</script>

<template>
  <div v-if="type === 'lumen'" class="visual visual--lumen">
    <div class="browser-frame">
      <div class="browser-top">
        <span class="browser-dots"><i></i><i></i><i></i></span>
        <span class="browser-url">lumen.store</span>
        <span class="browser-lock">⌁</span>
      </div>
      <div class="lumen-stage">
        <img
          class="lumen-shot lumen-shot--main"
          :src="'work/lumen-home.png'"
          alt="Lumen Store home page"
          loading="lazy"
          decoding="async"
        />
        <img
          class="lumen-shot lumen-shot--product"
          :src="'work/lumen-product.png'"
          alt="Lumen Store product page"
          loading="lazy"
          decoding="async"
        />
        <img
          class="lumen-shot lumen-shot--cart"
          :src="'work/lumen-cart.png'"
          alt="Lumen Store cart page"
          loading="lazy"
          decoding="async"
        />
        <span class="visual-tag visual-tag--otp">OTP auth</span>
        <span class="visual-tag visual-tag--cart">3 items</span>
      </div>
    </div>
    <div class="visual-caption">
      <span>01 / Storefront</span>
      <span>Vue 3 · Laravel 12</span>
    </div>
  </div>

  <div v-else-if="type === 'vela'" class="visual visual--vela">
    <div class="browser-frame browser-frame--vela">
      <div class="browser-top browser-top--vela">
        <span class="browser-dots"><i></i><i></i><i></i></span>
        <span class="browser-url">vela.app / overview</span>
        <span class="browser-lock">⌁</span>
      </div>
      <div class="vela-stage">
        <img
          class="vela-shot"
          :src="'work/vela-dashboard.png'"
          alt="Vela revenue intelligence dashboard"
          loading="lazy"
          decoding="async"
        />
        <span class="visual-tag visual-tag--mrr">MRR $64.2k</span>
      </div>
    </div>
    <div class="visual-caption">
      <span>03 / Revenue workspace</span>
      <span>Vue 3 · Vite</span>
    </div>
  </div>

  <div v-else-if="type === 'nexdi'" class="visual visual--nexdi">
    <div class="nexdi-window">
      <div class="nexdi-topbar">
        <span class="nexdi-mark">N</span>
        <span class="nexdi-name">Nexdi Team</span>
        <span class="nexdi-user">Operations</span>
      </div>
      <div class="nexdi-layout">
        <aside class="nexdi-nav" aria-hidden="true">
          <span class="is-active">Overview</span>
          <span>People</span>
          <span>Sites</span>
          <span>Shifts</span>
        </aside>
        <div class="nexdi-content">
          <div class="nexdi-heading">
            <div>
              <span class="nexdi-kicker">Today at a glance</span>
              <h4>Operations</h4>
            </div>
            <span class="nexdi-pill">3 sites live</span>
          </div>
          <div class="nexdi-cards">
            <div class="nexdi-card"><span>Staff on shift</span><strong>128</strong><small>of 142</small></div>
            <div class="nexdi-card"><span>Shift cover</span><strong>94%</strong><small>+3.2%</small></div>
            <div class="nexdi-card"><span>Open issues</span><strong>06</strong><small>2 urgent</small></div>
          </div>
          <div class="nexdi-rows">
            <div class="nexdi-row nexdi-row--head"><span>Site</span><span>Shift</span><span>Cover</span></div>
            <div class="nexdi-row"><span>Gulshan Kitchen</span><span>Morning</span><span class="nexdi-good">96%</span></div>
            <div class="nexdi-row"><span>Banani Counter</span><span>Evening</span><span class="nexdi-warn">88%</span></div>
            <div class="nexdi-row"><span>Dhanmondi Hub</span><span>Night</span><span class="nexdi-good">100%</span></div>
          </div>
        </div>
      </div>
    </div>
    <div class="visual-caption">
      <span>04 / Workforce operations</span>
      <span>Flutter · PHP · MySQL</span>
    </div>
  </div>


  <div v-else-if="type === 'devpulse'" class="visual visual--devpulse">
    <div class="browser-frame browser-frame--devpulse">
      <div class="browser-top browser-top--devpulse">
        <span class="browser-dots"><i></i><i></i><i></i></span>
        <span class="browser-url">devpulse.app / overview</span>
        <span class="browser-lock">⌁</span>
      </div>
      <div class="devpulse-stage">
        <img
          class="devpulse-shot"
          :src="'work/devpulse-dashboard.png'"
          alt="DevPulse API monitoring operations console"
          loading="lazy"
          decoding="async"
        />
        <span class="visual-tag visual-tag--uptime">99.98% uptime</span>
        <span class="visual-tag visual-tag--incident">1 incident</span>
      </div>
    </div>
    <div class="visual-caption">
      <span>05 / API operations</span>
      <span>Vue 3 · Vite</span>
    </div>
  </div>

  <div v-else class="visual visual--phd">
    <div class="phd-window">
      <div class="phd-topbar">
        <span class="phd-brand">RT</span>
        <span class="phd-name">Research Tracker</span>
        <span class="phd-user">Dr. Alice Rahman</span>
      </div>
      <div class="phd-layout">
        <aside class="phd-nav" aria-hidden="true">
          <span class="is-active">Dashboard</span>
          <span>Researchers</span>
          <span>Items</span>
          <span>Papers</span>
        </aside>
        <div class="phd-content">
          <div class="phd-heading">
            <div>
              <span class="phd-kicker">Supervisor view</span>
              <h4>Your researchers</h4>
            </div>
            <span class="phd-pill">3 active</span>
          </div>
          <div class="phd-cards">
            <div v-for="researcher in researchers" :key="researcher.name" class="phd-card">
              <span>{{ researcher.name }}</span>
              <strong>{{ researcher.items }}</strong>
              <small>items</small>
              <i class="phd-bar" :class="`phd-bar--${researcher.tone}`" :style="{ width: researcher.width }"></i>
            </div>
          </div>
          <div class="phd-table">
            <div class="phd-row phd-row--head">
              <span>Research item</span><span>Status</span><span>Due</span>
            </div>
            <div v-for="row in rows" :key="row.title" class="phd-row">
              <span>{{ row.title }}</span>
              <span class="phd-status" :class="`phd-status--${row.tone}`">{{ row.status }}</span>
              <span>{{ row.due }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="visual-caption">
      <span>02 / Supervisor dashboard</span>
      <span>Scoped by supervisor_id</span>
    </div>
  </div>
</template>
