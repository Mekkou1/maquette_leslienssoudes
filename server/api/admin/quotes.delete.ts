import { readDatabase, writeDatabase } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const sessionUserId = getCookie(event, 'lls_admin_session')
  if (!sessionUserId) {
    throw createError({ statusCode: 401, statusMessage: 'Non autorisé' })
  }

  const query = getQuery(event)
  const id = query.id as string

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID requis' })
  }

  const db = readDatabase()
  const initialLen = db.quotes.length
  db.quotes = db.quotes.filter(q => q.id !== id)

  if (db.quotes.length === initialLen) {
    throw createError({ statusCode: 404, statusMessage: 'Demande non trouvée' })
  }

  writeDatabase(db)
  return { success: true }
})
