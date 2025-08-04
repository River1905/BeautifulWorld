<template>
  <div class="searchInput">
    <el-input
      v-model="inputValue"
      style="width: 300px"
      placeholder="输入英文搜索艺术品"
      size="large"
      :prefix-icon="Search"
      @change="handleQuery"
    />
  </div>
</template>
<script lang="ts" setup>
import { ref, defineEmits } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
const router = useRouter()
const route = useRoute()

const inputValue = ref('')
const emit = defineEmits(['searchName'])

// 查询
function handleQuery() {
  if (route.name == 'searchWaterfall') {
    emit('searchName', inputValue.value)
  } else {
    router.push({
      name: 'searchWaterfall',
      query: { val: inputValue.value },
    })
  }
}
</script>
<style lang="scss" scoped></style>
