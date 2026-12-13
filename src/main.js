import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { contato } from './dados.js';

gsap.registerPlugin(ScrollTrigger);

const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const gravando = new URLSearchParams(location.search).has('gravar');

// Contatos opcionais só aparecem quando preenchidos em dados.js.
const acoes = document.querySelector('[data-contatos]');
const link = (href, rotulo) => {
  const a = document.createElement('a');
  Object.assign(a, { href, textContent: rotulo, className: 'botao botao-linha', target: '_blank', rel: 'noopener' });
  acoes.append(a);
};
if (contato.whatsapp) link(`https://wa.me/${contato.whatsapp}`, 'WhatsApp');
if (contato.email) link(`mailto:${contato.email}`, 'E-mail');

if (document.body.dataset.pagina === 'repos') import('./repos.js');

// A cena 3D carrega depois do texto. Sem WebGL, fica o fundo em degradê.
const ocioso = window.requestIdleCallback || ((f) => setTimeout(f, 120));
ocioso(async () => {
  try {
    const { cena } = await import('./cena.js');
    await cena(document.getElementById('cena'), { calmo, gravando, pagina: document.body.dataset.pagina });
  } catch (erro) {
    console.warn('Cena 3D indisponível:', erro.message);
  }
});

if (!calmo) {
  const scrub = gravando ? true : 0.6;
  for (const palco of document.querySelectorAll('[data-palco]')) {
    const note = palco.querySelector('.note');
    const lado = palco.closest('.obra').matches(':nth-of-type(even)') ? 1 : -1;
    const t = gsap.timeline({ scrollTrigger: { trigger: palco, start: 'top 96%', end: 'center 52%', scrub } });
    t.fromTo(note, { '--ry': `${lado * 34}deg`, '--rx': '18deg', scale: 0.82, y: 60 }, { '--ry': `${lado * 7}deg`, '--rx': '3deg', scale: 1, y: 0, ease: 'power2.out' }, 0);
    t.fromTo(palco.querySelector('.fone'), { x: -lado * 90, y: 140, rotate: lado * 14, opacity: 0 }, { x: 0, y: 0, rotate: 0, opacity: 1, ease: 'power2.out' }, 0.12);
  }
  const fio = document.querySelector('[data-fio]');
  if (fio) gsap.fromTo(fio, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: fio, start: 'top 82%', end: 'bottom 60%', scrub } });
}

// Vídeos tocam só quando visíveis e nunca contra a vontade de quem pausou.
const filmes = [...document.querySelectorAll('.filme')];
if (filmes.length) {
  const olho = new IntersectionObserver((itens) => {
    for (const { target, isIntersecting } of itens) {
      const v = target.querySelector('video');
      if (isIntersecting && !calmo && !target.dataset.parado) v.play().catch(() => {});
      else v.pause();
    }
  }, { threshold: 0.55 });
  for (const botao of filmes) {
    olho.observe(botao);
    botao.addEventListener('click', () => {
      const v = botao.querySelector('video');
      if (v.paused) { delete botao.dataset.parado; v.play().catch(() => {}); }
      else { botao.dataset.parado = '1'; v.pause(); }
    });
  }
}
