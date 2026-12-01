import { readDatabase } from '../../utils/db'

export default defineEventHandler((event) => {
  const sessionUserId = getCookie(event, 'lls_admin_session')

  if (!sessionUserId) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Non authentifié.'
    })
  }

  const db = readDatabase()
  const user = db.users.find(u => u.id === sessionUserId)

  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Session invalide.'
    })
  }

  return {
    authenticated: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  }
})
