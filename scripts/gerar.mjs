// Monta o index.html a partir de scripts/dados.mjs e scripts/modelo.html.
// O HTML sai pronto, então buscadores e leitores sem JavaScript também leem os projetos.
// Uso: node scripts/gerar.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { L, P, IMG, ALT, TI, G, S } from './dados.mjs';

const aqui = new URL('.', import.meta.url);

/* ---------- mapa da trajetória ---------- */
// O tempo não é linear: os meses de 2026, com mais projetos, ganham mais espaço.
const marcos = [['2024-04-01', 0], ['2025-01-01', 12], ['2026-05-01', 26], ['2026-08-01', 38], ['2026-12-17', 100]];
const pos = data => {
  const t = Date.parse(data);
  for (let i = 1; i < marcos.length; i++) {
    const a = Date.parse(marcos[i - 1][0]), b = Date.parse(marcos[i][0]);
    if (t <= b) return +(marcos[i - 1][1] + (marcos[i][1] - marcos[i - 1][1]) * (t - a) / (b - a)).toFixed(2);
  }
  return 100;
};
const rotulos = [['2024-04-01', '2024'], ['2025-01-01', '2025'], ['2026-05-01', 'maio de 2026'], ['2026-08-01', 'ago'], ['2026-09-01', 'set'], ['2026-10-01', 'out'], ['2026-11-01', 'nov'], ['2026-12-01', 'dez']];
const mapa =
  `<div class="tempo" aria-hidden="true">${rotulos.map(([d, n]) => `<span style="left:${pos(d)}%">${n}</span>`).join('')}</div>` +
  Object.entries(L).map(([k, v]) => {
    const pontos = P.filter(p => p.l === k && p.s).sort((a, b) => a.d.localeCompare(b.d));
    return `<div class="linha" style="--c:${v.c}"><h3>${v.n}</h3><div class="trilho"><i style="left:${pos(pontos[0].d)}%"></i>` +
      pontos.map((p, i) => `<a class="${i % 2 ? 'baixo' : 'cima'}${pos(p.d) > 92 ? ' fim' : ''}" href="#${p.id}" style="left:${pos(p.d)}%"><span>${p.s}</span></a>`).join('') +
      `</div></div>`;
  }).join('');

/* ---------- projetos ---------- */
const tag = x => `<li>${TI[x] ? `<img src="img/icons/${TI[x]}.svg" alt="" width="16" height="16" loading="lazy">` : ''}${x}</li>`;
const figura = (k, classe = '') => [].concat(IMG[k]).map((src, i) =>
  `<img class="${classe}" src="${src}" alt="${[].concat(ALT[k])[i]}" width="1200" height="733" loading="lazy">`).join('');

const destaques = [
  { id: 'economia', cor: '#3a2d0d', n: '94%', l: 'das 67 perguntas de teste com o comportamento esperado, resultado da equipe' },
  { id: 'healthcheck', cor: '#f3f5f7', n: '75,5%', l: 'de acurácia em 200 alegações separadas só para o teste' },
  { id: 'broadcast', cor: '#1c1e1f', n: 'No ar', l: 'com demo aberta e os dados de cada cliente isolados por regra do banco' },
];
const casos = destaques.map(({ id, cor, n, l }) => {
  const p = P.find(x => x.id === id);
  return `<article class="caso" id="${id}">
<div class="foto" style="background:${cor}">${figura(p.img)}</div>
<div class="txt"><h3>${p.t}</h3><p>${p.w}</p><p class="meu">${p.p}</p>
<p class="prova"><b>${n}</b><span>${l}</span></p>
<p class="onde">${p.e}</p><ul class="tags">${p.k.map(tag).join('')}</ul></div>
</article>`;
}).join('\n');

const outros = P.filter(p => !destaques.some(d => d.id === p.id)).sort((a, b) => b.d.localeCompare(a.d)).map(p =>
  `<details id="${p.id}" style="--c:${L[p.l].c}"><summary><b>${p.t}</b><span class="res">${p.r}</span><span class="area">${L[p.l].n}</span><span class="ano">${p.d.slice(0, 4)}</span></summary>
<div class="dentro"><div class="fotos">${figura(p.img)}</div><div><p>${p.w}</p><p class="meu">${p.p}</p><p class="onde">${p.e}</p><ul class="tags">${p.k.map(tag).join('')}</ul></div></div></details>`).join('\n');

/* ---------- tecnologias ---------- */
const icone = k => k.startsWith('*') || k === 'rag'
  ? `<svg viewBox="0 0 24 24" aria-hidden="true">${G[k.replace('*', '')]}</svg>`
  : `<img src="img/icons/${k}.svg" alt="" width="26" height="26" loading="lazy">`;
const tecnologias = S.map(([t, itens]) =>
  `<div class="grupo"><h3>${t}</h3><ul>${itens.map(([k, n, d]) => `<li>${icone(k)}<span>${n}${d ? `<small>${d}</small>` : ''}</span></li>`).join('')}</ul></div>`).join('\n');

/* ---------- página ---------- */
const porExtenso = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'];
const n = P.length - destaques.length;
const partes = { mapa, casos, outros, tecnologias, restantes: porExtenso[n] ?? n };
const html = readFileSync(new URL('modelo.html', aqui), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => {
  if (!(k in partes)) throw new Error(`Parte desconhecida no modelo: ${k}`);
  return partes[k];
});
writeFileSync(new URL('../index.html', aqui), html);
console.log(`index.html gerado: ${P.length} projetos, ${(html.length / 1024).toFixed(0)} KB`);
