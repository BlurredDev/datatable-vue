<template>
  <div class="data-table__footer">
    <div class="data-table__footer-info">
      {{ validRangeStart }}-{{ validRangeEnd }} of {{ totalItems }}
    </div>
    <div class="data-table__footer-controls">
      <button 
        class="data-table__btn" 
        :disabled="page === 1"
        @click="$emit('update:page', page - 1)"
      >
        &lt;
      </button>
      <span>{{ page }}</span>
      <button 
        class="data-table__btn"
        :disabled="page === maxPage"
        @click="$emit('update:page', page + 1)"
      >
        &gt;
      </button>
    </div>
    <div class="data-table__footer-per-page">
      <select 
        :value="itemsPerPage" 
        @change="$emit('update:itemsPerPage', Number($event.target.value))"
      >
        <option :value="5">5</option>
        <option :value="10">10</option>
        <option :value="25">25</option>
        <option :value="-1">All</option>
      </select>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: Number,
  itemsPerPage: Number,
  totalItems: Number,
  maxPage: Number
})

defineEmits(['update:page', 'update:itemsPerPage'])

const validRangeStart = computed(() => {
  if (props.totalItems === 0) return 0
  return (props.page - 1) * props.itemsPerPage + 1
})

const validRangeEnd = computed(() => {
  if (props.itemsPerPage === -1) return props.totalItems
  return Math.min(props.page * props.itemsPerPage, props.totalItems)
})
</script>
