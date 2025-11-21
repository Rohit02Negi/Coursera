import React, { createContext, useState, useContext, useEffect } from 'react'
import { apiClient } from '../utils/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      fetchUserProfile()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchUserProfile = async () => {
    try {
      const response = await apiClient.getProfile()
      // Your backend returns { success: true, data: user }
      setUser(response.data.data)
    } catch (error) {
      console.error('Error fetching user profile:', error)
      localStorage.removeItem('token')
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      const response = await apiClient.login({ email, password })
      const responseData = response.data
      
      // Your backend returns: { success: true, data: { token, user } }
      if (responseData.success && responseData.data) {
        const { token, user } = responseData.data
        localStorage.setItem('token', token)
        setUser(user)
        return { success: true }
      } else {
        throw new Error(responseData.message || 'Login failed')
      }
    } catch (error) {
      console.error('Login error:', error)
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Login failed'
      return { success: false, error: errorMessage }
    }
  }

  const signup = async (userData) => {
    try {
      const response = await apiClient.signup(userData)
      const responseData = response.data
      
      // Your backend returns: { success: true, data: { token, user } }
      if (responseData.success && responseData.data) {
        const { token, user } = responseData.data
        localStorage.setItem('token', token)
        setUser(user)
        return { success: true }
      } else {
        throw new Error(responseData.message || 'Signup failed')
      }
    } catch (error) {
      console.error('Signup error:', error)
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Signup failed'
      return { success: false, error: errorMessage }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  const value = {
    user,
    login,
    signup,
    logout,
    loading,
    refreshUser: fetchUserProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}