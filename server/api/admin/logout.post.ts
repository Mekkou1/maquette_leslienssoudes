export default defineEventHandler((event) => {
  deleteCookie(event, 'lls_admin_session', { path: '/' })
  return { success: true }
})
