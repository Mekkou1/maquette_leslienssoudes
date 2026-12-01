import { readDatabase } from '../../utils/db'

export default defineEventHandler((event) => {
  const sessionUserId = getCookie(event, 'lls_admin_session')
  if (!sessionUserId) {
    throw createError({ statusCode: 401, statusMessage: 'Non autorisé' })
  }

  const db = readDatabase()
  return {
    quotes: db.quotes,
    total: db.quotes.length,
    newCount: db.quotes.filter(q => q.status === 'NOUVEAU').length
  }
})
