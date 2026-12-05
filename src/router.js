import { computed, ref } from 'vue'

const normalize = (value) => {
  const path = value.replace(/\/+$/, '') || '/'
  return path
}

export const route = ref(normalize(window.location.pathname))

export const isAppRoute = computed(() => route.value.startsWith('/app'))

export function navigate(path, { replace = false, scroll = true } = {}) {
  const next = normalize(path)
  if (next === route.value) return
  window.history[replace ? 'replaceState' : 'pushState']({}, '', next)
  route.value = next
  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' })
}

window.addEventListener('popstate', () => {
  route.value = normalize(window.location.pathname)
})
