<script setup>
import AuthLayout from './layouts/AuthLayout.vue'
import MainLayout from './layouts/MainLayout.vue'
const user = localStorage.getItem("user")
</script>

<template>
  <MainLayout v-if="user"/>
  <AuthLayout v-else/>
</template>

