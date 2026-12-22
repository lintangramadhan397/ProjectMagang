<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const sudahScroll = ref(false)
const bukaSearch = ref(false)
const bukaMenu = ref(false)

function cekScroll() {
  sudahScroll.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', cekScroll))
onUnmounted(() => window.removeEventListener('scroll', cekScroll))
</script>

<template>
  <!-- Bar Header -->
  <header
    class="fixed top-0 left-0 right-0 z-40 h-20 flex items-center justify-between px-6 lg:px-10 transition-colors duration-300"
    :class="sudahScroll ? 'bg-white text-black shadow' : 'bg-transparent text-white'"
  >
    <!-- Kiri: Logo + Info -->
    <div class="flex items-center gap-6">
      <a href="#" class="flex items-center gap-3">
        <div
          class="px-2 py-1 text-[10px] font-serif font-bold border rounded-b-lg"
          :class="sudahScroll ? 'bg-crimson text-white border-crimson' : 'border-white text-white'"
        >
          HARVARD
        </div>
        <span class="font-serif text-lg tracking-widest font-semibold">UNIVERSITY</span>
      </a>

      <a href="#" class="hidden lg:flex items-center gap-2 text-sm hover:underline">
        <span class="h-2.5 w-2.5 rounded-full bg-red-600"></span>
        <span>Learn about our lawsuits to protect our students and researchers</span>
      </a>
    </div>

    <!-- Kanan: Tombol Search & Menu -->
    <div class="flex items-center gap-2">
      <button
        @click="bukaSearch = true"
        class="px-4 py-2 text-sm font-medium cursor-pointer"
        :class="sudahScroll ? 'bg-black text-white' : 'bg-black/50 text-white'"
      >
        Search
      </button>
      <button
        @click="bukaMenu = true"
        class="px-4 py-2 text-sm font-medium cursor-pointer"
        :class="sudahScroll ? 'bg-neutral-800 text-white' : 'bg-black/80 text-white'"
      >
        ☰ Menu
      </button>
    </div>
  </header>
</template>