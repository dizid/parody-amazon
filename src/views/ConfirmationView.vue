<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCartStore } from '../composables/useCart'
import ShareButtons from '../components/shared/ShareButtons.vue'
import { products } from '../data/products'
// Confetti effect (CSS-based, no library needed)

const cart = useCartStore()

const orderNumber = ref('')
const deliveryMessage = ref('')
const showConfetti = ref(false)

const deliveryMessages = [
  'Your order arrived 3 seconds ago. Check behind you. 👀',
  'Our quantum delivery drone is both delivering and not delivering your package. 📦',
  'Your item was delivered yesterday. You just didn\'t notice. Time is weird. ⏰',
  'Congratulations! A carrier pigeon is probably thinking about your order. 🐦',
  'Your package has achieved enlightenment and transcended physical form. 🧘',
  'Delivery complete! Your items are now in a parallel universe. 🌌',
  'Our catapult team has launched your order! ETA: ¯\\_(ツ)_/¯',
  'Your order is traveling through time. It will arrive before you were born. 👶',
]

const generateOrderNumber = () => {
  const prefix = ['FAKE', 'LMAO', 'YOLO', 'NOPE', 'WHAT'][Math.floor(Math.random() * 5)]
  const numbers = Math.floor(Math.random() * 9999999).toString().padStart(7, '0')
  return `${prefix}-${numbers}`
}

onMounted(() => {
  orderNumber.value = generateOrderNumber()
  deliveryMessage.value = deliveryMessages[Math.floor(Math.random() * deliveryMessages.length)] || 'Your order is on its way!'

  // Confetti explosion!
  setTimeout(() => {
    showConfetti.value = true
  }, 500)

  // Clear cart after order
  cart.clearCart()
})

// Fake product for sharing (with fallback)
const shareProduct = products[0] || {
  id: 'default',
  name: 'Amazone Parody',
  description: 'A hilarious Amazon parody',
  price: 0,
  image: '',
  category: 'Parody',
  reviews: 0,
  rating: 5,
  deliveryTime: 'Instant'
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-green-50 to-white py-12">
    <div class="max-w-3xl mx-auto px-4">

      <!-- Success Banner -->
      <div class="text-center mb-8">
        <div class="text-8xl mb-4">🎉</div>
        <h1 class="text-4xl font-bold text-green-600 mb-2">Order "Placed"!</h1>
        <p class="text-xl text-gray-600">
          Thank you for your imaginary purchase!
        </p>
      </div>

      <!-- Order Details Card -->
      <div class="bg-white rounded-lg shadow-lg p-8 mb-8">
        <div class="flex items-center justify-between border-b pb-4 mb-6">
          <div>
            <span class="text-sm text-gray-500">Order Number</span>
            <div class="text-xl font-mono font-bold">{{ orderNumber }}</div>
          </div>
          <div class="text-green-500 text-4xl">✓</div>
        </div>

        <!-- Delivery Status -->
        <div class="bg-gradient-to-r from-amazon-orange to-yellow-400 rounded-lg p-6 mb-6 text-center">
          <h2 class="text-2xl font-bold text-amazon-dark mb-2">🚀 Delivery Status</h2>
          <p class="text-amazon-dark text-lg">
            {{ deliveryMessage }}
          </p>
        </div>

        <!-- What happens next -->
        <div class="space-y-4 mb-6">
          <h3 class="font-bold text-lg">What happens next?</h3>

          <div class="flex items-start gap-3">
            <span class="text-2xl">📧</span>
            <div>
              <p class="font-medium">Confirmation email sent to your imagination</p>
              <p class="text-sm text-gray-500">Check your dreams folder if you can't find it</p>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <span class="text-2xl">📦</span>
            <div>
              <p class="font-medium">Tracking information: "Somewhere out there"</p>
              <p class="text-sm text-gray-500">Our advanced GPS shows your package is in the 4th dimension</p>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <span class="text-2xl">🤷</span>
            <div>
              <p class="font-medium">Delivery date: Yes</p>
              <p class="text-sm text-gray-500">Time is a construct anyway</p>
            </div>
          </div>
        </div>

        <!-- SHARE SECTION - VERY PROMINENT -->
        <div class="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-lg p-6 text-white text-center">
          <h2 class="text-2xl font-bold mb-2">📢 TELL EVERYONE!</h2>
          <p class="mb-4 opacity-90">
            Share your terrible financial decisions with friends and family!
          </p>
          <div class="bg-white/20 rounded-lg p-4 mb-4">
            <p class="text-sm italic">
              "I just ordered fake products on Amazone and all I got was this hilarious experience! 🤣"
            </p>
          </div>
          <ShareButtons :product="shareProduct" size="large" />
        </div>
      </div>

      <!-- Fun Facts Card -->
      <div class="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h3 class="font-bold text-lg mb-4">📊 Fun Order Statistics</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div class="p-3 bg-gray-50 rounded">
            <div class="text-2xl font-bold text-amazon-orange">∞</div>
            <div class="text-xs text-gray-500">Money saved (in your imagination)</div>
          </div>
          <div class="p-3 bg-gray-50 rounded">
            <div class="text-2xl font-bold text-amazon-orange">0</div>
            <div class="text-xs text-gray-500">Actual products purchased</div>
          </div>
          <div class="p-3 bg-gray-50 rounded">
            <div class="text-2xl font-bold text-amazon-orange">100%</div>
            <div class="text-xs text-gray-500">Entertainment value</div>
          </div>
          <div class="p-3 bg-gray-50 rounded">
            <div class="text-2xl font-bold text-amazon-orange">?</div>
            <div class="text-xs text-gray-500">Regrets (TBD)</div>
          </div>
        </div>
      </div>

      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <router-link to="/" class="btn-amazon px-8 py-3 text-center">
          Continue Shopping (Why Not)
        </router-link>
        <a
          href="https://dizid.com"
          target="_blank"
          class="bg-gray-800 text-white px-8 py-3 rounded-lg text-center hover:bg-gray-700 transition-colors"
        >
          Visit dizid.com 🚀
        </a>
      </div>

      <!-- Parody Reminder -->
      <div class="mt-12 text-center">
        <div class="inline-block bg-red-100 border border-red-300 rounded-lg px-6 py-4">
          <p class="text-red-700 font-medium">
            🎭 Remember: This was a PARODY. No real order was placed.
          </p>
          <p class="text-red-600 text-sm">
            If you actually wanted to buy something, Amazon.com is that way → 👉
          </p>
        </div>
      </div>
    </div>

    <!-- Confetti -->
    <div
      v-if="showConfetti"
      class="fixed inset-0 pointer-events-none z-50"
    >
      <div class="absolute top-1/2 left-1/2 text-6xl animate-ping">🎉</div>
      <div class="absolute top-1/3 left-1/3 text-4xl animate-bounce delay-100">🎊</div>
      <div class="absolute top-1/4 right-1/3 text-5xl animate-bounce delay-200">✨</div>
      <div class="absolute bottom-1/3 right-1/4 text-4xl animate-ping delay-300">🥳</div>
    </div>
  </div>
</template>

<style scoped>
.delay-100 {
  animation-delay: 100ms;
}
.delay-200 {
  animation-delay: 200ms;
}
.delay-300 {
  animation-delay: 300ms;
}
</style>
