<script setup>
import BrandMark from '../components/BrandMark.vue'
import Icon from '../components/Icon.vue'
import { navigate } from '../router'
</script>

<template>
  <div class="not-found">
    <div class="landing-grid" aria-hidden="true"></div>
    <BrandMark light />
    <p class="eyebrow">404 · Not found</p>
    <h1>That page took a<br /><em>different path.</em></h1>
    <p>The link may be old, or the page may have moved. Let’s get you back to solid ground.</p>
    <div><button class="btn btn--lime" @click="navigate('/')">Back to home <Icon name="arrowRight" :size="16" /></button><button class="btn btn--ghost" @click="navigate('/login')">Open the demo</button></div>
  </div>
</template>
