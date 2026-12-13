import { grupos, projetos } from './dados.js';

const grade = document.querySelector('[data-grade]');
const filtros = document.querySelector('[data-filtros]');
const busca = document.querySelector('[data-busca]');
const contagem = document.querySelector('[data-contagem]');
let grupo = 'todos';

const el = (tag, props = {}, ...filhos) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...filhos);
  return n;
};
const liso = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const externo = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {});

function cartao(p, i) {
  const links = el('span', { className: 'links' });
  if (p.ar) links.append(el('a', { href: p.ar, textContent: 'Abrir', ariaLabel: `Abrir ${p.nome}`, ...externo(p.ar) }));
  if (p.codigo) links.append(el('a', { href: p.codigo, textContent: 'Código', ariaLabel: `Código de ${p.nome}`, ...externo(p.codigo) }));
  else links.append(el('span', { textContent: 'Código privado' }));

  const item = el('li', { className: p.capa ? 'cartao com-capa' : 'cartao' });
  if (p.capa) item.append(el('img', { src: `/telas/${p.capa}.webp`, alt: '', loading: 'lazy', width: 1400, height: 875 }));
  item.append(el('h2', { textContent: p.nome }), el('p', { textContent: p.resumo }), el('div', { className: 'pe' }, el('span', { textContent: p.tec }), links));
  item.style.animationDelay = `${Math.min(i, 9) * 40}ms`;
  item.addEventListener('pointermove', (e) => {
    const r = item.getBoundingClientRect();
    item.style.setProperty('--mx', `${e.clientX - r.left}px`);
    item.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
  return item;
}

function desenhar() {
  const q = liso(busca.value.trim());
  const vistos = projetos.filter((p) => (grupo === 'todos' || p.grupo === grupo) && liso(`${p.nome} ${p.tec} ${p.resumo}`).includes(q));
  grade.replaceChildren(...vistos.map(cartao));
  contagem.textContent = vistos.length ? `${vistos.length} ${vistos.length === 1 ? 'projeto' : 'projetos'}` : 'Nada com esse termo. Tente uma tecnologia, como React ou Java.';
}

for (const g of [{ id: 'todos', nome: 'Todos' }, ...grupos]) {
  const botao = el('button', { type: 'button', textContent: g.nome, ariaPressed: String(g.id === grupo) });
  botao.addEventListener('click', () => {
    grupo = g.id;
    for (const b of filtros.children) b.ariaPressed = String(b === botao);
    desenhar();
  });
  filtros.append(botao);
}
busca.addEventListener('input', desenhar);
desenhar();
