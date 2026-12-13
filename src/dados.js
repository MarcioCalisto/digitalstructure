// Tudo o que muda com frequência fica aqui.

export const contato = {
  instagram: 'marciocalisto__',
  github: 'MarcioCalisto',
  whatsapp: '', // só dígitos, com 55 e DDD. Vazio: o botão não aparece.
  email: '', // vazio: o link não aparece.
};

const gh = (nome) => `https://github.com/${contato.github}/${nome}`;

export const grupos = [
  { id: 'produtos', nome: 'Produtos' },
  { id: 'conceitos', nome: 'Conceitos' },
  { id: 'estudos', nome: 'Estudos' },
];

// codigo: null = repositório privado. ar: endereço publicado e conferido.
const p = (grupo, nome, resumo, tec, extra = {}) => ({ grupo, nome, resumo, tec, codigo: null, ar: null, ...extra });
const estudo = (repo, nome, resumo, tec) => p('estudos', nome, resumo, tec, { codigo: gh(repo) });

export const projetos = [
  p('produtos', 'Apolo Ads', 'Campanhas, ativos, alertas e acessos de uma operação de Meta Ads em um painel.', 'TypeScript', { ar: 'https://oapolloads.com/', capa: 'apollo' }),
  p('produtos', 'ReportFlow', 'Geração e gestão de relatórios operacionais para várias empresas.', 'Python, FastAPI', { ar: 'https://reportflow-tqkl.vercel.app/' }),
  p('produtos', 'Ritualo', 'Gestão e agendamento para barbearias, com várias empresas na mesma plataforma.', 'React, FastAPI, PostgreSQL'),
  p('produtos', 'DevDesk', 'Painel de chamados com visão geral e atividade recente.', 'React', { ar: 'https://devdesk-three.vercel.app' }),
  p('produtos', 'Painel de Incidentes', 'Registro, filtro e resolução de incidentes de TI.', 'React, Vite', { codigo: gh('incidentpanel') }),
  p('produtos', 'tagUp', 'Gerador de páginas de links personalizadas.', 'HTML'),

  p('conceitos', 'Maré', 'Site para clínica de estética, com rituais montados por quem visita.', 'Vite, WebGL, GSAP', { ar: '/demos/estetica/', capa: 'mare' }),
  p('conceitos', 'Farol', 'Site para clínica odontológica, com arcada em 3D e quadro de horários.', 'Vite, Canvas, GSAP', { ar: '/demos/odontologia/', capa: 'farol' }),
  p('conceitos', 'Bancada', 'Ordem de serviço para assistência técnica, com link de acompanhamento.', 'React, FastAPI', { capa: 'bancada' }),
  p('conceitos', 'Comanda Viva', 'Pedido na mesa por QR code, fila da cozinha, cardápio e vendas.', 'React, FastAPI', { capa: 'comanda' }),
  p('conceitos', 'Digital Structure', 'Este portfólio, com cena 3D em tempo real.', 'Vite, Three.js, GSAP', { codigo: gh('digitalstructure') }),

  estudo('rick--and--morty', 'Rick and Morty', 'Visualizador da API pública da série.', 'React, Vite'),
  estudo('PokeAPI--Integration', 'PokeAPI', 'Consulta de Pokémon pela PokeAPI.', 'React, Vite'),
  estudo('Valorant--API--Explorer', 'Valorant Explorer', 'Consulta de armas pela API do Valorant.', 'React, Vite'),
  estudo('Api--Cep', 'Consulta CEP', 'Busca de endereço pelo CEP com a ViaCEP.', 'HTML, JavaScript'),
  estudo('Via--Cep', 'ViaCEP', 'Primeiros testes com a API de CEP.', 'HTML, JavaScript'),
  estudo('Meu--Projeto--Web', 'Projeto Web Java', 'Aplicação web com Spring Boot.', 'Java'),
  estudo('Project--Biblioteca', 'Biblioteca', 'Sistema de biblioteca de estudo.', 'Java'),
  estudo('Learn--Java', 'Learn Java', 'Caderno de estudos de Java.', 'Java'),
  estudo('java--mastery--roadmap', 'Roteiro Java', 'Plano de estudos da linguagem.', 'Java'),
  estudo('Exercism', 'Exercism', 'Exercícios resolvidos na plataforma.', 'Java'),
  estudo('Modulo--Python', 'Módulo Python', 'Exercícios de Python.', 'Python'),
  estudo('Curso-Python-Udemy', 'Curso de Python', 'Código feito durante o curso.', 'Python'),
  estudo('DBA-PYQT5', 'DBA PyQt5', 'Interface de desktop com banco de dados.', 'Python, PyQt5'),
  estudo('ml--bootcamp--bairesdev--dio', 'Bootcamp de ML', 'Material do bootcamp BairesDev na DIO.', 'Estudo'),
  estudo('MySql', 'MySQL', 'Anotações e consultas.', 'SQL'),
  estudo('Learn-MySql', 'Learn MySQL', 'Prática de banco de dados.', 'SQL'),
  estudo('Object--Pascal', 'Object Pascal', 'Estudos da linguagem.', 'Pascal'),
  estudo('Delphi--Test', 'Delphi', 'Testes com a IDE Delphi.', 'Pascal'),
  estudo('SnackExpo', 'SnackExpo', 'Aulas de JavaScript, React Native, CSS e HTML.', 'JavaScript'),
  estudo('React--Vite', 'InfinityFlix', 'Estudo de React com Vite.', 'JavaScript'),
  estudo('Vite--Project', 'Vite Project', 'Ponto de partida para aplicações com Vite.', 'JavaScript'),
  estudo('Jogo--Da--Velha', 'Jogo da velha', 'O clássico, no navegador.', 'JavaScript'),
  estudo('AP--WEB', 'AP Web', 'Exercícios de programação web.', 'HTML'),
  estudo('Meu--Portfolio--Web', 'Primeiro portfólio', 'O começo de tudo.', 'HTML'),
  estudo('eve-slack-agent', 'Agente para Slack', 'Exploração de um modelo pronto de agente.', 'TypeScript'),
];
