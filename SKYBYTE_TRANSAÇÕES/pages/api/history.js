import fs from 'fs'
import path from 'path'
import sqlite3 from 'sqlite3'

const dbPath = path.join(process.cwd(), 'data', 'history.db')

function ensureDb() {
  if (!fs.existsSync(dbPath)) {
    const dir = path.dirname(dbPath)
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    const db = new sqlite3.Database(dbPath)
    db.serialize(() => {
      db.run(`CREATE TABLE IF NOT EXISTS history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        value_min TEXT,
        value_max TEXT,
        date_from TEXT,
        date_to TEXT,
        created_at TEXT
      )`)
    })
    db.close()
  }
}

export default function handler(req, res) {
  ensureDb()
  const db = new sqlite3.Database(dbPath)
  if (req.method === 'GET') {
    db.all('SELECT * FROM history ORDER BY id DESC LIMIT 200', (err, rows) => {
      db.close()
      if (err) return res.status(500).json({error: String(err)})
      return res.json(rows)
    })
  } else if (req.method === 'POST') {
    const { valueMin, valueMax, dateFrom, dateTo } = req.body
    const created_at = new Date().toISOString()
    db.run('INSERT INTO history (value_min, value_max, date_from, date_to, created_at) VALUES (?,?,?,?,?)',
      [valueMin||'', valueMax||'', dateFrom||'', dateTo||'', created_at], function(err) {
        if (err) {
          db.close()
          return res.status(500).json({ error: String(err) })
        }
        const id = this.lastID
        db.get('SELECT * FROM history WHERE id = ?', [id], (err,row) => {
          db.close()
          if (err) return res.status(500).json({ error: String(err) })
          return res.status(201).json(row)
        })
      })
  } else {
    db.close()
    res.status(405).end()
  }
}
