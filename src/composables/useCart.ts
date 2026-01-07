import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product, CartItem } from '../types'
import { fees } from '../data/products'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const selectedDelivery = ref('crime')
  const selectedPayment = ref('')

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  )

  // Randomly select some fees for extra chaos
  const appliedFees = computed(() => {
    const shuffled = [...fees].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 3 + Math.floor(Math.random() * 2))
  })

  const feesTotal = computed(() =>
    appliedFees.value.reduce((sum, fee) => sum + fee.amount, 0)
  )

  const savings = computed(() =>
    items.value.reduce((sum, item) => {
      const original = item.product.originalPrice || item.product.price
      return sum + ((original - item.product.price) * item.quantity)
    }, 0)
  )

  const total = computed(() => subtotal.value + feesTotal.value)

  // Funny cart count display
  const cartCountDisplay = computed(() => {
    const count = totalItems.value
    if (count === 0) return '0'
    if (count < 10) return count.toString()
    if (count < 20) return '∞'
    if (count < 50) return 'Too Many'
    return 'WHY'
  })

  function addItem(product: Product) {
    const existing = items.value.find(item => item.product.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ product, quantity: 1 })
    }
  }

  function removeItem(productId: string) {
    const index = items.value.findIndex(item => item.product.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  function updateQuantity(productId: string, quantity: number) {
    const item = items.value.find(item => item.product.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeItem(productId)
      } else {
        item.quantity = quantity
      }
    }
  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    selectedDelivery,
    selectedPayment,
    totalItems,
    subtotal,
    appliedFees,
    feesTotal,
    savings,
    total,
    cartCountDisplay,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  }
})
