<script setup>
import { onMounted, ref } from 'vue'
import { adminApiCall } from '../axios'
import { formatDate } from '../functions'
import '../assets/css/tabs/staff.css'

const statuses = {
  "active": "Доступ разрешен",
  "pending": "На проверке",
  "rejected": "Отклонён",
  "blocked": "Заблокирован"
}

const items       = ref([])
const loading     = ref(true)
const staff       = ref({
  status: null,
  uid: null
})

const showStaff = async (uid) => {
  const response = await adminApiCall({
    action: "staff.get",
    uid: uid
  })
  staff.value = response.staff
  loading.value = false
}

onMounted(async () => {
  const response = await adminApiCall({
    action: "staff.list",
    q: "",
    status: "",
    cursor: null
  })
  items.value = response.items
  console.log("response", response)
  loading.value = false
})
</script>

<template>
  <section class="admin-workspace" data-staff-workspace="">
    <div class="admin-workspace__heading">
      <div>
        <h2>Доступ к панели</h2><p>Заявки, должности и права сотрудников.</p>
      </div>
    </div>
    <form class="admin-workspace__filters card" data-staff-filter="">
      <label>Поиск<input type="search" name="q" maxlength="160" placeholder="ФИО или email" autocomplete="off"></label>
      <label>Статус<select name="status">
        <option value="">Все сотрудники</option>
        <option v-for="(status, key) in statuses" :value="key" :key="key">{{ status }}</option>
      </select></label>
      <button class="ui-btn is-primary" type="submit">Найти</button>
    </form>
    <div class="card admin-workspace__results">
      <p v-if="loading" data-staff-list-status="" role="status" hidden="">Идёт загрузка...</p>
      <div v-else-if="items && items.length" class="ui-table-wrap" aria-busy="false">
        <table class="ui-table" data-staff-table="">
          <thead>
            <tr>
              <th scope="col">Сотрудник</th><th scope="col">Должность</th>
              <th scope="col">Регистрация</th><th scope="col">Статус</th>
              <th scope="col">Карточка</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in items">
              <td>
                <strong>{{ item.name }}</strong>
                <small>{{ item.email }}</small>
              </td>
              <td data-label="Должность">{{ item.position }}</td>
              <td data-label="Регистрация">{{ formatDate(item.createdAt) }}</td>
              <td>
                <span class="admin-status admin-status--active">{{ statuses[item.status] ?? item.status }}</span>
              </td>
              <td>
                <button class="ui-btn" type="button" @click="showStaff(item.uid)">Открыть</button>
              </td>
            </tr>
          </tbody>
        </table>
        <button class="ui-btn admin-workspace__more" type="button" data-staff-more="" hidden="">Загрузить ещё</button>
      </div>
      <p v-else data-staff-list-status="" role="status" hidden="">Сотрудники не найдены</p>
    </div>
    <dialog class="admin-dialog" data-staff-dialog="" aria-labelledby="staffEditorHeading" :open="!!staff.uid">
      <div class="admin-dialog__header"><h2 id="staffEditorHeading">Карточка сотрудника</h2>
        <form method="dialog">
          <button class="ui-btn" aria-label="Закрыть карточку" @click="staff = false">Закрыть</button>
        </form>
      </div>
      <div data-staff-details="" aria-live="polite">
        <div class="admin-staff-identity">
          <span class="admin-staff-avatar admin-photo-avatar" aria-hidden="true">
            {{ staff.hasPhoto && false != staff.hasPhoto ? staff.hasPhoto : "Нет фото" }}
          </span>
          <div>
            <h3>{{ staff.name ?? "" }}</h3>
            <p>{{ staff.email ?? "" }}</p>
            <span class="admin-status admin-status--active">{{ statuses[staff.status] ?? staff.status }}</span>
          </div>
        </div>
      </div>
     </dialog>
  </section>
</template>