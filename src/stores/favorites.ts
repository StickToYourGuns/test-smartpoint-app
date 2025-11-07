import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { User } from '@/types/user'
import * as useUsers from '@/composables/useUsers'

export const useFavoritesStore = defineStore('favorites', () => {
  const isLoading = ref(false);

  const favorites = ref<User[]>([])
  const users = ref<User[]>([])

  const getUsers = async (): Promise<{ data?: User[]; error?: string }> => {
    const result = await useUsers.getUsers()
    if ('data' in result && result.data) {
      users.value = result.data
    }
    return result
  }

  const setUsers = (newUsers: User[]) => {
    users.value = newUsers
    console.log('Store. Пользователи инициализированы:', users.value)
  }

  const loadFavorites = () => {
    const raw = localStorage.getItem('favorites')
    if (raw) favorites.value = JSON.parse(raw)
  }

  const saveToFavorites = () => {
    localStorage.setItem('favorites', JSON.stringify(favorites.value))
  }

  const toggleFavorites = (user: User) => {
    const idx = favorites.value.findIndex(u => u.id === user.id)
    if (idx === -1) {
      favorites.value.push(user)
    } else {
      favorites.value.splice(idx, 1)
    }
    saveToFavorites()
  }

  const removeFromFavorites = (id: number) => {
    favorites.value = favorites.value.filter(u => u.id !== id)
    saveToFavorites()
  }

  const isFavorite = (id: number) => favorites.value.some(u => u.id === id)

  const init = () => {
    loadFavorites()
  }
  
  init()

  watch(favorites, saveToFavorites, { deep: true })

  return {
    isLoading,
    favorites,
    users,
    getUsers,
    setUsers,
    toggleFavorites,
    removeFromFavorites,
    isFavorite
  }
})