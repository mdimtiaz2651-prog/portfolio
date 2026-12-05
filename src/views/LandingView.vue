<script setup>
import { ref } from 'vue'
import AreaChart from '../components/AreaChart.vue'
import BrandMark from '../components/BrandMark.vue'
import Icon from '../components/Icon.vue'
import { revenueSeries } from '../data/seed'
import { navigate } from '../router'

const menuOpen = ref(false)

const features = [
  {
    icon: 'layers',
    kicker: 'One source of truth',
    title: 'Every number, finally in the same room.',
    copy: 'Billing, product usage and CRM context reconcile into a single account view. No more Monday morning spreadsheet archaeology.',
  },
  {
    icon: 'target',
    kicker: 'Signal over noise',
    title: 'Know which accounts need you today.',
    copy: 'Vela surfaces expansion, churn and payment signals with the context to act — not another notification to ignore.',
  },
  {
    icon: 'funnel',
    kicker: 'Built for the handoff',
    title: 'Sales, success and finance share one motion.',
    copy: 'A pipeline that carries context from first touch to renewal, so the story never has to be rebuilt from scratch.',
  },
] 

const plans = [
  {
    name: 'Starter',
    price: '$0',
    note: 'For the first million in revenue.',
    features: ['3 seats', 'Core revenue dashboard', '30-day history', 'Email support'],
    action: 'Start free',
    featured: false,
  },
  {
    name: 'Growth',
    price: '$79',
    note: 'For teams finding their repeatable motion.',
    features: ['10 seats', 'Customers & pipeline', '12-month history', 'Automations & alerts'],
    action: 'Start 14-day trial',
    featured: true,
  },
  {
    name: 'Scale',
    price: '$249',
    note: 'For revenue teams operating at pace.',
    features: ['Unlimited seats', 'Forecasting & cohorts', 'Custom roles', 'Priority support'],
    action: 'Talk to us',
    featured: false,
  },
]
</script>

