<script setup>
import { ref } from 'vue'

const open = ref(false)

const menus = [
  { label: 'Academics', to: '/academics' },
  { label: 'Campus', to: '/campus' },
  { label: 'Visit', to: '/visit' },
  { label: 'About', to: '/about' },
  { label: 'News', to: '/news' },
]
</script>

<template>
  <nav class="relative flex justify-between items-center px-8 py-5 border-b bg-white">
    <router-link to="/" class="text-2xl font-bold text-red-900">
      HARVARD
    </router-link>

    <div class="hidden md:flex gap-6">
      <router-link
        v-for="menu in menus"
        :key="menu.to"
        :to="menu.to"
        class="hover:text-red-800"
        active-class="text-red-800 font-semibold"
      >
        {{ menu.label }}
      </router-link>
    </div>

    <button
      class="md:hidden text-2xl"
      aria-label="Buka menu"
      @click="open = !open"
    >
      ☰
    </button>

    <div
      v-if="open"
      class="absolute top-full left-0 right-0 z-50 bg-white border-b shadow-md flex flex-col gap-4 px-8 py-4 md:hidden"
    >
      <router-link
        v-for="menu in menus"
        :key="menu.to"
        :to="menu.to"
        class="hover:text-red-800"
        active-class="text-red-800 font-semibold"
        @click="open = false"
      >
        {{ menu.label }}
      </router-link>
    </div>
  </nav>
</template>