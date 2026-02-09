<template>
  <div class="data-table">
    <div class="data-table__top">
      <slot name="top">
        <!-- Default Search Field -->
        <input 
          v-if="searchable"
          v-model="search" 
          placeholder="Search..." 
          class="data-table__search"
        />
      </slot>
    </div>

    <div class="data-table__container">
      <table class="data-table__table">
        <DataTableHeader 
          :headers="headers"
          :sort-by="sortBy"
          :sort-desc="sortDesc"
          :show-select="showSelect"
          :all-selected="allSelected"
          @sort="toggleSort"
          @toggle-select-all="toggleSelectAll"
        />
        <DataTableBody 
          :items="paginatedItems"
          :headers="headers"
          :item-key="itemKey"
          :show-select="showSelect"
          :selected="selected"
          @toggle-select="toggleSelect"
          @click:row="(item) => $emit('click:row', item)"
        >
          <!-- Forwarding slots from Parent to Body -->
          <template v-for="slot in Object.keys($slots)" #[slot]="scope">
            <slot :name="slot" v-bind="scope" />
          </template>
        </DataTableBody>
      </table>
    </div>

    <DataTableFooter 
      :page="page"
      :items-per-page="itemsPerPage"
      :total-items="filteredItems.length"
      :max-page="maxPage"
      @update:page="setPage"
      @update:items-per-page="itemsPerPage = $event"
    />
  </div>
</template>

<script setup>
import { toRefs } from 'vue'
import DataTableHeader from './DataTableHeader.vue'
import DataTableBody from './DataTableBody.vue'
import DataTableFooter from './DataTableFooter.vue'

import { usePagination } from '../../composables/usePagination'
import { useSort } from '../../composables/useSort'
import { useFilter } from '../../composables/useFilter'
import { useSelection } from '../../composables/useSelection'

const props = defineProps({
  headers: {
    type: Array,
    required: true
  },
  items: {
    type: Array,
    required: true
  },
  itemKey: {
    type: String,
    default: 'id'
  },
  itemsPerPage: {
    type: Number,
    default: 10
  },
  searchable: {
    type: Boolean,
    default: true
  },
  showSelect: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['click:row'])

const { items } = toRefs(props)

// 1. Filter
const { search, filteredItems } = useFilter(items)

// 2. Sort (applied to filtered items)
const { sortBy, sortDesc, toggleSort, sortedItems } = useSort(filteredItems)

// 3. Paginate (applied to sorted items)
const { page, itemsPerPage: itemsPerPageRef, maxPage, paginatedItems, setPage } = usePagination(sortedItems, {
  itemsPerPage: props.itemsPerPage
})

// 4. Selection
const { selected, toggleSelect, allSelected, selectAll } = useSelection(items, { itemKey: props.itemKey })

const toggleSelectAll = () => {
    // Select all currently filtered items 
    selectAll(filteredItems.value)
}

</script>
