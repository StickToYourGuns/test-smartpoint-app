import { api } from './index'
import type { User } from '@/types/user'

export const usersApi = {
    async getUsers(): Promise<User[]> {
        const response = await api.get<User[]>('/users')
        return response.data
    },
}