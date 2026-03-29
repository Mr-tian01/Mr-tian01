import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'
import DashboardView from '../views/dashboard/DashboardView.vue'
import ListingView from '../views/listing/ListingView.vue'
import TenantView from '../views/tenant/TenantView.vue'
import ReservationView from '../views/order/ReservationView.vue'

const routes = [
  {
    path: '/',
    component: AdminLayout,
    children: [
      { path: '', component: DashboardView },
      { path: 'listings', component: ListingView },
      { path: 'tenants', component: TenantView },
      { path: 'reservations', component: ReservationView }
    ]
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
