import { readDatabase, writeDatabase } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const sessionUserId = getCookie(event, 'lls_admin_session')
  if (!sessionUserId) {
    throw createError({ statusCode: 401, statusMessage: 'Non autorisé' })
  }

  const body = await readBody(event)
  if (!body || !body.id) {
    throw createError({ statusCode: 400, statusMessage: 'ID requis' })
  }

  const db = readDatabase()
  const quote = db.quotes.find(q => q.id === body.id)
  if (!quote) {
    throw createError({ statusCode: 404, statusMessage: 'Demande non trouvée' })
  }

  if (body.status) quote.status = body.status
  if (body.notes !== undefined) quote.notes = body.notes

  writeDatabase(db)
  return { success: true, quote }
})
