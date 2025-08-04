<template>
  <div class="container">
    <div class="top" :style="{ backgroundImage: `url(${bgOptions[randomIndex].image})` }"></div>
    <div class="content">
      <Navigation></Navigation>
      <Search></Search>
      <div class="introduction">
        <div class="title">
          <div class="name">《{{ bgOptions[randomIndex].name }}》</div>
          <span class="mid">{{ bgOptions[randomIndex].auther }}</span>
          <span class="time">&nbsp; {{ bgOptions[randomIndex].time }}</span>
        </div>
        <p class="word" v-if="isExpanded">{{ bgOptions[randomIndex].text }}</p>
        <p class="toggle" v-else>
          {{ bgOptions[randomIndex].text }}
        </p>
        <div @click="toggleExpand" class="toggle-btn">{{ isExpanded ? '显示全部' : '收起' }}</div>

        <div class="next" v-if="isExpanded" @click="nextChange()">
          <div>下一页</div>
          <el-icon><Right /></el-icon>
        </div>
      </div>
      <div class="bottomContent">
        <div class="tips"><span>按主题搜索</span></div>
        <div class="carousel">
          <el-carousel :interval="4000" type="card" height="200px">
            <el-carousel-item
              v-for="(item, index) in carouselList"
              :key="index"
              @click="onChange(item)"
            >
              <el-image :src="item.img"> </el-image>
              <div class="intrd">
                <span class="title">{{ item.title }}</span>
                <div class="info">{{ item.info }}</div>
              </div>
            </el-carousel-item>
          </el-carousel>
        </div>
        <div class="tips"><span>热门 推荐</span></div>
        <IndexWaterfall></IndexWaterfall>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import Navigation from '../components/Navigation.vue'
