<script setup lang="ts">
import { ref } from 'vue'
import type { Product } from '../../types'
import { useCartStore } from '../../composables/useCart'
import ShareButtons from '../shared/ShareButtons.vue'

const props = defineProps<{
  product: Product
}>()

const cart = useCartStore()
const isHovered = ref(false)
const buyButtonText = ref('Buy Now')
const addedToCart = ref(false)

const desperateBuyTexts = [
  'Buy Now',
  'Please Buy',
  'We\'re Begging',
  'Our Families Need This',
  'PLEASE',
]

let hoverIndex = 0
let hoverInterval: ReturnType<typeof setInterval> | null = null

const startHover = () => {
  isHovered.value = true
  hoverInterval = setInterval(() => {
    hoverIndex = (hoverIndex + 1) % desperateBuyTexts.length
    buyButtonText.value = desperateBuyTexts[hoverIndex] || 'Buy Now'
  }, 500)
}

const endHover = () => {
  isHovered.value = false
  if (hoverInterval) {
    clearInterval(hoverInterval)
    hoverInterval = null
  }
  hoverIndex = 0
  buyButtonText.value = 'Buy Now'
}

const addToCart = () => {
  cart.addItem(props.product)
  addedToCart.value = true
  setTimeout(() => addedToCart.value = false, 2000)
}

const formatPrice = (price: number) => {
  return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const savingsPercent = () => {
  if (!props.product.originalPrice) return 0
  return Math.round((1 - props.product.price / props.product.originalPrice) * 100)
}
</script>

<template>
  <div class="product-card flex flex-col h-full">
    <!-- Image -->
    <router-link :to="`/product/${product.id}`" class="block mb-3">
      <div class="aspect-square bg-white rounded overflow-hidden">
        <img
          :src="product.image"
          :alt="product.name"
          class="w-full h-full object-contain hover:scale-105 transition-transform"
        />
      </div>
    </router-link>

    <!-- Crime Badge -->
    <div class="flex items-center gap-2 mb-2 text-xs">
      <span class="bg-amazon-dark text-amazon-orange px-2 py-0.5 rounded font-bold">
        ⚡ CRIME
      </span>
      <span class="text-gray-600">{{ product.deliveryTime }}</span>
    </div>

    <!-- Title -->
    <router-link
      :to="`/product/${product.id}`"
      class="text-blue-700 hover:text-orange-500 hover:underline font-medium mb-2 line-clamp-2"
    >
      {{ product.name }}
    </router-link>

    <!-- Rating -->
    <div class="flex items-center gap-1 mb-2 text-sm">
      <span class="text-amazon-orange">
        {{ '★'.repeat(Math.floor(product.rating)) }}{{ '☆'.repeat(5 - Math.floor(product.rating)) }}
      </span>
      <span class="text-blue-700 hover:text-orange-500 cursor-pointer">
        {{ product.reviews.toLocaleString() }}
      </span>
    </div>

    <!-- Badges -->
    <div v-if="product.badges" class="flex flex-wrap gap-1 mb-2">
      <span
        v-for="badge in product.badges.slice(0, 2)"
        :key="badge"
        class="text-xs bg-orange-100 text-orange-800 px-2 py-0.5 rounded"
      >
        {{ badge }}
      </span>
    </div>

    <!-- Price -->
    <div class="mb-3">
      <div v-if="product.originalPrice" class="text-xs text-gray-500">
        <span class="line-through">${{ formatPrice(product.originalPrice) }}</span>
        <span class="text-red-600 ml-2 font-bold">-{{ savingsPercent() }}%</span>
      </div>
      <div class="flex items-baseline gap-1">
        <span class="text-2xl font-bold">${{ formatPrice(product.price) }}</span>
        <span v-if="product.perUnit" class="text-sm text-gray-600">{{ product.perUnit }}</span>
      </div>
      <div v-if="product.originalPrice" class="text-sm text-gray-600">
        You save: <span class="text-green-600 font-medium">${{ formatPrice(product.originalPrice - product.price) }}</span>
      </div>
    </div>

    <!-- Subscription Option -->
    <div v-if="product.subscription" class="text-xs text-gray-600 mb-3 bg-gray-50 p-2 rounded">
      📦 {{ product.subscription }}
    </div>

    <!-- Share Buttons - PROMINENT -->
    <div class="mb-3 p-2 bg-blue-50 rounded-lg border-2 border-blue-200">
      <p class="text-xs font-bold text-blue-700 mb-2 text-center">📢 SHARE THIS ABSURDITY</p>
      <ShareButtons :product="product" size="small" />
    </div>

    <!-- Action Buttons -->
    <div class="mt-auto space-y-2">
      <button
        @click="addToCart"
        class="w-full btn-amazon"
        :class="{ 'bg-green-400': addedToCart }"
      >
        {{ addedToCart ? '✓ Added!' : 'Add to Cart' }}
      </button>
      <button
        @mouseenter="startHover"
        @mouseleave="endHover"
        @click="addToCart"
        class="w-full btn-amazon-orange"
      >
        {{ buyButtonText }}
      </button>
    </div>
  </div>
</template>
