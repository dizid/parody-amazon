<script setup lang="ts">
import { ref } from 'vue'
import type { Product } from '../../types'

const props = defineProps<{
  product: Product
  size?: 'small' | 'large'
}>()

const copied = ref(false)

const shareUrl = () => {
  return `${window.location.origin}/product/${props.product.id}`
}

const shareText = () => {
  return `I just found "${props.product.name}" for only $${props.product.price} on Amazone! 🤣 (It's a hilarious parody site)`
}

const shareToTwitter = () => {
  const url = `https://x.com/intent/post?text=${encodeURIComponent(shareText())}&url=${encodeURIComponent(shareUrl())}`
  window.open(url, '_blank', 'width=550,height=420')
}

const shareToFacebook = () => {
  const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl())}&quote=${encodeURIComponent(shareText())}`
  window.open(url, '_blank', 'width=550,height=420')
}

const shareToWhatsApp = () => {
  const url = `https://wa.me/?text=${encodeURIComponent(shareText() + ' ' + shareUrl())}`
  window.open(url, '_blank')
}

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(shareUrl())
    copied.value = true
    setTimeout(() => copied.value = false, 2000)
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}

const shareToLinkedIn = () => {
  const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl())}`
  window.open(url, '_blank', 'width=550,height=420')
}

const shareToReddit = () => {
  const url = `https://www.reddit.com/submit?url=${encodeURIComponent(shareUrl())}&title=${encodeURIComponent(shareText())}`
  window.open(url, '_blank', 'width=550,height=420')
}

const shareToTelegram = () => {
  const url = `https://t.me/share/url?url=${encodeURIComponent(shareUrl())}&text=${encodeURIComponent(shareText())}`
  window.open(url, '_blank')
}

const shareByEmail = () => {
  const subject = encodeURIComponent('Check out this hilarious product!')
  const body = encodeURIComponent(shareText() + '\n\n' + shareUrl())
  window.location.href = `mailto:?subject=${subject}&body=${body}`
}

const nativeShare = async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: props.product.name,
        text: shareText(),
        url: shareUrl()
      })
    } catch (err) {
      // User cancelled or error
    }
  }
}

const canNativeShare = typeof navigator !== 'undefined' && !!navigator.share
</script>

<template>
  <div :class="[
    'flex flex-wrap gap-2',
    size === 'large' ? 'justify-center' : ''
  ]">
    <!-- Native Share (mobile) -->
    <button
      v-if="canNativeShare"
      @click="nativeShare"
      :class="[
        'btn-share bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
        size === 'large' ? 'px-6 py-3 text-lg' : 'px-3 py-1.5 text-sm'
      ]"
    >
      <span>📤</span>
      <span v-if="size === 'large'">Share</span>
    </button>

    <!-- Twitter/X -->
    <button
      @click="shareToTwitter"
      :class="[
        'btn-share bg-black hover:bg-gray-800',
        size === 'large' ? 'px-6 py-3 text-lg' : 'px-3 py-1.5 text-sm'
      ]"
    >
      <span>𝕏</span>
      <span v-if="size === 'large'">X</span>
    </button>

    <!-- Facebook -->
    <button
      @click="shareToFacebook"
      :class="[
        'btn-share bg-blue-600 hover:bg-blue-700',
        size === 'large' ? 'px-6 py-3 text-lg' : 'px-3 py-1.5 text-sm'
      ]"
    >
      <span>f</span>
      <span v-if="size === 'large'">Facebook</span>
    </button>

    <!-- LinkedIn -->
    <button
      @click="shareToLinkedIn"
      :class="[
        'btn-share bg-blue-700 hover:bg-blue-800',
        size === 'large' ? 'px-6 py-3 text-lg' : 'px-3 py-1.5 text-sm'
      ]"
    >
      <span>in</span>
      <span v-if="size === 'large'">LinkedIn</span>
    </button>

    <!-- Reddit -->
    <button
      @click="shareToReddit"
      :class="[
        'btn-share bg-orange-500 hover:bg-orange-600',
        size === 'large' ? 'px-6 py-3 text-lg' : 'px-3 py-1.5 text-sm'
      ]"
    >
      <span>🔴</span>
      <span v-if="size === 'large'">Reddit</span>
    </button>

    <!-- WhatsApp -->
    <button
      @click="shareToWhatsApp"
      :class="[
        'btn-share bg-green-500 hover:bg-green-600',
        size === 'large' ? 'px-6 py-3 text-lg' : 'px-3 py-1.5 text-sm'
      ]"
    >
      <span>💬</span>
      <span v-if="size === 'large'">WhatsApp</span>
    </button>

    <!-- Telegram -->
    <button
      @click="shareToTelegram"
      :class="[
        'btn-share bg-sky-500 hover:bg-sky-600',
        size === 'large' ? 'px-6 py-3 text-lg' : 'px-3 py-1.5 text-sm'
      ]"
    >
      <span>✈️</span>
      <span v-if="size === 'large'">Telegram</span>
    </button>

    <!-- Email -->
    <button
      @click="shareByEmail"
      :class="[
        'btn-share bg-gray-500 hover:bg-gray-600',
        size === 'large' ? 'px-6 py-3 text-lg' : 'px-3 py-1.5 text-sm'
      ]"
    >
      <span>✉️</span>
      <span v-if="size === 'large'">Email</span>
    </button>

    <!-- Copy Link -->
    <button
      @click="copyLink"
      :class="[
        'btn-share bg-gray-700 hover:bg-gray-800',
        size === 'large' ? 'px-6 py-3 text-lg' : 'px-3 py-1.5 text-sm'
      ]"
    >
      <span>{{ copied ? '✓' : '🔗' }}</span>
      <span v-if="size === 'large'">{{ copied ? 'Copied!' : 'Copy Link' }}</span>
    </button>
  </div>

  <!-- Share CTA for large size -->
  <p v-if="size === 'large'" class="text-center text-gray-500 mt-2 text-sm">
    Share this absurdity with your friends! 🎉
  </p>
</template>
