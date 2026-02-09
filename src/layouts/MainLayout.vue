<template>
  <div class="layout-container">
    <!-- Sidebar -->
    <aside class="sidebar" :class="{ 'sidebar--collapsed': !isSidebarOpen }">
      <div class="logo-container">
        <div class="logo-circle">AG</div>
        <span class="logo-text">AG Grid</span>
      </div>
      
      <nav class="sidebar-nav">
        <ul>
          <li class="nav-item active">
            <span class="nav-icon">📊</span>
            <span class="nav-label">Dashboard</span>
          </li>
          <li class="nav-item">
            <span class="nav-icon">👥</span>
            <span class="nav-label">Users</span>
          </li>
          <li class="nav-item">
            <span class="nav-icon">⚙️</span>
            <span class="nav-label">Settings</span>
          </li>
        </ul>
      </nav>
    </aside>

    <!-- Main Content Area -->
    <div class="main-wrapper">
      <!-- Top Header -->
      <header class="top-header">
        <button class="burger-btn" @click="toggleSidebar">
          <span class="burger-icon">☰</span>
        </button>
        <div class="header-title">DataTable Demo</div>
        <div class="header-actions">
           <div class="user-profile">AD</div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="page-content">
        <slot></slot>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isSidebarOpen = ref(true)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}
</script>

<style lang="scss" scoped>
$sidebar-width: 260px;
$sidebar-collapsed-width: 80px;
$header-height: 64px;
$primary-color: #1976d2;
$text-color: #333;
$bg-color: #f5f7fa;

.layout-container {
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: $bg-color;
  overflow: hidden;
}

// Sidebar Styles
.sidebar {
  width: $sidebar-width;
  background-color: #ffffff;
  border-right: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  flex-shrink: 0;
  z-index: 100;

  &--collapsed {
    width: $sidebar-collapsed-width;

    .logo-text {
      opacity: 0;
      width: 0;
      overflow: hidden;
    }

    .nav-label {
      opacity: 0;
      width: 0;
      overflow: hidden; 
    }
    
    .logo-container {
        justify-content: center;
        padding-left: 0;
    }
  }
}

.logo-container {
  height: $header-height;
  display: flex;
  align-items: center;
  padding: 0 24px;
  border-bottom: 1px solid #f0f0f0;
  transition: all 0.3s;
  overflow: hidden;
  white-space: nowrap;

  .logo-circle {
    width: 40px;
    height: 40px;
    background: $primary-color;
    color: white;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    font-size: 1.2rem;
    flex-shrink: 0;
    transition: transform 0.3s;
  }

  .logo-text {
    margin-left: 12px;
    font-weight: 700;
    font-size: 1.25rem;
    color: $primary-color;
    transition: opacity 0.3s, width 0.3s;
  }
}

.sidebar-nav {
  padding: 24px 0;
  
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .nav-item {
    display: flex;
    align-items: center;
    padding: 12px 24px;
    cursor: pointer;
    color: #616161;
    transition: background-color 0.2s, color 0.2s;
    white-space: nowrap;
    overflow: hidden;

    &:hover {
      background-color: #f5f5f5;
      color: $primary-color;
    }

    &.active {
      background-color: #e3f2fd;
      color: $primary-color;
      border-right: 3px solid $primary-color;
    }

    .nav-icon {
      font-size: 1.2rem;
      min-width: 40px; 
      display: flex;
      justify-content: flex-start; // Icon stays left
    }
    
    .nav-label {
        transition: opacity 0.2s;
    }
  }
}

// Main Content Styles
.main-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.top-header {
  height: $header-height;
  background-color: white;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  align-items: center;
  padding: 0 24px;
  justify-content: space-between;
  
  .header-title {
      font-size: 1.1rem;
      font-weight: 600;
      color: $text-color;
  }
}

.burger-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #616161;
  padding: 4px;
  border-radius: 4px;
  line-height: 1;
  
  &:hover {
    background-color: #f5f5f5;
  }
}

.header-actions {
    display: flex;
    align-items: center;
}

.user-profile {
    width: 36px;
    height: 36px;
    background-color: #eeeeee;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    font-weight: 600;
    color: #616161;
    cursor: pointer;
}

.page-content {
  flex: 1;
  overflow-y: auto;
  padding: 24px; // Padding around the content
}
</style>
