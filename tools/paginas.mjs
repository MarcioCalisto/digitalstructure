// Gera as duas páginas HTML a partir das partes comuns. Rode: node tools/paginas.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://mc-digital-structure.vercel.app';
const DM = 'https://ig.me/m/marciocalisto__';

const marca = `<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M3 21V4l7 9 7-9v17M37 4H27l-4 4v8l4 4h10" /></svg>`;

const cabeca = (titulo, descricao, caminho) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titulo}</title>
<meta name="description" content="${descricao}">
<meta name="theme-color" content="#05070b">
<link rel="canonical" href="${SITE}${caminho}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${SITE}${caminho}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${descricao}">
<meta property="og:image" content="${SITE}/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/src/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/src/style.css">
</head>`;

const topo = (aqui) => `<a class="pular" href="#conteudo">Ir para o conteúdo</a>
<header class="topo">
  <a class="marca" href="/" aria-label="Márcio Calisto, início">${marca}<span>Márcio Calisto</span></a>
  <nav aria-label="Principal">
    <a href="/#trabalhos">Trabalhos</a>
    <a href="/repositorios/"${aqui === 'repos' ? ' aria-current="page"' : ''}>Repositórios</a>
    <a class="so-largo" href="/#sobre">Sobre</a>
    <a class="botao botao-mini" href="#contato">Contato</a>
  </nav>
</header>`;

const rodape = `<section class="contato" id="contato">
  <h2>Me conta onde <em>a rotina trava.</em></h2>
  <p>Uma conversa curta basta para saber se o caminho é um site, um sistema ou só um ajuste no que já existe.</p>
  <div class="acoes" data-contatos>
    <a class="botao" href="${DM}" target="_blank" rel="noopener">Chamar no Instagram</a>
    <a class="botao botao-linha" href="https://github.com/MarcioCalisto" target="_blank" rel="noopener">GitHub</a>
  </div>
</section>
<footer>
  <span>Márcio Calisto, Fortaleza, CE</span>
  <span>Este site não coleta dados.</span>
</footer>`;

const aparelhos = (nome, alt) => `<div class="palco" data-palco>
    <figure class="note"><div class="tela"><img src="/telas/${nome}.webp" width="1400" height="875" alt="${alt}" loading="lazy" decoding="async"></div><div class="base"></div></figure>
    <figure class="fone"><img src="/telas/${nome}-cel.webp" width="520" height="1125" alt="${alt}, no celular" loading="lazy" decoding="async"></figure>
  </div>`;

const obra = ({ id, cor, nome, tipo, texto, pilha, nota, acao, alt }) => `<article class="obra" style="--cor:${cor}">
  <div class="obra-texto">
    <h3>${nome} <em>${tipo}</em></h3>
    <p>${texto}</p>
    <p class="pilha">${pilha}</p>
    ${acao || ''}
    ${nota ? `<p class="nota">${nota}</p>` : ''}
  </div>
  ${aparelhos(id, alt)}
</article>`;

const abrir = (href, rotulo, fora) => `<a class="botao botao-linha" href="${href}"${fora ? ' target="_blank" rel="noopener"' : ''}>${rotulo}</a>`;
const conceito = 'Projeto conceito, marca fictícia.';

const obras = [
  obra({ id: 'mare', cor: '#ff9db1', nome: 'Maré', tipo: 'estética', alt: 'Site da clínica Maré', texto: 'Seda que se move com o dedo, procedimentos em passos e um ritual que a própria cliente monta antes de chamar.', pilha: 'Vite, WebGL, GSAP', acao: abrir('/demos/estetica/', 'Abrir o site'), nota: conceito }),
  obra({ id: 'farol', cor: '#4fd8ff', nome: 'Farol', tipo: 'odontologia', alt: 'Site da clínica Farol', texto: 'Arcada em 3D na abertura e um quadro onde o paciente escolhe dia e horário antes da primeira mensagem.', pilha: 'Vite, Canvas, GSAP', acao: abrir('/demos/odontologia/', 'Abrir o site'), nota: conceito }),
  obra({ id: 'bancada', cor: '#2f6bff', nome: 'Bancada', tipo: 'assistência técnica', alt: 'Sistema Bancada', texto: 'Ordens em lista ou quadro, orçamento na mesma tela e um link para o cliente acompanhar o conserto.', pilha: 'React, TypeScript, FastAPI', nota: `${conceito} Código privado.` }),
  obra({ id: 'comanda', cor: '#dcff5c', nome: 'Comanda Viva', tipo: 'restaurante', alt: 'Sistema Comanda Viva', texto: 'O cliente pede pelo QR code da mesa. A cozinha vê a fila com o tempo de cada prato e o salão vê o resto.', pilha: 'React, TypeScript, FastAPI', nota: `${conceito} Código privado.` }),
  obra({ id: 'apollo', cor: '#8b7cff', nome: 'Apolo Ads', tipo: 'mídia paga', alt: 'Painel do Apolo Ads', texto: 'Campanhas, ativos, alertas e acessos de uma operação de Meta Ads no mesmo lugar.', pilha: 'TypeScript', acao: abrir('https://oapolloads.com/', 'Conhecer o produto', true), nota: 'Dados das telas ilustrativos.' }),
].join('\n');

const videos = [
  ['quem-sou', 'Quem sou'],
  ['reel-estetica', 'Maré'],
  ['reel-odontologia', 'Farol'],
  ['reel-bancada', 'Bancada'],
  ['reel-comanda-viva', 'Comanda Viva'],
  ['reel-apolo-ads', 'Apolo Ads'],
].map(([arq, nome]) => `<li><button type="button" class="filme" aria-label="Tocar ou pausar o vídeo ${nome}"><video src="/media/${arq}.mp4" poster="/media/${arq}.webp" width="540" height="960" muted loop playsinline preload="none"></video></button><span>${nome}</span></li>`).join('\n');

const inicio = `${cabeca('Márcio Calisto | Sites e sistemas com acabamento', 'Desenvolvedor em Fortaleza. Sites para clínicas e sistemas sob medida, com demonstrações que você pode abrir.', '/')}
<body data-pagina="inicio">
<canvas id="cena" aria-hidden="true"></canvas>
${topo('inicio')}
<main id="conteudo">
<section class="abertura">
  <div class="abertura-texto">
    <h1><span>Telas bonitas,</span> <em>operação em ordem.</em></h1>
    <p>Sou o Márcio, desenvolvedor em Fortaleza. Faço o site que apresenta o seu negócio e o sistema que segura a rotina dele.</p>
    <div class="acoes">
      <a class="botao" href="${DM}" target="_blank" rel="noopener">Chamar no Instagram</a>
      <a class="botao botao-linha" href="#trabalhos">Ver os trabalhos</a>
    </div>
  </div>
