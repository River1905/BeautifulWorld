<template>
  <div class="top">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item class="backIndex" :to="{ path: '/' }">回到首页</el-breadcrumb-item>
      <el-breadcrumb-item>搜索</el-breadcrumb-item>
    </el-breadcrumb>
    <Search @searchName="handleEvent"></Search>
  </div>
  <div class="waterfall">
    <WaterfallFlow :images="imageList.arr" :column-width="300" :gutter="15" v-loading="loading" />
  </div>
  <!-- <el-pagination layout="prev, pager, next" :total="pag.total" @current-change="onChange">
  </el-pagination> -->

  <div v-if="isShow" class="btn">
    <div>
      <el-button :disabled="backDisabled" @click="handleClick(1)"
        ><el-icon><el-icon-back /></el-icon>上一页</el-button
      >
      <el-button :disabled="nextDisabled" @click="handleClick(2)"
        >下一页<el-icon><el-icon-right /></el-icon
      ></el-button>
    </div>
  </div>
</template>
<script lang="ts" setup>
import Search from './search.vue'
import { ref, reactive, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { reqUserInfo } from '@/utils/api/art'
import { useRouter } from 'vue-router'
import WaterfallFlow from '@/components/Waterfall.vue'
const route = useRoute()

const loading = ref(false)
const isShow = ref(true)
const imageList: any = reactive({ arr: [] })
const queryParams = reactive({
  query: '',
  wskey: 'armusceisym',
  row: 12,
  qf: 'TYPE:"IMAGE',
  profile: 'minimal',
  start: 1,
})
const backDisabled = ref(false)
const nextDisabled = ref(false)

function handleClick(val: number) {
  if (val == 1 && queryParams.start !== 1) {
    queryParams.start = queryParams.start - 24
  } else {
    queryParams.start = queryParams.start + 24
  }
  console.log(queryParams.start)
  getData()
}
function handleEvent(val: any) {
  queryParams.query = val
  queryParams.start = 1
  backDisabled.value = true
  getData()
}
async function getData() {
  if (!queryParams.query) return
  loading.value = true
  if (queryParams.start == 1) {
    backDisabled.value = true
  } else {
    backDisabled.value = false
  }
  try {
    const data = await reqUserInfo(queryParams)
    const newArr = data.items.map((el: any) => ({
      ...el,
      src: el.edmPreview[0],
      title1: el.title[0],
      dataProvider1: el.dataProvider[0],
      id: el.id,
    }))
    isShow.value = data.totalResults <= 12 ? false : true
    imageList.arr = newArr
    loading.value = false
  } catch (err) {
    console.error('请求错误:', err)
    loading.value = false
  }
}
watch(
  () => queryParams.start,
  (newValue, oldValue) => {
    if (newValue == 1) {
      backDisabled.value = true
    } else {
      backDisabled.value = false
    }
  },
)
onMounted(() => {
  queryParams.query = route.query.val as string
  getData()
})
</script>
<style lang="scss" scoped>
.el-breadcrumb {
  margin: 20px 50px;
  // color: #aaa;
}
.top {
  width: 100%;
  display: flex;
  justify-content: space-between;
  background: #222;
  align-items: center;
}
.searchInput {
  margin-right: 30px;
}

:deep(.el-breadcrumb__inner.is-link) {
  color: #ff8100 !important;
}
.btn {
  width: 100%;
  justify-items: center;
  position: fixed;
  bottom: 30px;
}
</style>
