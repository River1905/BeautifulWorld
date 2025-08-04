<template>
  <div class="nav">
    <div class="left">
      <div class="logo">Beautiful <span>World</span></div>
      <el-menu
        :default-active="activeIndex"
        class="el-menu-demo"
        mode="horizontal"
        @select="handleSelect"
      >
        <el-menu-item index="1">艺术</el-menu-item>
        <el-menu-item index="2">电影</el-menu-item>
        <el-menu-item index="3">摩托车</el-menu-item>
      </el-menu>
    </div>

    <div class="right_tips" v-show="isShow">注：本模块API接口均来自europeana欧洲数字文化图书馆</div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
const router = useRouter()
const route = useRoute()
const activeIndex = ref('1')
const isShow = ref(false)
const routeMap: Record<number, string> = {
  1: 'home',
  2: 'filmInfoIndex',
}
const handleSelect = (key: number) => {
  if (routeMap[key]) {
    router.push({ name: routeMap[key] })
    // activeIndex.value = key.toString()
  }
}
const nameToIndexMap: Record<string, string> = {
  home: '1',
  filmInfoIndex: '2',
}

activeIndex.value = nameToIndexMap[route.name as string] || ''
if (route.name == 'home') {
  isShow.value = true
}
</script>
<style lang="scss" scoped>
.nav,
.left {
  display: flex;
  align-items: center;
}
.logo {
  font-family: 'CustomFont';
  color: white;
  font-size: 25px;
  margin: 0px 40px;
  span {
    color: #ff8100;
  }
}
.el-menu {
  background-color: transparent;
}
.el-menu--horizontal.el-menu {
  border-bottom: none;
}
.el-menu-demo {
  width: 350px;
}
.el-menu-item.is-active {
  color: white;
}
.el-menu-item:hover {
  background-color: transparent;
}
.el-menu--horizontal .el-menu-item:not(.is-disabled):focus,
.el-menu--horizontal .el-menu-item:not(.is-disabled):hover {
  background-color: transparent;
  color: white;
}
.el-menu--horizontal > .el-menu-item.is-active {
  color: white !important;
  border-bottom: 3px solid #ff8100 !important;
}
.el-menu--horizontal > .el-menu-item {
  color: white;
  font-size: 20px;
  font-weight: 700;
}
.right_tips {
  color: white;
  margin-right: 40px;
  font-size: 12px;
  // font-family: 'CustomFont';
}
</style>
