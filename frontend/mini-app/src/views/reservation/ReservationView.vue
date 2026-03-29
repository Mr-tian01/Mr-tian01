<template>
  <div class="page">
    <van-nav-bar title="预约看房" left-arrow @click-left="$router.back()" />
    <van-form @submit="submit">
      <van-field v-model="form.customerName" label="姓名" placeholder="请输入姓名" required />
      <van-field v-model="form.mobile" label="手机" placeholder="请输入手机号" required />
      <van-field v-model="form.visitDate" label="看房日期" placeholder="如 2026-03-30 14:00" required />
      <div style="margin: 16px">
        <van-button block type="primary" native-type="submit">提交预约</van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showSuccessToast } from 'vant'
import { createReservation } from '../../api/housing'

const route = useRoute()
const router = useRouter()
const form = reactive({ houseId: Number(route.params.id), customerName: '', mobile: '', visitDate: '' })

const submit = async () => {
  await createReservation(form)
  showSuccessToast('预约成功')
  router.push('/mine')
}
</script>
