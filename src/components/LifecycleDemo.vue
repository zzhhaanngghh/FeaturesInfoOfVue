<script setup>
import { ref, onMounted, onUpdated, onUnmounted, onBeforeMount, onBeforeUpdate, onBeforeUnmount } from 'vue';

// 用于存储生命周期日志
const lifecycleLogs = ref([]);

// 用于触发更新的计数器
const counter = ref(0);

// 用于控制子组件的显示
const showChild = ref(true);

// 记录日志的辅助函数
function log(event, color = '#333') {
  const timestamp = new Date().toLocaleTimeString();
  lifecycleLogs.value.push({
    event,
    timestamp,
    color
  });
  // 限制日志数量，保持界面整洁
  if (lifecycleLogs.value.length > 15) {
    lifecycleLogs.value.shift();
  }
}

// 生命周期钩子
onBeforeMount(() => {
  log('onBeforeMount', '#4caf50');
});

onMounted(() => {
  log('onMounted', '#2196f3');
});

// 移除onBeforeUpdate和onUpdated钩子中的日志记录，避免递归更新
// onBeforeUpdate(() => {
//   log('onBeforeUpdate', '#ff9800');
// });

// onUpdated(() => {
//   log('onUpdated', '#9c27b0');
// });

onBeforeUnmount(() => {
  log('onBeforeUnmount', '#f44336');
});

onUnmounted(() => {
  log('onUnmounted', '#795548');
});

// 方法
const incrementCounter = () => {
  counter.value++;
};

const toggleChild = () => {
  showChild.value = !showChild.value;
};

const clearLogs = () => {
  lifecycleLogs.value = [];
};

// 子组件定义
const LifecycleChild = {
  setup() {
    // 使用非响应式方式记录日志，避免触发递归更新
    const nonReactiveLogs = [];
    
    const childLog = (event) => {
      const timestamp = new Date().toLocaleTimeString();
      nonReactiveLogs.push({
        event,
        timestamp
      });
      if (nonReactiveLogs.length > 10) {
        nonReactiveLogs.shift();
      }
      // 只在控制台打印，不在DOM中渲染
      console.log(`子组件 ${event} - ${timestamp}`);
    };
    
    onBeforeMount(() => childLog('onBeforeMount'));
    onMounted(() => childLog('onMounted'));
    // 移除更新钩子中的日志，避免递归
    // onBeforeUpdate(() => childLog('onBeforeUpdate'));
    // onUpdated(() => childLog('onUpdated'));
    onBeforeUnmount(() => childLog('onBeforeUnmount'));
    onUnmounted(() => childLog('onUnmounted'));
    
    return {};
  },
  template: `
    <div class="child-component">
      <h4>子组件生命周期</h4>
      <p>子组件生命周期日志已移至控制台输出</p>
      <p>避免DOM更新导致的递归问题</p>
    </div>
  `
};
</script>

