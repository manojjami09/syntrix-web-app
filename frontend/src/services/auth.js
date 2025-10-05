import api from './api'

// Auth API service
export const authAPI = {
  signup: async (userData) => {
    const response = await api.post('/auth/signup', userData)
    return response.data
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  getProfile: async (token) => {
    const response = await api.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response.data
  },

  // Helper functions for token management
  setToken: (token) => {
    localStorage.setItem('syntrix_token', token)
  },

  getToken: () => {
    return localStorage.getItem('syntrix_token')
  },

  removeToken: () => {
    localStorage.removeItem('syntrix_token')
  },

  setUser: (user) => {
    localStorage.setItem('syntrix_user', JSON.stringify(user))
  },

  getUser: () => {
    const userStr = localStorage.getItem('syntrix_user')
    return userStr ? JSON.parse(userStr) : null
  },

  removeUser: () => {
    localStorage.removeItem('syntrix_user')
  },

  logout: () => {
    authAPI.removeToken()
    authAPI.removeUser()
  },

  isAuthenticated: () => {
    return !!authAPI.getToken()
  }
}

export default authAPI
