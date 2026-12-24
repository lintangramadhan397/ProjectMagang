import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Academics from '../pages/Academics.vue'
import Campus from '../pages/Campus.vue'
import Visit from '../pages/Visit.vue'
import About from '../pages/About.vue'
import News from '../pages/News.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/academics', name: 'academics', component: Academics },
  { path: '/campus', name: 'campus', component: Campus },
  { path: '/visit', name: 'visit', component: Visit },
  { path: '/about', name: 'about', component: About },
  { path: '/news', name: 'news', component: News },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router