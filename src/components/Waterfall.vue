<!-- 组件瀑布流图片展示 -->
<template>
  <div ref="container" class="waterfall-container">
    <div
      class="waterfall-item"
      v-for="(item, index) in items"
      :key="index"
      :style="itemStyle(item)"
      @click="onChange(item)"
    >
      <img :src="item.src" class="waterfall-img" />
      <div class="title1">{{ item.title1 }}</div>
      <div class="provider1">{{ item.dataProvider1 }}</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const props = defineProps({
  images: {
    type: Array,
    required: true,
  },
  columnWidth: {
    // 每列基础宽度
    type: Number,
    default: 272,
  },
  gutter: {
    // 图片间距
    type: Number,
    default: 20,
  },
})
/**
 * 传参案例
 * :images="imageList" //imageList=[{src:'地址'},...]
 * :column-width="300" // 每列基础宽度
 * :gutter="15" // 图片间距
 */
const container = ref<HTMLElement | null>(null)
// const container = ref(null)
const items: any = ref([])
let resizeObserver: any = null
function onChange(item: any) {
  router.push({
    name: 'itemsInfo',
    query: { id: item.id },
  })
}
const loadImage = (url: any) => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.src = url
    img.onload = () => resolve(img)
    img.onerror = reject
  })
}
const computeLayout = async () => {
  if (!container.value) return
  // 加载所有图片获取原始尺寸
  const imagesData = await Promise.all(
    props.images.map(async (image: any) => {
      const img: any = await loadImage(image.src)
      return {
        src: image.src,
        width: img.naturalWidth,
        height: img.naturalHeight,
        title1: image.title1,
        dataProvider1: image.dataProvider1,
        id: image.id,
      }
    }),
  )
  const containerWidth = container.value.offsetWidth
  const numColumns = Math.max(
    1,
    Math.floor((containerWidth + props.gutter) / (props.columnWidth + props.gutter)),
  )
  const columnHeights = new Array(numColumns).fill(0)
  const newItems = []
  for (const imgData of imagesData) {
    // 计算显示尺寸
    const displayWidth = props.columnWidth
    const displayHeight = (displayWidth / imgData.width) * imgData.height + 60

    // 找到最短列
    const minHeight = Math.min(...columnHeights)
    const columnIndex = columnHeights.indexOf(minHeight)

    // 计算位置
    const left = columnIndex * (props.columnWidth + props.gutter)
    const top = columnHeights[columnIndex]

    newItems.push({
      src: imgData.src,
      left,
      top,
      width: displayWidth,
      height: displayHeight,
      title1: imgData.title1,
      dataProvider1: imgData.dataProvider1,
      id: imgData.id,
    })
    // 更新列高度
    columnHeights[columnIndex] += displayHeight + props.gutter
  }
  // 更新容器高度
  container.value.style.height = `${Math.max(...columnHeights) - props.gutter}px`
  items.value = newItems
}

const itemStyle = (item: any) => ({
  left: `${item.left}px`,
  top: `${item.top}px`,
  width: `${item.width}px`,
  // height: `${item.height}px`,
})

onMounted(() => {
  resizeObserver = new ResizeObserver(() => computeLayout())
  if (container.value) {
    resizeObserver.observe(container.value)
  }
  computeLayout()
})

onUnmounted(() => {
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
})

watch(() => props.images, computeLayout)
// watch(() => props.columnWidth, computeLayout)
// watch(() => props.gutter, computeLayout)
</script>

<style scoped>
.waterfall-container {
  position: relative;
  width: 100%;
  margin: 20px;
  transition: height 0.3s ease;
}

.waterfall-item {
  position: absolute;
  transition: all 0.3s ease;
  cursor: pointer;
  vertical-align: top;
  border-radius: 0.25rem;
}

.waterfall-item:hover {
  box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.4);
}

.waterfall-img {
  width: 100%;
  /* height: 80%; */
  object-fit: cover;
  display: block;
}
.title1 {
  padding: 5px 10px 0px 10px;
  font-weight: 600;
}
.provider1 {
  padding: 0px 10px 5px 10px;
  color: gray;
}
</style>
