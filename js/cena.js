// Duas tarefas: (1) carregar e tocar cada vídeo só quando ele está perto da tela;
// (2) a queda no buraco negro, controlada pela rolagem. Sem bibliotecas.
{
const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)');
const economiaDeDados = navigator.connection?.saveData === true;
const celular = matchMedia('(max-width: 760px)').matches;
const botao = document.getElementById('pausa');
const caixas = [...document.querySelectorAll('[data-video]')];
let pausado = menosMovimento.matches || economiaDeDados;
try { pausado = JSON.parse(localStorage.getItem('videos-pausados')) ?? pausado; } catch {}

/* ---------- vídeos ---------- */
// Dois vídeos tocando juntos derrubavam a rolagem para 30 quadros por segundo.
// Por isso: carrega quando está perto, toca só quando aparece.
const visiveis = new Set(), perto = new Set();

function colocarVideo(caixa) {
  if (caixa.querySelector('video')) return;
  const nome = caixa.dataset.video, v = document.createElement('video');
  v.muted = v.loop = v.playsInline = true;
  v.setAttribute('aria-hidden', 'true');
  v.tabIndex = -1;
  v.preload = 'auto';
  v.poster = `videos/${nome}.webp`;
  const fontes = celular ? [[`${nome}-m.mp4`, 'video/mp4']] : [[`${nome}.webm`, 'video/webm; codecs="av01.0.08M.08"'], [`${nome}.mp4`, 'video/mp4']];
  for (const [arquivo, tipo] of fontes) {
    const s = document.createElement('source');
    s.src = `videos/${arquivo}`; s.type = tipo; v.append(s);
  }
  caixa.append(v);
}

function atualizarVideos() {
  for (const c of caixas) {
    const tocar = !pausado && visiveis.has(c) && !document.hidden && c.dataset.coberto !== 'sim';
    if (tocar || (!pausado && perto.has(c) && c.dataset.esperar !== 'sim')) colocarVideo(c);
    const v = c.querySelector('video');
    if (!v) continue;
    if (tocar) v.play().catch(() => {}); // se o navegador bloquear, fica a foto
    else v.pause();
  }
  botao.textContent = pausado ? 'Tocar vídeos' : 'Pausar vídeos';
}

const vigiar = (grupo, margem) => {
  const olheiro = new IntersectionObserver(entradas => {
    for (const e of entradas) e.isIntersecting ? grupo.add(e.target) : grupo.delete(e.target);
    atualizarVideos();
  }, { rootMargin: margem });
  caixas.forEach(c => olheiro.observe(c));
};
vigiar(perto, '60% 0px');
vigiar(visiveis, '0px');
document.addEventListener('visibilitychange', atualizarVideos);
botao.addEventListener('click', () => {
  pausado = !pausado;
  try { localStorage.setItem('videos-pausados', pausado); } catch {}
  atualizarVideos();
});

/* ---------- queda no buraco negro ---------- */
const queda = document.querySelector('.queda'), palco = queda.querySelector('.palco');
const bn = queda.querySelector('.bn'), tunel = queda.querySelector('.tunel'), frase = queda.querySelector('.frase');
const tv = queda.querySelector('.tv'), sombra = queda.querySelector('.sombra');
const circulo = queda.querySelector('.furo'), dentro = queda.querySelector('.miolo-tunel');
const apres = queda.querySelector('.apres'), titulo = queda.querySelector('h1');
const apoio = apres.querySelectorAll('.papel, .acoes');
// centro e raio da sombra dentro do vídeo de 1600 x 900
const BURACO = { x: 1416, y: 310, r: 282 };
let furo = { x: 0, y: 0, r: 0 }, longe = 0, marcado = false;

const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const trecho = (p, a, b) => limitar((p - a) / (b - a));
const suave = t => t * t * (3 - 2 * t);

// descobre onde a sombra cai na tela, já que o vídeo é recortado para cobrir o espaço
function medir() {
  const W = bn.offsetWidth, H = bn.offsetHeight, s = Math.max(W / 1600, H / 900);
  furo = { x: W - 1600 * s + BURACO.x * s, y: (H - 900 * s) / 2 + BURACO.y * s, r: BURACO.r * s };
  longe = Math.hypot(Math.max(furo.x, innerWidth - furo.x), Math.max(furo.y, innerHeight - furo.y)) + 4;
  bn.style.transformOrigin = `${furo.x}px ${furo.y}px`;
  if (document.documentElement.classList.contains('viaja')) {
    // o círculo já nasce no tamanho final e é reduzido com scale
    Object.assign(circulo.style, { left: `${furo.x - longe}px`, top: `${furo.y - longe}px`, width: `${2 * longe}px`, height: `${2 * longe}px` });
    Object.assign(dentro.style, { left: `${longe - furo.x}px`, top: `${longe - furo.y}px`, transformOrigin: `${furo.x}px ${furo.y}px` });
  }
  desenhar();
}

