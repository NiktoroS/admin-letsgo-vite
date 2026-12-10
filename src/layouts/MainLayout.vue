<script setup>
import { Icon } from '@iconify/vue'
import { useRouter } from 'vue-router'
import ProfileComponent from '../components/ProfileComponent.vue'
import "../assets/css/style.css"
const router = useRouter()
const routes = router.getRoutes()
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar__brand">
      <div class="brand__logo">
        <img src="../assets/icons/logo.svg"/>
      </div>
      <div class="brand__name">ПойдёмВдвоём</div>
    </div>
    <nav class="sidebar__nav" id="sidebarNav" aria-label="Разделы админки">
      <div class="nav__section" v-for="group in routes">
        <template v-if="group.children && group.children.length">
          <div class="nav__title">{{ group.name }}</div>
          <RouterLink v-for="route in group.children" class="nav__item js-nav-link" data-nav-page="users" :to="route.path">
            <Icon :icon="route.meta?.icon ?? ''" width="24" height="24"/>
            <span class="nav__label">{{ route.name ?? "" }}</span>
          </RouterLink>
        </template>
      </div>
    </nav>
  </aside>
  <main class="main">
    <header class="topbar">
      <h1 class="topbar__title" id="topbar_title"></h1>
      <ProfileComponent/>
    </header>
    <section class="content">
      <RouterView/>
    </section>
  </main>
</template>