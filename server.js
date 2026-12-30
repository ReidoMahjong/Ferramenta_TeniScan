require('dotenv').config();
const path = require('path');
const express = require('express');
const { conectar, getTenis } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const FILTROS = ['uso', 'tipo_pe', 'pisada'];

app.use(express.static(path.join(__dirname, 'public')));

// Opções dos filtros, lidas do próprio banco
app.get('/api/filtros', async (req, res) => {
  const opcoes = {};
  for (const campo of FILTROS) {
    opcoes[campo] = await getTenis().distinct(campo);
  }
  res.json(opcoes);
});

// Busca: /api/tenis?uso=...&tipo_pe=...&pisada=...
app.get('/api/tenis', async (req, res) => {
  const consulta = {};
  for (const campo of FILTROS) {
    const valor = req.query[campo];
    // só aceita texto, para evitar consultas maliciosas
    if (typeof valor === 'string' && valor) consulta[campo] = valor;
  }

  const tenis = await getTenis()
    .find(consulta, { projection: { _id: 0 } })
    .toArray();
  res.json(tenis);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erro: 'Erro ao consultar o banco' });
});

conectar()
  .then(() => app.listen(PORT, () => console.log(`http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('Falha ao iniciar:', err.message);
    process.exit(1);
  });
