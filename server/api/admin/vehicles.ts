import { readDatabase, writeDatabase, type Vehicle } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const method = getMethod(event)
  const db = readDatabase()

  if (method === 'GET') {
    return { vehicles: db.vehicles }
  }

  // Vérification session pour mutations
  const sessionUserId = getCookie(event, 'lls_admin_session')
  if (!sessionUserId) {
    throw createError({ statusCode: 401, statusMessage: 'Non autorisé' })
  }

  if (method === 'POST') {
    const body = await readBody(event)
    if (!body || !body.name || !body.price) {
      throw createError({ statusCode: 400, statusMessage: 'Nom et prix requis' })
    }

    const newVehicle: Vehicle = {
      id: body.id || `veh-${Date.now()}`,
      name: body.name,
      category: body.category || 'SUV / Berline',
      price: body.price,
      type: body.type === 'occasion' ? 'occasion' : 'neufs',
      specs: Array.isArray(body.specs) ? body.specs : (body.specs ? String(body.specs).split(',').map((s: string) => s.trim()) : []),
      badge: body.badge || (body.type === 'occasion' ? 'Occasion Certifiée' : 'Neuf 0 km • En Stock'),
      img: body.img || '/images/toyota-prado.jpg',
      inStock: body.inStock !== false
    }

    // Mise à jour si existant, sinon ajout
    const existingIdx = db.vehicles.findIndex(v => v.id === newVehicle.id)
    if (existingIdx >= 0) {
      db.vehicles[existingIdx] = newVehicle
    } else {
      db.vehicles.push(newVehicle)
    }

    writeDatabase(db)
    return { success: true, vehicle: newVehicle }
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    const id = query.id as string
    if (!id) throw createError({ statusCode: 400, statusMessage: 'ID requis' })

    db.vehicles = db.vehicles.filter(v => v.id !== id)
    writeDatabase(db)
    return { success: true }
  }
})
