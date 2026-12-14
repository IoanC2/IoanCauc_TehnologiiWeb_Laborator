import { Router } from 'express'
import { pool } from '../db.js'

const router = Router()

// Doar pentru punctul 4 al fisei: cu true, filtrul se lipeste in textul
// interogarii (varianta vulnerabila). Varianta predata ramane cu false.
const FILTRU_LIPIT = false

// GET /api/jurnal/raport?metoda=GET
// Cele mai cerute adrese, grupate dupa metoda si cale, cel mult zece randuri.
router.get('/raport', async (req, res) => {
  const metoda = req.query.metoda ?? ''

  let sql = `SELECT metoda, cale, COUNT(*) AS cereri, ROUND(AVG(durata_ms), 1) AS medie_ms
             FROM jurnal`
  const valori = []

  if (metoda !== '') {
    if (FILTRU_LIPIT) {
      sql += ` WHERE metoda = '${metoda}'`
    } else {
      sql += ' WHERE metoda = ?'
      valori.push(metoda)
    }
  }

  sql += ' GROUP BY metoda, cale ORDER BY cereri DESC LIMIT 10'

  if (FILTRU_LIPIT) console.log(sql)

  const [randuri] = await pool.query(sql, valori)
  res.json(
    randuri.map((r) => ({ ...r, cereri: Number(r.cereri), medie_ms: Number(r.medie_ms) })),
  )
})

export default router
