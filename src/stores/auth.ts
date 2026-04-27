import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface User {
  id: number
  username: string
  email: string
  phone?: string
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<User | null>(JSON.parse(localStorage.getItem('user') || 'null'))

  const isAuthenticated = computed(() => !!token.value)

  function setAuth(newToken: string, newUser: User) {
    token.value = newToken
    user.value = newUser
    localStorage.setItem('token', newToken)
    localStorage.setItem('user', JSON.stringify(newUser))
  }

  function login(username: string, password: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (username && password) {
          const mockUser: User = {
            id: 1,
            username: username,
            email: `${username}@example.com`,
            phone: '138****8888'
          }
          setAuth('mock_token_' + Date.now(), mockUser)
          resolve(true)
        } else {
          resolve(false)
        }
      }, 500)
    })
  }

  function register(username: string, password: string, email: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (username && password && email) {
          const mockUser: User = {
            id: Date.now(),
            username: username,
            email: email,
            phone: ''
          }
          setAuth('mock_token_' + Date.now(), mockUser)
          resolve(true)
        } else {
          resolve(false)
        }
      }, 500)
    })
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return {
    token,
    user,
    isAuthenticated,
    login,
    register,
    logout
  }
})