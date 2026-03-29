<template>
  <div v-if="house" class="page">
    <van-nav-bar title="房源详情" left-arrow @click-left="$router.back()" />
    <img class="cover" :src="house.coverUrl" />
    <div class="content">
      <h3>{{ house.title }}</h3>
      <p class="price">¥{{ house.rent }}/月</p>
      <p>{{ house.city }} · {{ house.roomType }}</p>
      <van-tag v-for="tag in house.tags" :key="tag" type="primary" plain>{{ tag }}</van-tag>
    </div>
    <div class="action">
      <van-button block type="primary" @click="reserve">预约看房</van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getHouse } from '../../api/housing'

const route = useRoute()
const router = useRouter()
const house = ref(null)

const reserve = () => router.push(`/reserve/${route.params.id}`)

onMounted(async () => {
  const { data } = await getHouse(route.params.id)
  house.value = data
})
</script>

<style scoped>
.cover { width: 100%; height: 200px; object-fit: cover; }
.content { padding: 12px; }
.price { color: #ee0a24; font-size: 24px; font-weight: 700; }
.action { position: fixed; bottom: 0; left: 0; right: 0; padding: 8px; background: #fff; }
.page { padding-bottom: 64px; }
</style>
