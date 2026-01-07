<script setup lang="ts">
import { useCartStore } from '../composables/useCart'
import ProductCard from '../components/products/ProductCard.vue'
import { products } from '../data/products'

const cart = useCartStore()

const formatPrice = (price: number) => {
  return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const suggestedProducts = products.slice(0, 4)
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">Shopping Cart</h1>

    <div v-if="cart.items.length > 0" class="grid lg:grid-cols-3 gap-8">
      <!-- Cart Items -->
      <div class="lg:col-span-2 space-y-4">
        <div class="bg-white rounded-lg p-6">
          <div class="flex justify-between items-center border-b pb-4 mb-4">
            <span class="text-gray-600">Price</span>
            <button @click="cart.clearCart()" class="text-blue-700 hover:text-orange-500 text-sm">
              Delete all items (embrace the void)
            </button>
          </div>

          <div
            v-for="item in cart.items"
            :key="item.product.id"
            class="flex gap-4 py-4 border-b last:border-b-0"
          >
            <router-link :to="`/product/${item.product.id}`" class="flex-shrink-0">
              <img
                :src="item.product.image"
                :alt="item.product.name"
                class="w-32 h-32 object-contain bg-gray-50 rounded"
              />
            </router-link>

            <div class="flex-1">
              <router-link
                :to="`/product/${item.product.id}`"
                class="text-blue-700 hover:text-orange-500 hover:underline font-medium"
              >
                {{ item.product.name }}
              </router-link>

              <div v-if="item.product.badges" class="flex flex-wrap gap-1 mt-1">
                <span
                  v-for="badge in item.product.badges.slice(0, 2)"
                  :key="badge"
                  class="text-xs bg-orange-100 text-orange-800 px-2 py-0.5 rounded"
                >
                  {{ badge }}
                </span>
              </div>

              <div class="text-green-600 text-sm mt-2">✓ In Stock (probably)</div>

              <div class="flex items-center gap-4 mt-3">
                <select
                  :value="item.quantity"
                  @change="cart.updateQuantity(item.product.id, Number(($event.target as HTMLSelectElement).value))"
                  class="border rounded px-3 py-1 text-sm"
                >
                  <option v-for="n in 10" :key="n" :value="n">Qty: {{ n }}</option>
                </select>
                <span class="text-gray-300">|</span>
                <button
                  @click="cart.removeItem(item.product.id)"
                  class="text-blue-700 hover:text-orange-500 text-sm"
                >
                  Delete
                </button>
                <span class="text-gray-300">|</span>
                <button class="text-blue-700 hover:text-orange-500 text-sm">
                  Save for never
                </button>
              </div>
            </div>

            <div class="text-right">
              <span class="text-lg font-bold">${{ formatPrice(item.product.price) }}</span>
              <span v-if="item.product.perUnit" class="text-xs text-gray-500 block">
                {{ item.product.perUnit }}
              </span>
            </div>
          </div>
        </div>

        <!-- Gift Option -->
        <div class="bg-white rounded-lg p-4">
          <label class="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" class="accent-amazon-orange w-5 h-5" />
            <div>
              <span class="font-medium">This is a gift (for your enemies)</span>
              <p class="text-sm text-gray-500">
                Gift receipt will include a passive-aggressive note
              </p>
            </div>
          </label>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-lg p-6 sticky top-4">
          <!-- Free Shipping Banner -->
          <div class="bg-green-50 border border-green-200 rounded p-3 mb-4 text-sm">
            ✓ Your order qualifies for <span class="text-green-600 font-bold">Teleportation Delivery</span>!
            <span class="text-gray-500 block text-xs">Item may arrive inside-out</span>
          </div>

          <h2 class="text-lg font-bold mb-4">Order Summary</h2>

          <!-- Subtotal -->
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span>Subtotal ({{ cart.totalItems }} items)</span>
              <span>${{ formatPrice(cart.subtotal) }}</span>
            </div>

            <!-- Shipping -->
            <div class="flex justify-between">
              <span>Shipping & handling</span>
              <span class="text-green-600">FREE*</span>
            </div>
            <p class="text-xs text-gray-500 pl-4">*Time travel fees may apply</p>

            <!-- Ridiculous Fees -->
            <div class="border-t pt-2 mt-2">
              <p class="text-xs text-gray-500 mb-2">Additional fees (because why not):</p>
              <div
                v-for="fee in cart.appliedFees"
                :key="fee.name"
                class="flex justify-between text-xs text-gray-600"
              >
                <span>{{ fee.name }}</span>
                <span>${{ formatPrice(fee.amount) }}</span>
              </div>
            </div>
          </div>

          <!-- Savings -->
          <div v-if="cart.savings > 0" class="mt-4 p-3 bg-green-50 rounded border border-green-200">
            <span class="text-green-600 font-medium">
              🎉 You're saving ${{ formatPrice(cart.savings) }}!
            </span>
            <p class="text-xs text-gray-500">
              (On products you didn't need in the first place)
            </p>
          </div>

          <!-- Total -->
          <div class="border-t mt-4 pt-4">
            <div class="flex justify-between text-xl font-bold">
              <span>Order total:</span>
              <span>${{ formatPrice(cart.total) }}</span>
            </div>
          </div>

          <!-- Checkout Button -->
          <router-link
            to="/checkout"
            class="block w-full btn-amazon py-3 text-center mt-4"
          >
            Proceed to Checkout
          </router-link>

          <p class="text-xs text-center text-gray-500 mt-3">
            By placing your order, you agree to our imaginary Terms of Service
          </p>
        </div>
      </div>
    </div>

    <!-- Empty Cart -->
    <div v-else class="text-center py-12 bg-white rounded-lg">
      <p class="text-6xl mb-4">🛒</p>
      <h2 class="text-2xl font-bold mb-2">Your cart is empty</h2>
      <p class="text-gray-600 mb-6">
        But your potential for regret is unlimited!
      </p>
      <router-link to="/" class="btn-amazon-orange px-8 py-3 inline-block">
        Start Shopping
      </router-link>
    </div>

    <!-- Suggested Products -->
    <div class="mt-12">
      <h2 class="text-xl font-bold mb-4">You might also regret these</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ProductCard
          v-for="product in suggestedProducts"
          :key="product.id"
          :product="product"
        />
      </div>
    </div>
  </div>
</template>
