<template>
  <el-card>
    <template #header>预约管理</template>
    <el-table :data="rows" border>
      <el-table-column prop="id" label="预约ID" width="120" />
      <el-table-column prop="propertyTitle" label="房源" />
      <el-table-column prop="tenantName" label="租客" width="120" />
      <el-table-column prop="tenantMobile" label="手机号" width="140" />
      <el-table-column prop="visitTime" label="看房时间" width="180" />
      <el-table-column prop="status" label="状态" width="100" />
    </el-table>
  </el-card>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { http } from '../api/http';

const rows = ref([]);

onMounted(async () => {
  const { data } = await http.get('/bookings');
  rows.value = data.items;
});
</script>
