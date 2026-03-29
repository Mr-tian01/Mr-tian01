<template>
  <div style="padding: 14px">
    <h2>我的预约</h2>
    <div v-for="b in list" :key="b.id" class="card">
      <div style="font-weight: 600">{{ b.propertyTitle }}</div>
      <div>看房时间：{{ b.visitTime }}</div>
      <div>状态：{{ b.status }}</div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { http } from '../api/http';

const list = ref([]);

onMounted(async () => {
  const { data } = await http.get('/bookings');
  list.value = data.items;
});
</script>

<style scoped>
.card {
  padding: 10px;
  border: 1px solid #ececec;
  border-radius: 10px;
  margin-bottom: 10px;
}
</style>
