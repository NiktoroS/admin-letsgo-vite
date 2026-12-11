<script setup>
import { adminApiCall } from '../axios'
import { onMounted, ref } from 'vue'
import { formatDate } from '../functions'
import '../assets/css/tabs/users.css'

const accountStatuses = {
  "active": "Активен",
  "deleted": "Удалён"
}

const items   = ref([]);
const loading = ref(true);

onMounted(async () => {
  const response = await adminApiCall({
    action: "users.list",
    limit: 25
  })
  items.value = response.items
  loading.value = false
})
</script>

<template>
  <div class="users" data-users-page="" data-view="list">
    <div class="users-card card">
      <div class="users-top">
        <div class="users-search">
          <img class="users-search-ic" src="../assets/img/users/search.svg" width="16" height="16" alt="">
          <input class="users-search-input" id="usersSearch" type="text" placeholder="Поиск" aria-label="Поиск пользователей" autocomplete="off">
        </div>

        <label class="users-filter">
          <span>Статус</span>
          <select id="usersStatus">
            <option value="all">Все</option>
            <option value="active">Активен</option>
            <option value="blocked">Заблокирован</option>
          </select>
        </label>
      </div>

      <div class="ui-table-wrap ui-region is-ready" id="usersTableWrap" data-skel="table"><div data-region-body="">
        <table class="ui-table" aria-label="Пользователи">
          <thead>
            <tr>
              <th class="ui-col-n" scope="col">№</th>
              <th class="users-col-name" scope="col">Имя</th>
              <th class="ui-col-reg" scope="col">Регистрация</th>
              <th class="users-col-contact" scope="col">Контакт</th>
              <th class="ui-col-status" scope="col">Статус</th>
              <th class="ui-col-actions" scope="col"></th>
            </tr>
          </thead>
          <tbody id="usersTbody">
            <tr v-for="(item, key) in items" class="users-row">
              <td class="ui-col-n">{{ key + 1 }}</td>
              <td class="users-col-name">
                <div class="users-profile-identity">
                  <span class="users-row-avatar admin-photo-avatar" aria-hidden="true"></span>
                  <RouterLink class="users-profile-link" :to="'/user/' + item.uid">
                    <span class="users-row-name">{{ item.name }}</span>
                    <small class="user-row-type">Личная анкета</small>
                  </RouterLink>
                </div>
              </td>
              <td class="ui-col-reg">{{ formatDate(item.createdAt) }}</td>
              <td class="users-col-contact">{{ item.phone }}</td>
              <td class="ui-col-status">
                <span class="status ">{{ accountStatuses[item.accountStatus] ?? item.accountStatus }}</span>
              </td>
              <td class="ui-col-actions"></td>
            </tr>
          </tbody>
        </table>
      </div><div class="ui-empty" id="usersEmpty" hidden="" data-region-empty="">Пользователей нет</div><div data-region-error="" class="ui-empty" hidden=""></div><div class="ui-skel ui-skel--table" hidden=""><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>
      <div id="usersPager">
        <p id="usersTruncated" role="status" hidden=""></p>
        <button class="ui-btn is-primary" type="button" id="usersMoreBtn">Показать ещё</button>
      </div>
    </div>
  </div>
</template>