<template>
  <div class="landing">
    <div class="landing-grid" aria-hidden="true"></div>
    <div class="landing-glow landing-glow--one" aria-hidden="true"></div>
    <div class="landing-glow landing-glow--two" aria-hidden="true"></div>

    <header class="landing-nav">
      <button class="brand-button" @click="navigate('/')"><BrandMark light /></button>
      <nav class="landing-links" :class="{ 'is-open': menuOpen }" aria-label="Main navigation">
        <a href="#features" @click="menuOpen = false">Product</a>
        <a href="#method" @click="menuOpen = false">How it works</a>
        <a href="#pricing" @click="menuOpen = false">Pricing</a>
        <a href="#customers" @click="menuOpen = false">Customers</a>
        <div class="landing-links__mobile">
          <button class="btn btn--ghost" @click="navigate('/login')">Sign in</button>
          <button class="btn btn--lime" @click="navigate('/login')">Start free</button>
        </div>
      </nav>
      <div class="landing-actions">
        <button class="btn btn--ghost landing-signin" @click="navigate('/login')">Sign in</button>
        <button class="btn btn--lime" @click="navigate('/login')">Start free <Icon name="arrowUpRight" :size="15" /></button>
        <button class="icon-button landing-menu" aria-label="Toggle menu" @click="menuOpen = !menuOpen">
          <Icon :name="menuOpen ? 'close' : 'menu'" :size="20" />
        </button>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow"><span class="live-dot"></span> Revenue intelligence, now in public beta</p>
          <h1>Know exactly <em>where</em> growth comes from.</h1>
          <p class="hero-lede">Vela turns billing, product and CRM data into one calm command center — so your team spends less time reconciling and more time deciding.</p>
          <div class="hero-actions">
            <button class="btn btn--lime btn--lg" @click="navigate('/login')">Explore the demo <Icon name="arrowRight" :size="16" /></button>
            <a class="btn btn--ghost btn--lg" href="#features">See the product <Icon name="arrowDown" :size="16" /></a>
          </div>
          <div class="hero-proof">
            <div class="avatar-stack">
              <span class="avatar avatar--lime">MC</span>
              <span class="avatar avatar--sky">OB</span>
              <span class="avatar avatar--peach">PN</span>
              <span class="avatar avatar--mint">LS</span>
            </div>
            <p><strong>400+ revenue teams</strong><br />run their week inside Vela.</p>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-orbit hero-orbit--one"></div>
          <div class="hero-orbit hero-orbit--two"></div>
          <div class="dashboard-mock">
            <div class="mock-topbar">
              <BrandMark light compact />
              <span class="mock-workspace">Vela Labs</span>
              <span class="mock-search"><Icon name="search" :size="11" /> Search</span>
              <span class="mock-avatar">MI</span>
            </div>
            <div class="mock-content">
              <div class="mock-heading">
                <div><span class="mock-overline">Overview</span><strong>$84,320 <small>MRR</small></strong></div>
                <span class="mock-pill"><span class="live-dot"></span> Live</span>
              </div>
              <div class="mock-kpis">
                <div><span>Active accounts</span><strong>1,284</strong><small class="text-lime">+8.1%</small></div>
                <div><span>Net retention</span><strong>118%</strong><small class="text-lime">+2.4%</small></div>
                <div><span>Churn</span><strong>1.8%</strong><small class="text-lime">−0.4%</small></div>
              </div>
              <div class="mock-chart">
                <div class="mock-chart__head"><span>Recurring revenue</span><small>Last 12 months</small></div>
                <AreaChart :series="revenueSeries" :height="160" />
              </div>
              <div class="mock-rows">
                <div class="mock-row"><span class="mock-row__dot mock-row__dot--lime"></span><span>Kite</span><span class="mock-row__bar"><i style="width: 86%"></i></span><span>$9,600</span></div>
                <div class="mock-row"><span class="mock-row__dot mock-row__dot--sky"></span><span>Parallel</span><span class="mock-row__bar"><i style="width: 72%"></i></span><span>$10,800</span></div>
                <div class="mock-row"><span class="mock-row__dot mock-row__dot--peach"></span><span>Arcadia</span><span class="mock-row__bar"><i style="width: 58%"></i></span><span>$6,800</span></div>
              </div>
            </div>
          </div>
          <div class="float-card float-card--top">
            <span class="float-icon float-icon--lime"><Icon name="bolt" :size="15" /></span>
            <div><small>Expansion signal</small><strong>Northwind is over its seat limit</strong></div>
          </div>
          <div class="float-card float-card--bottom">
            <div class="float-avatars"><span class="avatar avatar--lime">MC</span><span class="avatar avatar--sky">OB</span></div>
            <div><small>Shared with</small><strong>3 teammates</strong></div>
            <span class="float-check"><Icon name="check" :size="13" /></span>
          </div>
        </div>
      </section>

      <div class="logo-strip" aria-label="Customer logos">
        <span class="logo-strip__label">Trusted by the teams behind</span>
        <div class="logo-strip__items">
          <span v-for="logo in ['Northwind', 'Parallel', 'Kite', 'Arcadia', 'Hexa', 'Fathom']" :key="logo">{{ logo }}</span>
        </div>
      </div>

      <section id="features" class="section section--features">
        <div class="section-heading">
          <p class="eyebrow">The command center</p>
          <h2>Less reporting.<br /><em>More knowing.</em></h2>
          <p>Vela is opinionated about one thing: the truth should be easy to see. Everything else follows.</p>
        </div>
        <div class="feature-grid">
          <article v-for="(feature, index) in features" :key="feature.title" class="feature-card" :class="`feature-card--${index + 1}`">
            <span class="feature-icon"><Icon :name="feature.icon" :size="19" /></span>
            <p class="feature-kicker">{{ feature.kicker }}</p>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.copy }}</p>
            <div v-if="index === 0" class="feature-visual feature-visual--accounts">
              <div v-for="account in [['Northwind', 92, 'lime'], ['Kite', 84, 'sky'], ['Hexa', 42, 'rose']]" :key="account[0]" class="account-line">
                <span class="account-dot" :class="`account-dot--${account[2]}`"></span>
                <span>{{ account[0] }}</span>
                <span class="account-track"><i :style="{ width: `${account[1]}%` }" :class="`account-fill--${account[2]}`"></i></span>
                <small>{{ account[1] }}</small>
              </div>
            </div>
            <div v-if="index === 1" class="feature-visual feature-visual--signal">
              <div class="signal-row"><span class="signal-icon signal-icon--lime"><Icon name="bolt" :size="12" /></span><span><strong>Expansion ready</strong><small>Northwind Labs · 2m ago</small></span><span class="signal-tag">Act</span></div>
              <div class="signal-row"><span class="signal-icon signal-icon--rose"><Icon name="alert" :size="12" /></span><span><strong>Usage dropped 41%</strong><small>Hexa Health · 18m ago</small></span><span class="signal-tag">Review</span></div>
            </div>
            <div v-if="index === 2" class="feature-visual feature-visual--pipeline">
              <div class="pipeline-mini">
                <span>Discovery<small>2 deals</small></span><span class="pipeline-mini__bar"><i style="width: 34%"></i></span>
              </div>
              <div class="pipeline-mini">
                <span>Proposal<small>3 deals</small></span><span class="pipeline-mini__bar"><i style="width: 62%"></i></span>
              </div>
              <div class="pipeline-mini">
                <span>Closing<small>2 deals</small></span><span class="pipeline-mini__bar"><i style="width: 86%"></i></span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="method" class="section section--method">
        <div class="method-copy">
          <p class="eyebrow">A quieter operating rhythm</p>
          <h2>Three steps to a<br /><em>clearer Monday.</em></h2>
          <p>Connect the tools you already use. Vela does the reconciling, then hands your team the one view that matters.</p>
          <button class="btn btn--lime" @click="navigate('/login')">Walk through the demo <Icon name="arrowUpRight" :size="15" /></button>
        </div>
        <div class="method-steps">
          <article class="method-step">
            <span class="method-num">01</span>
            <div><h3>Connect the signal</h3><p>Stripe, HubSpot, product events and your data warehouse — connected in minutes, not quarters.</p></div>
            <span class="method-icon"><Icon name="globe" :size="19" /></span>
          </article>
          <article class="method-step">
            <span class="method-num">02</span>
            <div><h3>Let Vela reconcile</h3><p>Accounts, contracts and usage resolve into one living model of your revenue.</p></div>
            <span class="method-icon"><Icon name="layers" :size="19" /></span>
          </article>
          <article class="method-step">
            <span class="method-num">03</span>
            <div><h3>Act with context</h3><p>Every signal arrives with the account, the owner and the next best move attached.</p></div>
            <span class="method-icon"><Icon name="target" :size="19" /></span>
          </article>
        </div>
      </section>

      <section class="metric-band">
        <div><strong>38%</strong><span>faster revenue decisions</span></div>
        <div><strong>12h</strong><span>saved per team, weekly</span></div>
        <div><strong>4.9/5</strong><span>average customer rating</span></div>
        <div><strong>99.99%</strong><span>workspace uptime</span></div>
      </section>

      <section id="customers" class="section section--quote">
        <div class="quote-mark">“</div>
        <blockquote>We stopped debating whose spreadsheet was right and started deciding what to do next. Vela gave us back our Monday.</blockquote>
        <div class="quote-author">
          <span class="avatar avatar--peach">MC</span>
          <div><strong>Maya Chen</strong><small>VP Revenue, Northwind Labs</small></div>
          <div class="quote-stars">★★★★★</div>
        </div>
      </section>

      <section id="pricing" class="section section--pricing">
        <div class="section-heading section-heading--center">
          <p class="eyebrow">Simple pricing</p>
          <h2>Start small. <em>Stay clear.</em></h2>
          <p>No implementation fee. No surprise seats. Cancel whenever the story stops fitting.</p>
        </div>
        <div class="pricing-grid">
          <article v-for="plan in plans" :key="plan.name" class="price-card" :class="{ 'price-card--featured': plan.featured }">
            <div class="price-head">
              <span>{{ plan.name }}</span>
              <span v-if="plan.featured" class="price-badge">Most popular</span>
            </div>
            <div class="price-amount"><strong>{{ plan.price }}</strong><span>/mo</span></div>
            <p>{{ plan.note }}</p>
            <ul>
              <li v-for="feature in plan.features" :key="feature"><Icon name="check" :size="14" /> {{ feature }}</li>
            </ul>
            <button class="btn" :class="plan.featured ? 'btn--lime' : 'btn--ghost'" @click="navigate('/login')">{{ plan.action }}</button>
          </article>
        </div>
      </section>

      <section class="final-cta">
        <div class="final-cta__glow"></div>
        <p class="eyebrow">Your next Monday could be quieter</p>
        <h2>See the whole picture.<br /><em>Then move.</em></h2>
        <p>Explore the full Vela workspace with a demo account. No credit card. No setup call.</p>
        <button class="btn btn--lime btn--lg" @click="navigate('/login')">Open the demo workspace <Icon name="arrowRight" :size="16" /></button>
      </section>
    </main>

    <footer class="landing-footer">
      <div class="footer-brand"><BrandMark light /><p>Revenue intelligence for teams who would rather decide than reconcile.</p></div>
      <div class="footer-links">
        <div><span>Product</span><a href="#features">Overview</a><a href="#method">How it works</a><a href="#pricing">Pricing</a></div>
        <div><span>Company</span><a href="#customers">Customers</a><a href="mailto:hello@vela.app">Contact</a><a href="#top">Changelog</a></div>
        <div><span>Demo</span><button @click="navigate('/login')">Sign in</button><button @click="navigate('/app')">Open workspace</button></div>
      </div>
      <div class="footer-bottom"><span>© 2026 Vela Labs. Built as a product demo.</span><span>Made with Vue 3 · Vite</span></div>
    </footer>
  </div>
</template>
