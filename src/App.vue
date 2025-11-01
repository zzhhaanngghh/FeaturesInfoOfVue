<script setup>
import { onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

// 设置页面标题
onMounted(() => {
  document.title = 'Vue 3 技术特性展示';
});

// 返回首页的方法
const goHome = () => {
  router.push('/');
};
</script>

<template>
  <div class="app-container">
    <!-- 头部 -->
    <header class="app-header">
      <div class="header-content">
        <button 
          class="home-btn" 
          v-if="route.path !== '/'" 
          @click="goHome"
          title="返回首页"
        >
          ←
        </button>
        <div class="title-container">
          <h1 class="app-title">
            <router-link to="/" class="title-link">Vue 3 技术特性展示</router-link>
          </h1>
          <p class="app-subtitle">现代化响应式应用架构</p>
        </div>
      </div>
    </header>

    <!-- 路由视图 -->
    <main class="main-content">
      <transition name="fade" mode="out-in">
        <router-view v-slot="{ Component }">
          <suspense>
            <component :is="Component" />
            <template #fallback>
              <div class="loading">加载中...</div>
            </template>
          </suspense>
        </router-view>
      </transition>
    </main>

    <!-- 底部 -->
    <footer class="app-footer">
      <p>使用 Vue 3 + Vite + Pinia + Vue Router 构建的现代化应用</p>
    </footer>
  </div>
</template>

<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
  color: #333;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

/* 应用容器 */
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 头部样式 */
.app-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 1.5rem 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.home-btn {
  background: #667eea;
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.home-btn:hover {
  background: #764ba2;
  transform: scale(1.1);
}

.title-container {
  flex: 1;
}

.app-title {
  margin: 0;
  font-size: 1.8rem;
}

.title-link {
  text-decoration: none;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: inline-block;
  transition: transform 0.3s ease;
}

.title-link:hover {
  transform: scale(1.02);
}

.app-subtitle {
  margin: 0.5rem 0 0 0;
  color: #666;
  font-size: 1rem;
}

/* 主内容区域 */
.main-content {
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem;
}

/* 加载状态 */
.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
  font-size: 1.2rem;
  color: #666;
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 底部样式 */
.app-footer {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 1.5rem 2rem;
  text-align: center;
  color: #666;
  margin-top: auto;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .app-header {
    padding: 1rem;
  }
  
  .app-title {
    font-size: 1.5rem;
  }
  
  .main-content {
    padding: 1rem;
  }
  
  .home-btn {
    width: 36px;
    height: 36px;
    font-size: 1.2rem;
  }
}
</style>
