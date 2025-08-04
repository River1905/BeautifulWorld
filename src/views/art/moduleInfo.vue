<template>
  <div>
    <div class="top">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item class="backIndex" :to="{ path: '/' }">回到首页</el-breadcrumb-item>
        <el-breadcrumb-item>详情信息</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="content">
      <div class="bottom">
        <h1>{{ title }}</h1>
        <div class="info">{{ info }}</div>
        <h2>你可能喜欢</h2>
        <div class="items">
          <div
            class="waterfall-item"
            v-for="(item, index) in imageList.arr"
            :key="index"
            @click="onChange(item)"
          >
            <img :src="item.src" class="waterfall-img" />
            <div class="title1">{{ item.title1 }}</div>
            <div class="provider1">{{ item.dataProvider1 }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { reqmoduleInfo } from '@/utils/api/art'
import { ref, reactive, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import bg1 from '@/assets/img/monet_compressed.jpg'
import { useRouter } from 'vue-router'
const router = useRouter()
const route = useRoute()
const { api, info, title } = route.query
const imageList: any = reactive({ arr: [] })
async function getInfo() {
  const queryParams = {
    query: api,

    qf: 'TYPE:IMAGE',
    profile: 'rich',
    rows: 24,
    wskey: 'armusceisym',
  }
  const data = await reqmoduleInfo(queryParams)

  const newArr = data.items.map((el: any) => ({
    ...el,
    src: el.edmPreview?.[0] || bg1,
    title1: el.title[0],
    dataProvider1: el.dataProvider[0],
    id: el.id,
  }))
  imageList.arr = newArr
}
function onChange(item: any) {
  router.push({
    name: 'itemsInfo',
    query: { id: item.id },
  })
}
getInfo()
</script>

<style scoped>
.top {
  width: 100%;
  display: flex;
  justify-content: space-between;
  background: #222;
  align-items: center;
}
:deep(.el-breadcrumb__inner.is-link) {
  color: #ff8100 !important;
}
.el-breadcrumb {
  margin: 20px 50px;
}
.waterfall-item:hover {
  box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.4);
}
.waterfall-item {
  cursor: pointer;
  width: 272px;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.25);
  border-radius: 0.25rem;
  img {
    width: 100%;
    height: 263px;
    object-fit: cover;
    display: block;
  }
  .title1 {
    padding: 5px 10px 0px 10px;
    font-weight: 600;
  }
  .provider1 {
    padding: 0px 10px 20px 10px;
    color: gray;
  }
  .title1,
  .provider1 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
.waterfall-item:hover {
  box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.4);
}
.items {
  display: flex;
  flex-wrap: wrap;
  /* justify-content: space-around; */
  gap: 30px;
}
.content {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-bottom: 100px;
  .bottom {
    width: 80%;
    .info {
      color: #4d4d4d;
      font-size: 1.5rem;
      border-bottom: 1px solid #ededed;
      padding-bottom: 70px;
    }
    h2 {
      color: #4d4d4d;
      font-weight: 600;
    }
  }
}
</style>
