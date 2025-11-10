import fetch from 'node-fetch'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { query } = req.body
  const key = process.env.BITQUERY_API_KEY
  if (!key) return res.status(400).json({ error: 'BITQUERY_API_KEY not set in environment' })
  try {
    const resp = await fetch('https://graphql.bitquery.io/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-KEY': key },
      body: JSON.stringify({ query })
    })
    const data = await resp.json()
    return res.status(200).json(data)
  } catch (e) {
    return res.status(500).json({ error: String(e) })
  }
}
