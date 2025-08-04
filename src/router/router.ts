
export const constRoute =
  [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/home.vue'),
    },
    {
      path: "/searchWaterfall",
      name: 'searchWaterfall',
      component: () => import("@/views/art/searchWaterfall.vue"),
    },
    {
      path: '/itemsInfo',
      name: 'itemsInfo',
      component: () => import('../views/art/itemsInfo.vue'),
    },
    {
      path: '/404',
      name: '404',
      component: () => import('../views/404.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'Any',
      redirect: '/404'
    },
    {
      path: "/moduleInfo",
      name: 'moduleInfo',
      component: () => import("@/views/art/moduleInfo.vue"),
    },
    {
      path: "/filmInfoIndex",
      name: 'filmInfoIndex',
      component: () => import("@/views/film/index.vue"),
    },
  ]
