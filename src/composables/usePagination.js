import { ref, computed } from 'vue'

export function usePagination(items, options = {}) {
  const page = ref(options.page || 1)
  const itemsPerPage = ref(options.itemsPerPage || 10)

  const maxPage = computed(() => {
    if (itemsPerPage.value === -1) return 1
    return Math.ceil(items.value.length / itemsPerPage.value)
  })

  // Ensure page is within bounds when items or itemsPerPage change
  const safePage = computed(() => {
    return Math.max(1, Math.min(page.value, maxPage.value))
  })

  const paginatedItems = computed(() => {
    if (itemsPerPage.value === -1) return items.value
    
    const start = (safePage.value - 1) * itemsPerPage.value
    const end = start + itemsPerPage.value
    return items.value.slice(start, end)
  })

  const setPage = (newPage) => {
    if (newPage > 0 && newPage <= maxPage.value) {
      page.value = newPage
    }
  }

  return {
    page,
    itemsPerPage,
    maxPage,
    paginatedItems,
    setPage
  }
}
