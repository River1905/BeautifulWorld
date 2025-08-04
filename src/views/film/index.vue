<template>
  <div>
    <Navigation></Navigation>
    <div class="carousel">
      <el-carousel height="555px">
        <el-carousel-item v-for="(item, index) in carouselList" :key="index">
          <el-image :src="item.img"> </el-image>
          <el-image class="title" :src="item.title"> </el-image>
        </el-carousel-item>
      </el-carousel>
    </div>
    <div>
      <div>正在热映</div>
      <div>
        <div></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, watch } from 'vue'
import Navigation from '@/components/Navigation.vue'
import bg1 from '@/assets/img/Together_FilmLogo_1000x159.png'
import bg11 from '@/assets/img/Together_KeyArtBanner_1680x560.jpg'
import bg2 from '@/assets/img/TheFriend_FilmLogo_1000x129.png'
import bg22 from '@/assets/img/THE FRIEND_flipped.jpg'
import bg3 from '@/assets/img/STOLENP_PC_BG_1680x560-1.jpg'
import bg33 from '@/assets/img/STOLENP_Title_1000w.png'
import bg4 from '@/assets/img/Sentimental Value_web.jpg'
import bg44 from '@/assets/img/SentimentalValue (1).png'
import bg5 from '@/assets/img/SCANDIFF25_PCCarousel_1680x560-2.jpg'
import bg55 from '@/assets/img/SCANDIFF25_PCTitle_1000w-2.png'
import bg6 from '@/assets/img/P&P_1680x560-V2-Recovered.jpg'
import bg66 from '@/assets/img/CONTRASTAnniversary-PrideAndPrejudice-Logos-1000x227 copy.png'
import bg7 from '@/assets/img/SCANDIFF25_PCCarousel_1680x560-2.jpg'
import bg77 from '@/assets/img/SCANDIFF25_PCTitle_1000w-2.png'
import bg8 from '@/assets/img/four letters of love_MobileGrid_1680x560.jpg'
import bg88 from '@/assets/img/FourLettersOfLove_FilmLogo_1000x224.png'
import bg9 from '@/assets/img/F1_KeyArtBanner_1680x560 BRIGHTER-1.jpg'
import bg99 from '@/assets/img/f1-the-movie-685455cc0383f.png'
import { reqHotInfo } from '@/utils/api/film.ts'
const carouselList = [
  {
    img: bg11,
    title: bg1,
  },
  {
    img: bg22,
    title: bg2,
  },
  {
    img: bg3,
    title: bg33,
  },
  {
    img: bg4,
    title: bg44,
  },
  {
    img: bg5,
    title: bg55,
  },
  {
    img: bg6,
    title: bg66,
  },
  {
    img: bg7,
    title: bg77,
  },
  {
    img: bg8,
    title: bg88,
  },
  {
    img: bg9,
    title: bg99,
  },
]
async function getHotFilm() {
  const queryParams = {
    listname: 'nowplaying',
  }
  const data = await reqHotInfo(queryParams)
  console.log(data)
}
onMounted(() => {
  getHotFilm()
})
</script>
<style>
body {
  background: #161616;
}
.carousel {
  margin: 30px auto;
  width: 87%;
  .title {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  img {
    object-fit: cover;
  }
}
.demonstration {
  color: var(--el-text-color-secondary);
}

.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 150px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
