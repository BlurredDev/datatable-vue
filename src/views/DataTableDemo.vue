<template>
  <div class="demo-card">
    <div class="header-actions">
      <h2>Items Management</h2>
      <div class="controls">
        <button class="btn btn-primary" @click="loadData">
          Reload Data
        </button>
        <button class="btn btn-secondary" @click="selected = []" :disabled="!selected.length">
          Clear Selection ({{ selected.length }})
        </button>
      </div>
    </div>

    <DataTable 
      v-model:items-per-page="itemsPerPage"
      :headers="headers" 
      :items="desserts"
      :searchable="true"
      :show-select="true"
      item-key="id"
      class="data-table-wrapper"
      @click:row="handleRowClick"
    >
      <!-- Avatar Column -->
      <template #item.image="{ value }">
        <div class="avatar">
          <img :src="value" alt="avatar" />
        </div>
      </template>

      <!-- Custom Formatting for Calories -->
      <template #item.calories="{ value }">
        <span :class="value > 400 ? 'text-danger' : 'text-success'">
          {{ value }} kcal
        </span>
      </template>

      <!-- Status Chips -->
      <template #item.status="{ value }">
        <span class="chip" :class="`chip--${value.toLowerCase()}`">
          {{ value }}
        </span>
      </template>

      <!-- Actions Menu Column -->
      <template #item.actions="{ item }">
        <div class="action-menu-container">
          <button class="btn-icon" @click.stop="toggleMenu(item.id)">
            ⋮
          </button>
          
          <div v-if="activeMenu === item.id" class="action-menu" v-click-outside="closeMenu">
            <button class="menu-item" @click.stop="editItem(item)">
              <span class="icon">✏️</span> Edit
            </button>
            <button class="menu-item" @click.stop="duplicateItem(item)">
              <span class="icon">📋</span> Duplicate
            </button>
            <div class="divider"></div>
            <button class="menu-item text-danger" @click.stop="deleteItem(item)">
              <span class="icon">🗑️</span> Delete
            </button>
          </div>
        </div>
      </template>
    </DataTable>

    <div class="selection-footer" v-if="selected.length">
      <span class="selection-label">Selected Items:</span>
      <div class="chips-list">
        <span v-for="id in selected" :key="id" class="chip chip--default">
          ID: {{ id }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import DataTable from '../components/DataTable/DataTable.vue'

// ... existing script setup code ...
const itemsPerPage = ref(5)
const selected = ref([])
const activeMenu = ref(null)

// Click Outside Directive Helper
const vClickOutside = {
  mounted(el, binding) {
    el.clickOutsideEvent = (event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value(event)
      }
    }
    document.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted(el) {
    document.removeEventListener('click', el.clickOutsideEvent)
  }
}

const headers = [
  { title: '', key: 'image', align: 'center', sortable: false, width: '60px' },
  { title: 'Dessert (100g serving)', key: 'name', align: 'start', sortable: true },
  { title: 'Status', key: 'status', align: 'start', sortable: true },
  { title: 'Calories', key: 'calories', align: 'end', sortable: true },
  { title: 'Fat (g)', key: 'fat', align: 'end', sortable: true },
  { title: 'Protein (g)', key: 'protein', align: 'end', sortable: true },
  { title: 'Actions', key: 'actions', align: 'center', sortable: false, width: '100px' },
]

const originalData = [
  {
    id: 1,
    name: 'Frozen Yogurt',
    image: 'https://cdn-icons-png.flaticon.com/512/2935/2935413.png',
    status: 'Available',
    calories: 159,
    fat: 6.0,
    protein: 4.0,
  },
  {
    id: 2,
    name: 'Ice Cream Sandwich',
    image: 'https://cdn-icons-png.flaticon.com/512/938/938063.png',
    status: 'Low Stock',
    calories: 237,
    fat: 9.0,
    protein: 4.3,
  },
  {
    id: 3,
    name: 'Eclair',
    image: 'https://cdn-icons-png.flaticon.com/512/3142/3142851.png',
    status: 'Out of Stock',
    calories: 262,
    fat: 16.0,
    protein: 6.0,
  },
  {
    id: 4,
    name: 'Cupcake',
    image: 'https://cdn-icons-png.flaticon.com/512/4525/4525691.png',
    status: 'Available',
    calories: 305,
    fat: 3.7,
    protein: 4.3,
  },
  {
    id: 5,
    name: 'Gingerbread',
    image: 'https://cdn-icons-png.flaticon.com/512/1688/1688975.png',
    status: 'Available',
    calories: 356,
    fat: 16.0,
    protein: 3.9,
  },
  {
    id: 6,
    name: 'Jelly bean',
    image: 'https://cdn-icons-png.flaticon.com/512/751/751659.png',
    status: 'Low Stock',
    calories: 375,
    fat: 0.0,
    protein: 0.0,
  },
]

const desserts = ref([...originalData])

const handleRowClick = (item) => {
  console.log('Row clicked:', item)
}

const loadData = () => {
  // Simulate API reload
  desserts.value = [...originalData]
  selected.value = []
}

// Menu Actions
const toggleMenu = (id) => {
  activeMenu.value = activeMenu.value === id ? null : id
}

const closeMenu = () => {
  activeMenu.value = null
}

const editItem = (item) => {
  alert(`Editing: ${item.name}`)
  closeMenu()
}

const duplicateItem = (item) => {
  const newItem = { ...item, id: Date.now(), name: `${item.name} (Copy)` }
  desserts.value.push(newItem)
  closeMenu()
}

const deleteItem = (item) => {
  if(confirm(`Are you sure you want to delete ${item.name}?`)) {
    desserts.value = desserts.value.filter(d => d.id !== item.id)
  }
  closeMenu()
}
</script>

<style lang="scss" scoped>
// Card Container
.demo-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  padding: 24px;
}

