import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    theme: 'light'
  }),
  
  getters: {
    themeName: (state) => {
      const names = { light: '浅色', dark: '深色', blue: '蓝色' }
      return names[state.theme] || '默认'
    },
    primaryColor: (state) => {
      const colors = { light: '#42b983', dark: '#2c3e50', blue: '#2196f3' }
      return colors[state.theme] || '#42b983'
    }
  },
  
  actions: {
    setTheme(theme) {
      this.theme = theme
    }
  }
})