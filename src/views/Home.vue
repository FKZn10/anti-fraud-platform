<template>
  <div class="page">
    <Navbar />
    <div class="banner">
      <h1>全民反诈安全防护平台</h1>
      <p>守住钱袋子 远离电信网络诈骗</p>
      <button class="help-btn" @click="goToAntiFraud">立即求助 跳转国家反诈中心</button>
    </div>

    <div class="container">
      <div class="card-list">
        <div class="card">
          <h3>反诈知识科普</h3>
          <p>学习常见诈骗手法，提升防骗意识</p>
        </div>
        <div class="card">
          <h3>真实案例警示</h3>
          <p>实时更新诈骗案例，以案为鉴</p>
        </div>
        <div class="card">
          <h3>AI智能识别</h3>
          <p>文字内容智能检测诈骗风险</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue'
const goToAntiFraud = () => {
  window.open('https://cyberpolice.mps.gov.cn/','_blank')
}
</script>

<style scoped>
*{margin:0;padding:0;box-sizing:border-box;}
.banner{
  width:100%;
  height:320px;
  background: linear-gradient(135deg,#005ea5,#1976d2);
  text-align:center;
  padding-top:80px;
  color:#fff;
}
.banner h1{font-size:42px;margin-bottom:15px;}
.banner p{font-size:18px;margin-bottom:30px;opacity:0.9;}
.help-btn{
  background:#ff3333;
  color:#fff;
  border:none;
  padding:12px 30px;
  font-size:16px;
  border-radius:6px;
  cursor:pointer;
}
.container{
  width:1200px;
  margin:40px auto;
}
.card-list{
  display:flex;
  gap:30px;
  justify-content:center;
}
.card{
  width:300px;
  padding:30px;
  background:#fff;
  border-radius:8px;
  box-shadow:0 2px 12px #eee;
  text-align:center;
}
.card h3{color:#005ea5;margin-bottom:15px;}
</style>
