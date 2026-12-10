import { createRouter, createWebHistory } from 'vue-router'
import routes from "./routes.js"

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  document.title = to.name ?? 'Пойдём в двоём'
  let topbarTitle = document.getElementById("topbar_title")
  if (topbarTitle) {
    document.getElementById("topbar_title").innerHTML = document.title
  }
})

export default router