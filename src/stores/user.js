import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    currentUser: null,
    isLoading: false,
    error: null
  }),
  
  getters: {
    userFormattedDate: (state) => {
      if (!state.currentUser || !state.currentUser.createdAt) return ''
      return new Date(state.currentUser.createdAt).toLocaleDateString()
    }
  },
  
  actions: {
    async login(username, password) {
      this.isLoading = true
      this.error = null
      
      try {
        // 模拟 API 调用
        await new Promise(resolve => setTimeout(resolve, 800))
        
        // 模拟验证
        if (username === 'admin' || username === 'user') {
          this.currentUser = {
            id: 1,
            username,
            email: `${username}@example.com`,
            role: username === 'admin' ? '管理员' : '用户',
            isActive: true,
            createdAt: '2023-01-01T00:00:00Z'
          }
        } else {
          throw new Error('用户名或密码错误')
        }
      } catch (err) {
        this.error = err.message
      } finally {
        this.isLoading = false
      }
    },
    logout() {
      this.currentUser = null
    }
  }
})