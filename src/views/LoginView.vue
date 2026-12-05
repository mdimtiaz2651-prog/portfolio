<script setup>
import { ref } from 'vue'
import BrandMark from '../components/BrandMark.vue'
import Icon from '../components/Icon.vue'
import { navigate } from '../router'
import { showToast, signIn } from '../store'

const email = ref('demo@vela.app')
const password = ref('vela-demo')
const showPassword = ref(false)
const error = ref('')
const loading = ref(false)

function submit() {
  error.value = ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    error.value = 'Enter a valid work email to continue.'
    return
  }
  loading.value = true
  window.setTimeout(() => {
    signIn(email.value)
    loading.value = false
    showToast('Welcome back to Vela')
    navigate('/app')
  }, 550)
}

function demo() {
  email.value = 'demo@vela.app'
  password.value = 'vela-demo'
  submit()
}
</script>

<template>
  <div class="login-page">
    <aside class="login-story">
      <div class="login-story__grid" aria-hidden="true"></div>
      <div class="login-story__top">
        <button class="brand-button" @click="navigate('/')"><BrandMark light /></button>
        <span class="login-beta"><span class="live-dot"></span> Public beta</span>
      </div>
      <div class="login-story__middle">
        <p class="eyebrow">The revenue command center</p>
        <h1>Good decisions<br />start with a<br /><em>clear view.</em></h1>
        <p>One calm place for every account, signal and next move. Vela is the workspace your revenue team actually keeps open.</p>
        <div class="login-proof">
          <div class="avatar-stack">
            <span class="avatar avatar--lime">MC</span>
            <span class="avatar avatar--sky">OB</span>
            <span class="avatar avatar--peach">PN</span>
          </div>
          <span><strong>400+ teams</strong> already inside</span>
        </div>
      </div>
      <div class="login-story__foot">
        <Icon name="shield" :size="16" />
        <span>Your data stays yours. Vela is built on encrypted, audited infrastructure.</span>
      </div>
    </aside>

    <main class="login-panel">
      <button class="login-back" @click="navigate('/')"><Icon name="arrowRight" :size="15" /> Back to site</button>
      <div class="login-card">
        <div class="login-card__head">
          <p class="eyebrow eyebrow--muted">Welcome back</p>
          <h2>Sign in to Vela</h2>
          <p>Use the demo account below, or enter any work email to explore the workspace.</p>
        </div>

        <form @submit.prevent="submit">
          <label class="field-label" for="login-email">Work email</label>
          <div class="input-wrap">
            <Icon name="mail" :size="16" />
            <input id="login-email" v-model="email" type="email" autocomplete="email" placeholder="you@company.com" />
          </div>

          <div class="field-row">
            <label class="field-label" for="login-password">Password</label>
            <button type="button" class="link-button">Forgot password?</button>
          </div>
          <div class="input-wrap">
            <Icon name="shield" :size="16" />
            <input id="login-password" v-model="password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password" />
            <button type="button" class="input-action" :aria-label="showPassword ? 'Hide password' : 'Show password'" @click="showPassword = !showPassword">
              {{ showPassword ? 'Hide' : 'Show' }}
            </button>
          </div>
          <p v-if="error" class="form-error"><Icon name="alert" :size="13" /> {{ error }}</p>
          <button class="btn btn--lime btn--full" type="submit" :disabled="loading">
            {{ loading ? 'Opening workspace…' : 'Sign in to workspace' }}
            <Icon v-if="!loading" name="arrowRight" :size="16" />
          </button>
        </form>

        <div class="login-divider"><span>or</span></div>
        <button class="btn btn--ghost btn--full" @click="demo"><Icon name="play" :size="15" /> Continue with demo account</button>
        <p class="login-fineprint">Demo mode uses local sample data. No real billing or customer information is connected.</p>
      </div>
      <p class="login-footer">© 2026 Vela Labs · <button @click="navigate('/')">Privacy</button> · <button @click="navigate('/')">Terms</button></p>
    </main>
  </div>
</template>
