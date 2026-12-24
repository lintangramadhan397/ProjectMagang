<script setup>
import { ref } from 'vue'

const open = ref(false)

const menus = [
  { label: 'Academics', to: '/academics' },
  { label: 'Campus', to: '/campus' },
  { label: 'Research', to: '/about' },
  { label: 'About', to: '/about' },
  { label: 'News', to: '/news' },
  { label: 'Visit', to: '/visit' },
]
</script>

<template>
  <header>
    <!-- Baris utilitas -->
    <div class="bg-gray-100 text-gray-700 text-xs px-8 py-2">
      <div class="max-w-6xl mx-auto flex justify-between items-center gap-4">
        <a
          href="https://www.harvard.edu/search/"
          target="_blank"
          rel="noopener"
          class="hover:text-red-800"
        >
          Search
        </a>

        <div class="flex items-center gap-4">
          <a
            href="https://www.harvard.edu/a-to-z/"
            target="_blank"
            rel="noopener"
            class="hover:text-red-800"
          >
            A to Z Index
          </a>
          <a
            href="https://giving.harvard.edu/"
            target="_blank"
            rel="noopener"
            class="bg-red-800 text-white font-semibold px-3 py-1 rounded hover:bg-red-900 transition"
          >
            Give Now
          </a>
        </div>
      </div>
    </div>

    <!-- Navigasi utama -->
    <nav class="flex justify-between items-center px-8 py-5 border-b bg-white">
      <router-link to="/" class="text-2xl font-bold text-red-900">
        HARVARD
      </router-link>

      <div class="hidden md:flex gap-6">
        <router-link
          v-for="menu in menus"
          :key="menu.label"
          :to="menu.to"
          class="hover:text-red-800"
          active-class="text-red-800 font-semibold"
        >
          {{ menu.label }}
        </router-link>
      </div>

      <button
        type="button"
        class="md:hidden text-2xl px-2"
        aria-label="Buka menu navigasi"
        :aria-expanded="open"
        @click="open = !open"
      >
        ☰
      </button>
    </nav>

    <!-- Menu ponsel -->
    <div v-if="open" class="md:hidden border-b bg-white px-8 py-4">
      <div class="flex flex-col gap-3">
        <router-link
          v-for="menu in menus"
          :key="menu.label"
          :to="menu.to"
          class="hover:text-red-800"
          active-class="text-red-800 font-semibold"
          @click="open = false"
        >
          {{ menu.label }}
        </router-link>
      </div>
    </div>
  </header>
</template>