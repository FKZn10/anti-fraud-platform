<template>
  <div class="welcome-page">
    <!-- 顶部文字 -->
    <div class="title-text">
      <h1>欢迎来到全民反诈中心</h1>
      <p>守护财产安全 · 共建无诈校园/社会</p>
      <div class="tip">按下 Enter 回车键 进入登录页面</div>
    </div>

    <!-- 轮播图区域（静止不自动播放，5张图） -->
    <div class="swiper-box">
      <div class="img-list">
        <!-- ===================== 你只需要在这里替换图片地址 ===================== -->
        <!-- 第1张图 -->
        <img src="/images/bg1.jpg" alt="反诈宣传" class="swiper-img">
        <!-- 第2张图 -->
        <img src="/images/bg2.jpg" alt="反诈宣传" class="swiper-img">
        <!-- 第3张图 -->
        <img src="/images/bg3.jpg" alt="反诈宣传" class="swiper-img">
        <!-- 第4张图 -->
        <img src="/images/bg4.jpg" alt="反诈宣传" class="swiper-img">
        <!-- 第5张图 -->
        <img src="/images/bg5.jpg" alt="反诈宣传" class="swiper-img">
        <!-- ==================================================================== -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 监听回车键
const keyEnter = (e) => {
  if(e.key === 'Enter'){
    router.push('/login')
  }
}

onMounted(() => {
  window.addEventListener('keydown', keyEnter)
})

onUnmounted(() => {
  window.removeEventListener('keydown', keyEnter)
})
</script>

<style scoped>
.welcome-page{
  width: 100%;
  height: 100vh;
  background: #005ea5;
  overflow: hidden;
}
.title-text{
  text-align: center;
  padding-top: 60px;
  color: #fff;
}
.title-text h1{
  font-size: 48px;
  margin-bottom: 15px;
}
.title-text p{
  font-size: 20px;
  opacity: 0.9;
}
.tip{
  margin-top: 20px;
  font-size: 16px;
  background: #fff3;
  display: inline-block;
  padding: 6px 20px;
  border-radius: 20px;
}
.swiper-box{
  width: 1000px;
  height: 420px;
  margin: 40px auto 0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 0 30px #0003;
}
.img-list{
  width: 100%;
  height: 100%;
}
.swiper-img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
