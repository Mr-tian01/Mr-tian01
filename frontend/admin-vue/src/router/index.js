import { createRouter, createWebHistory } from 'vue-router';
import DashboardView from '../views/DashboardView.vue';
import PropertiesView from '../views/PropertiesView.vue';
import BookingsView from '../views/BookingsView.vue';

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: DashboardView },
    { path: '/properties', component: PropertiesView },
    { path: '/bookings', component: BookingsView }
  ]
});
