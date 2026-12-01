<template>
  <div class="page">
    <Navbar />
    <div class="container">
      <div class="title-box">
        <h2>AI智能诈骗识别系统</h2>
        <p>输入聊天文字 / 上传内容，AI自动分析诈骗风险</p>
      </div>

      <div class="form-wrap">
        <div class="form-item">
          <label>输入待检测文字内容</label>
          <textarea v-model="checkText" placeholder="粘贴聊天记录、短信、交友对话、投资邀约等内容..."></textarea>
        </div>

        <div class="form-item">
          <label>上传文本/截图文件</label>
          <div class="upload-box" @click="clickImgUpload">
            <input ref="imgRef" type="file" accept="image/*,.md,.txt" style="display:none" @change="handleImg">
            <p>点击上传图片/Markdown/TXT文件</p>
          </div>
          <div v-if="previewUrl" class="preview">
            <img :src="previewUrl" alt="" />
          </div>
        </div>

        <div class="form-btn">
          <button class="ai-btn" @click="startCheck">AI 一键智能识别</button>
        </div>

        <div v-if="result" class="risk-result">
          <h4>风险等级：<span :class="riskClass">{{ result.riskLevel }}</span></h4>
          <p>{{ result.suggestion }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Navbar from '../components/Navbar.vue'
import { checkAiRisk } from '../mock/api.js'

const checkText = ref('')
const imgRef = ref(null)
const previewUrl = ref('')
const result = ref(null)
const riskClass = ref('')

const clickImgUpload = () => {
  imgRef.value.click()
}
const handleImg = (e) => {
  const file = e.target.files[0]
  if(!file) return
  // 预览图片
  if(file.type.startsWith('image/')){
    const reader = new FileReader()
    reader.onload = ev => previewUrl.value = ev.target.result
    reader.readAsDataURL(file)
  }
}

const startCheck = async () => {
  if(!checkText.value){
    alert('请输入需要检测的文字内容')
    return
  }
  const res = await checkAiRisk(checkText.value)
  result.value = res.data

  // 风险样式
  if(result.value.riskLevel.includes('高')){
    riskClass.value = 'high'
  }else if(result.value.riskLevel.includes('中')){
    riskClass.value = 'mid'
  }else{
    riskClass.value = 'low'
  }
}
</script>

<style scoped>
.container {
  width: 800px;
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
.form-wrap {
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 12px #eee;
}
.form-item {
  margin-bottom: 25px;
}
.form-item label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}
textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  height: 140px;
  resize: none;
  font-size: 15px;
}
.upload-box {
  border: 2px dashed #005ea5;
  padding: 35px;
  text-align: center;
  border-radius: 6px;
  cursor: pointer;
  color: #005ea5;
}
.preview img {
  max-width: 200px;
  margin-top: 15px;
  border-radius: 6px;
}
.form-btn {
  text-align: center;
  margin: 20px 0;
}
.ai-btn {
  background: #005ea5;
  color: #fff;
  border: none;
  padding: 12px 40px;
  font-size: 16px;
  border-radius: 6px;
  cursor: pointer;
}
.risk-result {
  margin-top: 20px;
  padding: 20px;
  background: #f8fbff;
  border-radius: 8px;
}
.risk-result h4 {
  font-size: 18px;
  margin-bottom: 10px;
}
.high {
  color: #ed3f3f;
}
.mid {
  color: #ff9500;
}
.low {
  color: #00b42a;
}
</style>
