<template>
  <div class="navbar">
    <div class="nav-wrap">
      <router-link to="/" :class="{active:$route.path==='/'}">首页</router-link>
      <router-link to="/knowledge" :class="{active:$route.path==='/knowledge'}">反诈知识</router-link>
      <router-link to="/cases" :class="{active:$route.path==='/cases'}">案例库</router-link>
      <router-link to="/exam" :class="{active:$route.path==='/exam'}">知识测试</router-link>
      <router-link to="/report" :class="{active:$route.path==='/report'}">我要举报</router-link>
      <router-link to="/ai-check" :class="{active:$route.path==='/ai-check'}">AI识别系统</router-link>
    </div>
  </div>
</template>

<style scoped>
.navbar{
  background: #005ea5;
  width: 100%;
}
.nav-wrap{
  width: 1200px;
  margin: 0 auto;
  display: flex;
}
.navbar a{
  display: block;
  color: #fff;
  text-decoration: none;
  padding: 15px 25px;
  font-size: 16px;
}
.navbar a.active{
  background: #00447c;
}
.navbar a:hover{
  background: #00447c;
}
</style>
