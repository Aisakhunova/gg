import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './styles/global.css'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/',           component: () => import('./views/HomePage.vue') },
    { path: '/tour/:slug', component: () => import('./views/TourPage.vue') },
  ],
  scrollBehavior(to, from, saved) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    if (saved)   return saved
    return { top: 0, behavior: 'smooth' }
  },
})

createApp(App).use(router).mount('#app')
