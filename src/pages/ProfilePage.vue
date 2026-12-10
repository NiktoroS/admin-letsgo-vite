<script setup>
import { onMounted, ref } from 'vue'
import { adminApi } from '../axios'
import { formatTime } from '../functions'

const actions = {
  "staff.register": "Подана заявка сотрудника", "staff.approve": "Доступ подтверждён",
  "staff.reject": "Заявка отклонена", "staff.configure": "Права сотрудника изменены",
  "staff.block": "Доступ сотрудника заблокирован", "staff.unblock": "Доступ сотрудника восстановлен",
  "users.setBan": "Изменена блокировка аккаунта", "users.expireBan": "Истёк срок блокировки",
  "users.removePhoto": "Удалено фото пользователя", "reviews.decide": "Рассмотрен отзыв",
  "moderation.decide": "Рассмотрена жалоба", "meets.unpublish": "Приглашение снято с публикации",
  "meets.cancel": "Встреча отменена", "support.send": "Отправлен ответ поддержки",
  "support.setStatus": "Изменён статус обращения", "support.removeLinkedMessage": "Удалено сообщение",
  "catalog.updateTariff": "Изменена услуга", "catalog.updateCoinPack": "Изменён пакет коинов",
  "catalog.updatePremiumPrices": "Изменены настройки подписки"
}

const items   = ref([]);
const loading = ref(true);

onMounted(async () => {
  let response = { data: []};
  try {
    response = await adminApi.post("", {
      data: {
        action: "audit.list",
        cursor: null
      }
    });
    items.value = response.data.result.items
    loading.value = false
  } catch (error) {
    console.log("error", error);
  }
})
</script>

<template>
  <section class="admin-workspace admin-profile" data-admin-profile="">
    <div class="card admin-profile__credentials">
      <h2>Учётная запись</h2>
      <p data-admin-identity="">Admin · admin@mail.ru</p>
      <form class="admin-form" data-password-form="">
        <label>Текущий пароль<input type="password" name="current" required="" autocomplete="current-password"></label>
        <label>Новый пароль<input type="password" name="next" required="" minlength="8" maxlength="128" autocomplete="new-password"></label>
        <label>Повторите новый пароль<input type="password" name="repeat" required="" minlength="8" maxlength="128" autocomplete="new-password"></label>
        <p data-password-result="" role="status"></p>
        <button class="ui-btn is-primary" type="submit">Сменить пароль</button>
      </form>
    </div>
    <div class="card admin-profile__history">
      <h2>История действий</h2>
      <p v-if="loading" ata-audit-status="" role="status">Загружаем историю...</p>
      <ol v-else-if="items" class="admin-activity" data-admin-audit="">
        <li v-for="item in items">
          <strong>{{ actions[item.action] ?? item.action }}</strong>
          <small>{{ formatTime(item.at) }} · {{ item.actorName }} · {{ item.target }}</small>
          <p>{{ item.reason }}</p>
          <details>
            <summary>Что изменилось</summary>
            <dl v-for="(value, key) in item.before" :key="key">
              <dt>{{ key }}</dt>
              <dd>{{ value }} → {{ item.after[key] }}</dd>
            </dl>
          </details>
        </li>
      </ol>
      <p v-else data-audit-status="" role="status">Действий пока нет</p>
      <button class="ui-btn" type="button" data-audit-more="">Загрузить ещё</button>
    </div>
  </section> 
</template>