import { createRouter, createWebHistory } from 'vue-router'
import MenuView from '../views/MenuView.vue'
import NewDishView from '../views/NewDishView.vue'

const routes = [
  { path: '/', component: MenuView },
  { path: '/new', component: NewDishView }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
