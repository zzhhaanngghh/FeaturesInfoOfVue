<template>
  <div class="heavy-component">
    <h3>重型演示组件</h3>
    <div class="component-info">
      <p>这是一个模拟的重型组件，包含大量数据和复杂渲染</p>
      <p>通过异步加载，它不会影响应用的初始加载性能</p>
    </div>
    
    <div class="data-visualization">
      <h4>数据可视化示例</h4>
      <div class="chart-container">
        <!-- 模拟图表数据 -->
        <div v-for="(value, index) in chartData" :key="index" class="chart-bar">
          <div 
            class="bar" 
            :style="{ height: value + '%', backgroundColor: getBarColor(value) }"
            :title="value + '%'"
          ></div>
        </div>
      </div>
    </div>
    
    <div class="table-container">
      <h4>大型数据表格</h4>
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>名称</th>
            <th>数值</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in tableData" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.value }}</td>
            <td><span :class="['status', item.status]">{{ item.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <div class="loaded-info">
      <p>组件加载时间: {{ loadTime }}ms</p>
      <p>渲染元素数量: {{ tableData.length + chartData.length }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 模拟大量数据
const chartData = ref(Array.from({ length: 30 }, () => Math.floor(Math.random() * 100) + 10))
const tableData = ref(Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `项目 ${i + 1}`,
  value: Math.floor(Math.random() * 1000) + 100,
  status: ['active', 'pending', 'completed', 'error'][Math.floor(Math.random() * 4)]
})))

const loadTime = ref(0)

// 根据数值获取柱状图颜色
function getBarColor(value) {
  if (value < 30) return '#e74c3c'
  if (value < 60) return '#f39c12'
  if (value < 80) return '#2ecc71'
  return '#3498db'
}

onMounted(() => {
  // 模拟组件渲染时间
  setTimeout(() => {
    loadTime.value = Math.floor(Math.random() * 1000) + 500
  }, 100)
})
</script>

<style scoped>
.heavy-component {
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

h3 {
  color: #2c3e50;
  margin-bottom: 15px;
  border-bottom: 2px solid #3498db;
  padding-bottom: 10px;
}

.component-info {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 6px;
  margin-bottom: 20px;
  border-left: 4px solid #3498db;
}

.data-visualization {
  margin-bottom: 25px;
}

.chart-container {
  display: flex;
  align-items: flex-end;
  height: 200px;
  border-bottom: 2px solid #ddd;
  border-left: 2px solid #ddd;
  padding: 0 10px 10px 10px;
  margin-top: 15px;
}

.chart-bar {
  flex: 1;
  margin: 0 2px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
}

.bar {
  width: 100%;
  border-radius: 4px 4px 0 0;
  transition: height 0.5s ease;
}

.table-container {
  margin-bottom: 20px;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
  max-height: 300px;
  overflow-y: auto;
  display: block;
}

.data-table th,
.data-table td {
  padding: 8px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.data-table th {
  background-color: #f2f2f2;
  font-weight: bold;
  position: sticky;
  top: 0;
  z-index: 10;
}

.data-table tr:hover {
  background-color: #f5f5f5;
}

.status {
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
}

.status.active {
  background-color: #d4edda;
  color: #155724;
}

.status.pending {
  background-color: #fff3cd;
  color: #856404;
}

.status.completed {
  background-color: #cce5ff;
  color: #004085;
}

.status.error {
  background-color: #f8d7da;
  color: #721c24;
}

.loaded-info {
  background-color: #e8f5e9;
  padding: 15px;
  border-radius: 6px;
  border-left: 4px solid #2ecc71;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
}
</style>