</section>

<section id="trabalhos">
  <header class="titulo"><h2>Trabalhos que <em>você pode abrir.</em></h2><p>Os conceitos usam marcas e dados inventados, para mostrar o que dá para fazer sem expor ninguém.</p></header>
  ${obras}
</section>

<section class="sala" id="videos">
  <header class="titulo"><h2>Em <em>movimento.</em></h2><p>Os mesmos projetos em vídeos curtos. Toque para pausar.</p></header>
  <ul class="trilho">
  ${videos}
  </ul>
</section>

<section class="sobre" id="sobre">
  <header class="titulo"><h2>Antes do código, <em>a rotina.</em></h2><p>Sou formado em Análise e Desenvolvimento de Sistemas pela Uninassau Fortaleza e venho do suporte, onde se aprende rápido onde as coisas quebram.</p></header>
  <ol class="fio" data-fio>
    <li><h3>Conversa</h3><p>Você mostra como o dia acontece hoje: o que se repete, o que se perde e o que o cliente pergunta toda hora.</p></li>
    <li><h3>Amostra</h3><p>Você vê a tela funcionando antes de fechar o projeto inteiro. Dá para mudar enquanto é barato.</p></li>
    <li><h3>Entrega</h3><p>Sai testado, com o passo a passo de uso e a conta de hospedagem no seu nome.</p></li>
  </ol>
  <ul class="servicos">
    <li><strong>Sites para clínicas e negócios locais</strong><span>Rápidos no celular, com o caminho curto até o WhatsApp.</span></li>
    <li><strong>Sistemas sob medida</strong><span>Ordens, pedidos, agenda e relatórios do jeito que a sua equipe trabalha.</span></li>
    <li><strong>Automação</strong><span>As tarefas repetidas passam a rodar sozinhas, com você conferindo o resultado.</span></li>
  </ul>
</section>
${rodape}
</main>
<script type="module" src="/src/main.js"></script>
</body>
</html>
`;

const repos = `${cabeca('Repositórios | Márcio Calisto', 'Produtos, conceitos e estudos de Márcio Calisto, com o que está no ar e o que tem código aberto.', '/repositorios/')}
<body data-pagina="repos">
<canvas id="cena" aria-hidden="true"></canvas>
${topo('repos')}
<main id="conteudo">
<section class="repos">
  <header class="titulo"><h1>Repositórios, <em>sem filtro de vitrine.</em></h1><p>Produtos, conceitos e os estudos do caminho. O que é privado aparece sem link para o código.</p></header>
  <div class="filtros">
    <div role="group" aria-label="Filtrar por grupo" data-filtros></div>
    <input type="search" placeholder="Buscar por nome ou tecnologia" aria-label="Buscar projeto" data-busca>
  </div>
  <p class="contagem" aria-live="polite" data-contagem></p>
  <ul class="grade" data-grade></ul>
  <noscript><p>A lista completa está em <a href="https://github.com/MarcioCalisto">github.com/MarcioCalisto</a>.</p></noscript>
</section>
${rodape}
</main>
<script type="module" src="/src/main.js"></script>
</body>
</html>
`;

writeFileSync(raiz + 'index.html', inicio);
mkdirSync(raiz + 'repositorios', { recursive: true });
writeFileSync(raiz + 'repositorios/index.html', repos);
writeFileSync(raiz + 'public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#05070b"/><path d="M12 44V22l9 12 9-12v22M54 22H42l-5 5v12l5 5h12" fill="none" stroke="#e8f0ff" stroke-width="4.5" stroke-linejoin="round"/></svg>\n`);
console.log('páginas geradas');
