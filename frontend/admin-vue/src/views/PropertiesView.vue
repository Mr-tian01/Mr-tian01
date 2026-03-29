<template>
  <el-card>
    <template #header>
      <div style="display: flex; justify-content: space-between; align-items: center">
        <span>房源管理</span>
        <el-button type="primary" @click="addDemoProperty">新增演示房源</el-button>
      </div>
    </template>

    <el-table :data="rows" border>
      <el-table-column prop="id" label="ID" width="110" />
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="district" label="区域" width="120" />
      <el-table-column prop="rent" label="租金" width="120" />
      <el-table-column prop="status" label="状态" width="120" />
    </el-table>
  </el-card>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { http } from '../api/http';

const rows = ref([]);

const loadProperties = async () => {
  const { data } = await http.get('/properties');
  rows.value = data.items;
};

const addDemoProperty = async () => {
  await http.post('/properties', {
    title: '新上架-阳光开间',
    district: '海淀区',
    metro: '16号线-马连洼',
    rent: 4600,
    area: 36,
    tags: ['押一付一', '随时看房']
  });
  ElMessage.success('新增成功');
  loadProperties();
};

onMounted(loadProperties);
</script>
