// Insere dados de exemplo, apenas se a coleção estiver vazia
const { client, colecao } = require('./db');

const exemplos = [
  { link: 'https://example.com/tenis-1', img: 'https://placehold.co/300x200?text=Tenis+1', uso: 'corrida', tipo_pe: 'normal', pisada: 'neutra' },
  { link: 'https://example.com/tenis-2', img: 'https://placehold.co/300x200?text=Tenis+2', uso: 'caminhada', tipo_pe: 'plano', pisada: 'pronada' },
  { link: 'https://example.com/tenis-3', img: 'https://placehold.co/300x200?text=Tenis+3', uso: 'academia', tipo_pe: 'cavo', pisada: 'supinada' },
];

async function main() {
  try {
    if (await colecao.countDocuments()) {
      console.log('A coleção já tem dados, nada foi inserido.');
    } else {
      await colecao.insertMany(exemplos);
      console.log('Exemplos inseridos.');
    }
  } finally {
    await client.close();
  }
}

main().catch(console.error);
