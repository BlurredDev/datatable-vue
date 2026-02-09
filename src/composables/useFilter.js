import { ref, computed } from 'vue'

export function useFilter(items, options = {}) {
    const search = ref('')

    const filteredItems = computed(() => {
        if (!search.value) return items.value

        const query = search.value.toLowerCase()

        return items.value.filter(item => {
            // Basic implementation: search in all values of the item
            return Object.values(item).some(val => {
                return String(val).toLowerCase().includes(query)
            })
        })
    })

    return {
        search,
        filteredItems
    }
}
