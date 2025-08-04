<template>
  <div ref="container" class="waterfall-container">
    <div>
      <div
        v-for="(item, i) in items"
        :key="i"
        class="waterfall-item"
        :style="itemStyle(item)"
        @click="onChange(item)"
      >
        <img :src="item.src" class="waterfall-img" :alt="item.title" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, type CSSProperties } from 'vue'
import { fetchMixedImages } from '@/utils/api/europeanaHelper'
import type { ImageItem } from '@/utils/api/europeanaHelper'
import { useRouter } from 'vue-router'
const router = useRouter()
interface LayoutItem extends ImageItem {
  top: number
  left: number
  width: number
  height: number
}

const container = ref<HTMLElement | null>(null)
const items = ref<LayoutItem[]>([])
const columnWidth = 300
const gutter = 15
let resizeObserver: ResizeObserver | null = null

const loadImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((res, rej) => {
    const img = new Image()
    img.src = url
    img.onload = () => res(img)
    img.onerror = rej
  })

async function computeLayout() {
  if (!container.value) return

  const raw = await fetchMixedImages()
  // 可替换关键词
  const data = await Promise.all(
    raw.map(async (img) => {
      const loaded = await loadImage(img.src)
      return { ...img, width: loaded.naturalWidth, height: loaded.naturalHeight }
    }),
  )

  const cw = container.value.offsetWidth
  const cols = Math.max(1, Math.floor((cw + gutter) / (columnWidth + gutter)))
  const heights = Array(cols).fill(0)
  const layout: LayoutItem[] = []

  for (const img of data) {
    const w = columnWidth
    const h = (w / img.width) * img.height
    const col = heights.indexOf(Math.min(...heights))
    const left = col * (columnWidth + gutter)
    const top = heights[col]
    layout.push({ ...img, width: w, height: h, left, top })
    heights[col] += h + gutter
  }
  container.value.style.height = `${Math.max(...heights) - gutter}px`
  items.value = layout
}

onMounted(() => {
  computeLayout()
})

//
function onChange(item: any) {
  router.push({
    name: 'itemsInfo',
    query: { id: item.id },
  })
}
const itemStyle = (i: LayoutItem): CSSProperties => ({
  position: 'absolute',
  left: `${i.left}px`,
  top: `${i.top}px`,
  width: `${i.width}px`,
})
</script>

<style scoped>
.waterfall-container {
  position: relative;
  width: 66%;
  margin: 20px auto;
  background: #fff;
  overflow: hidden;
  transition: height 0.3s ease;
}
.waterfall-item {
  position: absolute;
  transition: all 0.3s ease;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
}
.waterfall-item:hover {
  box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.4);
}
.waterfall-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
