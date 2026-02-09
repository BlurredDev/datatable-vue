<template>
  <thead class="data-table__header">
    <tr>
      <th v-if="showSelect" class="data-table__th data-table__th--select">
        <input 
          type="checkbox" 
          :checked="allSelected"
          @change="$emit('toggle-select-all')"
        />
      </th>
      <th 
        v-for="header in headers" 
        :key="header.key"
        class="data-table__th"
        :class="{
          'data-table__th--sortable': header.sortable !== false,
          'data-table__th--sorted': isSorted(header.key),
          [`data-table__th--align-${header.align || 'start'}`]: true
        }"
        :style="{ width: header.width }"
        @click="header.sortable !== false ? $emit('sort', header.key) : null"
      >
        <div class="data-table__th-content">
          <span>{{ header.title }}</span>
          <span v-if="isSorted(header.key)" class="data-table__sort-icon">
             {{ getSortIcon(header.key) }}
          </span>
        </div>
      </th>
    </tr>
  </thead>
</template>

<script setup>
const props = defineProps({
  headers: {
    type: Array,
    required: true
  },
  sortBy: {
    type: Array,
    default: () => []
  },
  sortDesc: {
    type: Array,
    default: () => []
  },
  showSelect: {
    type: Boolean,
    default: false
  },
  allSelected: {
    type: Boolean,
    default: false
  }
})

defineEmits(['sort', 'toggle-select-all'])

const isSorted = (key) => {
  return props.sortBy.includes(key)
}

const getSortIcon = (key) => {
  const index = props.sortBy.indexOf(key)
  if (index === -1) return ''
  return props.sortDesc[index] ? '↓' : '↑'
}
</script>
