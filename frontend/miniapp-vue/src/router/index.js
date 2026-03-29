import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import PropertyDetailView from '../views/PropertyDetailView.vue';
import MyBookingsView from '../views/MyBookingsView.vue';

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/property/:id', component: PropertyDetailView },
    { path: '/my-bookings', component: MyBookingsView }
  ]
});
