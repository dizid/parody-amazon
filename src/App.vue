<script setup lang="ts">
import TheHeader from './components/layout/TheHeader.vue'
import TheFooter from './components/layout/TheFooter.vue'
import ParodyBanner from './components/shared/ParodyBanner.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-gray-100">
    <ParodyBanner />
    <TheHeader />
    <main class="flex-1">
      <router-view />
    </main>
    <TheFooter />
  </div>
</template>
