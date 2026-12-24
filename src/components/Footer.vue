<script setup>
import { ref } from 'vue'

const columns = [
  {
    title: 'About',
    links: [
      { label: 'About Harvard', to: '/about' },
      { label: 'Visit Harvard', to: '/visit' },
      { label: 'News', to: '/news' },
    ],
  },
  {
    title: 'Academics',
    links: [
      { label: 'Academics', to: '/academics' },
      { label: 'Research', to: '/about' },
      { label: 'Libraries', href: 'https://library.harvard.edu/' },
    ],
  },
  {
    title: 'Campus',
    links: [
      { label: 'Campus Life', to: '/campus' },
      { label: 'Visit', to: '/visit' },
      { label: 'Maps', href: 'https://map.harvard.edu/' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Harvard Gazette', href: 'https://news.harvard.edu/gazette/' },
      { label: 'A to Z Index', href: 'https://www.harvard.edu/a-to-z/' },
      { label: 'Give Now', href: 'https://giving.harvard.edu/' },
    ],
  },
]

const socials = [
  { id: 'github-icon', label: 'GitHub', href: 'https://github.com/' },
  { id: 'x-icon', label: 'X', href: 'https://x.com/' },
  { id: 'bluesky-icon', label: 'Bluesky', href: 'https://bsky.app/' },
  { id: 'discord-icon', label: 'Discord', href: 'https://discord.com/' },
]
</script>

<template>
  <footer class="bg-red-950 text-white px-8 pt-14 pb-8">
    <div class="max-w-6xl mx-auto">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div>
          <h2 class="text-2xl font-bold">HARVARD</h2>
          <p class="mt-3 text-gray-300 text-sm">
            Knowledge for a better future.
          </p>
          <p class="mt-2 text-gray-400 text-xs">
            Website latihan untuk belajar Vue.
          </p>
        </div>

        <div v-for="column in columns" :key="column.title">
          <h3 class="text-sm font-semibold tracking-widest uppercase mb-4">
            {{ column.title }}
          </h3>
          <ul class="space-y-2 text-sm">
            <li v-for="link in column.links" :key="link.label">
              <router-link
                v-if="link.to"
                :to="link.to"
                class="text-gray-300 hover:text-white hover:underline"
              >
                {{ link.label }}
              </router-link>
              <a
                v-else
                :href="link.href"
                target="_blank"
                rel="noopener"
                class="text-gray-300 hover:text-white hover:underline"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <hr class="my-8 border-gray-600">

      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <p class="text-sm text-gray-300">
          © 2026 Harvard Website Replica. Learning Project.
        </p>

        <div class="flex gap-3">
          <a
            v-for="social in socials"
            :key="social.id"
            :href="social.href"
            target="_blank"
            rel="noopener"
            :aria-label="social.label"
            class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white hover:bg-gray-200 transition"
          >
            <svg class="w-5 h-5" aria-hidden="true">
              <use :href="`/icons.svg#${social.id}`" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>