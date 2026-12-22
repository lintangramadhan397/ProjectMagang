<script setup>
const features = [
  {
    title: 'Academics',
    description: 'Explore academic programs at Harvard.'
  },
  {
    title: 'Research',
    description: 'Discover innovation and research.'
  },
  {
    title: 'Campus Life',
    description: 'Experience student life at Harvard.'
  }
]
</script>

<template>
  <section class="px-8 py-16">

    <h2 class="text-3xl font-bold mb-8">
      Explore Harvard
    </h2>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

      <div
        v-for="item in features"
        :key="item.title"
        class="border p-6 shadow-sm"
      >

        <h3 class="text-xl font-bold mb-3">
          {{ item.title }}
        </h3>

        <p class="text-gray-600">
          {{ item.description }}
        </p>

      </div>

    </div>

  </section>
</template>