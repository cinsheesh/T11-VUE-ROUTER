import { createRouter, createWebHistory } from 'vue-router'
import BerandaView from '../views/BerandaView.vue'
import DaftarMenuView from '../views/DaftarMenuView.vue'
import DetailMenuView from '../views/DetailMenuView.vue'
import TentangView from '../views/TentangView.vue'
import NotFoundView from '../views/NotFoundView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: BerandaView },
    { path: '/menu', component: DaftarMenuView },
    { path: '/menu/:id', component: DetailMenuView },
    { path: '/tentang', component: TentangView },
    { path: '/:pathMatch(.*)*', component: NotFoundView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})