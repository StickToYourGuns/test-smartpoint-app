import { createRouter, createWebHistory } from 'vue-router'
import UsersView from '@/views/UsersView.vue'
import FavoritesView from '@/views/FavoritesView.vue'

const routes = [
  { path: '/', redirect: '/users' },
  { path: '/users', component: UsersView, meta: { title: 'Пользователи' } },
  { path: '/favorites', component: FavoritesView, meta: { title: 'Избранное' } }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router