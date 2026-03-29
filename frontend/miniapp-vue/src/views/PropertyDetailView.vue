<template>
  <div style="padding: 14px" v-if="item">
    <img :src="item.cover" class="cover" />
    <h2>{{ item.title }}</h2>
    <div>{{ item.district }} · {{ item.metro }}</div>
    <div style="margin-top: 8px">面积：{{ item.area }}㎡</div>
    <div style="color: #ef4444; font-size: 24px; margin-top: 6px">¥{{ item.rent }}/月</div>

    <button class="primary" @click="bookNow">立即预约</button>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { http } from '../api/http';

const route = useRoute();
const router = useRouter();
const item = ref(null);

onMounted(async () => {
  const { data } = await http.get(`/properties/${route.params.id}`);
  item.value = data;
});

const bookNow = async () => {
  await http.post('/bookings', {
    propertyId: item.value.id,
    propertyTitle: item.value.title,
    tenantName: '微信用户',
    tenantMobile: '13999998888',
    visitTime: '2026-04-02 14:00'
  });
  alert('预约成功');
  router.push('/my-bookings');
};
</script>

<style scoped>
.cover {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 10px;
}
.primary {
  margin-top: 18px;
  width: 100%;
  border: none;
  background: #2563eb;
  color: #fff;
  padding: 12px;
  border-radius: 10px;
}
</style>
