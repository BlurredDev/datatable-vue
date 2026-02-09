<template>
  <tbody class="data-table__body">
    <tr 
      v-for="item in items" 
      :key="item[itemKey]"
      class="data-table__tr"
      :class="{ 'data-table__tr--selected': isSelected(item) }"
      @click="$emit('click:row', item)"
    >
      <td v-if="showSelect" class="data-table__td data-table__td--select">
        <input 
          type="checkbox"
          :checked="isSelected(item)"
          @change.stop="$emit('toggle-select', item)"
          @click.stop
        />
      </td>
      <td 
        v-for="header in headers" 
        :key="header.key"
        class="data-table__td"
        :class="[`data-table__td--align-${header.align || 'start'}`]"
      >
        <!-- Slot for custom cell rendering -->
        <slot :name="`item.${header.key}`" :item="item" :value="item[header.key]">
          {{ item[header.key] }}
        </slot>
      </td>
    </tr>
    <tr v-if="items.length === 0" class="data-table__tr data-table__tr--empty">
      <td :colspan="columnCount" class="data-table__td">
        No data available
      </td>
    </tr>
  </tbody>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  headers: {
    type: Array,
    required: true
  },
  itemKey: {
    type: String,
    default: 'id'
  },
  showSelect: {
    type: Boolean,
    default: false
  },
  selected: {
    type: Array,
    default: () => []
  }
})

defineEmits(['toggle-select', 'click:row'])

const columnCount = computed(() => {
  return props.headers.length + (props.showSelect ? 1 : 0)
})

const isSelected = (item) => {
  return props.selected.includes(item[props.itemKey])
}
</script>
