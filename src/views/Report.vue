<template>
  <div class="page">
    <Navbar />
    <div class="container">
      <div class="title-box">
        <h2>我要诈骗线索举报</h2>
        <p>选择诈骗类型、填写线索、上传文件（支持Markdown格式）</p>
      </div>

      <div class="form-wrap">
        <div class="form-item">
          <label>诈骗类型 <span class="red">*</span></label>
          <select v-model="form.type">
            <option value="">请选择诈骗类型</option>
            <option v-for="type in fraudTypes" :key="type" :value="type">
              {{ type }}
            </option>
          </select>
        </div>

        <div class="form-item">
          <label>线索详细描述 <span class="red">*</span></label>
          <textarea v-model="form.desc" placeholder="请填写诈骗经过、对方账号、联系方式、金额等信息，支持Markdown排版..."></textarea>
        </div>

        <div class="form-item">
          <label>上传证据文件（支持Markdown文档/图片）</label>
          <div class="upload-box" @click="clickUpload">
            <input ref="fileRef" type="file" multiple style="display:none" @change="onFileChange">
            <p>点击此处选择文件，可多选上传</p>
          </div>
          <div class="file-list" v-if="fileList.length">
            <p>已上传文件列表：</p>
            <ul>
              <li v-for="(f,idx) in fileList" :key="idx">{{ f.name }}</li>
            </ul>
          </div>
        </div>

        <div class="form-btn">
          <button class="report-btn" @click="submitReport">提交举报</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'
import Navbar from '../components/Navbar.vue'
import { getFraudTypes } from '../mock/api.js'

const fraudTypes = ref([])
const fileRef = ref(null)
const fileList = ref([])

const form = reactive({
  type: '',
  desc: ''
})

onMounted(async () => {
  const res = await getFraudTypes()
  fraudTypes.value = res.data
})

const clickUpload = () => {
  fileRef.value.click()
}
const onFileChange = (e) => {
  fileList.value = [...e.target.files]
}
const submitReport = () => {
  if(!form.type){
    alert('请选择诈骗类型')
    return
  }
  if(!form.desc){
    alert('请填写线索描述')
    return
  }
  alert('举报提交成功！感谢您的反馈，支持Markdown文件已记录。')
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
.red {
  color: #ed3f3f;
}
select, textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 15px;
}
textarea {
  height: 140px;
  resize: none;
}
.upload-box {
  border: 2px dashed #005ea5;
  padding: 35px;
  text-align: center;
  border-radius: 6px;
  cursor: pointer;
  color: #005ea5;
}
.file-list {
  margin-top: 15px;
  font-size: 14px;
  color: #555;
}
.form-btn {
  text-align: center;
  margin-top: 20px;
}
.report-btn {
  background: #005ea5;
  color: #fff;
  border: none;
  padding: 12px 40px;
  font-size: 16px;
  border-radius: 6px;
  cursor: pointer;
}
</style>
