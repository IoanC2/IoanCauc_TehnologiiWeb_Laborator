import { pool } from './db.js'

// Scrie in tabela jurnal cate un rand pentru fiecare cerere terminata.
export function jurnal(req, res, next) {
  const inceput = process.hrtime.bigint()
  // Calea se retine acum: req.path se schimba in interiorul unui router.
  const cale = req.originalUrl
  const metoda = req.method

  res.on('finish', async () => {
    const durata = Number(process.hrtime.bigint() - inceput) / 1e6
    try {
      await pool.query(
        'INSERT INTO jurnal (metoda, cale, status, durata_ms) VALUES (?, ?, ?, ?)',
        [metoda, cale.slice(0, 255), res.statusCode, Math.round(durata)],
      )
    } catch (error) {
      // Raspunsul a plecat deja: eroarea nu mai poate ajunge la client.
      console.error('Jurnalul nu a putut fi scris:', error.message)
    }
  })

  next()
}
