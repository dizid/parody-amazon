<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../composables/useCart'
import { paymentMethods, deliveryOptions } from '../data/products'

const router = useRouter()
const cart = useCartStore()

const selectedPayment = ref('')
const selectedDelivery = ref(deliveryOptions[0] || { id: 'default', name: 'Standard', time: 'Soon', price: 'FREE', description: '' })
const isProcessing = ref(false)

const formatPrice = (price: number) => {
  return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const funnyAddresses = [
  'Your Mom\'s Basement, Nowhere, XX 00000',
  'The Void, Existential Crisis Lane',
  'Under a Bridge, Troll Territory 12345',
  'Cloud 9, Heaven (Pending Approval)',
  'Imagination Land, Your Head 99999',
]

const selectedAddress = ref(funnyAddresses[0])

const processOrder = () => {
  isProcessing.value = true
  // Fake processing animation
  setTimeout(() => {
    router.push('/confirmation')
  }, 2000)
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <!-- Checkout Header -->
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-3xl font-bold">Checkout</h1>
      <div class="text-sm text-gray-500">
        🔒 Secure Checkout (as secure as make-believe can be)
      </div>
    </div>

    <div class="grid md:grid-cols-3 gap-8">
      <!-- Main Checkout Flow -->
      <div class="md:col-span-2 space-y-6">

        <!-- Step 1: Shipping Address -->
        <div class="bg-white rounded-lg p-6">
          <div class="flex items-center gap-3 mb-4">
            <span class="bg-amazon-orange text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">1</span>
            <h2 class="text-xl font-bold">Shipping Address</h2>
          </div>

          <div class="space-y-3">
            <div
              v-for="address in funnyAddresses"
              :key="address"
              @click="selectedAddress = address"
              :class="[
                'p-4 border rounded-lg cursor-pointer transition-colors',
                selectedAddress === address
                  ? 'border-amazon-orange bg-orange-50'
                  : 'border-gray-200 hover:border-gray-400'
              ]"
            >
              <div class="flex items-center gap-3">
                <input
                  type="radio"
                  :checked="selectedAddress === address"
                  class="accent-amazon-orange"
                />
                <span>{{ address }}</span>
              </div>
            </div>

            <button class="text-blue-700 hover:text-orange-500 text-sm mt-2">
              + Add a new address (to your regrets)
            </button>
          </div>
        </div>

        <!-- Step 2: Delivery Options -->
        <div class="bg-white rounded-lg p-6">
          <div class="flex items-center gap-3 mb-4">
            <span class="bg-amazon-orange text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">2</span>
            <h2 class="text-xl font-bold">Delivery Speed</h2>
          </div>

          <div class="space-y-3">
            <div
              v-for="option in deliveryOptions"
              :key="option.id"
              @click="selectedDelivery = option"
              :class="[
                'p-4 border rounded-lg cursor-pointer transition-colors',
                selectedDelivery.id === option.id
                  ? 'border-amazon-orange bg-orange-50'
                  : 'border-gray-200 hover:border-gray-400'
              ]"
            >
              <div class="flex justify-between items-start">
                <div class="flex items-start gap-3">
                  <input
                    type="radio"
                    :checked="selectedDelivery.id === option.id"
                    class="accent-amazon-orange mt-1"
                  />
                  <div>
                    <div class="font-bold">{{ option.name }}</div>
                    <div class="text-sm text-green-600">{{ option.time }}</div>
                    <div class="text-xs text-gray-500">{{ option.description }}</div>
                  </div>
                </div>
                <span class="font-bold">{{ option.price }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 3: Payment Method -->
        <div class="bg-white rounded-lg p-6">
          <div class="flex items-center gap-3 mb-4">
            <span class="bg-amazon-orange text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">3</span>
            <h2 class="text-xl font-bold">Payment Method</h2>
          </div>

          <div class="bg-yellow-50 border border-yellow-200 rounded p-4 mb-4">
            <p class="text-yellow-800 font-medium">⚠️ Remember: This is a PARODY site!</p>
            <p class="text-yellow-700 text-sm">
              Do NOT enter real payment information. These are fake payment methods for entertainment only.
            </p>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <div
              v-for="method in paymentMethods"
              :key="method.id"
              @click="selectedPayment = method.id"
              :class="[
                'p-4 border rounded-lg cursor-pointer transition-colors text-center',
                selectedPayment === method.id
                  ? 'border-amazon-orange bg-orange-50'
                  : 'border-gray-200 hover:border-gray-400'
              ]"
            >
              <div class="text-3xl mb-2">{{ method.icon }}</div>
              <div class="font-bold">{{ method.name }}</div>
              <div class="text-xs text-gray-500">{{ method.description }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary Sidebar -->
      <div class="md:col-span-1">
        <div class="bg-white rounded-lg p-6 sticky top-4">
          <button
            @click="processOrder"
            :disabled="!selectedPayment || isProcessing"
            :class="[
              'w-full py-3 rounded-lg font-bold mb-4 transition-colors',
              selectedPayment && !isProcessing
                ? 'btn-amazon'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            ]"
          >
            {{ isProcessing ? '🌀 Processing...' : 'Place your order' }}
          </button>

          <p class="text-xs text-gray-500 mb-4 text-center">
            By placing your order, you agree that this is hilarious
          </p>

          <h3 class="font-bold mb-3">Order Summary</h3>

          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span>Items ({{ cart.totalItems }})</span>
              <span>${{ formatPrice(cart.subtotal) }}</span>
            </div>
            <div class="flex justify-between">
              <span>Shipping</span>
              <span>{{ selectedDelivery.price }}</span>
            </div>
            <div
              v-for="fee in cart.appliedFees"
              :key="fee.name"
              class="flex justify-between text-xs text-gray-500"
            >
              <span>{{ fee.name }}</span>
              <span>${{ formatPrice(fee.amount) }}</span>
            </div>
          </div>

          <div class="border-t mt-4 pt-4">
            <div class="flex justify-between font-bold text-lg text-red-600">
              <span>Order total:</span>
              <span>${{ formatPrice(cart.total) }}</span>
            </div>
          </div>

          <!-- Items Preview -->
          <div class="mt-4 pt-4 border-t">
            <h4 class="font-medium mb-2">Items in your order:</h4>
            <div class="space-y-2 max-h-48 overflow-y-auto">
              <div
                v-for="item in cart.items"
                :key="item.product.id"
                class="flex gap-2 text-sm"
              >
                <img
                  :src="item.product.image"
                  class="w-12 h-12 object-contain bg-gray-50 rounded"
                />
                <div class="flex-1">
                  <div class="line-clamp-1">{{ item.product.name }}</div>
                  <div class="text-gray-500">Qty: {{ item.quantity }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Processing Overlay -->
    <div
      v-if="isProcessing"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg p-8 text-center max-w-md mx-4">
        <div class="text-6xl mb-4 animate-bounce">🚀</div>
        <h2 class="text-xl font-bold mb-2">Processing Your "Order"</h2>
        <p class="text-gray-600 mb-4">
          Sending carrier pigeons... Calibrating teleporters... Consulting the oracles...
        </p>
        <div class="w-full bg-gray-200 rounded-full h-2">
          <div class="bg-amazon-orange h-2 rounded-full animate-pulse" style="width: 75%"></div>
        </div>
      </div>
    </div>
  </div>
</template>