import Search from './art/search.vue'
import IndexWaterfall from './art/indexWaterfall.vue'
import { ref } from 'vue'
import bg1 from '@/assets/img/yeyouzhe.jpg'
import bg2 from '@/assets/img/siwangzhidao.jpg'
import bg3 from '@/assets/img/gancaodui.jpg'
import bg4 from '@/assets/img/jiatingju.jpg'
import bg5 from '@/assets/img/aofeiliya.jpg'
import c5 from '@/assets/img/5.webp'
import c7 from '@/assets/img/7.webp'
import c8 from '@/assets/img/8.webp'
import c9 from '@/assets/img/9.webp'
import c10 from '@/assets/img/10.webp'
import c11 from '@/assets/img/11.webp'
import c12 from '@/assets/img/12.webp'
import c13 from '@/assets/img/13.webp'
import { useRouter } from 'vue-router'
const router = useRouter()
const bgOptions = [
  {
    name: '夜游者',
    auther: '爱德华·霍普Edward Hopper',
    time: '1942',
    image: bg1,
    text: ' 夜游者（Nighthawks）是美国画家爱德华·霍普的代表作，描绘人们坐在城里的餐厅吃晚餐。它除了是画家的代表作以外，也是一件最为人所熟知的美国艺术品之一。它现在被收藏于芝加哥艺术学院。画作的灵感来自一个在霍普居住地，纽约格林威治村的餐厅。霍普在珍珠港事件后不久就开始画夜游者，因为在珍珠港之后，他深深地感受到笼罩着美国的愁云惨雾，而他也把这种感觉融入这幅画作里。在餐厅外，城市的街都是空空如也的，在餐厅里的三个人也没有对对方谈话或看着其他人，但都在自己的世界中迷失了。左边的两人是情人，背对的男人孤独地坐着。而餐厅内的唯一一个侍应生，虽然有抬起头来，但似乎是望着顾客们后面的窗户。各人看似身处同一幅画面，但又其实各自活在自己的空间中，跟雷内·马格利特的戈尔孔达有异曲同工之妙。画作描绘了现代城市生活的苦闷、孤独；这是霍普一向惯用的主题。如果细心一点看，会发现餐厅没有明显的门口可以让客人走出去，突显了画作的另一个主旨：囚禁与限制。霍普否认他是故意画成这样的，但他承认“也许，我的确是无意识地在描绘一个大城市的孤独。”在画作完成的那个年代，萤光灯技术才刚刚出现，或许可以解释为什么画中的餐厅对比窗外空空如也而又漆黑的街道，会发出一阵怪异阴森的光。在餐厅的上方有菲利士烟草的广告。',
  },
  {
    name: '死亡之岛',
    auther: '阿诺德·伯克林 Arnold Böcklin',
    time: '1883',
    image: bg2,
    text: '死亡之岛(The Dead lsland) 希特勒是伯克林的粉丝，前后共收购了他的十一幅画。希特勒先把《死亡之岛》挂在上萨尔茨贝格的伯格霍夫，1940年后，又把它挂到了柏林的新帝国总理府。这幅画现在位于柏林的 Alte National galerie。是由奥地利画家阿诺德·伯克林(Arnold Böcklin)创作的一幅面板油画，这幅画作象征着死亡和来世的神秘之地。伯克林在给委托制作《死亡之岛》第一个版本的人的信中写道:“根据要求，您将收到一幅令人梦想的画面。“它必须显得非常安静，以至于当有人敲门时你会被吓到，”三年后，伯克林为他的画廊老板弗里茨·古利特(FritzGurlitt)制作了这幅画的第三个版本，该版本更受欢迎，据说这幅画的标题也是由他设计的。具有讽刺意味的是，第四个版本在第二次世界大战期间的一次轰炸袭击中被摧毁。许多神话和宗教中都存在神秘的死者之岛和来世之旅:例如 古埃及的原始土丘、古希腊的伊利西翁、圣经中的伊甸园或亚瑟王传说中的阿瓦隆。',
  },
  {
    name: '干草车',
    auther: '约翰·康斯太勃尔 John Constable',
    time: '1821',
    image: bg3,
    text: '《干草车》是一幅地地道道的英国农村风景图。画面的前景是一条小溪，小溪边上有一间农屋。一条花色斑驳的小狗站在路上向小溪中张望。溪水流到农屋前扩展成了宽阔的浅滩，两匹马拉着一辆装着干草的四轮车正涉水而过。马车上坐着两个男子，看得出都是当地平凡的农夫。马车的前方是被阳光所照射着的树木和茅屋，它们构成了这幅画的中景。溪水的右边是开阔的牧场，大片的草地在阳光照耀下闪烁着金辉，远处的树丛在田野上投下清晰的树影，明亮的蓝天上飘着银白色的云朵，它们构成了这幅画的远景。在这幅画的右下角，还有一只无人的小船，小船附近的草丛中可以看到钓鱼人的半个身子。',
  },
  {
    name: '家庭聚会',
    auther: '弗雷德里克·巴齐耶 Frederic Bazille',
    time: '1867',
    image: bg4,
    text: '《家庭聚会》是法国画家弗雷德里克-巴泽尔1867年的作品。它现在被巴黎奥赛博物馆收藏。这幅画描绘了他亲密的家人，他自己在最左边，后面是他坐着的父母，他们聚集在法国蒙彼利埃附近的梅里克的家庭住宅的露台上。在一个晴朗的日子里，这群人在一棵大树的树荫下，这加强了光线和阴影之间的变化。与克劳德-莫奈（Claude Monet）的《花园中的女人》（Bazille最近从该艺术家那里买了这幅画）相比，巴兹尔的作品中的主体都一动不动地看着观众，给他的作品带来了婚礼照片的僵硬感。尽管如此，这幅画还是在1868年被沙龙接受展出，优先于莫奈更大胆的创作。1905年，国家博物馆从巴兹尔家族手中收购了这幅画。',
  },
  {
    name: '奥菲莉亚',
    auther: '约翰·埃弗里特·米莱斯 John Everett Millais',
    time: '1852',
    image: bg5,
    text: '这是莎士比亚戏剧《哈姆雷特》中溺水的奥菲莉亚。她摘花时滑倒，掉进小溪里。在她的父亲被她的情人哈姆雷特谋杀后，她悲痛欲绝，最终选择了自杀。她手里拿着的花朵具有象征意义：罂粟花意味着死亡，雏菊意味着纯真，三色堇代表徒劳的爱。这幅画在当时被认为是有史以来对自然最准确、最详尽的研究之一。背景是根据萨里霍格米尔河边的生活绘制的。伊丽莎白·西达尔 (Elizabeth Siddal) 在水浴中为奥菲莉亚 (Ophelia) 摆好姿势，水浴由下方的灯保持温暖。',
  },
]
const carouselList = [
  {
    img: c5,
    title: '工业遗产',
    info: ' 探索技术和工业的历史，从工业革命到工业家、经济学家和普通工作生活的故事。',
    api: 'industrial-heritage',
  },
  {
    img: c8,
    title: '手稿',
    info: '探索从莎草纸到纸张的手工书写材料。探索从古代到早期印刷时代的文本、插图及其背后的人物。 ',
    api: 'manuscripts',
  },
  {
    img: c9,
    title: '艺术',
    info: '探索艺术家和艺术运动，发现有关艺术史及其绘画、素描、雕刻和雕塑的故事。',
    api: 'art',
  },

  {
    img: c7,
    title: '第一次世界大战',
    info: '通过官方历史、政治和宣传，以及前线和后方不为人知的个人故事，探索 1914 年至 1918 年期间发生的事件。 ',
    api: 'world-war-i',
  },

  {
    img: c10,
    title: '自然历史',
    info: '通过标本的图画、照片和文字以及研究它们的生物学家和植物学家来探索对动物和植物的研究。',
    api: 'natural-history',
  },
  {
    img: c11,
    title: '运动',
    info: '通过照片、电影、录音和文字记录体育和运动员的历史，了解从日常经历到奥运辉煌巅峰的一切。',
    api: 'sport',
  },
  {
    img: c12,
    title: '考古学',
    info: '探索文物和挖掘物，了解考古学家及其对人类历史和史前史的研究。',
    api: 'archaeology',
  },
  {
    img: c13,
    title: '迁移',
    info: '人类一直在迁徙。探索著名移民的故事，以及普通人往返欧洲以及在欧洲境内的旅程和生活。',
    api: 'migration',
  },
]
const isExpanded = ref(true)

