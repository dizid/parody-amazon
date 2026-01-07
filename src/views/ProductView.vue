<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { products, deliveryOptions } from '../data/products'
import { useCartStore } from '../composables/useCart'
import ShareButtons from '../components/shared/ShareButtons.vue'
import ProductCard from '../components/products/ProductCard.vue'

const route = useRoute()
const cart = useCartStore()

const product = computed(() =>
  products.find(p => p.id === route.params.id)
)

const relatedProducts = computed(() =>
  products.filter(p => p.id !== product.value?.id).slice(0, 4)
)

const quantity = ref(1)
const addedToCart = ref(false)
const selectedDelivery = ref(deliveryOptions[0] || { id: 'default', name: 'Standard', time: 'Soon', price: 'FREE', description: '' })

const addToCart = () => {
  if (product.value) {
    for (let i = 0; i < quantity.value; i++) {
      cart.addItem(product.value)
    }
    addedToCart.value = true
    setTimeout(() => addedToCart.value = false, 2000)
  }
}

const formatPrice = (price: number) => {
  return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const savingsPercent = () => {
  if (!product.value?.originalPrice) return 0
  return Math.round((1 - product.value.price / product.value.originalPrice) * 100)
}

// Funny reviews
const reviews = [
  {
    title: "Changed my life (not for the better)",
    body: "I bought this ironically and now I can't stop. Send help. My wallet is crying but my heart is laughing. 5 stars because chaos.",
    author: "Definitely Not A Bot",
    verified: "Verified Impulse Purchase",
    rating: 5,
    helpful: 47293
  },
  {
    title: "5 stars, would regret again",
    body: "My therapist says this purchase was a cry for help. Worth every penny. The product arrived before I ordered it which was concerning but also impressive.",
    author: "Karen from Accounting",
    verified: "Verified Emotional Buyer",
    rating: 5,
    helpful: 23847
  },
  {
    title: "It's exactly what it says it is",
    body: "I don't know what I expected. I read the description. I saw the photos. I still bought it. Who hurt me? Anyway, works as advertised.",
    author: "Local Disappointed Dad",
    verified: "Verified Sigh",
    rating: 4,
    helpful: 8472
  },
  {
    title: "My cat loves it more than me",
    body: "Bought this for myself but my cat has claimed it. She sits on it judgmentally while I question my life choices. Product quality: excellent. My self-esteem: damaged.",
    author: "Cat's Human",
    verified: "Verified Servant",
    rating: 5,
    helpful: 5839
  }
]
</script>

<template>
  <div v-if="product" class="max-w-7xl mx-auto px-4 py-8">
    <!-- Breadcrumb -->
    <div class="text-sm text-gray-600 mb-4">
      <router-link to="/" class="hover:text-orange-500 hover:underline">Amazone</router-link>
      <span class="mx-2">›</span>
      <span>{{ product.category }}</span>
      <span class="mx-2">›</span>
      <span class="text-gray-400">{{ product.name.slice(0, 30) }}...</span>
    </div>

    <!-- Main Product Section -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      <!-- Image -->
      <div class="bg-white rounded-lg p-4">
        <img
          :src="product.image"
          :alt="product.name"
          class="w-full h-auto max-h-96 object-contain"
        />
      </div>

      <!-- Details -->
      <div class="lg:col-span-1">
        <h1 class="text-2xl font-bold text-gray-900 mb-2">{{ product.name }}</h1>

        <!-- Rating -->
        <div class="flex items-center gap-2 mb-4">
          <span class="text-amazon-orange text-lg">
            {{ '★'.repeat(Math.floor(product.rating)) }}{{ '☆'.repeat(5 - Math.floor(product.rating)) }}
          </span>
          <span class="text-blue-700 hover:text-orange-500 cursor-pointer hover:underline">
            {{ product.reviews.toLocaleString() }} ratings
          </span>
        </div>

        <!-- Badges -->
        <div v-if="product.badges" class="flex flex-wrap gap-2 mb-4">
          <span
            v-for="badge in product.badges"
            :key="badge"
            class="bg-orange-100 text-orange-800 px-3 py-1 rounded text-sm font-medium"
          >
            {{ badge }}
          </span>
        </div>

        <!-- Price -->
        <div class="border-t border-b py-4 mb-4">
          <div v-if="product.originalPrice" class="flex items-center gap-2 mb-1">
            <span class="text-gray-500 line-through">${{ formatPrice(product.originalPrice) }}</span>
            <span class="bg-red-600 text-white text-sm px-2 py-0.5 rounded">
              -{{ savingsPercent() }}%
            </span>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold">${{ formatPrice(product.price) }}</span>
            <span v-if="product.perUnit" class="text-gray-600">{{ product.perUnit }}</span>
          </div>
          <div v-if="product.originalPrice" class="text-green-600 mt-1">
            You save ${{ formatPrice(product.originalPrice - product.price) }}!
          </div>
        </div>

        <!-- Description -->
        <p class="text-gray-700 mb-4">{{ product.description }}</p>

        <!-- Specifications -->
        <div v-if="product.specifications" class="mb-4">
          <h3 class="font-bold mb-2">Specifications:</h3>
          <ul class="text-gray-600 space-y-1">
            <li v-for="spec in product.specifications" :key="spec" class="flex items-center gap-2">
              <span class="text-amazon-orange">•</span> {{ spec }}
            </li>
          </ul>
        </div>

        <!-- Warning -->
        <div v-if="product.warning" class="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
          <p class="text-yellow-800 text-sm">⚠️ {{ product.warning }}</p>
        </div>

        <!-- Footnote -->
        <p v-if="product.footnote" class="text-xs text-gray-500 italic mb-4">
          {{ product.footnote }}
        </p>

        <!-- SHARE SECTION - PROMINENT -->
        <div class="bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg p-4 mb-4">
          <h3 class="text-white font-bold text-lg mb-2 text-center">
            📢 SHARE THIS ABSURDITY!
          </h3>
          <ShareButtons :product="product" size="large" />
        </div>
      </div>

      <!-- Buy Box -->
      <div class="bg-white rounded-lg p-4 border border-gray-200 h-fit">
        <div class="text-2xl font-bold mb-2">${{ formatPrice(product.price) }}</div>

        <!-- Delivery Options -->
        <div class="mb-4">
          <div
            v-for="option in deliveryOptions.slice(0, 4)"
            :key="option.id"
            @click="selectedDelivery = option"
            :class="[
              'p-3 border rounded cursor-pointer mb-2 transition-colors',
              selectedDelivery.id === option.id
                ? 'border-amazon-orange bg-orange-50'
                : 'border-gray-200 hover:border-gray-400'
            ]"
          >
            <div class="flex justify-between items-center">
              <span class="font-bold text-sm">{{ option.name }}</span>
              <span class="text-sm">{{ option.price }}</span>
            </div>
            <div class="text-xs text-gray-600">{{ option.time }}</div>
            <div class="text-xs text-gray-500">{{ option.description }}</div>
          </div>
        </div>

        <!-- Stock Status -->
        <div class="text-green-600 font-medium mb-3">
          ✓ In Stock (we think)
        </div>

        <!-- Quantity -->
        <div class="flex items-center gap-2 mb-4">
          <label class="text-sm">Qty:</label>
          <select v-model="quantity" class="border rounded px-3 py-1">
            <option v-for="n in 10" :key="n" :value="n">{{ n }}</option>
            <option :value="99">99 (commitment issues)</option>
            <option :value="999">999 (you okay?)</option>
          </select>
        </div>

        <!-- Buttons -->
        <div class="space-y-2">
          <button
            @click="addToCart"
            class="w-full btn-amazon py-3"
            :class="{ 'bg-green-400': addedToCart }"
          >
            {{ addedToCart ? '✓ Added to Cart!' : 'Add to Cart' }}
          </button>
          <router-link
            to="/checkout"
            @click="addToCart"
            class="block w-full btn-amazon-orange py-3 text-center"
          >
            Buy Now
          </router-link>
        </div>

        <!-- Subscription -->
        <div v-if="product.subscription" class="mt-4 p-3 bg-gray-50 rounded border border-gray-200">
          <div class="flex items-center gap-2">
            <input type="checkbox" id="subscribe" class="accent-amazon-orange" />
            <label for="subscribe" class="text-sm">{{ product.subscription }}</label>
          </div>
        </div>

        <!-- Secure Transaction -->
        <div class="mt-4 text-xs text-gray-500 text-center">
          🔒 Secure transaction (as secure as imaginary transactions can be)
        </div>
      </div>
    </div>

    <!-- Reviews Section -->
    <div class="bg-white rounded-lg p-6 mb-12">
      <h2 class="text-xl font-bold mb-6">Customer Reviews (Definitely Real)</h2>

      <div class="grid md:grid-cols-2 gap-6">
        <div v-for="review in reviews" :key="review.title" class="border-b pb-4 last:border-b-0">
          <div class="flex items-center gap-2 mb-2">
            <span class="text-amazon-orange">
              {{ '★'.repeat(review.rating) }}{{ '☆'.repeat(5 - review.rating) }}
            </span>
            <span class="font-bold">{{ review.title }}</span>
          </div>
          <div class="text-xs text-gray-500 mb-2">
            By <span class="text-blue-700">{{ review.author }}</span> • {{ review.verified }}
          </div>
          <p class="text-gray-700 text-sm mb-2">{{ review.body }}</p>
          <div class="text-xs text-gray-500">
            {{ review.helpful.toLocaleString() }} people found this helpful (or at least amusing)
          </div>
        </div>
      </div>
    </div>

    <!-- Related Products -->
    <div class="mb-12">
      <h2 class="text-xl font-bold mb-4">Customers Who Viewed This Also Made Poor Decisions</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ProductCard
          v-for="related in relatedProducts"
          :key="related.id"
          :product="related"
        />
      </div>
    </div>
  </div>

  <!-- 404 State -->
  <div v-else class="max-w-2xl mx-auto text-center py-20 px-4">
    <p class="text-6xl mb-4">🤔</p>
    <h1 class="text-2xl font-bold mb-2">Product Not Found</h1>
    <p class="text-gray-600 mb-6">
      This product exists only in your imagination. Just like your retirement fund.
    </p>
    <router-link to="/" class="btn-amazon-orange px-8 py-3 inline-block">
      Back to Shopping
    </router-link>
  </div>
</template>
