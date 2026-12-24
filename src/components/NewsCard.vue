<script setup>
defineProps({
  category: { type: String, required: true },
  title: { type: String, required: true },
  excerpt: { type: String, default: '' },
  image: { type: String, required: true },
  to: { type: String, default: '/news' }
})

function useFallback(event) {
  event.target.src = '/images/hero.jpg'
}
</script>

<template>
  <router-link
    :to="to"
    class="group block border bg-white hover:shadow-lg hover:-translate-y-1 transition duration-300"
  >
    <img
      :src="image"
      :alt="title"
      class="w-full h-40 object-cover"
      @error="useFallback"
    />
    <div class="p-4">
      <p class="text-xs font-semibold tracking-widest text-red-800">
        {{ category.toUpperCase() }}
      </p>
      <h3 class="text-lg font-semibold mt-2 leading-snug group-hover:text-red-800">
        {{ title }}
      </h3>
      <p v-if="excerpt" class="text-sm text-gray-600 mt-2">
        {{ excerpt }}
      </p>
      <span class="inline-block mt-3 text-sm font-semibold text-red-800">
        Baca selengkapnya →
      </span>
    </div>
  </router-link>
</template>