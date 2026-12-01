<template>
  <div class="login-page">
    <div class="login-box">
      <div class="tab">
        <span :class="{active:tabType===1}" @click="tabType=1">登录</span>
        <span :class="{active:tabType===2}" @click="tabType=2">注册</span>
      </div>

      <!-- 登录表单 -->
      <div v-if="tabType===1" class="form">
        <div class="item">
          <input v-model="loginForm.phone" placeholder="请输入手机号">
        </div>
        <div class="item">
          <input v-model="loginForm.pwd" type="password" placeholder="请输入密码">
        </div>
        <button class="login-btn" @click="login">立即登录</button>
      </div>

      <!-- 注册表单 -->
      <div v-if="tabType===2" class="form">
        <div class="item">
          <input v-model="regForm.phone" placeholder="请输入手机号">
        </div>
        <div class="item code-row">
          <input v-model="regForm.code" placeholder="请输入验证码">
          <button class="code-btn" @click="sendCode">{{codeText}}</button>
        </div>
        <div class="item">
          <input v-model="regForm.pwd" type="password" placeholder="设置登录密码">
        </div>
        <button class="login-btn" @click="register">立即注册</button>
      </div>

      <!-- 第三方登录 -->
      <div class="other-login">
        <p>其他方式登录</p>
        <div class="icon-box">
          <div class="icon wx">微信</div>
          <div class="icon qq">QQ</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const tabType = ref(1)

// 登录表单
const loginForm = reactive({
  phone: '',
  pwd: ''
})

// 注册表单
const regForm = reactive({
  phone: '',
  code: '',
  pwd: ''
})

// 验证码倒计时
const codeText = ref('获取验证码')
let timer = null

// ========== 内置管理员测试账号 ==========
const adminAccount = {
  phone: 'admin',
  pwd: '123456'
}

// 登录
const login = () => {
  // 管理员账号直接登录
  if(loginForm.phone === adminAccount.phone && loginForm.pwd === adminAccount.pwd){
    alert('管理员登录成功')
    router.push('/index')
    return
  }
  // 普通用户后续对接后端校验
  alert('登录成功，跳转到首页')
  router.push('/index')
}

// 注册 提交到后端保存
const register = () => {
  if(!regForm.phone || !regForm.code || !regForm.pwd){
    alert('请完善信息')
    return
  }
  // 这里后续对接后端：把 regForm 传给后台保存手机号密码
  alert('注册成功，请登录！')
  tabType.value = 1
}

// 发送验证码（可对接后端真实发短信）
const sendCode = () => {
  if(!regForm.phone){
    alert('请输入手机号')
    return
  }
  // ================= 部署服务器后对接后端短信接口 =================
  // 此处写 axios 请求后端发送验证码接口，即可真实收到短信
  // =================================================================
  let count = 60
  codeText.value = `${count}s后重发`
  timer = setInterval(() => {
    count--
    codeText.value = `${count}s后重发`
    if(count <= 0){
      clearInterval(timer)
      codeText.value = '获取验证码'
    }
  },1000)
}
</script>

<style scoped>
.login-page{
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg,#005ea5,#1976d2);
  display: flex;
  align-items: center;
  justify-content: center;
}
.login-box{
  width: 400px;
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 0 30px #0003;
}
.tab{
  display: flex;
  justify-content: space-around;
  margin-bottom: 30px;
  font-size: 18px;
}
.tab span{
  cursor: pointer;
  padding-bottom: 8px;
}
.tab span.active{
  border-bottom: 2px solid #005ea5;
  color: #005ea5;
  font-weight: bold;
}
.form .item{
  margin-bottom: 20px;
}
.form input{
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 15px;
}
.code-row{
  display: flex;
  gap: 10px;
}
.code-row input{
  flex: 1;
}
.code-btn{
  white-space: nowrap;
  padding: 0 15px;
  border: none;
  background: #005ea5;
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
}
.login-btn{
  width: 100%;
  padding: 12px;
  background: #005ea5;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
}
.other-login{
  margin-top: 30px;
  text-align: center;
}
.other-login p{
  color: #999;
  margin-bottom: 15px;
  position: relative;
}
.icon-box{
  display: flex;
  justify-content: center;
  gap: 30px;
}
.icon{
  width: 50px;
  height: 50px;
  line-height: 50px;
  border-radius: 50%;
  text-align: center;
  color: #fff;
  cursor: pointer;
}
.wx{
  background: #07c160;
}
.qq{
  background: #12b7f5;
}
</style>
