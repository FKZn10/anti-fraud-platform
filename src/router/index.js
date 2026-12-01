import { createRouter, createWebHistory } from 'vue-router'
import Welcome from '../views/Welcome.vue'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Knowledge from '../views/Knowledge.vue'
import Cases from '../views/Cases.vue'
import Exam from '../views/Exam.vue'
import Report from '../views/Report.vue'
import AiCheck from '../views/AiCheck.vue'

const routes = [
  // 默认进入宣传轮播页
  { path: '/', name: '宣传首页', component: Welcome },
  { path: '/login', name: '登录注册', component: Login },
  { path: '/index', name: '系统首页', component: Home },
  { path: '/knowledge', name: '反诈知识', component: Knowledge },
  { path: '/cases', name: '案例库', component: Cases },
  { path: '/exam', name: '知识测试', component: Exam },
  { path: '/report', name: '我要举报', component: Report },
  { path: '/ai-check', name: 'AI识别系统', component: AiCheck }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
