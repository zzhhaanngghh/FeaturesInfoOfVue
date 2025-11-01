<template>
  <div class="overview-container">
    <h1>Vue 3 技术特性展示</h1>
    <p class="subtitle">现代化响应式应用架构</p>
    
    <div class="features-grid">
      <router-link
        v-for="feature in features"
        :key="feature.id"
        :to="feature.id"
        class="feature-card"
        custom
        v-slot="{ href, navigate }"
      >
        <div 
          class="card-content"
          @click="navigate"
          @keypress.enter="navigate"
          tabindex="0"
        >
          <div class="card-icon">{{ feature.icon }}</div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const features = ref([
  { id: '/composition', title: '组合式 API', description: '更灵活的代码组织方式，适合复杂逻辑复用', icon: '🧩' },
  { id: '/reactive', title: '响应式系统', description: '基于 Proxy 的响应式数据，自动追踪依赖', icon: '⚡' },
  { id: '/lifecycle', title: '生命周期', description: '更直观的生命周期钩子管理', icon: '⏱️' },
  { id: '/components', title: '组件通信', description: '多种组件间数据传递方式', icon: '🔄' },
  { id: '/performance', title: '性能优化', description: 'Vue 3 带来的性能优化：响应式系统、编译时优化和虚拟 DOM 改进', icon: '🚀' },
  { id: '/typescript', title: 'TypeScript 支持', description: 'Vue 3 对 TypeScript 的深度集成，提供完整的类型支持', icon: '📝' },
  { id: '/directives', title: '自定义指令', description: 'Vue 3 中创建和使用自定义指令，直接操作 DOM 元素', icon: '🎯' },
  { id: '/teleport', title: 'Teleport 功能', description: 'Vue 3 的 Teleport 允许将组件内容渲染到 DOM 的其他位置', icon: '🚀' },
  { id: '/suspense-transition', title: 'Suspense和Transition', description: '异步组件加载和UI动画效果实现', icon: '✨' },
  { id: '/template-refs', title: '模板引用和高级API', description: 'DOM元素引用和组合式API高级用法', icon: '🔗' },
  { id: '/vue-router', title: 'Vue Router 路由管理', description: 'Vue Router 在 Vue 3 中的路由管理与导航', icon: '🗺️' },
  { id: '/advanced-features', title: 'Vue 3 高级特性', description: 'Vue 3 中的高级功能与最佳实践', icon: '💡' },
  { id: '/pinia', title: 'Pinia 状态管理', description: 'Vue 3 官方推荐的状态管理库，提供简洁 API 和更好的 TypeScript 支持', icon: '📦' },
  { id: '/script-setup', title: 'Script Setup 语法', description: 'Vue 3.2+ 提供的简化组合式API写法，减少模板代码，提高开发效率', icon: '📝' },
  { id: '/provide-inject', title: 'Provide/Inject API', description: 'Vue 3中的依赖注入模式，实现跨层级组件通信', icon: '🔄' },
  { id: '/async-components', title: '异步组件', description: '按需加载组件，提升应用性能，支持代码分割和加载状态管理', icon: '⚡' },
  { id: '/global-properties', title: '全局属性', description: '在应用实例上挂载全局属性和方法，便于在所有组件中访问', icon: '🌍' }
])
</script>

<style scoped>
.overview-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  text-align: center;
}

h1 {
  color: #333;
  font-size: 2.5rem;
  margin-bottom: 10px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  color: #666;
  font-size: 1.2rem;
  margin-bottom: 40px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 30px;
}

.feature-card {
  display: block;
  text-decoration: none;
}

.card-content {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  border: 2px solid transparent;
}

.card-content:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  border-color: #667eea;
}

.card-content:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
}

.card-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.card-content h3 {
  color: #333;
  margin-bottom: 12px;
  font-size: 1.3rem;
}

.card-content p {
  color: #666;
  line-height: 1.6;
  font-size: 0.95rem;
}

@media (max-width: 768px) {
  .features-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }
  
  .card-content {
    padding: 20px;
  }
  
  h1 {
    font-size: 2rem;
  }
  
  .card-icon {
    font-size: 2.5rem;
  }
}
</style>