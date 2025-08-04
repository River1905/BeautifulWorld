import axios from 'axios'

const wskey = 'armusceisym'

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6D2B79F5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// 每日稳定打乱，从 id 列表选出 count 条
function getDailyIds(ids: string[], count = 24): string[] {
  const d = new Date()
  const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate()
  const arr = [...ids]
  const rand = mulberry32(seed)
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr.slice(0, count)
}

// 请求 Europeana 获取艺术图片 ID 列表
export async function fetchEuropeanaIds(keyword = 'painting', rows = 200): Promise<string[]> {
  const url = `https://api.europeana.eu/record/v2/search.json?wskey=${wskey}&query=${encodeURIComponent(
    keyword
  )}&rows=${rows}&start=1&media=true`
  const { data } = await axios.get(url)
  return data.items.map((item: any) => item.id).filter((i: string) => !!i)
}

export interface ImageItem {
  src: string
  width: number
  height: number
  title: string
  id: string
}

// 获取预览图信息
export async function fetchImages(keyword = 'painting'): Promise<ImageItem[]> {
  const ids = await fetchEuropeanaIds(keyword, 200)
  const choose = getDailyIds(ids, 24)
  const q = choose.map((id) => `"${encodeURIComponent(id)}"`).join('%20OR%20')
  const url = `https://api.europeana.eu/record/v2/search.json?wskey=${wskey}&query=europeana_id:(${q})&rows=24&media=true`
  const { data } = await axios.get(url)
  return data.items
    .map((item: any) => ({
      src: item.edmPreview?.[0] || '',
      width: item.edmPreviewWidth || 300,
      height: item.edmPreviewHeight || 200,
      title: item.title?.[0] || 'Untitled',
      id: item.id
    }))
    .filter((i: any) => i.src.startsWith('http'))
}

export async function fetchMixedImages(): Promise<ImageItem[]> {
  const keywords = ['painting', 'photography', 'drawing', 'poster', 'map', 'sculpture']
  const promises = keywords.map((kw) => fetchEuropeanaIds(kw, 50))
  const allIdsArray = await Promise.all(promises)
  const allIds = allIdsArray.flat().filter((id, idx, arr) => arr.indexOf(id) === idx)

  const chosen = getDailyIds(allIds, 24)
  const q = chosen.map((id) => `"${encodeURIComponent(id)}"`).join('%20OR%20');

  const url = `https://api.europeana.eu/record/v2/search.json?wskey=${wskey}&query=europeana_id:(${q})&rows=24&media=true`
  const { data } = await axios.get(url)

  return data.items
    .map((item: any) => ({
      src: item.edmPreview?.[0] || '',
      width: item.edmPreviewWidth || 300,
      height: item.edmPreviewHeight || 200,
      title: item.title?.[0] || 'Untitled',
      id: item.id,
    }))
    .filter((i: any) => i.src.startsWith('http'))
}
