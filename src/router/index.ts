import { createRouter, createWebHashHistory } from 'vue-router'
import { constRoute } from './router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: constRoute
})

export default router
