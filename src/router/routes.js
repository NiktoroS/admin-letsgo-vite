import HomePage from "../pages/HomePage.vue"

const routes = [
  {
    component: HomePage,
    name: "Главная страница",
    path: "/"
  },
  {
    component: () => import("../pages/ProfilePage.vue"),
    meta: { 
      icon: "material-symbols:user"
    },
    name: "Мой профиль",
    path: "/profile"
  },
  {
    component: () => import("../pages/UserPage.vue"),
    meta: { 
      icon: "material-symbols:user"
    },
    name: "Пользователь",
    path: "/user/:uid"
  },
  {
    children: [
      {
        component: () => import("../pages/UsersPage.vue"),
        meta: { 
          icon: "material-symbols:groups"
        },
        name: "Пользователи",
        path: "/users"
      },
      {
        component: () => import("../pages/ErrorNotFoundPage.vue"),
        meta: { 
          icon: "material-symbols:dataset"
        },
        name: "Приглашения и встречи",
        path: "/meetings"
      },
      {
        component: () => import("../pages/ErrorNotFoundPage.vue"),
        meta: { 
          icon: "material-symbols:support-agent"
        },
        name: "Жалобы и модерация",
        path: "/moderation"
      },
      {
        component: () => import("../pages/ErrorNotFoundPage.vue"),
        meta: { 
          icon: "material-symbols:reviews"
        },
        name: "Отзывы",
        path: "/reviews"
      }
    ],
    name: "Пользователи и контент",
    path: "/content"
  },
  {
    children: [
      {
        component: () => import("../pages/ErrorNotFoundPage.vue"),
        meta: { 
          icon: "material-symbols:paid"
        },
        name: "Платные тарифы",
        path: "/paid_services"
      },
      {
        component: () => import("../pages/ErrorNotFoundPage.vue"),
        meta: { 
          icon: "material-symbols:receipt"
        },
        name: "Покупки и подписка",
        path: "/purchases"
      }
    ],
    name: "Коммерция",
    path: "/commerce"
  },
  {
    children: [
      {
        component: () => import("../pages/ErrorNotFoundPage.vue"),
        meta: { 
          icon: "material-symbols:support-agent"
        },
        name: "Техподдержка",
        path: "/support"
      },
      {
        component: () => import("../pages/ErrorNotFoundPage.vue"),
        meta: { 
          icon: "material-symbols:chat"
        },
        name: "Чаты",
        path: "/chats"
      }
    ],
    name: "Поддержка",
    path: "/support"
  },
  {
    children: [
      {
        component: () => import("../pages/StaffPage.vue"),
        meta: { 
          icon: "material-symbols:group"
        },
        name: "Сотрудники",
        path: "/staff"
      },
    ],
    name: "Управление",
    path: "/control"
  }
]

export default routes