import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  timeout: 5000,
})

// Add interceptor to include JWT token in all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('syntrix_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Lost & Found API
export const lostFoundAPI = {
  getAll: () => api.get('/lostfound'),
  create: (data) => api.post('/lostfound', data),
  delete: (id) => api.delete(`/lostfound/${id}`),
}

// Canteen API
export const canteenAPI = {
  getMenu: () => api.get('/canteen'),
  create: (data) => api.post('/canteen', data),
  delete: (id) => api.delete(`/canteen/${id}`),
  rateItem: (id, rating) => api.post('/canteen/rate', { id, rating }),
}

// Events API
export const eventsAPI = {
  getAll: () => api.get('/events'),
  create: (data) => api.post('/events', data),
  delete: (id) => api.delete(`/events/${id}`),
}

// Resources API
export const resourcesAPI = {
  getAll: () => api.get('/resources'),
  create: (data) => api.post('/resources', data),
  delete: (id) => api.delete(`/resources/${id}`),
}

// Schedule API
export const scheduleAPI = {
  getAll: () => api.get('/schedules'),
  create: (data) => api.post('/schedules', data),
  delete: (id) => api.delete(`/schedules/${id}`),
}

// User API
export const userAPI = {
  getProfile: (id) => api.get(`/user/${id}`),
}

export default api
