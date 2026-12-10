<script setup>
import { adminApiCall } from '../axios.js'
import { computed, ref } from 'vue'
import appConfig from '../appConfig.js'
import axios from 'axios'
import '../assets/css/auth/styles.css'

const authDataEntered = computed(
  () => authData.value.email && authData.value.password
)

const authData  = ref({
  clientType: "CLIENT_TYPE_WEB",
  email:      "",
  password:   "",
  returnSecureToken: true
})

const error         = ref(null)
const loading       = ref(false)
const showPassword  = ref(false)

const submitPost = async () => {
  let response  = null
  loading.value = true
  error.value   = null
  try {
    response = await axios.post(appConfig.identityToolkit + 'accounts:signInWithPassword?key=' + appConfig.key,
      authData.value
    )
    if (!response.data.idToken) {
      throw new Error("Не удалось получить токен");
    }
    localStorage.idToken = response.data.idToken
    response = await axios.post(appConfig.identityToolkit + 'accounts:lookup?key=' + appConfig.key, {
      idToken: localStorage.idToken
    })
    if (!response.data.kind || !response.data.users) { 
      throw new Error("Не удалось получить данные пользователя");
    }
    const user = response.data.users[0]
    await adminApiCall({action: "staff.status"})
    await axios.post(appConfig.identityToolkit + 'accounts:lookup?key=' + appConfig.key, {
      idToken: localStorage.idToken
    })
    response = await adminApiCall({action: "whoami"})
    if (!response.role && response.role != "super_admin") {
      throw new Error("Ваша роль не super_admin");
    }
    localStorage.setItem("user", JSON.stringify(user))
    window.location.href = "/profile"
  } catch (err) {
    error.value = err.response?.data?.message || err.message
    console.error('Error:', error.value)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <aside class="auth-left-panel" id="authLeftPanel" aria-hidden="true">
    <img class="auth-left-panel-image" src="../assets/img/auth/logo.svg" alt="">
  </aside>
  <main class="auth-right-panel" id="authRightPanel">
    <button class="flow-nav-back is-hidden" id="flowNavBack" type="button" aria-label="Назад">
      <img src="../assets/img/auth/arrow-left.svg" width="26" height="26" alt="" aria-hidden="true">
    </button>
    <button class="flow-nav-close is-hidden" id="flowNavClose" type="button" aria-label="Закрыть">
      <img src="../assets/img/auth/exit.svg" width="18" height="18" alt="" aria-hidden="true">
    </button>

    <div class="auth-right-main" id="authRightMain">

      <section v-if="!error" class="login-block auth-form-view" id="loginView" aria-label="Форма входа">
        <h1 class="login-title">Войти</h1>

        <form class="login-form" id="loginForm" method="post" @submit.prevent="submitPost">
          <div class="form-field">
            <label class="form-label" for="emailInput">Email</label>
            <div class="input-with-icon input-wrap">
              <span class="input-left-icon" aria-hidden="true">
                <img src="../assets/img/auth/mail.svg" alt="" width="20" height="20">
              </span>
              <input class="text-input" id="emailInput" name="email" type="email" placeholder="Введите" autocomplete="email" v-model="authData.email"/>
            </div>
          </div>

          <div class="form-field">
            <label class="form-label" for="passwordInput">Пароль</label>
            <div class="input-with-icon input-wrap">
              <span class="input-left-icon" aria-hidden="true">
                <img src="../assets/img/auth/password.svg" alt="" width="20" height="20">
              </span>
              <input class="text-input text-input-password" id="passwordInput" name="password" :type="showPassword ? 'text' : 'password'" placeholder="Введите" autocomplete="current-password" v-model="authData.password"/>
              <button class="password-visibility-toggle" id="passwordVisibilityToggle" type="button" aria-label="Показать пароль" aria-pressed="false" @click="showPassword = !showPassword">
                <img src="../assets/img/auth/eye-close.svg" alt="" width="20" height="20" class="eye-icon-hide" :style="showPassword ? 'display: none;' : 'display: inline-block;'"/>
                <img src="../assets/img/auth/eye-open.svg"  alt="" width="20" height="20" class="eye-icon-show" :style="showPassword ? 'display: inline-block;' : 'display: none;'"/>
              </button>
            </div>
            <div class="forgot-password-row">
              <button class="forgot-password-link" id="forgotpsw" type="button">Забыли пароль?</button>
            </div>
          </div>
          <button
            type="subbmit"
            :aria-disabled="!authDataEntered"
            :class="'login-submit-button primary-action-button' + (authDataEntered ? ' is-active' : '')"
            :disabled="!authDataEntered"
          >
            {{ loading ? "Отправка..." : "Войти" }}
          </button>
        </form>

        <p class="create-account-row">
          Нет аккаунта?
          <button class="create-account-link" id="goRegisterBtn" type="button">Создать аккаунт</button>
        </p>
      </section>

      <section class="login-block auth-form-view is-hidden" id="registerView" aria-label="Регистрация">
        <h1 class="login-title">Регистрация</h1>

        <form class="login-form" id="registerForm" method="post" action="">
          <div class="alert-error is-hidden" id="registerError" role="alert" aria-live="polite">
            <img class="alert-error__img" src="../assets/img/auth/attention.svg" width="18" height="18" alt="" aria-hidden="true">
            <span class="alert-error__text"></span>
          </div>
          <div class="form-field">
            <label class="form-label" for="registerEmailInput">Email</label>
            <div class="input-with-icon input-wrap">
              <span class="input-left-icon" aria-hidden="true">
                <img src="../assets/img/auth/mail.svg" alt="" width="20" height="20">
              </span>
              <input class="text-input" id="registerEmailInput" name="email" type="email" placeholder="Введите" autocomplete="email" v-model="authData.email">
            </div>
          </div>

          <div class="form-field">
            <label class="form-label" for="registerPasswordInput">Пароль</label>
            <div class="input-with-icon input-wrap">
              <span class="input-left-icon" aria-hidden="true">
                <img src="../assets/img/auth/password.svg" alt="" width="20" height="20">
              </span>
              <input class="text-input text-input-password" id="registerPasswordInput" name="password" type="password" placeholder="Введите" autocomplete="new-password" v-model="authData.password">
              <button class="password-visibility-toggle" id="registerPasswordToggle" type="button" aria-label="Показать пароль" aria-pressed="false">
                <img src="../assets/img/auth/eye-close.svg" alt="" width="20" height="20" class="eye-icon-hide" style="display: inline-block;">
                <img src="../assets/img/auth/eye-open.svg" alt="" width="20" height="20" class="eye-icon-show" style="display: none;">
              </button>
            </div>
          </div>

          <div class="form-field">
            <label class="form-label" for="registerPasswordRepeatInput">Повторите пароль</label>
            <div class="input-with-icon input-wrap">
              <span class="input-left-icon" aria-hidden="true">
                <img src="../assets/img/auth/password.svg" alt="" width="20" height="20">
              </span>
              <input class="text-input text-input-password" id="registerPasswordRepeatInput" name="password_repeat" type="password" placeholder="Введите" autocomplete="new-password" v-model="authData.password_repeat">
              <button class="password-visibility-toggle" id="registerPasswordRepeatToggle" type="button" aria-label="Показать пароль" aria-pressed="false">
                <img src="../assets/img/auth/eye-close.svg" alt="" width="20" height="20" class="eye-icon-hide" style="display: inline-block;">
                <img src="../assets/img/auth/eye-open.svg"  alt="" width="20" height="20" class="eye-icon-show" style="display: none;">
              </button>
            </div>
            <div class="forgot-password-row">
              <button class="forgot-password-link" id="registerForgotPsw" type="button">Забыли пароль?</button>
            </div>
          </div>

          <button class="primary-action-button" id="registerSubmitButton" type="submit" disabled="" aria-disabled="true">Зарегистрироваться</button>
        </form>

        <p class="create-account-row">
          Есть аккаунт?
          <button class="create-account-link" id="goLoginFromRegisterBtn" type="button">Войти</button>
        </p>
      </section>

      <section class="flow-page auth-form-view is-hidden" id="profileFillView" aria-label="Заполните данные">
        <div class="flow-center">
          <h1 class="flow-title">Заявка на доступ</h1>
          <p class="flow-subtitle">Данные увидит супер-администратор</p>
          <form class="flow-form" id="profileFillForm" method="post" action="">
            <div class="alert-error is-hidden" id="profileFillError" role="alert" aria-live="polite">
              <img class="alert-error__img" src="../assets/img/auth/attention.svg" width="18" height="18" alt="" aria-hidden="true">
              <span class="alert-error__text"></span>
            </div>
            <div class="form-field form-field--profile">
              <label class="form-label" for="displayNameInput">ФИО</label>
              <div class="input-with-icon input-wrap input-no-icon">
                <input class="text-input" id="displayNameInput" name="display_name" type="text" placeholder="Имя и фамилия" autocomplete="name" maxlength="160" required="">
              </div>
            </div>
            <div class="form-field form-field--profile">
              <label class="form-label" for="staffPhoto">Фотография</label>
              <input class="staff-photo-input" id="staffPhoto" type="file" required="" accept="image/jpeg,image/png,image/webp" aria-describedby="staffPhotoHint">
              <small id="staffPhotoHint">JPEG, PNG или WebP до 2 МБ</small>
            </div>
            <button class="flow-button" id="profileFillSubmitButton" type="submit" disabled="" aria-disabled="true">Отправить заявку</button>
          </form>
        </div>
      </section>

      <section class="flow-page is-hidden" id="resetView" aria-label="Восстановление пароля">
        <div class="flow-center">
          <h1 class="flow-title">Забыли пароль?</h1>
          <p class="flow-subtitle">Введите адрес электронной почты, чтобы<br>восстановить пароль</p>

          <form class="flow-form" id="resetForm" method="post" action="">
            <div class="alert-error is-hidden" id="resetError" role="alert" aria-live="polite">
              <img class="alert-error__img" src="../assets/img/auth/attention.svg" width="18" height="18" alt="" aria-hidden="true">
              <span class="alert-error__text"></span>
            </div>
            <div class="form-field">
              <label class="form-label" for="resetEmailInput">Email</label>
              <div class="input-with-icon input-wrap">
                <span class="input-left-icon" aria-hidden="true">
                  <img src="../assets/img/auth/mail.svg" alt="" width="20" height="20">
                </span>
                <input class="text-input" id="resetEmailInput" name="email" type="email" placeholder="Введите" autocomplete="email">
              </div>
            </div>
            <button class="flow-button" id="resetSubmitButton" type="submit" disabled="" aria-disabled="true">Далее</button>
          </form>
        </div>
      </section>

      <section class="status-page is-hidden" id="pendingView" aria-label="Данные на проверке">
        <div class="status-stack status-stack--pending">
          <h1 class="status-title">Данные на проверке</h1>
          <p class="status-subtitle status-subtitle--pending">Ожидайте решение администраторов</p>
          <div class="status-illustration" aria-hidden="true">
            <img src="../assets/img/auth/expectation.svg" alt="" width="100" height="97">
          </div>
          <button class="flow-button flow-button--confirmed" id="pendingRefreshBtn" type="button">Проверить статус</button>
        </div>
      </section>

      <section class="status-page is-hidden" id="confirmedView" aria-label="Профиль подтверждён">
        <div class="status-stack status-stack--confirmed">
          <h1 class="status-title">Ваш профиль подтвержден</h1>
          <div class="status-illustration" aria-hidden="true">
            <img src="../assets/img/auth/expectation.svg" alt="" width="100" height="97">
          </div>
          <button class="flow-button flow-button--confirmed" id="confirmedNextBtn" type="button">Далее</button>
        </div>
      </section>

      <section class="status-page is-hidden" id="notConfirmedView" aria-label="Профиль не подтверждён">
        <div class="status-stack status-stack--not-confirmed">
          <h1 class="status-title" id="staffDeniedTitle">Доступ к панели закрыт</h1>
          <p class="status-subtitle" id="staffDeniedReason" hidden=""></p>
          <div class="status-pill" role="alert">
            <img class="status-pill__icon" src="../assets/img/auth/attention.svg" alt="" width="18" height="18" aria-hidden="true">
            <span class="status-pill__text">Попробуйте зарегистрироваться ещё раз!</span>
          </div>
          <div class="status-illustration" aria-hidden="true">
            <img src="../assets/img/auth/expectation.svg" alt="" width="100" height="97">
          </div>
          <button class="flow-button flow-button--confirmed" id="notConfirmedNextBtn" type="button">К входу</button>
        </div>
      </section>

      <section v-if="error" class="status-page" aria-label="Ошибка">
        <div class="status-stack status-stack--not-confirmed">
          <h1 class="status-title" id="staffDeniedTitle">Ошибка</h1>
          <p class="status-subtitle" id="staffDeniedReason">{{ error }}</p>
          <button class="flow-button flow-button--confirmed" id="confirmedNextBtn" type="button" @click="error = false">Далее</button>
        </div>
      </section>

      <footer class="auth-footer" id="authFooter">
        <p class="auth-footer-text">
          Продолжая, Вы соглашаетесь с Условиями использования и Политикой конфиденциальности.
        </p>
      </footer>
    </div>
  </main>
</template>