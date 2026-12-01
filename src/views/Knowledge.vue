<template>
  <div class="page">
    <Navbar />
    <div class="container">
      <div class="title-box">
        <h2>反诈知识科普</h2>
        <p>学习诈骗套路，筑牢安全防线</p>
      </div>
      <div class="knowledge-item" v-for="item in list" :key="item.id">
        <span class="tag">{{ item.type }}</span>
        <h4>{{ item.title }}</h4>
        <p class="desc">{{ item.desc }}</p>
        <div class="tips">💡 防范提示：{{ item.tips }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Navbar from '../components/Navbar.vue'
import { getKnowledgeList } from '../mock/api.js'

const list = ref([])

onMounted(async () => {
  const res = await getKnowledgeList()
  list.value = res.data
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
.knowledge-item {
  background: #fff;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 10px #e8e8e8;
  margin-bottom: 20px;
}
.tag {
  background: #005ea5;
  color: #fff;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 14px;
}
h4 {
  font-size: 18px;
  margin: 12px 0;
  color: #333;
}
.desc {
  color: #666;
  line-height: 1.6;
}
.tips {
  margin-top: 15px;
  padding: 10px;
  background: #f0f7ff;
  border-left: 4px solid #005ea5;
  color: #005ea5;
}
</style>
