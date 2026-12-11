<script setup>
import { adminApiCall } from '../axios'
import { onMounted, ref } from 'vue'
import { useRoute } from "vue-router";
import '../assets/css/tabs/users.css'

const route = useRoute()
const user   = ref({});

onMounted(async () => {
  const response = await adminApiCall({
    action: "users.get",
    uid: route.params.uid
  })
  user.value = response.user
})
</script>

<template>
<section class="content" data-page="users">
  <div class="ud" data-users-page="" data-view="detail" data-user-id="1Ide6SLi0ZMVawDpoTWBemAfDrd2">
    <div class="ud-head">
      <a class="backbtn" href="/users" aria-label="Назад">
        <img src="../assets/img/users/back.svg" width="22" height="22" alt="">
      </a>
      <div class="ud-head-title">Пользователь</div>
    </div>

    <div class="ud-card card ui-region is-ready" data-skel="card"><div data-region-body="">
      <div class="ud-topline">
        <div class="ud-meta" id="udMeta">30.11.2026, 16:45</div>
        <div class="ud-top-right">
          <div class="ud-mini-date" id="udMiniDate" hidden="">30.11.2026, 16:45</div>
          <span class="status is-active" id="udStatusPill">Активен</span>
          <button class="ud-icon-btn ud-edit-btn" id="udBanBtn" type="button" aria-label="Заблокировать пользователя" title="Заблокировать пользователя">
            <img src="../assets/img/users/edit.svg" width="24" height="24" alt="">
          </button>
        </div>
      </div>

      <p class="ud-action-error" id="udActionError" hidden=""></p>

      <div class="ud-section card">
        <div class="ud-section-title">Данные</div>

        <div class="ud-userline">
          <div class="ud-userleft">
            <span class="ud-avatar admin-photo-avatar" id="udAvatar" aria-hidden="true"></span>
            <div class="ud-usertext">
              <div class="ud-name" id="udName">Егор</div>
              <div class="ud-username" id="udUsername">-</div>
              <div class="ud-chip" id="udChip">Личная анкета</div>
            </div>
          </div>

          <a class="ud-chat js-nav-link" id="udChatBtn" href="/?page=support&amp;uid=1Ide6SLi0ZMVawDpoTWBemAfDrd2" aria-label="Открыть чат с техподдержкой" title="Чат с техподдержкой">
            <img src="../assets/img/users/chat.svg" width="24" height="24" alt="">
          </a>
        </div>
        <p id="udBanInfo" hidden=""></p>
        <div class="ud-profile-data" id="udProfileData"><div><strong>Телефон</strong><span>79956995724</span></div><div><strong>Город</strong><span>Новосибирск</span></div><div><strong>Возраст</strong><span>23</span></div><div><strong>Баланс</strong><span>0 коинов</span></div></div>
        <div class="ud-profile-links" id="udProfileLinks"><a class="ui-btn js-nav-link" href="/?page=meetings&amp;organizerUid=1Ide6SLi0ZMVawDpoTWBemAfDrd2">Приглашения и встречи</a><a class="ui-btn js-nav-link" href="/?page=moderation&amp;user=1Ide6SLi0ZMVawDpoTWBemAfDrd2">Жалобы</a><a class="ui-btn js-nav-link" href="/?page=purchases&amp;uid=1Ide6SLi0ZMVawDpoTWBemAfDrd2">Подписка и покупки</a></div>
        <div class="ud-profile-media" id="udProfileMedia"><button type="button" class="admin-photo-preview admin-photo-trigger" aria-haspopup="dialog" aria-label="Открыть фото: фото анкеты"><img alt="" data-photo-state="error" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="https://firebasestorage.googleapis.com/v0/b/letsgo-tlstmq.firebasestorage.app/o/users%2F1Ide6SLi0ZMVawDpoTWBemAfDrd2%2Fuploads%2F1796046371989948.jpg?alt=media&amp;token=dfee2bdd-4bea-4725-9440-df2ef11b0b57"><span class="admin-photo-preview-error">Фото недоступно</span></button><button type="button" class="admin-photo-preview admin-photo-trigger" aria-haspopup="dialog" aria-label="Открыть фото: фото анкеты"><img alt="" data-photo-state="error" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="https://firebasestorage.googleapis.com/v0/b/letsgo-tlstmq.firebasestorage.app/o/users%2F1Ide6SLi0ZMVawDpoTWBemAfDrd2%2Fuploads%2F1796046388996062.jpg?alt=media&amp;token=2c7711f6-c717-401b-8c17-64603904005a"><span class="admin-photo-preview-error">Фото недоступно</span></button><button type="button" class="admin-photo-preview admin-photo-trigger" aria-haspopup="dialog" aria-label="Открыть фото: фото анкеты"><img alt="" data-photo-state="error" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="https://firebasestorage.googleapis.com/v0/b/letsgo-tlstmq.firebasestorage.app/o/users%2F1Ide6SLi0ZMVawDpoTWBemAfDrd2%2Fuploads%2F1796046397883115.jpg?alt=media&amp;token=87e2d88b-c30d-41ae-9b10-7610182fe833"><span class="admin-photo-preview-error">Фото недоступно</span></button></div>
      </div>

      <div class="ud-section card" id="udReviewsSection">
        <button class="ud-collapsible-head" id="udReviewsToggle" type="button" aria-expanded="true" aria-controls="udReviewsBody">
          <span class="ud-section-title">Отзывы</span>
          <img class="ud-chevron" src="../assets/img/users/arrow.svg" width="18" height="18" alt="">
        </button>

        <div class="ud-collapsible-body" id="udReviewsBody">
          <div class="ud-collapsible-inner">
            <div class="ud-rev-summary">
              <div class="ud-rev-left">
                <div class="ud-rate" id="udRate">0.0</div>
                <div class="ud-stars" id="udStars"><span class="ud-stars ud-stars--big" aria-label="Рейтинг 0.0 из 5"><img class="ud-star" src="../assets/img/users/star-empty.svg" alt=""><img class="ud-star" src="../assets/img/users/star-empty.svg" alt=""><img class="ud-star" src="../assets/img/users/star-empty.svg" alt=""><img class="ud-star" src="../assets/img/users/star-empty.svg" alt=""><img class="ud-star" src="../assets/img/users/star-empty.svg" alt=""></span></div>
                <div class="ud-rev-count" id="udRevCount">0 рейтингов · 0 отзывов</div>
              </div>
              <div class="ud-rev-bars" id="udBars"><div class="ud-bar"><div class="ud-bar-num">5</div><div class="ud-bar-track"><div class="ud-bar-fill" style="width:0%"></div></div></div><div class="ud-bar"><div class="ud-bar-num">4</div><div class="ud-bar-track"><div class="ud-bar-fill" style="width:0%"></div></div></div><div class="ud-bar"><div class="ud-bar-num">3</div><div class="ud-bar-track"><div class="ud-bar-fill" style="width:0%"></div></div></div><div class="ud-bar"><div class="ud-bar-num">2</div><div class="ud-bar-track"><div class="ud-bar-fill" style="width:0%"></div></div></div><div class="ud-bar"><div class="ud-bar-num">1</div><div class="ud-bar-track"><div class="ud-bar-fill" style="width:0%"></div></div></div></div>
            </div>

            <div class="ud-rev-list" id="udReviewList"></div>
          </div>
        </div>
      </div>

    </div><div data-region-empty="" class="ui-empty" hidden="">Ничего нет</div><div data-region-error="" class="ui-empty" hidden=""></div><div class="ui-skel ui-skel--card" hidden=""><div></div><div></div><div></div><div></div></div></div>
  </div>

<div class="ui-modal" id="usersModal" hidden="">
  <div class="ui-modal__backdrop" data-users-modal-close=""></div>

  <div class="ui-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="usersModalTitle">
    <div class="ui-modal__card">
      <div class="ui-modal__header">
        <div class="ui-modal__titlebox">
          <div class="ui-modal__title" id="usersModalTitle"></div>
        </div>

        <button class="ui-modal__close" type="button" aria-label="Закрыть" data-users-modal-close="">
          <img src="../assets/img/paid_services/close.svg" width="18" height="18" alt="">
        </button>
      </div>

      <div class="ui-modal__content" id="usersModalBody"></div>
    </div>
  </div>
</div>
</section>
</template>