function desenhar() {
  marcado = false;
  if (!document.documentElement.classList.contains('viaja')) return;
  const p = limitar(-queda.getBoundingClientRect().top / (queda.offsetHeight - innerHeight));
  const queda1 = trecho(p, 0, .62), zoom = 1 + 3.2 * queda1 ** 2;
  bn.style.transform = `scale(${zoom})`;

  // o túnel nasce dentro da sombra e só depois passa do anel de luz
  const abre = trecho(p, .1, .66);
  const raio = abre < .55 ? furo.r * zoom * .93 * suave(abre / .55) : furo.r * zoom * .93 + (longe - furo.r * zoom * .93) * suave((abre - .55) / .45);
  const k = abre >= 1 ? 1 : Math.max(.002, raio / longe);
  circulo.style.transform = `scale(${k})`;
  dentro.style.transform = `scale(${1 / k})`;
  tunel.style.visibility = abre > 0 ? 'visible' : 'hidden';

  // o nome estreita e estica na direção do buraco, como a gravidade faria
  const cai = trecho(p, 0, .32);
  titulo.style.transform = `scale(${1 - .42 * cai}, ${1 + .9 * cai ** 2})`;
  apres.style.transform = `translate(${furo.x * .42 * cai ** 2}px, ${(furo.y - innerHeight / 2) * .5 * cai ** 2}px)`;
  apres.style.opacity = 1 - trecho(p, .18, .34);
  for (const el of apoio) el.style.opacity = 1 - trecho(p, .02, .12);
  sombra.style.opacity = .62 * trecho(p, .16, .42); // segura o clarão do disco
  apres.style.visibility = p > .38 ? 'hidden' : 'visible';

  const fala = suave(trecho(p, .62, .78));
  frase.style.opacity = fala;
  frase.style.transform = `translateY(${(1 - fala) * 40}px)`;

  // um vídeo por vez: quando o túnel abre, o buraco negro congela, e no meio do zoom não dá para notar.
  // O do túnel só começa a baixar na primeira rolagem.
  marcar(tv, 'esperar', p < .004);
  marcar(bn, 'coberto', abre > 0);
  marcar(tv, 'coberto', abre <= 0);
}
function marcar(caixa, nome, sim) {
  const valor = sim ? 'sim' : 'nao';
  if (caixa.dataset[nome] !== valor) { caixa.dataset[nome] = valor; atualizarVideos(); }
}
const pedir = () => { if (!marcado) { marcado = true; requestAnimationFrame(desenhar); } };

function ligarViagem() {
  const ligada = !menosMovimento.matches;
  document.documentElement.classList.toggle('viaja', ligada);
  if (!ligada) { bn.dataset.coberto = tv.dataset.coberto = tv.dataset.esperar = 'nao'; }
  if (!ligada) for (const el of [bn, sombra, tunel, circulo, dentro, titulo, apres, frase, ...apoio]) el.removeAttribute('style');
  medir();
}
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', medir);
menosMovimento.addEventListener('change', ligarViagem);
ligarViagem();

/* ---------- links diretos ---------- */
// #cosmos, #vagas e outros abrem o projeto na lista
function abrirDoEndereco() {
  const alvo = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (alvo && alvo.tagName === 'DETAILS') { alvo.open = true; alvo.scrollIntoView(); }
}
addEventListener('hashchange', abrirDoEndereco);
abrirDoEndereco();

/* ---------- trajetória: a linha se desenha uma vez, quando aparece ---------- */
const rota = document.querySelector('.rota');
const chegada = new IntersectionObserver(([e]) => {
  if (e.isIntersecting) { rota.classList.add('saiu'); chegada.disconnect(); }
}, { threshold: .25 });
chegada.observe(rota);

/* ---------- menu opaco depois do topo ---------- */
const menu = document.querySelector('.nav');
new IntersectionObserver(([e]) => menu.classList.toggle('firme', !e.isIntersecting), { rootMargin: '-70px 0px 0px' }).observe(queda);
}
