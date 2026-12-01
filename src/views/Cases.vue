<template>
  <div class="page">
    <Navbar />
    <div class="container">
      <div class="title-box">
        <h2>真实反诈案例库</h2>
        <p>数据后端实时自动刷新，以案示警</p>
      </div>

      <div class="case-item" v-for="item in list" :key="item.id">
        <div class="case-head">
          <span class="case-tag">{{ item.tag }}</span>
          <span class="case-time">{{ item.date }} · {{ item.source }}</span>
        </div>
        <h4>{{ item.title }}</h4>
        <p class="case-desc">{{ item.desc }}</p>
        <div class="case-warn">⚠️ 警示提醒：{{ item.warning }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Navbar from '../components/Navbar.vue'
import { getCasesList } from '../mock/api.js'

const list = ref([])

// 刷新案例
const refreshCase = async () => {
  const res = await getCasesList()
  list.value = res.data
}

onMounted(() => {
  refreshCase()
  // 每60秒自动从后端刷新
  setInterval(refreshCase, 60000)
})
</script>

<style scoped>
.container {
  width: 1200px;
  margin: 30px auto;
}
.title-box {
  text-align: center;
  margin-bottom: 40px;
  color: #005ea5;
}
.title-box h2 {
  font-size: 28px;
  margin-bottom: 10px;
}
.case-item {
  background: #fff;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 10px #e8e8e8;
  margin-bottom: 20px;
}
.case-head {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}
.case-tag {
  background: #ed3f3f;
  color: #fff;
  padding: 3px 8px;
  border-radius: 4px;
}
.case-time {
  color: #999;
}
h4 {
  font-size: 18px;
  margin: 12px 0;
  color: #333;
}
.case-desc {
  color: #666;
  line-height: 1.6;
}
.case-warn {
  margin-top: 15px;
  padding: 10px;
  background: #fff2f2;
  border-left: 4px solid #ed3f3f;
  color: #d93025;
}
</style>
