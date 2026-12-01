import { readDatabase, writeDatabase, type QuoteLead } from '../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body || !body.name || !body.phone) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Le nom et le numéro de téléphone sont requis.'
    })
  }

  const db = readDatabase()

  const newQuote: QuoteLead = {
    id: `quote-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    name: String(body.name).trim(),
    phone: String(body.phone).trim(),
    email: body.email ? String(body.email).trim() : undefined,
    sector: body.sector ? String(body.sector).trim() : 'Partenariat Général',
    message: body.message ? String(body.message).trim() : (body.details ? String(body.details).trim() : ''),
    status: 'NOUVEAU',
    notes: ''
  }

  db.quotes.unshift(newQuote)
  writeDatabase(db)

  return {
    success: true,
    message: 'Votre demande a bien été enregistrée par LES LIENS SOUDÉS.',
    quoteId: newQuote.id
  }
})
