<template>
  <div class="page">
    <van-nav-bar title="我的" />
    <van-cell-group inset>
      <van-cell title="我的预约" value="2" />
      <van-cell title="联系客服" value="400-888-0000" />
    </van-cell-group>
    <BottomNav />
  </div>
</template>

<script setup>
import BottomNav from '../../components/BottomNav.vue'
</script>

<style scoped>
.page { padding-bottom: 60px; }
</style>
