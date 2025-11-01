<template>
  <div class="performance-demo">
    <h2>Vue 3 性能优化特性</h2>
    
    <div class="optimization-grid">
      <!-- 响应式系统优化 -->
      <div class="optimization-card">
        <h3>🚀 响应式系统优化</h3>
        <div class="content">
          <p>Vue 3 使用 Proxy 替代 Object.defineProperty，提供了更好的性能和全面的响应式能力。</p>
          <div class="demo">
            <button @click="addItem" class="btn-primary">添加数据项</button>
            <button @click="updateNested" class="btn-secondary">更新嵌套属性</button>
            <p v-if="items.length > 0" class="result">当前项数: {{ items.length }}</p>
            <p v-if="nestedData.updated" class="result highlight">嵌套属性已更新: {{ nestedData.value }}</p>
          </div>
        </div>
      </div>

      <!-- 编译时优化 -->
      <div class="optimization-card">
        <h3>⚡ 编译时优化</h3>
        <div class="content">
          <p>Vue 3 编译器能够智能分析模板，生成更高效的渲染代码，包括静态提升、动态内容标记和预计算。</p>
          <div class="demo">
            <div class="compiler-info">
              <div>✨ 静态提升</div>
              <div>🔍 Patch Flag 标记</div>
              <div>📊 Block Tree 优化</div>
              <div>🔄 缓存事件处理器</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 虚拟DOM优化 -->
      <div class="optimization-card">
        <h3>🎯 虚拟DOM优化</h3>
        <div class="content">
          <p>Vue 3 的虚拟DOM算法经过重写，使用了更高效的 diffing 策略，包括 Patch Flag 和 Block Tree。</p>
          <div class="demo">
            <button @click="toggleRender" class="btn-primary">{{ showList ? '隐藏列表' : '显示列表' }}</button>
            <transition name="fade">
              <ul v-if="showList" class="vdom-list">
                <li v-for="item in renderItems" :key="item.id">{{ item.text }}</li>
              </ul>
            </transition>
          </div>
        </div>
      </div>

      <!-- Tree-shaking 支持 -->
      <div class="optimization-card">
        <h3>🎨 Tree-shaking 支持</h3>
        <div class="content">
          <p>Vue 3 采用模块化设计，支持 Tree-shaking，可以移除未使用的代码，减小打包体积。</p>
          <div class="demo">
            <div class="size-comparison">
              <div class="size-item">
                <div class="label">Vue 2 最小打包</div>
                <div class="size">~20KB gzip</div>
              </div>
              <div class="size-item">
                <div class="label">Vue 3 最小打包</div>
                <div class="size highlight">~10KB gzip</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

// 响应式系统优化演示
const items = ref([])
const nestedData = reactive({
  value: 0,
  updated: false
})

const addItem = () => {
  items.value.push({ id: Date.now(), text: `Item ${items.value.length + 1}` })
}

const updateNested = () => {
  nestedData.value++
  nestedData.updated = true
}

// 虚拟DOM优化演示
const showList = ref(false)
const renderItems = computed(() => {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i,
    text: `List Item ${i + 1}`
  }))
})

const toggleRender = () => {
  showList.value = !showList.value
}
</script>

<style scoped>
.performance-demo {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.performance-demo h2 {
  color: #3b82f6;
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.optimization-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.optimization-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.optimization-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.optimization-card h3 {
  background: linear-gradient(135deg, #3b82f6, #60a5fa);
  color: white;
  margin: 0;
  padding: 1rem;
  font-size: 1.25rem;
}

.content {
  padding: 1.5rem;
}

.content p {
  color: #64748b;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.demo {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.btn-primary {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
}

.btn-primary:hover {
  background: #2563eb;
}

.btn-secondary {
  background: #64748b;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
}

.btn-secondary:hover {
  background: #475569;
}

.result {
  padding: 1rem;
  background: #f1f5f9;
  border-radius: 6px;
  border-left: 4px solid #3b82f6;
}

.result.highlight {
  background: #dbeafe;
  border-left-color: #2563eb;
}

.compiler-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.compiler-info > div {
  padding: 0.75rem;
  background: #f8fafc;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}

.vdom-list {
  background: #f8fafc;
  border-radius: 6px;
  padding: 1rem;
  margin: 0;
  max-height: 200px;
  overflow-y: auto;
}

.vdom-list li {
  padding: 0.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.vdom-list li:last-child {
  border-bottom: none;
}

.size-comparison {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.size-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 6px;
}

.label {
  font-weight: 500;
  color: #334155;
}

.size {
  font-family: monospace;
  color: #64748b;
}

.size.highlight {
  color: #16a34a;
  font-weight: 600;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .performance-demo {
    padding: 1rem;
  }
  
  .optimization-grid {
    grid-template-columns: 1fr;
  }
  
  .performance-demo h2 {
    font-size: 1.75rem;
  }
}
</style>