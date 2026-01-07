<script setup lang="ts">
import { ref } from 'vue'

const isVisible = ref(true)
</script>

<template>
  <div v-if="isVisible" class="bg-red-600 text-white py-2 px-4 text-center relative overflow-hidden">
    <div class="animate-slide whitespace-nowrap inline-block">
      <span class="mx-8">🚨 THIS IS A PARODY</span>
      <span class="mx-8">🎭 NOT A REAL STORE</span>
      <span class="mx-8">😂 FOR ENTERTAINMENT ONLY</span>
      <span class="mx-8">💳 NO ACTUAL PRODUCTS</span>
      <span class="mx-8">🚫 DO NOT ENTER REAL PAYMENT INFO</span>
      <span class="mx-8">🎨 CREATED BY <a href="https://dizid.com" class="underline font-bold hover:text-yellow-300" target="_blank">DIZID.COM</a></span>
      <span class="mx-8">🚨 THIS IS A PARODY</span>
      <span class="mx-8">🎭 NOT A REAL STORE</span>
      <span class="mx-8">😂 FOR ENTERTAINMENT ONLY</span>
    </div>
    <button
      @click="isVisible = false"
      class="absolute right-2 top-1/2 -translate-y-1/2 text-white hover:text-yellow-300 font-bold text-xl"
      aria-label="Close banner"
    >
      ×
    </button>
  </div>
</template>
