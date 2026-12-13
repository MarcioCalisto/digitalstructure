// Cena única atrás da página: monograma de aço, telas em órbita e o fio que
// acompanha a rolagem até o contato.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const suave = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
const sai = (x) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;

export async function cena(canvas, { calmo, gravando, pagina }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  for (const [cor, forca, x, y, z] of [['#c9f73a', 1.7, -1, 0.3, 0.6], ['#2f6bff', 3.2, 1, -0.2, 0.5], ['#e8f0ff', 1.1, 0.2, 1, 1]]) {
    const luz = new THREE.DirectionalLight(cor, forca);
    luz.position.set(x, y, z);
    scene.add(luz);
  }

  const estreito = innerWidth < 861;
  const aco = new THREE.MeshPhysicalMaterial({ color: '#98a3b6', metalness: 1, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08, iridescence: estreito ? 0 : 0.18, iridescenceIOR: 1.4 });

  function monograma() {
    const g = new THREE.Group();
    const barra = (x1, y1, x2, y2) => {
      const m = new THREE.Mesh(new RoundedBoxGeometry(Math.hypot(x2 - x1, y2 - y1) + 0.34, 0.34, 0.5, 4, 0.07), aco);
      m.position.set((x1 + x2) / 2, (y1 + y2) / 2, 0);
      m.rotation.z = Math.atan2(y2 - y1, x2 - x1);
      m.userData.casa = m.position.clone();
      g.add(m);
    };
    barra(-1.85, -0.9, -1.85, 0.9); barra(-1.85, 0.9, -1.15, -0.05); barra(-1.15, -0.05, -0.45, 0.9); barra(-0.45, 0.9, -0.45, -0.9);
    barra(1.95, 0.9, 0.75, 0.9); barra(0.75, 0.9, 0.35, 0.5); barra(0.35, 0.5, 0.35, -0.5); barra(0.35, -0.5, 0.75, -0.9); barra(0.75, -0.9, 1.95, -0.9);
    return g;
  }

  // Quanto a câmera desce do topo ao fim da página.
  const FUNDO = pagina === 'repos' ? 14 : 42;

  const pontos = [];
  for (let i = 0; i <= 26; i++) {
    const y = 6 - (i / 26) * (FUNDO + 12);
    pontos.push(new THREE.Vector3(Math.sin(i * 1.15) * 6, y, -5.5 + Math.cos(i * 0.9) * 1.5));
  }
  const fio = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pontos, false, 'centripetal'), estreito ? 420 : 800, 0.11, estreito ? 16 : 36), Object.assign(aco.clone(), { envMapIntensity: 0.45, roughness: 0.3 }));
  fio.material.color.set('#66718a');
  scene.add(fio);

  const marca = monograma();
  scene.add(marca);

  // Peças soltas pelo caminho, sempre nas bordas para não brigar com o texto.
  const moldes = [
    () => new THREE.TorusKnotGeometry(0.55, 0.18, 160, 24),
    () => new THREE.TorusGeometry(0.7, 0.14, 24, 90),
    () => new THREE.IcosahedronGeometry(0.62, 0),
    () => new THREE.CapsuleGeometry(0.24, 0.9, 8, 24),
    () => new RoundedBoxGeometry(0.9, 0.9, 0.9, 4, 0.14),
  ];
  const pecas = [];
  for (let y = -6.5, i = 0; y > -FUNDO + 5; y -= pagina === 'repos' ? 4 : 3.6, i++) {
    const m = new THREE.Mesh(moldes[i % moldes.length](), aco);
    m.userData = { y, lado: i % 2 ? -1 : 1, fundo: -1 - (i % 3), giro: 0.18 + (i % 4) * 0.07 };
    scene.add(m);
    pecas.push(m);
  }

  // Telas reais dos projetos, girando em volta da marca na abertura.
  const telas = [];
  if (pagina === 'inicio') {
    const nomes = estreito ? ['mare', 'bancada', 'comanda', 'farol'] : ['mare', 'bancada', 'apollo', 'comanda', 'farol'];
    const carregar = (src) => new Promise((ok, falha) => { const i = new Image(); i.onload = () => ok(i); i.onerror = falha; i.src = src; });
    const imagens = await Promise.all(nomes.map((n) => carregar(`/telas/${n}.webp`)));
    imagens.forEach((img) => {
      const c = document.createElement('canvas');
      c.width = 1024; c.height = 640;
      const g = c.getContext('2d');
      g.beginPath(); g.roundRect(0, 0, 1024, 640, 34); g.clip();
      g.drawImage(img, 0, 0, 1024, 640);
      g.strokeStyle = 'rgba(200,215,255,.55)'; g.lineWidth = 5;
      g.beginPath(); g.roundRect(3, 3, 1018, 634, 32); g.stroke();
      const mapa = new THREE.CanvasTexture(c);
      mapa.colorSpace = THREE.SRGBColorSpace;
      mapa.anisotropy = 8;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.76, 1.1), new THREE.MeshBasicMaterial({ map: mapa, transparent: true, toneMapped: false, side: THREE.DoubleSide }));
      scene.add(m);
      telas.push(m);
    });
  }

  let meiaL = 5;
  function medir() {
    const l = canvas.clientWidth, a = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, l < 861 ? 1.5 : 1.75));
    renderer.setSize(l, a, false);
    camera.aspect = l / a;
    camera.updateProjectionMatrix();
    meiaL = 3.15 * camera.aspect;
  }
  medir();

  let px = 0, py = 0, mx = 0, my = 0, rolagem = 0, inicio = null;
  const alvoRolagem = () => scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  addEventListener('pointermove', (e) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; }, { passive: true });

  function quadro(t) {
    const direto = calmo || gravando;
    const alvo = alvoRolagem();
    rolagem = direto ? alvo : rolagem + (alvo - rolagem) * 0.085;
    mx += (px - mx) * 0.04;
    my += (py - my) * 0.04;
    const cy = -rolagem * FUNDO;
    camera.position.set(mx * 0.9, cy - my * 0.6, 10);
    camera.lookAt(mx * 0.2, cy, 0);

    const entrada = calmo ? 1 : sai(t / 2.4);
    // p: 0 na abertura, 1 depois de rolar uma tela. f: chegada ao contato.
    const p = suave(scrollY / innerHeight);
    const f = suave((rolagem * FUNDO - (FUNDO - 3.4)) / 3.4);

    const celular = camera.aspect < 0.9;
    const largo = pagina === 'inicio' ? 1 : 0;
    const escala = celular ? 0.56 : Math.min(0.9, meiaL * 0.17);
    const casaX = celular ? 0 : meiaL * 0.46 * largo;
    const casaY = celular ? 1.25 : 0.1;

    const naAbertura = f <= 0;
    if (naAbertura) {
      marca.position.set(casaX, casaY + p * 1.5, -p * 5);
      marca.rotation.set(Math.sin(t * 0.5) * 0.08 + my * 0.35, -0.42 + Math.sin(t * 0.34) * 0.34 + mx * 0.6 + p * Math.PI * 1.6 + (1 - entrada) * 4, 0);
      marca.scale.setScalar(escala * largo);
    } else {
      marca.position.set(0, -FUNDO + (celular ? 0.95 : 1.4), 0);
      marca.rotation.set(my * 0.3, (1 - f) * -3.6 + Math.sin(t * 0.4) * 0.28 + mx * 0.5, 0);
      marca.scale.setScalar((celular ? 0.56 : 0.64) * suave(f * 3));
    }
    // As barras chegam de longe e se encaixam.
    const montagem = naAbertura ? entrada : f;
    marca.children.forEach((b, i) => {
      const s = (1 - montagem) ** 2;
      b.position.copy(b.userData.casa);
      b.position.x += Math.sin(i * 2.4) * 5 * s;
      b.position.y += Math.cos(i * 1.7) * 4 * s;
      b.position.z += (naAbertura && i % 2 ? 6 : -9) * s;
    });

    const n = telas.length;
    telas.forEach((m, i) => {
      const ang = (i / n) * Math.PI * 2 + t * 0.16 + p * 2.4;
      const raio = (celular ? 1.5 : Math.min(2.2, meiaL * 0.42)) * (1 + p * 1.9 + (1 - entrada) * 2.6);
      m.position.set(casaX + Math.cos(ang) * raio, casaY + Math.sin(i * 2.1) * (celular ? 0.55 : 1.25) + Math.sin(t * 0.8 + i) * 0.09 + p * 2.2, Math.sin(ang) * raio * 0.75 - p * 2);
      m.rotation.set(Math.sin(t * 0.6 + i) * 0.05, -Math.cos(ang) * 0.55, Math.sin(i * 3) * 0.05);
      m.scale.setScalar(celular ? 0.62 : 1);
      // Atrás da marca ficam mais apagadas, para dar profundidade.
      m.material.opacity = entrada * (1 - p) * (0.45 + 0.55 * suave(Math.sin(ang) * 0.5 + 0.5));
      m.visible = m.material.opacity > 0.01;
    });

    for (const peca of pecas) {
      const { y, lado, fundo, giro } = peca.userData;
      const largura = meiaL * ((10 - fundo) / 10);
      peca.position.set(lado * largura * (celular ? 1.02 : 0.93), y + Math.sin(t * 0.7 + y) * 0.18, fundo);
      peca.rotation.set(t * giro + y, t * giro * 1.3, t * giro * 0.6);
      peca.scale.setScalar(celular ? 0.55 : 0.85);
    }
    fio.position.x = Math.sin(t * 0.18) * 0.3 + mx * 0.4;
    renderer.render(scene, camera);
  }

  const relogio = (ms) => {
    inicio ??= ms;
    quadro((ms - inicio) / 1000);
  };

  if (gravando) {
    // A gravação do vídeo pede cada quadro pelo tempo.
    window.__cena = quadro;
    quadro(0);
  } else if (calmo) {
    const parado = () => quadro(8);
    parado();
    addEventListener('scroll', parado, { passive: true });
    addEventListener('resize', () => { medir(); parado(); });
  } else {
    renderer.setAnimationLoop(relogio);
    addEventListener('resize', medir);
    document.addEventListener('visibilitychange', () => renderer.setAnimationLoop(document.hidden ? null : relogio));
  }
  canvas.classList.add('viva');
}
