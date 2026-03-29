<template>
  <el-card>
    <el-form inline>
      <el-form-item label="城市"><el-input v-model="filters.city" placeholder="如：上海" /></el-form-item>
      <el-form-item label="关键词"><el-input v-model="filters.keyword" placeholder="小区/地标" /></el-form-item>
      <el-form-item>
        <el-button type="primary" @click="load">查询</el-button>
      </el-form-item>
    </el-form>

    <el-table :data="store.houses" v-loading="store.loading">
      <el-table-column prop="title" label="房源标题" min-width="220" />
      <el-table-column prop="city" label="城市" width="100" />
      <el-table-column prop="roomType" label="户型" width="120" />
      <el-table-column prop="rent" label="租金" width="120" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button link type="primary" @click="toggle(row)">{{ row.status === 'ONLINE' ? '下架' : '上架' }}</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useHousingStore } from '../../stores/housing'
import { changeStatus } from '../../api/housing'

const store = useHousingStore()
const filters = reactive({ city: '', keyword: '' })

const load = () => store.loadHouses(filters)

const toggle = async (row) => {
  const next = row.status === 'ONLINE' ? 'OFFLINE' : 'ONLINE'
  await changeStatus(row.id, next)
  ElMessage.success(`已更新为 ${next}`)
  load()
}

onMounted(load)
</script>
