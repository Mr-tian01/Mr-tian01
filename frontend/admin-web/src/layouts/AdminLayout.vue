<template>
  <el-container class="layout">
    <el-aside width="220px" class="aside">
      <div class="logo">寓管家 · Admin</div>
      <el-menu router :default-active="activeMenu">
        <el-menu-item index="/">运营看板</el-menu-item>
        <el-menu-item index="/listings">房源管理</el-menu-item>
        <el-menu-item index="/tenants">租客管理</el-menu-item>
        <el-menu-item index="/reservations">预约管理</el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="header">欢迎回来，运营负责人</el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<style scoped>
.layout { min-height: 100vh; }
.aside { background: #fff; border-right: 1px solid #eaeaea; }
.logo { height: 60px; display: flex; align-items: center; padding: 0 16px; font-weight: bold; color: #1677ff; }
.header { background: #fff; margin: 12px; border-radius: 12px; display: flex; align-items: center; padding: 0 16px; }
</style>
