import { ref, computed } from 'vue'

export function useSelection(items, options = {}) {
    const selected = ref([]) // Array of selected items (or IDs)
    const itemKey = options.itemKey || 'id'

    const toggleSelect = (item) => {
        const key = item[itemKey]
        const index = selected.value.indexOf(key)

        if (index === -1) {
            selected.value.push(key)
        } else {
            selected.value.splice(index, 1)
        }
    }

    const isSelected = (item) => {
        return selected.value.includes(item[itemKey])
    }

    const selectAll = (filteredItems) => {
        if (allSelected.value) {
            selected.value = []
        } else {
            selected.value = filteredItems.map(i => i[itemKey])
        }
    }

    const allSelected = computed(() => {
        // This logic depends on the current view (filtered items)
        // Typically passed in or we make this composable aware of the current items
        return items.value.length > 0 && selected.value.length === items.value.length
    })

    return {
        selected,
        toggleSelect,
        isSelected,
        selectAll,
        allSelected
    }
}
