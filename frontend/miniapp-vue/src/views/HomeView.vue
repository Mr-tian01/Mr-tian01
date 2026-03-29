<template>
  <div style="padding: 14px">
    <h2>精选房源</h2>
    <div v-for="item in list" :key="item.id" class="card" @click="goDetail(item.id)">
      <img :src="item.cover" class="cover" />
      <div class="title">{{ item.title }}</div>
      <div class="sub">{{ item.district }} · {{ item.metro }}</div>
      <div class="price">¥{{ item.rent }}/月</div>
    </div>

    <button class="ghost" @click="goBookings">我的预约</button>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { http } from '../api/http';

const router = useRouter();
const list = ref([]);

onMounted(async () => {
  const { data } = await http.get('/properties');
  list.value = data.items;
});

const goDetail = (id) => router.push(`/property/${id}`);
const goBookings = () => router.push('/my-bookings');
</script>

<style scoped>
.card {
  background: #fff;
  border: 1px solid #ebedf0;
  border-radius: 12px;
  padding: 10px;
  margin-bottom: 10px;
}
.cover {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
}
.title {
  font-size: 16px;
  margin-top: 8px;
}
.sub {
  color: #666;
  margin-top: 4px;
}
.price {
  color: #ef4444;
  margin-top: 6px;
  font-weight: 700;
}
.ghost {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  background: #fff;
}
</style>
