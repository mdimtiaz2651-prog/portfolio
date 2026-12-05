<script setup>
import { ref, watch } from 'vue'
import Icon from './Icon.vue'
import { money, showToast } from '../store'

const props = defineProps({
  customer: { type: Object, default: null },
})

const emit = defineEmits(['close'])
const note = ref('')

watch(
  () => props.customer,
  (customer) => {
    note.value = customer?.note || ''
  },
  { immediate: true },
)

function saveNote() {
  if (!props.customer) return
  props.customer.note = note.value
  showToast('Account note updated')
}

function statusLabel(status) {
  return { active: 'Active', at_risk: 'At risk', trial: 'Trial', churned: 'Churned' }[status] || status
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="customer" class="drawer-backdrop" @click.self="emit('close')">
        <aside class="customer-drawer" role="dialog" aria-modal="true" :aria-label="`${customer.company} details`">
          <header class="drawer-head">
            <span class="avatar avatar--xl" :class="`avatar--${customer.tone}`">{{ customer.initials }}</span>
            <div>
              <p class="eyebrow eyebrow--muted">Customer account</p>
              <h2>{{ customer.company }}</h2>
              <p class="drawer-contact">{{ customer.contact }} · {{ customer.email }}</p>
            </div>
            <button class="icon-button" aria-label="Close" @click="emit('close')"><Icon name="close" :size="18" /></button>
          </header>

          <div class="drawer-badges">
            <span class="status-pill" :class="`status-pill--${customer.status}`">{{ statusLabel(customer.status) }}</span>
            <span class="chip">{{ customer.plan }} plan</span>
            <span class="chip">Joined {{ customer.joined }}</span>
          </div>

          <div class="drawer-metrics">
            <div>
              <span>Monthly revenue</span>
              <strong>{{ money(customer.mrr) }}</strong>
            </div>
            <div>
              <span>Health score</span>
              <strong :class="customer.health < 60 ? 'text-rose' : 'text-lime'">{{ customer.health }}<small>/100</small></strong>
            </div>
            <div>
              <span>Seats active</span>
              <strong>{{ Math.round(customer.health / 10) }}<small> of 12</small></strong>
            </div>
          </div>

          <div class="drawer-section">
            <div class="drawer-section__head">
              <h3>Account note</h3>
              <span>Only visible to your team</span>
            </div>
            <textarea v-model="note" rows="5" class="field" placeholder="What should the team know before the next touchpoint?"></textarea>
            <button class="btn btn--lime btn--sm" @click="saveNote">Save note</button>
          </div>

          <div class="drawer-section">
            <div class="drawer-section__head">
              <h3>Recent timeline</h3>
              <span>Last 30 days</span>
            </div>
            <ul class="timeline">
              <li><span class="timeline-dot timeline-dot--lime"></span><div><strong>Usage increased 18%</strong><small>3 days ago</small></div></li>
              <li><span class="timeline-dot timeline-dot--sky"></span><div><strong>Invoice paid successfully</strong><small>Mar 01, 2026</small></div></li>
              <li><span class="timeline-dot timeline-dot--peach"></span><div><strong>Quarterly business review</strong><small>Feb 18, 2026</small></div></li>
            </ul>
          </div>

          <footer class="drawer-foot">
            <button class="btn btn--ghost" @click="showToast('Email composer opened', 'info')"><Icon name="mail" :size="16" /> Email</button>
            <button class="btn btn--lime" @click="showToast(`Task created for ${customer.company}`)"><Icon name="plus" :size="16" /> New task</button>
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>
