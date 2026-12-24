<template>
  <section class="relative min-h-[70vh] flex items-center bg-gray-900 overflow-hidden">
    <img
      src="/images/hero.jpg"
      alt="Gedung Harvard University"
      class="absolute inset-0 w-full h-full object-cover"
    />
    <div class="absolute inset-0 bg-black/55"></div>

    <div class="relative z-10 max-w-3xl px-8 py-24 text-white">
      <p class="text-sm font-semibold tracking-widest text-red-300">
        HARVARD UNIVERSITY
      </p>

      <h1 class="text-4xl md:text-6xl font-semibold mt-4 leading-tight">
        Discover the Power of Knowledge
      </h1>

      <p class="text-lg text-gray-200 mt-5 max-w-xl">
        Explore education, research, and innovation at Harvard University.
      </p>

      <router-link
        to="/academics"
        class="inline-block bg-red-800 hover:bg-red-700 text-white font-semibold px-6 py-3 mt-8 transition-colors"
      >
        Explore Harvard
      </router-link>
    </div>
  </section>
</template>