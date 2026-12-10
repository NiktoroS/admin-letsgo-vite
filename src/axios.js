import axios from 'axios'
import appConfig from './appConfig'
import router from './router'

const adminApi = axios.create({
  baseURL: appConfig.adminApiUrl,
  headers: {
    Authorization: "Bearer " + (localStorage.idToken ?? "")
  }
})

adminApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("user")
      if (router.currentRoute.value.path !== '/') {
        router.push('/');
      }
    }
    return Promise.reject(error);
  }
);

export async function adminApiCall(data = {}) {
  try {
    const response = await adminApi.post("", { data: data })
    if (response.error) {
      throw response.error
    }
    if (response.data.error) {
      throw response.data.error
    }
    return response.data.result
  } catch (error) {
    console.error(error)
    localStorage.setItem("user", null);
    window.location.href = "/"
  }
}

export { adminApi }

//window.api = api
