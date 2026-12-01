<template>
  <div class="page">
    <Navbar />
    <div class="container">
      <div class="title-box">
        <h2>反诈知识测试</h2>
        <p>系统从题库随机抽取5道题目，完成自测</p>
      </div>

      <div class="q-item" v-for="(q, idx) in questions" :key="q.id">
        <p class="q-title">{{ idx + 1 }}、{{ q.question }}</p>
        <div class="opt-list">
          <label class="opt" v-for="(opt, i) in q.options" :key="i">
            <input type="radio" :name="'q'+q.id" v-model="answers[q.id]" :value="i">
            {{ opt }}
          </label>
        </div>
      </div>

      <div class="btn-box">
        <button class="submit-btn" @click="submitPaper">提交答卷</button>
      </div>

      <div v-if="showResult" class="result-box">
        <h3>测试得分：{{ score }} / 5</h3>
        <div class="analyze-item" v-for="q in questions" :key="q.id">
          <p>✅ 正确答案：{{ q.options[q.answer] }}</p>
          <p class="analyze">解析：{{ q.analysis }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'
import Navbar from '../components/Navbar.vue'
import { getRandomQuestions } from '../mock/api.js'

const questions = ref([])
const answers = reactive({})
const showResult = ref(false)
const score = ref(0)

onMounted(async () => {
  const res = await getRandomQuestions()
  questions.value = res.data
  questions.value.forEach(item => {
    answers[item.id] = ''
  })
})

const submitPaper = () => {
  score.value = 0
  questions.value.forEach(item => {
    if (answers[item.id] === item.answer) {
      score.value++
    }
  })
  showResult.value = true
}
</script>

<style scoped>
.container {
  width: 1000px;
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
.q-item {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px #eee;
  margin-bottom: 15px;
}
.q-title {
  font-size: 16px;
  color: #333;
  margin-bottom: 12px;
}
.opt-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.opt {
  font-size: 15px;
  color: #555;
  cursor: pointer;
}
.btn-box {
  text-align: center;
  margin: 30px 0;
}
.submit-btn {
  background: #005ea5;
  color: #fff;
  border: none;
  padding: 10px 35px;
  font-size: 16px;
  border-radius: 6px;
  cursor: pointer;
}
.result-box {
  background: #f8fbff;
  padding: 25px;
  border-radius: 8px;
  border: 1px solid #cce0f5;
}
.result-box h3 {
  color: #005ea5;
  margin-bottom: 15px;
  text-align: center;
}
.analyze-item {
  margin: 12px 0;
  padding-bottom: 10px;
  border-bottom: 1px dashed #eee;
}
.analyze {
  color: #666;
  margin-top: 5px;
}
</style>
