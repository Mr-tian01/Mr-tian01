<template>
  <el-row :gutter="16">
    <el-col :span="6" v-for="card in cards" :key="card.label">
      <el-card>
        <div class="kpi-label">{{ card.label }}</div>
        <div class="kpi-value">{{ card.value }}</div>
      </el-card>
    </el-col>
  </el-row>
  <el-card class="mt16">
    <template #header>今日待处理预约</template>
    <el-table :data="reservations">
      <el-table-column prop="name" label="客户" />
      <el-table-column prop="house" label="房源" />
      <el-table-column prop="time" label="到访时间" />
    </el-table>
  </el-card>
</template>

<script setup>
const cards = [
  { label: '在线房源', value: 128 },
  { label: '空置率', value: '12.8%' },
  { label: '本月签约', value: 36 },
  { label: '待审核预约', value: 9 }
]

const reservations = [
  { name: '李女士', house: '天河CBD品质一居', time: '2026-03-30 10:30' },
  { name: '王先生', house: '浦东张江精装两居', time: '2026-03-30 15:00' }
]
</script>

<style scoped>
.mt16 { margin-top: 16px; }
.kpi-label { color: #8c8c8c; }
.kpi-value { font-size: 28px; font-weight: 700; margin-top: 8px; }
</style>
