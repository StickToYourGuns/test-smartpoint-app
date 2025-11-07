import { usersApi } from '@/api/usersApi'
import { useFavoritesStore } from '@/stores/favorites'
import type { User } from '@/types/user'

export async function getUsers(): Promise<{ data?: User[]; error?: string }> {
    const store = useFavoritesStore()

    try {
        store.isLoading = true
        const data = await usersApi.getUsers()
        store.setUsers(data)
        return { data }
    } catch (error: any) {
        const errorMsg = typeof error === 'string' ? error : error?.message || 'Неизвестная ошибка'
        return { error: errorMsg }
    } finally {
        store.isLoading = false
    }
}