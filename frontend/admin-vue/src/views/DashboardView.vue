<template>
  <el-row :gutter="16">
    <el-col :span="6" v-for="card in cards" :key="card.title">
      <el-card>
        <div style="font-size: 14px; color: #666">{{ card.title }}</div>
        <div style="font-size: 30px; margin-top: 8px">{{ card.value }}</div>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup>
const cards = [
  { title: '总房源', value: 128 },
  { title: '可租房源', value: 73 },
  { title: '今日预约', value: 19 },
  { title: '本周线索', value: 56 }
];
</script>
