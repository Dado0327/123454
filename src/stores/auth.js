// src/stores/auth.js
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: {
      id: localStorage.getItem('userId') || null,
      name: localStorage.getItem('userName') || null,
      email: localStorage.getItem('userEmail') || null,
    },
    token: localStorage.getItem('accessToken') || null,
    refreshToken: localStorage.getItem('refreshToken') || null,
  }),

  getters: {
    isLoggedIn: (state) => !!state.token
  },

  actions: {
    // 로그인 시 호출
    login({ accessToken, refreshToken, userId, name, userEmail }) {
      this.token = accessToken
      this.refreshToken = refreshToken
      this.user = { id: userId, name: name, email: userEmail }

      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('refreshToken', refreshToken)
      localStorage.setItem('userId', String(userId))
      localStorage.setItem('userName', name)
      localStorage.setItem('userEmail', userEmail)
    },

    // 로그아웃 시 호출
    logout() {
      this.token = null
      this.refreshToken = null
      this.user = { id: null, name: null, email: null }

      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      localStorage.removeItem('userId')
      localStorage.removeItem('userName')
      localStorage.removeItem('userEmail')
    }
  }
})
