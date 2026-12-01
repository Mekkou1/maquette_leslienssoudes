import { readDatabase, writeDatabase, type SiteStats } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const method = getMethod(event)
  const db = readDatabase()

  if (method === 'GET') {
    return { stats: db.stats }
  }

  const sessionUserId = getCookie(event, 'lls_admin_session')
  if (!sessionUserId) {
    throw createError({ statusCode: 401, statusMessage: 'Non autorisé' })
  }

  const body = await readBody(event)
  if (!body) throw createError({ statusCode: 400, statusMessage: 'Données requises' })

  const updatedStats: SiteStats = {
    chantiersLivres: Number(body.chantiersLivres ?? db.stats.chantiersLivres),
    enginsTP: Number(body.enginsTP ?? db.stats.enginsTP),
    vehiculesImmatricules: Number(body.vehiculesImmatricules ?? db.stats.vehiculesImmatricules),
    satisfactionClients: Number(body.satisfactionClients ?? db.stats.satisfactionClients)
  }

  db.stats = updatedStats
  writeDatabase(db)
  return { success: true, stats: updatedStats }
})