const randomIndex = ref(0)
function toggleExpand() {
  isExpanded.value = !isExpanded.value
}
function onChange(val: any) {
  router.push({
    name: 'moduleInfo',
    query: { api: val.api, info: val.info, title: val.title },
  })
}
function nextChange() {
  randomIndex.value = (randomIndex.value + 1) % bgOptions.length
}
</script>
<style lang="scss" scoped>
.top {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  height: 90vh;
  background-size: cover;
  background-position: center;
  z-index: 1;
  transition: background-image 0.5s ease-in-out;
}
.tips {
  width: 100%;
  text-align: center;
  line-height: 1.2;
  color: #4d4d4d;
  font-size: 25px;
  padding: 25px 0;
  background: white;
  margin-bottom: 20px;

  span {
    font-weight: 700;
    border-bottom: 2px solid #ededed;
    padding: 15px;
  }
}
.intrd {
  .title {
    position: absolute;
    color: white;
    border-radius: 0.25rem;
    background: #0a72cc;
    border-color: #0a72cc;
    padding: 0 0.5rem;
    font-size: 1.25rem;
    font-weight: 500;
    text-align: center;
    bottom: 50%;
    left: 50%;
    transform: translateX(-50%);
  }
  .info {
    position: absolute;
    color: white;
    bottom: 20%;
    left: 50%;
    transform: translateX(-50%);
    text-shadow:
      -1px -1px 0 gray,
      1px -1px 0 gray,
      -1px 1px 0 gray,
      1px 1px 0 gray,
      0 0 4px gray; /* 可调整模糊值增强毛边感 */
  }
}
.bottomContent {
  background: white;
  margin-top: 30vh;
}
.next {
  color: white;
  display: flex;
  font-size: 15px;
  line-height: 15px;
  margin-top: 50px;
  margin-left: 100px;
  cursor: pointer;
  font-weight: 600;
}
.introduction {
  margin-top: 40vh;
  .el-icon {
    padding-right: 100px;
    cursor: pointer;
  }
  .title,
  .word,
  .toggle {
    margin-left: 100px;
    // padding: 10px 30px;
    color: white;
  }
  .toggle-btn {
    margin-left: 100px;
    cursor: pointer;
    font-size: 12px;
    color: rgb(253, 252, 252);
  }
  .word {
    width: 40%;
    display: -webkit-box; /* 使用弹性盒子布局 */
    -webkit-box-orient: vertical; /* 垂直方向排列 */
    overflow: hidden; /* 显示溢出部分 */
    -webkit-line-clamp: 2; /* 指定要显示的行数 */
    text-overflow: ellipsis; /* 文本溢出时显示省略号 */
    opacity: 0.5;
  }
  .toggle {
    margin-right: 100px;
    width: 40%;
  }
  .name {
    color: #ff8100;
    font-size: 25px;
    font-weight: 600;
  }
}

.content {
  position: relative;
  // height: 90vh;
  // overflow-y: auto;
  z-index: 2;
}

.nav {
  position: fixed;
  display: flex;
  top: 0;
  left: 0;
  right: 0;
  justify-content: space-between;
  // height: 55px;
  // width: 100%;
  // background: rgba(255, 255, 255, 0.8);
  .left_nav {
    display: flex;
  }
}
.searchInput {
  position: fixed;
  left: 500px;
  top: 10px;
}
.carousel {
  background: white;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  // margin-top: 5vh;
}
.el-carousel {
  padding: 100px 0px;
  width: 50%;
}

// .el-carousel__item:nth-child(2n) {
//   background-color: #99a9bf;
// }

// .el-carousel__item:nth-child(2n + 1) {
//   background-color: #d3dce6;
// }
:deep(.el-carousel__container) {
  height: calc(305px + 4.5rem) !important;
}

// :deep(.el-carousel__item)::after {
//   background: linear-gradient(
//     to bottom,
//     rgba(0, 0, 0, 0.6) 0%,
//     rgba(0, 0, 0, 0.3) 50%,
//     transparent 100%
//   ) !important;
//   pointer-events: none; /* 防止遮挡交互 */
//   z-index: 100;
// }
// .is-active {
//   width: 373px;
//   height: 404px;
// }
</style>
