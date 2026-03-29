<template>
  <el-container style="min-height: 100vh">
    <el-aside width="220px" style="background: #1f2937; color: #fff; padding: 16px">
      <h3>公寓管理后台</h3>
      <el-menu router background-color="#1f2937" text-color="#fff" active-text-color="#ffd04b">
        <el-menu-item index="/">数据看板</el-menu-item>
        <el-menu-item index="/properties">房源管理</el-menu-item>
        <el-menu-item index="/bookings">预约管理</el-menu-item>
      </el-menu>
    </el-aside>
    <el-main style="background: #f5f7fb">
      <router-view />
    </el-main>
  </el-container>
</template>
