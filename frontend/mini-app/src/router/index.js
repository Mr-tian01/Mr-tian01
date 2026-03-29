import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/home/HomeView.vue'
import ListingView from '../views/listing/ListingView.vue'
import DetailView from '../views/listing/DetailView.vue'
import MineView from '../views/mine/MineView.vue'
import ReservationView from '../views/reservation/ReservationView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/list', component: ListingView },
    { path: '/detail/:id', component: DetailView },
    { path: '/mine', component: MineView },
    { path: '/reserve/:id', component: ReservationView }
  ]
})
