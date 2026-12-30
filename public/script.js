const form = document.getElementById('busca');
const statusEl = document.getElementById('status');
const resultados = document.getElementById('resultados');

async function pegarJSON(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
  return resposta.json();
}

// Links de compartilhamento do Drive não funcionam direto no <img>
function urlImagem(url = '') {
  const id = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/);
  return id ? `https://drive.google.com/thumbnail?id=${id[1]}&sz=w600` : url;
}

async function carregarFiltros() {
  const filtros = await pegarJSON('/api/filtros');
  for (const [campo, valores] of Object.entries(filtros)) {
    for (const valor of valores) {
      form.elements[campo].add(new Option(valor, valor));
    }
  }
}

function criarItem(tenis) {
  const item = document.createElement('article');
  item.className = 'card';

  const img = document.createElement('img');
  img.src = urlImagem(tenis.img);
  img.alt = 'Foto do tênis';
  img.loading = 'lazy';

  const info = document.createElement('dl');
  for (const [rotulo, valor] of [
    ['Uso', tenis.uso],
    ['Tipo de pé', tenis.tipo_pe],
    ['Pisada', tenis.pisada],
  ]) {
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = rotulo;
    dd.textContent = [valor].flat().join(', ');
    info.append(dt, dd);
  }

  item.append(img, info);

  if (/^https?:\/\//i.test(tenis.link)) {
    const link = document.createElement('a');
    link.href = tenis.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Ver tênis';
    item.append(link);
  }
  return item;
}

async function buscar() {
  statusEl.textContent = 'Buscando...';
  resultados.replaceChildren();
  try {
    const params = new URLSearchParams(new FormData(form));
    const lista = await pegarJSON(`/api/tenis?${params}`);
    statusEl.textContent = lista.length
      ? `${lista.length} resultado(s)`
      : 'Nenhum tênis encontrado. Tente outros filtros.';
    resultados.append(...lista.map(criarItem));
  } catch (err) {
    statusEl.textContent = `Não foi possível buscar: ${err.message}`;
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  buscar();
});

carregarFiltros()
  .then(buscar)
  .catch((err) => (statusEl.textContent = `Não foi possível carregar: ${err.message}`));
