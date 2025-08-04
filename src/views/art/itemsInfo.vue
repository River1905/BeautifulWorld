<template>
  <div class="content">
    <div class="top">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item class="backIndex" :to="{ path: '/' }">回到首页</el-breadcrumb-item>
        <el-breadcrumb-item>详情信息</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div id="viewer" v-loading="loading"></div>
    <div class="bottom">
      <div class="info">
        <div class="downfile" @click="downFile">
          <el-icon><Download /></el-icon>下载高清大图
        </div>
        <h1 class="title">{{ itemInfo.name }}</h1>
        <div class="wplx">
          本作品由以下机构提供和维护：<span>{{ itemInfo.wplx }}</span>
        </div>
        <div class="iteminfo">
          <div>
            <span>贡献者</span><span>{{ itemInfo.jigou }}</span>
          </div>
          <div>
            <span>主题</span><span>{{ itemInfo.gxz }}</span>
          </div>
          <div>
            <span>物品类型</span><span>{{ itemInfo.zhuti }}</span>
          </div>
          <div>
            <span>提供机构</span><span>{{ itemInfo.wplx }}</span>
          </div>
          <div>
            <span>本项目中媒体的权利声明（除非另有说明）</span><span>{{ itemInfo.cc }}</span>
          </div>
          <div>
            <span>出处</span><span>{{ itemInfo.qlsm }}</span>
          </div>
          <div>
            <span>规格</span><span>{{ itemInfo.cd }}</span>
          </div>
          <div>
            <span>格式</span><span>{{ itemInfo.gs }}</span>
          </div>
          <div>
            <span>提供国家</span><span>{{ itemInfo.bsf }}</span>
          </div>
          <div>
            <span>首次发表于Europeana</span><span>{{ itemInfo.scfb }}</span>
          </div>
          <div>
            <span>提供机构上次更新时间</span><span>{{ itemInfo.scgx }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, reactive } from 'vue'
import type { Ref } from 'vue'
import OpenSeadragon from 'openseadragon'
import { useRoute } from 'vue-router'
import { reqItemInfo } from '@/utils/api/art'

const route = useRoute()
const loading: Ref<boolean> = ref(false)
const itemInfo = reactive({
  name: 'Girl with a Pearl Earring',
  jigou: 'Johannes Vermeer',
  gxz: 'Portrait, Dutch Golden Age',
  zhuti: 'Painting, Oil on Canvas',
  wplx: 'Mauritshuis',
  qlsm: 'Collection of Mauritshuis Museum, The Hague',
  cc: 'Public Domain - CC0',
  bsf: 'Netherlands',
  gg: '2021672_Ag_NL_DigitaleCollectie_Mauritshuis',
  gs: 'JPEG Image',
  scfb: '2017-08-02T11:48:26Z',
  scgx: '2024-09-27T13:22:15Z',
  cd: '44.5 cm × 39 cm',
  img: '',
})

let viewerInstance: any

function downFile() {
  window.open(itemInfo.img, '_blank')
}

function extractValue(fieldObj: any): string {
  if (!fieldObj || typeof fieldObj !== 'object') return ''
  const langKey = Object.keys(fieldObj)[0]
  const valArr = fieldObj[langKey]
  return Array.isArray(valArr) ? valArr[0] : ''
}

function extractArray(field: any): string[] {
  if (!field) return []
  if (Array.isArray(field)) return field
  return [field]
}

onMounted(async () => {
  const europeanaId = route.query.id as string
  if (!europeanaId) {
    console.error('缺少 Europeana ID')
    return
  }

  loading.value = true
  try {
    const imageUrl: any = await reqItemInfo(europeanaId)

    const previewUrl = imageUrl?.object?.europeanaAggregation?.edmPreview
    const fullImageUrl = imageUrl?.object?.aggregations?.[0]?.edmIsShownBy

    if (!previewUrl || !fullImageUrl) {
      console.error('无法获取图像 URL')
      return
    }

    viewerInstance = OpenSeadragon({
      id: 'viewer',
      prefixUrl: 'https://cdn.bootcdn.net/ajax/libs/openseadragon/3.1.0/images/',
      tileSources: {
        type: 'image',
        url: previewUrl,
      },
      showZoomControl: true,
      showFullPageControl: true,
      showHomeControl: true,
      defaultZoomLevel: 0,
    })

    // 填充信息
    try {
      itemInfo.img = fullImageUrl || ''
      itemInfo.scgx = imageUrl.object?.timestamp_update || ''
      itemInfo.scfb = imageUrl.object?.timestamp_created || ''
      itemInfo.name = extractValue(imageUrl.object?.proxies?.[1]?.dcTitle) || ''
      itemInfo.jigou = imageUrl.object?.agents?.[0]?.about || ''
      itemInfo.gxz = extractValue(imageUrl.object?.proxies?.[1]?.dcSubject) || ''
      itemInfo.zhuti = extractArray(imageUrl.object?.proxies?.[1]?.dcType).join(', ') || ''
      itemInfo.wplx = extractValue(imageUrl.object?.organizations?.[0]?.prefLabel) || ''
      itemInfo.qlsm = extractValue(imageUrl.object?.proxies?.[1]?.dctermsProvenance) || ''
      itemInfo.cc = extractValue(imageUrl.object?.aggregations?.[0]?.edmRights) || ''
      itemInfo.bsf = extractValue(imageUrl.object?.europeanaAggregation?.edmCountry) || ''
      itemInfo.gg = imageUrl.object?.edmDatasetName?.[0] || ''
      itemInfo.gs = extractValue(imageUrl.object?.proxies?.[1]?.dcFormat) || ''
      itemInfo.cd = extractValue(imageUrl.object?.proxies?.[1]?.dctermsExtent) || ''
    } catch (err) {
      console.error('字段提取出错', err)
    }
  } catch (error) {
    console.error('获取图像数据失败', error)
  } finally {
    loading.value = false
  }
})

onUnmounted(() => {
  if (viewerInstance?.destroy) viewerInstance.destroy()
})
</script>

<style lang="scss" scoped>
#viewer {
  width: 100vw;
  height: 40vh;
  background: black;
}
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
.downfile {
  cursor: pointer;
  padding: 5px 10px;
  background: #f1f1ee;
  border: 1px solid #f1f1ee;
  color: #4d4d4d;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  border-radius: 0.25rem;
  display: inline-block;
  margin-top: 30px;
}
.bottom {
  width: 100%;
  padding-bottom: 50px;
  .info {
    width: 60%;
    margin: 0 auto;
    .title {
      color: #1a1a1a;
      font-weight: 400;
    }
    .wplx {
      span {
        background-color: #ededed;
        color: #1a1a1a;
        align-items: center;
        border-radius: 1.125rem;
        display: inline-flex;
        font-weight: 400;
        height: 2.15rem;
        justify-content: center;
        line-height: 1.5;
        max-width: 100%;
        min-width: 4rem;
        padding: 0.1rem 0.75rem;
        transition: 0.3s ease-in-out;
      }
    }
  }
  .iteminfo {
    div {
      width: 100%;
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #e7e7e9;
      font-size: 0.875rem;
      padding: 1rem 0;
    }
    div span:nth-of-type(1) {
      color: #494949;
    }
    div span:nth-of-type(2) {
      color: #1a1a1a;
      display: inline-block;
      width: 40%;
      text-align: right;
    }
  }
}
</style>
