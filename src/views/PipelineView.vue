<script setup>
import { computed, reactive, ref } from 'vue'
import AppModal from '../components/AppModal.vue'
import Icon from '../components/Icon.vue'
import { money, moveDeal, showToast, state } from '../store'

const stages = ['Discovery', 'Demo', 'Proposal', 'Closing']
const dragged = ref(null)
const dragOver = ref('')
const addOpen = ref(false)
const error = ref('')
const form = reactive({ company: '', value: '', stage: 'Discovery', owner: '' })

const grouped = computed(() => {
  const groups = {}
  stages.forEach((stage) => {
    groups[stage] = state.deals.filter((deal) => deal.stage === stage)
  })
  return groups
})
const totalPipeline = computed(() => state.deals.reduce((total, deal) => total + deal.value, 0))
const weighted = computed(() => state.deals.reduce((total, deal) => total + deal.value * (deal.probability / 100), 0))

function stageValue(stage) {
  return grouped.value[stage].reduce((total, deal) => total + deal.value, 0)
}

function onDragStart(deal) {
  dragged.value = deal.id
}

function onDrop(stage) {
  if (dragged.value) moveDeal(dragged.value, stage)
  dragged.value = null
  dragOver.value = ''
}

function openAdd() {
  Object.assign(form, { company: '', value: '', stage: 'Discovery', owner: '' })
  error.value = ''
  addOpen.value = true
}

function submit() {
  if (!form.company || !form.value) {
    error.value = 'Company and deal value are required.'
    return
  }
  state.deals.unshift({
    id: `deal_${Date.now()}`,
    company: form.company,
    value: Number(form.value),
    stage: form.stage,
    owner: form.owner || 'Unassigned',
    probability: 30,
    initials: form.company.split(' ').map((word) => word[0]).join('').slice(0, 2).toUpperCase(),
    tone: 'lime',
    close: 'TBD',
  })
  addOpen.value = false
  showToast(`${form.company} added to ${form.stage}`)
}
</script>

<template>
  <div class="page pipeline-page">
    <header class="page-head">
      <div>
        <p class="eyebrow eyebrow--muted">Workspace · Revenue</p>
        <h1>Pipeline</h1>
        <p class="page-lede">A board that carries context, not just cards. Drag a deal to move it through the motion.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn--ghost" @click="showToast('Forecast view is coming soon', 'info')"><Icon name="target" :size="15" /> Forecast</button>
        <button class="btn btn--lime" @click="openAdd"><Icon name="plus" :size="16" /> New deal</button>
      </div>
    </header>

    <section class="pipeline-summary">
      <div><span>Open pipeline</span><strong>{{ money(totalPipeline) }}</strong><small>{{ state.deals.length }} active deals</small></div>
      <div><span>Weighted value</span><strong>{{ money(weighted) }}</strong><small>Probability adjusted</small></div>
      <div><span>Average deal</span><strong>{{ money(totalPipeline / Math.max(state.deals.length, 1)) }}</strong><small>Across all stages</small></div>
      <div class="pipeline-summary__hint"><Icon name="drag" :size="17" /><span>Drag a card to update its stage</span></div>
    </section>

    <section class="kanban">
      <article
        v-for="stage in stages"
        :key="stage"
        class="kanban-column"
        :class="{ 'is-dragover': dragOver === stage }"
        @dragover.prevent="dragOver = stage"
        @dragleave="dragOver = ''"
        @drop.prevent="onDrop(stage)"
      >
        <header class="kanban-head">
          <div><span class="stage-dot" :class="`stage-dot--${stage.toLowerCase()}`"></span><h2>{{ stage }}</h2><span class="kanban-count">{{ grouped[stage].length }}</span></div>
          <strong>{{ money(stageValue(stage), true) }}</strong>
        </header>
        <div class="kanban-list">
          <article
            v-for="deal in grouped[stage]"
            :key="deal.id"
            class="deal-card"
            draggable="true"
            @dragstart="onDragStart(deal)"
            @dragend="dragOver = ''"
          >
            <div class="deal-card__top">
              <span class="avatar avatar--sm" :class="`avatar--${deal.tone}`">{{ deal.initials }}</span>
              <span class="deal-company">{{ deal.company }}</span>
              <button class="icon-button deal-more" aria-label="Deal options" @click="showToast('Deal actions are a demo interaction', 'info')"><Icon name="more" :size="15" /></button>
            </div>
            <strong class="deal-value">{{ money(deal.value) }}</strong>
            <div class="deal-meta"><span>{{ deal.owner }}</span><span>Close {{ deal.close }}</span></div>
            <div class="deal-probability"><span><i :style="{ width: `${deal.probability}%` }"></i></span><small>{{ deal.probability }}%</small></div>
          </article>
          <div v-if="!grouped[stage].length" class="kanban-empty">Drop a deal here</div>
          <button class="kanban-add" @click="openAdd"><Icon name="plus" :size="14" /> Add deal</button>
        </div>
      </article>
    </section>

    <AppModal :open="addOpen" title="Add a deal" subtitle="Pipeline" @close="addOpen = false">
      <form class="stack-form" @submit.prevent="submit">
        <label><span class="field-label">Company</span><input v-model="form.company" class="field" placeholder="Acme Labs" /></label>
        <div class="field-grid">
          <label><span class="field-label">Deal value</span><input v-model="form.value" class="field" type="number" min="0" placeholder="25000" /></label>
          <label><span class="field-label">Stage</span><select v-model="form.stage" class="field"><option v-for="stage in stages" :key="stage">{{ stage }}</option></select></label>
        </div>
        <label><span class="field-label">Owner</span><input v-model="form.owner" class="field" placeholder="Maya Chen" /></label>
        <p v-if="error" class="form-error"><Icon name="alert" :size="13" /> {{ error }}</p>
        <div class="form-actions"><button type="button" class="btn btn--ghost" @click="addOpen = false">Cancel</button><button class="btn btn--lime" type="submit">Add deal</button></div>
      </form>
    </AppModal>
  </div>
</template>
