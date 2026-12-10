export default {
  adminApiUrl: import.meta.env.VITE_APP_ADMIN_API_URL ?? 'https://europe-central2-letsgo-tlstmq.cloudfunctions.net/adminApi',
  identityToolkit: import.meta.env.VITE_APP_IDENTITY_TOOLKIT_URL ?? 'https://identitytoolkit.googleapis.com/v1/',
  key: import.meta.env.VITE_APP_KEY ?? ''
}
