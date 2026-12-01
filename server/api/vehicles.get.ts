import { readDatabase } from '../utils/db'

export default defineEventHandler(() => {
  const db = readDatabase()
  return { vehicles: db.vehicles }
})
