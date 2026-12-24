<script setup>
import { computed, onMounted, ref } from 'vue'
import NewsCard from './NewsCard.vue'
import { news as localNews } from '../data/news'
import { topics as localTopics } from '../data/topics'

const news = ref(localNews)
const topics = ref(localTopics)

const mainStory = computed(() => news.value[0])
const otherNews = computed(() => news.value.slice(1))

onMounted(async () => {
  try {
    const [newsResponse, topicsResponse] = await Promise.all([
      fetch('/api/news'),
      fetch('/api/topics'),
    ])
    if (!newsResponse.ok || !topicsResponse.ok) {
      throw new Error('Server membalas dengan error')
    }
    news.value = await newsResponse.json()
    topics.value = await topicsResponse.json()
  } catch (error) {
    console.warn('API tidak tersedia, memakai data lokal.', error)
  }
})

function useFallback(event) {
  event.target.src = '/images/hero.jpg'
}
</script>

<template>
  <section class="px-8 py-16">
    <div class="max-w-6xl mx-auto">
      <p class="text-sm font-semibold tracking-widest text-red-800">
        IN FOCUS
      </p>
      <h2 class="text-3xl font-semibold mt-2 mb-8">
        News from Harvard
      </h2>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <router-link :to="mainStory.to" class="group block border bg-white hover:shadow-lg transition duration-300">
          <img
            :src="mainStory.image"
            :alt="mainStory.title"
            class="w-full h-64 md:h-96 object-cover"
            @error="useFallback"
          />
          <div class="p-6">
            <p class="text-xs font-semibold tracking-widest text-red-800">
              {{ mainStory.category.toUpperCase() }}
            </p>
            <h3 class="text-2xl font-semibold mt-2 leading-snug group-hover:text-red-800">
              {{ mainStory.title }}
            </h3>
            <p class="text-gray-600 mt-3">
              {{ mainStory.excerpt }}
            </p>
            <span class="inline-block mt-4 text-sm font-semibold text-red-800">
              Baca selengkapnya →
            </span>
          </div>
        </router-link>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <NewsCard
            v-for="item in otherNews"
            :key="item.id"
            :category="item.category"
            :title="item.title"
            :excerpt="item.excerpt"
            :image="item.image"
            :to="item.to"
          />
        </div>
      </div>
    </div>
  </section>

  <section class="px-8 py-16 bg-gray-50">
    <div class="max-w-6xl mx-auto">
      <h2 class="text-3xl font-semibold mb-8">
        Explore Harvard
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <router-link
          v-for="topic in topics"
          :key="topic.title"
          :to="topic.to"
          class="group block border bg-white p-6 hover:shadow-lg hover:-translate-y-1 transition duration-300"
        >
          <p class="text-xs font-semibold tracking-widest text-red-800">
            {{ topic.tag.toUpperCase() }}
          </p>
          <h3 class="text-xl font-semibold mt-2 mb-3 group-hover:text-red-800">
            {{ topic.title }}
          </h3>
          <p class="text-gray-600 text-sm">
            {{ topic.description }}
          </p>
          <span class="inline-block mt-4 text-sm font-semibold text-red-800">
            Learn more →
          </span>
        </router-link>
      </div>
    </div>
  </section>
</template>