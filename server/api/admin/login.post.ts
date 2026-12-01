import { readDatabase } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body || !body.email || !body.password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email et mot de passe requis.'
    })
  }

  const db = readDatabase()
  const user = db.users.find(u => u.email.toLowerCase() === String(body.email).trim().toLowerCase())

  if (!user || user.passwordHash !== String(body.password).trim()) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Identifiants incorrects.'
    })
  }

  // Stockage d'un cookie de session simple
  setCookie(event, 'lls_admin_session', user.id, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 jours
    path: '/'
  })

  return {
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  }
})