.header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  h2 {
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0;
    color: #1a1a1a;
  }
}

.data-table-wrapper {
  // Override shadow inside card since we have a card wrapper
  box-shadow: none !important; 
  border: 1px solid #e5e7eb;
}

// Footer
.selection-footer {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #f0f0f0;
  
  .selection-label {
    display: block;
    font-weight: 600;
    margin-bottom: 8px;
    font-size: 0.875rem;
    color: #666;
  }
}

// Controls
.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.875rem;
  
  &-primary {
    background-color: #1976d2;
    color: white;
    &:hover { background-color: #1565c0; }
  }
  
  &-secondary {
    background-color: #f3f4f6;
    color: #4b5563;
    margin-left: 8px;
    &:hover:not(:disabled) { background-color: #e5e7eb; }
    &:disabled { opacity: 0.5; cursor: not-allowed; }
  }
}

.btn-icon {
  background: none;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  color: #6b7280;
  &:hover { background-color: rgba(0,0,0,0.05); color: #374151; }
}

// Avatar
.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  background-color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

// Chips
.chip {
  display: inline-flex;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
  
  &--available {
    background-color: #dcfce7;
    color: #15803d;
  }
  
  &--low{
    &.stock { 
       background-color: #fef9c3;
       color: #a16207;
    }
  }
  
  &--out { 
    background-color: #fee2e2;
    color: #b91c1c;
  }

  &--default {
    background-color: #f3f4f6;
    color: #4b5563;
    margin-right: 4px;
    margin-bottom: 4px;
  }
}

// Partial match hacks for dynamic classes
.chip[class*="low"] {
    background-color: #fef9c3;
    color: #a16207;
}
.chip[class*="out"] {
    background-color: #fee2e2;
    color: #b91c1c;
}

.text-success { color: #16a34a; font-weight: 500; }
.text-danger { color: #dc2626; font-weight: 500; }

// Action Menu
.action-menu-container {
  position: relative;
}

.action-menu {
  position: absolute;
  right: 0;
  top: 100%;
  margin-top: 4px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  min-width: 160px;
  z-index: 50;
  overflow: hidden;
  border: 1px solid #f3f4f6;
  
  .menu-item {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 10px 16px;
    border: none;
    background: none;
    text-align: left;
    cursor: pointer;
    font-size: 0.875rem;
    color: #374151;
    transition: background 0.2s;
    
    .icon { margin-right: 8px; width: 16px; text-align: center; }
    
    &:hover { background-color: #f9fafb; }
    
    &.text-danger { color: #dc2626; }
  }
  
  .divider {
    height: 1px;
    background-color: #e5e7eb;
    margin: 4px 0;
  }
}
</style>
