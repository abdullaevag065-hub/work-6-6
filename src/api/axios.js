import axios from 'axios'
import useAuthStore from '../pages/authStore'

const api = axios.create({
  baseURL: 'https://api.realworld.show/api',
  headers: {
    'Content-Type': 'application/json',
  },
})


api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token

  if (token) {
    config.headers.Authorization = `Token ${token}`
  }

  return config
})

export default api