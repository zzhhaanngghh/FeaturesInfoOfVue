import { createRouter, createWebHistory } from 'vue-router'

// 定义路由
const routes = [
  {
    path: '/',
    name: 'overview',
    component: () => import('../components/Overview.vue')
  },
  {
    path: '/composition',
    name: 'composition',
    component: () => import('../components/CompositionApiDemo.vue')
  },
  {
    path: '/reactive',
    name: 'reactive',
    component: () => import('../components/ReactiveDemo.vue')
  },
  {
    path: '/lifecycle',
    name: 'lifecycle',
    component: () => import('../components/LifecycleDemo.vue')
  },
  {
    path: '/components',
    name: 'components',
    component: () => import('../components/ComponentCommDemo.vue')
  },
  {
    path: '/performance',
    name: 'performance',
    component: () => import('../components/PerformanceOptimizationDemo.vue')
  },
  {
    path: '/typescript',
    name: 'typescript',
    component: () => import('../components/TypeScriptSupportDemo.vue')
  },
  {
    path: '/directives',
    name: 'directives',
    component: () => import('../components/CustomDirectivesDemo.vue')
  },
  {
    path: '/teleport',
    name: 'teleport',
    component: () => import('../components/TeleportDemo.vue')
  },
  {
    path: '/suspense-transition',
    name: 'suspense-transition',
    component: () => import('../components/SuspenseTransitionDemo.vue')
  },
  {
    path: '/template-refs',
    name: 'template-refs',
    component: () => import('../components/TemplateRefsAndAdvancedAPI.vue')
  },
  {
    path: '/vue-router',
    name: 'vue-router',
    component: () => import('../components/VueRouterDemo.vue')
  },
  {
    path: '/advanced-features',
    name: 'advanced-features',
    component: () => import('../components/AdvancedFeaturesDemo.vue')
  },
  { path: '/pinia', name: 'pinia', component: () => import('../components/PiniaDemo.vue') },
  { path: '/script-setup', name: 'script-setup', component: () => import('../components/ScriptSetup.vue') },
  { path: '/provide-inject', name: 'provide-inject', component: () => import('../components/ProvideInjectDemo.vue') },
  { path: '/async-components', name: 'async-components', component: () => import('../components/AsyncComponentsDemo.vue') },
  { path: '/global-properties', name: 'global-properties', component: () => import('../components/GlobalPropertiesDemo.vue') },
  // 捕获所有未匹配的路由，重定向到首页
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 全局前置守卫
router.beforeEach((to, from, next) => {
  // 可以在这里添加权限检查、页面标题设置等
  document.title = `Vue 3 特性 - ${to.meta.title || '概览'}`
  next()
})

export default router