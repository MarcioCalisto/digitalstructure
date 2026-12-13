import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { contato, grupos, projetos } from '../src/dados.js';

const raiz = new URL('..', import.meta.url);
const ler = (p) => readFileSync(new URL(p, raiz), 'utf8');
const paginas = ['index.html', 'repositorios/index.html'].map(ler);

test('todo arquivo local citado nas páginas existe', () => {
  for (const html of paginas) {
    for (const [, caminho] of html.matchAll(/(?:src|href|poster)="(\/[^"#]*)"/g)) {
      if (caminho === '/' || caminho === '/og.jpg') continue;
      const alvo = caminho.endsWith('/') ? `${caminho}index.html` : caminho;
      const base = alvo.startsWith('/src/') || alvo.startsWith('/repositorios/') ? '.' : './public';
      assert.ok(existsSync(new URL(base + alvo, raiz)), `falta ${caminho}`);
    }
  }
});

test('não sobra marcador a editar', () => {
  for (const html of paginas) assert.doesNotMatch(html, /\[EDITAR|lorem ipsum/i);
});

test('repositório privado nunca ganha link de código', () => {
  const privados = ['Ritualo', 'DevDesk', 'ReportFlow', 'tagUp', 'Apolo Ads', 'Maré', 'Farol', 'Bancada', 'Comanda Viva'];
  for (const nome of privados) assert.equal(projetos.find((p) => p.nome === nome).codigo, null, nome);
});

test('projetos têm grupo válido e nome único', () => {
  const ids = new Set(grupos.map((g) => g.id));
  for (const p of projetos) assert.ok(ids.has(p.grupo) && p.nome && p.resumo && p.tec, p.nome);
  assert.equal(new Set(projetos.map((p) => p.nome)).size, projetos.length);
});

test('conceitos estão identificados como fictícios', () => {
  assert.match(paginas[0], /Projeto conceito, marca fictícia/);
});

test('contato principal aponta para o Instagram certo', () => {
  assert.equal(contato.instagram, 'marciocalisto__');
  for (const html of paginas) assert.match(html, /ig\.me\/m\/marciocalisto__/);
});

test('as demonstrações embutidas apontam para arquivos que existem', () => {
  for (const demo of ['estetica', 'odontologia']) {
    for (const pagina of [`public/demos/${demo}/index.html`, `public/demos/${demo}/privacidade/index.html`]) {
      for (const [, caminho] of ler(pagina).matchAll(/(?:src|href)="(\/[^"#]*)"/g)) {
        assert.ok(caminho.startsWith(`/demos/${demo}/`), `${pagina}: ${caminho}`);
        const alvo = caminho.endsWith('/') ? `${caminho}index.html` : caminho;
        assert.ok(existsSync(new URL(`public${alvo}`, raiz)), `falta ${caminho}`);
      }
    }
  }
});
