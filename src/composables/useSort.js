import { ref, computed } from 'vue'

export function useSort(items, options = {}) {
    const sortBy = ref(options.sortBy || []) // Array of strings (keys)
    const sortDesc = ref(options.sortDesc || []) // Array of booleans

    const toggleSort = (key, multiSort = false) => {
        const index = sortBy.value.indexOf(key)

        if (index === -1) {
            if (!multiSort) {
                sortBy.value = [key]
                sortDesc.value = [false]
            } else {
                sortBy.value.push(key)
                sortDesc.value.push(false)
            }
        } else {
            // If already sorted by this key
            if (!sortDesc.value[index]) {
                // Toggle to desc
                sortDesc.value[index] = true
            } else {
                // Remove sort
                sortBy.value.splice(index, 1)
                sortDesc.value.splice(index, 1)
            }
        }
    }

    const sortedItems = computed(() => {
        if (!sortBy.value.length) return items.value

        return [...items.value].sort((a, b) => {
            for (let i = 0; i < sortBy.value.length; i++) {
                const key = sortBy.value[i]
                const isDesc = sortDesc.value[i]
                const valA = a[key]
                const valB = b[key]

                if (valA === valB) continue

                const result = valA > valB ? 1 : -1
                if (result !== 0) {
                    return isDesc ? -result : result
                }
            }
            return 0
        })
    })

    return {
        sortBy,
        sortDesc,
        toggleSort,
        sortedItems
    }
}
