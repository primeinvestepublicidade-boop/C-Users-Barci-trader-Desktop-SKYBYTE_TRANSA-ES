# SKYBYTE TRANSAÇÕES

Projeto Next.js (fullstack) para buscar outputs Bitcoin e salvar histórico localmente (SQLite).
Temas: azul e branco. Designed for easy deploy on Vercel.

## O que inclui
- Frontend em `pages/index.js`
- APIs em `pages/api/*`
  - `GET /api/history` - retorna histórico de buscas
  - `POST /api/history` - salva uma busca (body: {valueMinBTC, valueMaxBTC, dateFrom, dateTo})
  - `POST /api/search` - (placeholder) proxy para Bitquery if BITQUERY_API_KEY env var is set
- SQLite database file: `data/history.db` (created at first run)

## Deploy rápido na Vercel (resumido)
1. Crie um repositório no GitHub e envie os arquivos deste projeto.
2. No Vercel, clique em "New Project" → Import Git Repository → selecione seu repo.
3. Em Environment Variables (Settings) adicione (opcional):
   - `BITQUERY_API_KEY` = sua chave da Bitquery (se quiser executar consultas server-side)
4. Deploy — Vercel irá construir automaticamente.
5. A URL ficará disponível após o deploy (ex: https://skybyte-transacoes.vercel.app)

**Observação:** SQLite em ambientes serverless é adequado para demonstração; para produção, use um banco gerenciado (Postgres, MySQL).

