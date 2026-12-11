<script setup>
import { ref } from 'vue'
import router from '../router'

const isOpenLogout  = ref("")
const isOpenProfile = ref("")
const logoutModalHidden  = ref(true)
const logout = () => {
  localStorage.removeItem("user")
  window.location.href = "/"
  // if (router.currentRoute.value.path !== '/') {
  //   router.push('/');
  // }
}
</script>

<template>
  <div :class="'profile ' + isOpenProfile" id="profile">
    <div class="profile__meta">
      <div class="profile__name" id="profileName">Admin</div>
      <div class="profile__email" id="profileEmail">admin@mail.ru</div>
    </div>
    <button class="icon-btn" id="profileToggle" type="button" aria-expanded="false" aria-label="Открыть меню профиля" @click="isOpenProfile = isOpenProfile ? '' : 'is-open'">
      <span class="icon-btn__icon icon-btn__icon--dots" aria-hidden="true">
        <img class="topbar-ic" src="../assets/img/topbar/dots.svg" width="24" height="24" alt="">
      </span>
      <span class="icon-btn__icon icon-btn__icon--close" aria-hidden="true">
        <img class="topbar-ic" src="../assets/img/topbar/close.svg" width="24" height="24" alt="">
      </span>
    </button>
    <div class="profile-menu" id="profileMenu" role="menu" aria-hidden="false">
      <RouterLink class="profile-menu__action js-nav-link" role="menuitem" data-nav-page="profile" to="/profile">
        <span class="profile-menu__action-ic" aria-hidden="false">
          <img class="topbar-ic topbar-ic--menu" src="../assets/icons/users.svg" width="20" height="20">
        </span>
        <span>Мой профиль</span>
      </RouterLink>
      <button class="profile-menu__action" id="logoutOpen" type="button" @click="isOpenLogout = 'is-open';logoutModalHidden=false">
        <span class="profile-menu__action-ic" aria-hidden="false">
          <img class="topbar-ic topbar-ic--menu" src="../assets/img/topbar/logout.svg" width="20" height="20">
        </span>
        <span>Выйти</span>
      </button>
    </div>
  </div>
  <div :class="'ui-modal ' + isOpenLogout" :hidden=logoutModalHidden id="logoutModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="logoutModalTitle">
    <div class="ui-modal__backdrop" data-modal-close=""></div>
    <div class="ui-modal__dialog" role="document">
      <div class="ui-modal__card">
        <div class="ui-modal__header">
          <div class="ui-modal__titlebox">
            <div class="ui-modal__title" id="logoutModalTitle">Выйти из аккаунта</div>
          </div>
          <button class="ui-modal__close" type="button" data-modal-close="" aria-label="Закрыть">
            <img class="topbar-ic topbar-ic--modal-close" src="../assets/img/topbar/close.svg" width="20" height="20" alt="">
          </button>
        </div>
        <div class="ui-modal__content">
          <div class="ui-modal__center">
            <img class="ui-modal__hero" id="logoutModalIcon" src="../assets/img/topbar/warning.svg" width="100" height="100" alt="">
          </div>
        </div>
        <div class="ui-modal__actions" id="logoutModalActions">
          <button class="ui-modal__btn" type="button" id="logoutConfirmBtn" @click="logout()">Да, выйти</button>
          <button class="ui-modal__btn is-primary" type="button" data-modal-close="" @click="isOpenLogout = '';logoutModalHidden=true">Нет</button>
        </div>
      </div>
    </div>
  </div>
</template>