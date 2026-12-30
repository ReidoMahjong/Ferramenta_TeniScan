const { MongoClient } = require('mongodb');

let collection;

async function conectar() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('Defina MONGODB_URI no arquivo .env');

  const client = new MongoClient(uri);
  await client.connect();
  collection = client.db('teniscan_db').collection('info_tenis');
  console.log('Conectado ao MongoDB Atlas');
}

function getTenis() {
  return collection;
}

module.exports = { conectar, getTenis };
