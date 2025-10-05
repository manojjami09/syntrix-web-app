import React, { createContext, useContext, useState, useEffect } from 'react'
import authAPI from '../services/auth'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check if user is already logged in on mount
  useEffect(() => {
    const storedToken = authAPI.getToken()
    const storedUser = authAPI.getUser()
    
    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(storedUser)
    }
    setLoading(false)
  }, [])

  const signup = async (userData) => {
    try {
      const response = await authAPI.signup(userData)
      authAPI.setToken(response.token)
      authAPI.setUser(response.user)
      setToken(response.token)
      setUser(response.user)
      return { success: true, message: response.message }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.error || 'Signup failed' 
      }
    }
  }

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password })
      authAPI.setToken(response.token)
      authAPI.setUser(response.user)
      setToken(response.token)
      setUser(response.user)
      return { success: true, message: response.message }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.error || 'Login failed' 
      }
    }
  }

  const logout = () => {
    authAPI.logout()
    setToken(null)
    setUser(null)
  }

  const isAuthenticated = () => {
    return !!token && !!user
  }

  const value = {
    user,
    token,
    loading,
    isAuthenticated: isAuthenticated(),
    signup,
    login,
    logout
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
