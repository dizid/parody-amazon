<script setup lang="ts">
import { ref } from 'vue'
import { useCartStore } from '../../composables/useCart'
import { categories } from '../../data/products'

const cart = useCartStore()
const searchQuery = ref('')
const showSearchSuggestions = ref(false)

const funnySuggestions = [
  'meaning of life',
  'why am I like this',
  'things I definitely need',
  'my will to live',
  'where did I go wrong',
  'affordable housing (no results)',
  'happiness (sold out)',
  'financial responsibility',
  'serotonin supplements',
  'adulting for dummies'
]

const hideSearchSuggestions = () => {
  setTimeout(() => {
    showSearchSuggestions.value = false
  }, 200)
}
</script>

<template>
  <header class="bg-amazon-dark text-white">
    <!-- Main Nav -->
    <div class="flex items-center gap-4 px-4 py-2">
      <!-- Logo -->
      <router-link to="/" class="flex items-center gap-1 hover:ring-1 hover:ring-white p-1 rounded">
        <div class="text-2xl font-bold">
          <span class="text-white">amaz</span><span class="text-amazon-orange">one</span>
        </div>
        <svg class="w-8 h-4 text-amazon-orange" viewBox="0 0 40 20">
          <path d="M2 15 Q20 25 38 15" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M30 12 L38 15 L32 18" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </router-link>

      <!-- Deliver To -->
      <div class="hidden md:flex flex-col text-xs hover:ring-1 hover:ring-white p-1 rounded cursor-pointer">
        <span class="text-gray-300">Deliver to</span>
        <span class="font-bold flex items-center gap-1">
          📍 Your Imagination
        </span>
      </div>

      <!-- Search -->
      <div class="flex-1 relative">
        <div class="flex">
          <select class="bg-gray-200 text-gray-700 text-sm px-2 py-2 rounded-l-md border-r border-gray-300">
            <option>All</option>
            <option v-for="cat in categories" :key="cat.id">{{ cat.icon }} {{ cat.name }}</option>
          </select>
          <input
            v-model="searchQuery"
            @focus="showSearchSuggestions = true"
            @blur="hideSearchSuggestions"
            type="text"
            placeholder="Search for disappointment..."
            class="flex-1 px-4 py-2 text-gray-900 focus:outline-none"
          />
          <button class="bg-amazon-orange hover:bg-orange-500 px-4 rounded-r-md">
            🔍
          </button>
        </div>

        <!-- Funny Suggestions -->
        <div
          v-if="showSearchSuggestions"
          class="absolute top-full left-0 right-0 bg-white text-gray-700 shadow-lg rounded-b-md z-50"
        >
          <div
            v-for="suggestion in funnySuggestions"
            :key="suggestion"
            class="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
          >
            <span class="text-gray-400">🔍</span>
            {{ suggestion }}
          </div>
        </div>
      </div>

      <!-- Account -->
      <div class="hidden md:flex flex-col text-xs hover:ring-1 hover:ring-white p-1 rounded cursor-pointer">
        <span class="text-gray-300">Hello, Sucker</span>
        <span class="font-bold">Account & Regrets ▾</span>
      </div>

      <!-- Returns -->
      <div class="hidden md:flex flex-col text-xs hover:ring-1 hover:ring-white p-1 rounded cursor-pointer">
        <span class="text-gray-300">Returns</span>
        <span class="font-bold">& Refunds*</span>
      </div>

      <!-- Cart -->
      <router-link to="/cart" class="flex items-center gap-1 hover:ring-1 hover:ring-white p-1 rounded relative">
        <div class="relative">
          <span class="text-3xl">🛒</span>
          <span
            class="absolute -top-1 -right-1 bg-amazon-orange text-amazon-dark text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
          >
            {{ cart.cartCountDisplay }}
          </span>
        </div>
        <span class="font-bold hidden md:block">Cart</span>
      </router-link>
    </div>

    <!-- Sub Nav -->
    <div class="bg-amazon-light-dark px-4 py-2 flex items-center gap-4 text-sm overflow-x-auto">
      <button class="flex items-center gap-1 hover:ring-1 hover:ring-white p-1 rounded">
        ☰ All
      </button>
      <router-link to="/" class="hover:ring-1 hover:ring-white p-1 rounded whitespace-nowrap">
        Today's Regrets
      </router-link>
      <span class="hover:ring-1 hover:ring-white p-1 rounded cursor-pointer whitespace-nowrap">
        Customer Disservice
      </span>
      <span class="hover:ring-1 hover:ring-white p-1 rounded cursor-pointer whitespace-nowrap">
        Gift Receipts for Enemies
      </span>
      <span class="hover:ring-1 hover:ring-white p-1 rounded cursor-pointer whitespace-nowrap">
        Sell Your Soul
      </span>
      <span class="hover:ring-1 hover:ring-white p-1 rounded cursor-pointer whitespace-nowrap text-amazon-orange font-bold">
        🔥 Crime Membership
      </span>
    </div>
  </header>
</template>
