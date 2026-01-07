<script setup lang="ts">
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="bg-amazon-dark text-white">
    <!-- Back to top -->
    <button
      @click="scrollToTop"
      class="w-full bg-amazon-light-dark hover:bg-gray-600 py-3 text-sm"
    >
      Back to top (of your bad decisions)
    </button>

    <!-- Links -->
    <div class="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
      <div>
        <h4 class="font-bold mb-3">Get to Know Us</h4>
        <ul class="space-y-2 text-gray-300">
          <li class="hover:underline cursor-pointer">Careers (We're not hiring)</li>
          <li class="hover:underline cursor-pointer">About Amazone</li>
          <li class="hover:underline cursor-pointer">Investor Confusion</li>
          <li class="hover:underline cursor-pointer">Amazone Devices</li>
        </ul>
      </div>
      <div>
        <h4 class="font-bold mb-3">Make Money With Us</h4>
        <ul class="space-y-2 text-gray-300">
          <li class="hover:underline cursor-pointer">Sell things nobody needs</li>
          <li class="hover:underline cursor-pointer">Become an affiliate of chaos</li>
          <li class="hover:underline cursor-pointer">Self-publish your diary</li>
          <li class="hover:underline cursor-pointer">Host an Amazone Hub (in your garage)</li>
        </ul>
      </div>
      <div>
        <h4 class="font-bold mb-3">Amazone Payment Products</h4>
        <ul class="space-y-2 text-gray-300">
          <li class="hover:underline cursor-pointer">Amazone Business Card (declined everywhere)</li>
          <li class="hover:underline cursor-pointer">Shop with Points (imaginary)</li>
          <li class="hover:underline cursor-pointer">Reload Your Balance (emotionally)</li>
          <li class="hover:underline cursor-pointer">Amazone Currency Converter</li>
        </ul>
      </div>
      <div>
        <h4 class="font-bold mb-3">Let Us Help You</h4>
        <ul class="space-y-2 text-gray-300">
          <li class="hover:underline cursor-pointer">Your Account (of regrets)</li>
          <li class="hover:underline cursor-pointer">Your Orders (why did you)</li>
          <li class="hover:underline cursor-pointer">Shipping Rates & Policies (chaotic)</li>
          <li class="hover:underline cursor-pointer">Help (but not really)</li>
        </ul>
      </div>
    </div>

    <!-- Logo & Disclaimer -->
    <div class="border-t border-gray-700">
      <div class="max-w-7xl mx-auto px-4 py-6 text-center">
        <div class="text-2xl font-bold mb-4">
          <span class="text-white">amaz</span><span class="text-amazon-orange">one</span>
        </div>

        <!-- Important Disclaimer -->
        <div class="bg-red-900/30 border border-red-500 rounded-lg p-4 mb-6 text-left max-w-3xl mx-auto">
          <h3 class="text-red-400 font-bold text-lg mb-2">⚠️ IMPORTANT LEGAL NOTICE ⚠️</h3>
          <p class="text-gray-300 text-sm mb-2">
            This is a <strong class="text-white">PARODY WEBSITE</strong> created for entertainment purposes only.
            This site is <strong class="text-white">NOT affiliated with, endorsed by, or connected to Amazon.com</strong> in any way.
          </p>
          <p class="text-gray-300 text-sm mb-2">
            No real products are for sale. No real transactions occur.
            If you entered your credit card, please reconsider your life choices.
          </p>
          <p class="text-gray-400 text-xs">
            Amazon, the Amazon logo, and all related marks are trademarks of Amazon.com, Inc.
            We're just here to make you laugh, not to make money (unfortunately).
          </p>
        </div>

        <!-- Created by dizid.com -->
        <div class="mb-4">
          <span class="text-gray-400">Created with questionable judgment by </span>
          <a
            href="https://dizid.com"
            target="_blank"
            class="text-amazon-orange hover:text-orange-400 font-bold hover:underline"
          >
            dizid.com
          </a>
        </div>

        <p class="text-gray-500 text-xs">
          © {{ new Date().getFullYear() }} Amazone Parody. All rights reserved (just kidding, take whatever you want).
        </p>
      </div>
    </div>
  </footer>
</template>
