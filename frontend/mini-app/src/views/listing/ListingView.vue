<template>
  <div class="page">
    <van-nav-bar title="找房" />
    <van-search v-model="filters.keyword" placeholder="关键词" @search="load" />
    <van-cell-group inset>
      <van-cell v-for="item in store.houses" :key="item.id" :title="item.title" :label="item.city + ' · ' + item.roomType" :value="`¥${item.rent}/月`" is-link @click="goDetail(item.id)" />
    </van-cell-group>
    <BottomNav />
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useHousingStore } from '../../stores/housing'
import BottomNav from '../../components/BottomNav.vue'

const store = useHousingStore()
const router = useRouter()
const route = useRoute()
const filters = reactive({ keyword: route.query.keyword || '' })

const load = () => store.load(filters)
const goDetail = (id) => router.push(`/detail/${id}`)

onMounted(load)
</script>

<style scoped>
.page { padding-bottom: 60px; }
</style>
