<script setup lang="ts">
import { ref, computed } from 'vue'
import ProductCard from '../components/products/ProductCard.vue'
import { products, categories } from '../data/products'

const selectedCategory = ref('all')

const filteredProducts = computed(() => {
  if (selectedCategory.value === 'all') return products
  return products.filter(p =>
    p.category.toLowerCase().includes(selectedCategory.value.toLowerCase())
  )
})
</script>

<template>
  <div>
    <!-- Hero Banner -->
    <div class="bg-gradient-to-b from-amazon-light-dark to-gray-100 py-8">
      <div class="max-w-7xl mx-auto px-4">
        <div class="bg-white rounded-lg shadow-lg overflow-hidden">
          <div class="bg-gradient-to-r from-amazon-orange to-yellow-400 p-8 text-center">
            <h1 class="text-4xl md:text-6xl font-bold text-amazon-dark mb-4">
              Welcome to <span class="text-white">Amazone</span>
            </h1>
            <p class="text-xl md:text-2xl text-amazon-dark mb-2">
              Everything You Never Needed
            </p>
            <p class="text-amazon-dark/80">
              🚨 This is a parody. Not real. Please laugh responsibly. 🚨
            </p>
          </div>

          <!-- Featured Deal -->
          <div class="p-6 text-center">
            <div class="inline-block bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-3">
              ⚡ DEAL OF THE NANOSECOND
            </div>
            <h2 class="text-2xl font-bold text-gray-800 mb-2">
              Organic Free-Range Air
            </h2>
            <p class="text-gray-600 mb-4">
              Was $999.99 • Now only $29.99/breath!
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <router-link
                to="/product/air-001"
                class="btn-amazon-orange text-lg px-8 py-3"
              >
                Shop Now (While Supplies Last*)
              </router-link>
            </div>
            <p class="text-xs text-gray-400 mt-2">*Air is unlimited but we create fake scarcity for drama</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Categories -->
    <div class="max-w-7xl mx-auto px-4 py-6">
      <div class="flex flex-wrap gap-2 mb-6">
        <button
          v-for="cat in categories"
          :key="cat.id"
          @click="selectedCategory = cat.id"
          :class="[
            'px-4 py-2 rounded-full text-sm font-medium transition-colors',
            selectedCategory === cat.id
              ? 'bg-amazon-orange text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          ]"
        >
          {{ cat.icon }} {{ cat.name }}
        </button>
      </div>

      <!-- Product Grid -->
      <div class="mb-4 flex items-center justify-between">
        <h2 class="text-xl font-bold text-gray-800">
          {{ selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name }}
        </h2>
        <span class="text-gray-600 text-sm">
          {{ filteredProducts.length }} results (all equally questionable)
        </span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- Empty State -->
      <div v-if="filteredProducts.length === 0" class="text-center py-12">
        <p class="text-6xl mb-4">🤷</p>
        <p class="text-xl text-gray-600">No products found in this category</p>
        <p class="text-gray-500">Which is probably for the best, honestly.</p>
      </div>
    </div>

    <!-- Bottom CTA -->
    <div class="bg-amazon-dark text-white py-12">
      <div class="max-w-4xl mx-auto text-center px-4">
        <h2 class="text-3xl font-bold mb-4">Ready to Make Questionable Decisions?</h2>
        <p class="text-gray-300 mb-6">
          Join millions of imaginary customers who definitely exist and love our products!
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <button class="btn-amazon text-lg px-8 py-3">
            Sign Up (It's Fake)
          </button>
          <button class="border border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-amazon-dark transition-colors">
            Learn More (About Nothing)
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
