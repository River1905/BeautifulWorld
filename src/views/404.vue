<script lang="ts" setup>
import request from '@/utils/request'
import { useRouter } from 'vue-router'
const router = useRouter()

const paintingUrl = '@/assets/img/siwangzhidao.jpg'

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="page-404">
    <div class="background"></div>
    <div class="overlay"></div>

    <div class="content">
      <h1>404</h1>
      <!-- <h2>页面走失在油画世界里了</h2> -->
      <p>抱歉，我们找不到你要访问的页面。</p>
      <button @click="goHome">返回首页</button>
    </div>
  </div>
</template>

<style scoped>
.page-404 {
  /* position: relative; */
  height: 100vh;
  overflow: hidden;
  font-family: 'Georgia', serif;
  color: #f0e8dc;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  background-image: url('../assets/img/siwangzhidao.jpg');
  background-position: center;
  background-size: cover;
}

.background {
  /* position: absolute; */

  /* top: 0;
  left: 0;
  right: 0;
  bottom: 0; */

  filter: brightness(0.55) contrast(1.1) saturate(1.3);
  z-index: 1;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(20, 20, 20, 0.5);
  z-index: 2;
}

.content {
  position: relative;
  z-index: 3;
  max-width: 480px;
  padding: 2rem 3rem;
  background: rgba(0, 0, 0, 0.25);
  border-radius: 12px;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.7);
}

h1 {
  font-size: 7rem;
  margin-bottom: 0;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.8);
}

h2 {
  font-size: 2rem;
  margin-top: 0.2rem;
  margin-bottom: 1.2rem;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.7);
}

p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.6);
}

button {
  padding: 0.8rem 2rem;
  font-size: 1.1rem;
  background-color: #8b5e3c;
  border: none;
  border-radius: 30px;
  color: #f0e8dc;
  cursor: pointer;
  box-shadow: 0 0 10px #8b5e3c;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #a57651;
}
</style>