<template>
  <div class="lifecycle-demo">
    <h2 class="demo-title">⏱️ Vue 3 生命周期钩子演示</h2>
    
    <div class="demo-grid">
      <!-- 生命周期控制 -->
      <div class="demo-card">
        <h3 class="card-title">生命周期控制</h3>
        <div class="demo-content">
          <div class="counter-section">
            <p>计数器: {{ counter }}</p>
            <button class="action-btn" @click="incrementCounter">触发更新</button>
          </div>
          
          <div class="child-control">
            <p>子组件状态: {{ showChild ? '显示中' : '已卸载' }}</p>
            <button class="action-btn" @click="toggleChild">
              {{ showChild ? '卸载子组件' : '挂载子组件' }}
            </button>
          </div>
          
          <button class="action-btn secondary" @click="clearLogs">清除日志</button>
        </div>
      </div>

      <!-- 父组件日志 -->
      <div class="demo-card">
        <h3 class="card-title">父组件生命周期日志</h3>
        <div class="logs-container">
          <div 
            v-for="(log, index) in lifecycleLogs" 
            :key="index"
            class="log-entry"
            :style="{ color: log.color }"
          >
            {{ log.event }} - {{ log.timestamp }}
          </div>
          <div v-if="lifecycleLogs.length === 0" class="no-logs">
            暂无日志
          </div>
        </div>
      </div>
    </div>

    <!-- 子组件 -->
    <Transition name="fade">
      <LifecycleChild v-if="showChild" />
    </Transition>

    <!-- 生命周期说明 -->
    <div class="explanation">
      <h3>Vue 3 生命周期钩子说明</h3>
      <div class="lifecycle-timeline">
        <div class="timeline-item">
          <div class="timeline-dot" style="background: #4caf50;"></div>
          <div class="timeline-content">
            <strong>onBeforeMount</strong>
            <p>组件挂载到DOM前调用</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot" style="background: #2196f3;"></div>
          <div class="timeline-content">
            <strong>onMounted</strong>
            <p>组件挂载到DOM后调用，可访问DOM元素</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot" style="background: #ff9800;"></div>
          <div class="timeline-content">
            <strong>onBeforeUpdate</strong>
            <p>组件更新前调用</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot" style="background: #9c27b0;"></div>
          <div class="timeline-content">
            <strong>onUpdated</strong>
            <p>组件更新后调用，DOM已更新</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot" style="background: #f44336;"></div>
          <div class="timeline-content">
            <strong>onBeforeUnmount</strong>
            <p>组件卸载前调用</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot" style="background: #795548;"></div>
          <div class="timeline-content">
            <strong>onUnmounted</strong>
            <p>组件卸载后调用，可清理副作用</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lifecycle-demo {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.demo-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
  text-align: center;
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.demo-card {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.card-title {
  font-size: 1.2rem;
  margin-bottom: 1rem;
  color: #667eea;
  font-weight: 600;
}

.demo-content {
  line-height: 1.8;
}

.counter-section,
.child-control {
  margin-bottom: 1rem;
  padding: 1rem;
  background: white;
  border-radius: 8px;
}

.action-btn {
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  margin-top: 0.5rem;
}

.action-btn:not(.secondary) {
  background: #667eea;
  color: white;
}

.action-btn:not(.secondary):hover {
  background: #764ba2;
}

.action-btn.secondary {
  background: #6c757d;
  color: white;
  width: 100%;
}

.action-btn.secondary:hover {
  background: #5a6268;
}

.logs-container {
  max-height: 300px;
  overflow-y: auto;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  font-family: monospace;
  font-size: 0.9rem;
}

.log-entry {
  padding: 0.3rem 0;
  border-bottom: 1px solid #eee;
}

.log-entry:last-child {
  border-bottom: none;
}

.no-logs {
  text-align: center;
  color: #999;
  padding: 2rem;
}

.child-component {
  background: #e3f2fd;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.child-component h4 {
  color: #1565c0;
  margin-bottom: 1rem;
}

.child-logs {
  max-height: 200px;
}

.explanation {
  background: #f3e5f5;
  border-radius: 12px;
  padding: 2rem;
  margin-top: 2rem;
}

.explanation h3 {
  color: #7b1fa2;
  margin-bottom: 1.5rem;
  text-align: center;
}

.lifecycle-timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.lifecycle-timeline::before {
  content: '';
  position: absolute;
  width: 4px;
  background-color: #ddd;
  top: 0;
  bottom: 0;
  left: 20px;
  margin-left: -2px;
}

.timeline-item {
  padding: 10px 40px;
  position: relative;
  background-color: inherit;
  margin-bottom: 1rem;
}

.timeline-dot {
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: white;
  border: 4px solid #667eea;
  left: 12px;
  top: 15px;
  z-index: 1;
}

.timeline-content {
  padding: 1rem;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.timeline-content strong {
  display: block;
  margin-bottom: 0.5rem;
}

.timeline-content p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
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

@media (max-width: 768px) {
  .demo-grid {
    grid-template-columns: 1fr;
  }
  
  .demo-title {
    font-size: 1.6rem;
  }
  
  .lifecycle-timeline::before {
    left: 15px;
  }
  
  .timeline-dot {
    left: 7px;
  }
}
</style>