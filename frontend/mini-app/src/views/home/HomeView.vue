<template>
  <div class="page">
    <van-search v-model="keyword" placeholder="输入地标/小区" @search="goList" />
    <van-swipe class="banner" :autoplay="2500">
      <van-swipe-item v-for="n in 3" :key="n"><img :src="`https://picsum.photos/800/300?home=${n}`" /></van-swipe-item>
    </van-swipe>
    <van-grid :column-num="4">
      <van-grid-item icon="home-o" text="整租" />
      <van-grid-item icon="friends-o" text="合租" />
      <van-grid-item icon="location-o" text="近地铁" />
      <van-grid-item icon="passed" text="拎包入住" />
    </van-grid>
    <BottomNav />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '../../components/BottomNav.vue'

const router = useRouter()
const keyword = ref('')
const goList = () => router.push({ path: '/list', query: { keyword: keyword.value } })
</script>

<style scoped>
.page { padding-bottom: 60px; }
.banner img { width: 100%; height: 160px; object-fit: cover; }
</style>
