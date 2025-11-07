import axios from 'axios'

export const api = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com/',
})

api.interceptors.response.use(
    (r) => r,
    (error) => {
        console.error('API Interceptor error:', error)

        if (!error.response) {
            return Promise.reject('Нет связи с сервером')
        }

        const msg = error.message || 'Неизвестная ошибка'
        return Promise.reject(typeof msg === 'string' ? msg : JSON.stringify(msg))
    }
)