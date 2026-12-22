<script setup>
const menus = [
  'Academics',
  'Campus',
  'Research',
  'About'
]
</script>

<template>
  <nav class="flex justify-between items-center px-8 py-5 border-b">

    <h1 class="text-2xl font-bold text-red-900">
      HARVARD
    </h1>

    <div class="hidden md:flex gap-6">

      <a
        v-for="menu in menus"
        :key="menu"
        href="#"
        class="hover:text-red-800"
      >
        {{ menu }}
      </a>

    </div>

  </nav>
</template>