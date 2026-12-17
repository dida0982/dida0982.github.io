// Monta o index.html a partir de scripts/dados.mjs e scripts/modelo.html.
// O HTML sai pronto, então buscadores e leitores sem JavaScript também leem os projetos.
// Uso: node scripts/gerar.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { ROTA, L, P, IMG, ALT, TI, G, S } from './dados.mjs';

const aqui = new URL('.', import.meta.url);

/* ---------- trajetória ---------- */
const rota = ROTA.map((p, i) => {
  if (!P.some(x => x.id === p.id)) throw new Error(`A rota aponta para um projeto que não existe: ${p.id}`);
  return `<li class="p${i + 1}"><a href="#${p.id}"><span class="orbe"><img src="img/planetas/${i + 1}.webp" alt="" width="360" height="360" loading="lazy"></span>` +
    `<span class="diz"><span class="quando">${p.q}</span><b>${p.t}</b><span class="frase-rota">${p.f}</span></span></a></li>`;
}).join('\n');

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
const partes = { rota, casos, outros, tecnologias, restantes: porExtenso[n] ?? n };
const html = readFileSync(new URL('modelo.html', aqui), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => {
  if (!(k in partes)) throw new Error(`Parte desconhecida no modelo: ${k}`);
  return partes[k];
});
writeFileSync(new URL('../index.html', aqui), html);
console.log(`index.html gerado: ${P.length} projetos, ${(html.length / 1024).toFixed(0)} KB`);
