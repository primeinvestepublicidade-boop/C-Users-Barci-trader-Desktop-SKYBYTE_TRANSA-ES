import { useEffect, useState } from 'react'

export default function Home() {
  const [valueMin, setValueMin] = useState('100')
  const [valueMax, setValueMax] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('/api/history').then(r=>r.json()).then(data => {
      setHistory(data || [])
    }).catch(()=>{})
  }, [])

  const buildBlockchairLink = () => {
    const gte = (valueMin ? Math.round(Number(valueMin)*1e8) : 0)
    const lte = (valueMax ? Math.round(Number(valueMax)*1e8) : '')
    let parts = [`value(${gte}${lte ? '..'+lte : '..'})`]
    if (dateFrom || dateTo) {
      parts.push(`time(${dateFrom || '1970-01-01'}..${dateTo || new Date().toISOString().slice(0,10)})`)
    }
    const q = encodeURIComponent(parts.join(','))
    const fragment = 'f=transaction_hash,index,time,value,value_usd,recipient,is_spent,spending_transaction_hash,spending_time,spending_value_usd,cdd,block_id'
    return `https://blockchair.com/bitcoin/outputs?q=${q}&s=block_id(desc)#${fragment}`
  }

  async function openBlockchair() {
    window.open(buildBlockchairLink(), '_blank')
  }

  async function saveHistory() {
    const payload = { valueMin, valueMax, dateFrom, dateTo }
    await fetch('/api/history', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify(payload) })
    const res = await fetch('/api/history')
    const data = await res.json()
    setHistory(data)
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 style={{margin:0}}>SKYBYTE <span style={{color:'var(--sky-600)'}}>TRANSAÇÕES</span></h1>
          <div className="small">Consulta de outputs BTC — azul e branco</div>
        </div>
        <div>
          <button className="btn" onClick={openBlockchair}>Abrir no Blockchair</button>
        </div>
      </div>

      <div className="card">
        <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12}}>
          <div>
            <label className="small">Valor mínimo (BTC)</label>
            <input className="input" value={valueMin} onChange={e=>setValueMin(e.target.value)} />
          </div>
          <div>
            <label className="small">Valor máximo (BTC)</label>
            <input className="input" value={valueMax} onChange={e=>setValueMax(e.target.value)} />
          </div>
          <div>
            <label className="small">Data de</label>
            <input className="date" type="date" value={dateFrom} onChange={e=>setDateFrom(e.target.value)} />
          </div>
          <div>
            <label className="small">Data até</label>
            <input className="date" type="date" value={dateTo} onChange={e=>setDateTo(e.target.value)} />
          </div>
        </div>

        <div style={{marginTop:12, display:'flex', gap:8}}>
          <button className="btn" onClick={async ()=>{ setLoading(true); await saveHistory(); setLoading(false); setMessage('Salvo no histórico.')}}>{loading ? 'Salvando...' : 'Salvar e Ver'}</button>
          <button className="btn" style={{background:'#0369a1'}} onClick={openBlockchair}>Abrir Blockchair</button>
        </div>

        <div style={{marginTop:16}}>
          <h3 style={{margin:'8px 0'}}>Histórico de buscas</h3>
          <div className="card" style={{padding:8}}>
            <table className="table">
              <thead><tr><th>timestamp</th><th>valueMin</th><th>valueMax</th><th>dateFrom</th><th>dateTo</th></tr></thead>
              <tbody>
                {history.length === 0 ? <tr><td colSpan={5} className="small">Sem histórico</td></tr> : history.map(h=>(
                  <tr key={h.id}><td>{h.created_at}</td><td>{h.value_min}</td><td>{h.value_max}</td><td>{h.date_from}</td><td>{h.date_to}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <div style={{textAlign:'center', marginTop:20}} className="small">Deploy pronto para Vercel — veja README para instruções.</div>
    </div>
  )
}
