// Componentes editoriais reutilizados pelos quatro e-books.
import { figure } from "../shared/figures.mjs";
import { byId } from "../content/exercises.mjs";
import { logoHtml, markSvg, escapeHtml } from "../shared/brand.mjs";
import site from "../../config/site.json" with { type: "json" };

export { figure, byId, logoHtml, markSvg };
export const BRAND = site.brand.name;

const ICONS = {
  info: '<svg class="icon" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><path d="M8 7v4M8 4.8v.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  care: '<svg class="icon" viewBox="0 0 16 16" fill="none"><path d="M8 2l6.5 11.5h-13L8 2z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 6.5v3M8 11.4v.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  tip: '<svg class="icon" viewBox="0 0 16 16" fill="none"><path d="M5.5 11.5h5M6.3 14h3.4M8 1.8a4.4 4.4 0 0 0-2.6 8c.5.4.8.9.8 1.5h3.6c0-.6.3-1.1.8-1.5A4.4 4.4 0 0 0 8 1.8z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
  leaf: '<svg class="icon" viewBox="0 0 16 16" fill="none"><path d="M3 13C3 7 7 3 13 3c0 6-4 10-10 10z" stroke="currentColor" stroke-width="1.4"/><path d="M3.5 12.5L10 6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
};

export const box = (title, html, kind = "info") =>
  `<div class="box ${kind}"><div class="box-title">${ICONS[kind === "forest" ? "leaf" : kind] || ICONS.info}${title}</div>${html}</div>`;

export const ul = (items, cls = "") => `<ul${cls ? ` class="${cls}"` : ""}>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
export const ol = (items) => `<ol>${items.map((i) => `<li>${i}</li>`).join("")}</ol>`;
export const checklist = (items) => ul(items, "checklist");
export const lines = (n = 4) => `<div class="lines">${"<div></div>".repeat(n)}</div>`;
export const field = (label) => `<div class="field">${label}<span class="fill"></span></div>`;
export const scale = (n = 5) => `<div class="scale">${Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join("")}</div>`;
export const water = (n = 8) => `<div class="water">${"<span></span>".repeat(n)}</div>`;

export function table(head, rows, cls = "") {
  return `<table${cls ? ` class="${cls}"` : ""}><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;
}

/** Grade em branco para preencher (rastreadores). */
export function grid(rowLabels, cols, colLabels = null) {
  const head = ["", ...(colLabels || Array.from({ length: cols }, (_, i) => i + 1))];
  return table(head, rowLabels.map((r) => [r, ...Array(cols).fill("")]), "grid compact");
}

/** Ficha completa de um movimento. */
export function exerciseCard(id, { number = null, full = true } = {}) {
  const e = byId[id];
  return `<article class="exercise${full ? " full" : ""}" id="mov-${e.id}">
  <div class="exercise-head">
    ${figure(e.id, { label: e.name })}
    <div>
      ${number ? `<span class="kicker">Movimento ${String(number).padStart(2, "0")}</span>` : ""}
      <h3>${e.name}</h3>
      <div class="alt">${e.alt}</div>
      <div class="meta"><span class="chip">${e.focus}</span><span class="chip clay">Nível ${"●".repeat(e.level)}${"○".repeat(3 - e.level)}</span></div>
    </div>
  </div>
  <p style="margin-top:3mm"><strong>Objetivo.</strong> ${e.goal}</p>
  <p><strong>Posição inicial.</strong> ${e.start}</p>
  <h4>Execução</h4>
  ${ol(e.steps)}
  <p><strong>Respiração.</strong> ${e.breath}</p>
  <div class="cols">
    <div><h4>Cuidados</h4>${ul(e.care)}</div>
    <div><h4>Adaptações</h4>${ul(e.adapt)}</div>
  </div>
</article>`;
}

/** Linha compacta de exercício usada nos dias do programa. */
export function exerciseRow(id, dose, { steps = 2 } = {}) {
  const e = byId[id];
  return `<div class="ex-row">${figure(e.id, { label: e.name })}<div>
  <h4>${e.name} · <span class="dose">${dose || e.dose}</span></h4>
  ${steps === "cue"
    ? `<p>${e.cue} <span class="breath"><strong>Respiração:</strong> ${e.breath}</span></p>`
    : `<p>${e.steps.slice(0, steps).join(" ")}</p><p class="breath"><strong>Respiração:</strong> ${e.breath}</p>`}
</div></div>`;
}

export function refs(list) {
  return `<ol class="refs">${list.map((r) => `<li>${r}</li>`).join("")}</ol>`;
}

export const esc = escapeHtml;

// Referências verificáveis, compartilhadas entre os materiais.
export const REF = {
  guiaAlimentar: "BRASIL. Ministério da Saúde. Secretaria de Atenção à Saúde. Departamento de Atenção Básica. <em>Guia alimentar para a população brasileira</em>. 2. ed. Brasília: Ministério da Saúde, 2014.",
  guiaAtividade: "BRASIL. Ministério da Saúde. Secretaria de Atenção Primária à Saúde. Departamento de Promoção da Saúde. <em>Guia de Atividade Física para a População Brasileira</em>. Brasília: Ministério da Saúde, 2021.",
  alimentosRegionais: "BRASIL. Ministério da Saúde. Secretaria de Atenção à Saúde. Departamento de Atenção Básica. <em>Alimentos regionais brasileiros</em>. 2. ed. Brasília: Ministério da Saúde, 2015.",
  whoPA: "WORLD HEALTH ORGANIZATION. <em>WHO guidelines on physical activity and sedentary behaviour</em>. Geneva: World Health Organization, 2020.",
  whoDiet: "WORLD HEALTH ORGANIZATION. <em>Healthy diet</em>. Fact sheet. Geneva: World Health Organization. Disponível em: https://www.who.int/news-room/fact-sheets/detail/healthy-diet.",
  cozinhaFLV: "BRASIL. Ministério da Saúde; Universidade Federal de Minas Gerais. <em>Na cozinha com as frutas, legumes e verduras</em>. Brasília: Ministério da Saúde, 2016.",
  desmistificando: "BRASIL. Ministério da Saúde; Universidade Federal de Minas Gerais. <em>Desmistificando dúvidas sobre alimentação e nutrição</em>: material de apoio para profissionais de saúde. Brasília: Ministério da Saúde, 2016.",
  rdc429: "BRASIL. Agência Nacional de Vigilância Sanitária. Resolução de Diretoria Colegiada — RDC nº 429, de 8 de outubro de 2020. Dispõe sobre a rotulagem nutricional dos alimentos embalados. <em>Diário Oficial da União</em>, 2020.",
  in75: "BRASIL. Agência Nacional de Vigilância Sanitária. Instrução Normativa — IN nº 75, de 8 de outubro de 2020. Estabelece os requisitos técnicos para declaração da rotulagem nutricional nos alimentos embalados. <em>Diário Oficial da União</em>, 2020.",
  taco: "NÚCLEO DE ESTUDOS E PESQUISAS EM ALIMENTAÇÃO (NEPA). <em>Tabela brasileira de composição de alimentos — TACO</em>. 4. ed. rev. e ampl. Campinas: NEPA/UNICAMP, 2011.",
  pilates1945: "PILATES, J. H.; MILLER, W. J. <em>Return to life through Contrology</em>. New York: J. J. Augustin, 1945.",
  wells2012: "WELLS, C.; KOLT, G. S.; BIALOCERKOWSKI, A. Defining Pilates exercise: a systematic review. <em>Complementary Therapies in Medicine</em>, v. 20, n. 4, p. 253–262, 2012.",
  kloubec2010: "KLOUBEC, J. A. Pilates for improvement of muscle endurance, flexibility, balance, and posture. <em>Journal of Strength and Conditioning Research</em>, v. 24, n. 3, p. 661–667, 2010.",
  lally2010: "LALLY, P.; VAN JAARSVELD, C. H. M.; POTTS, H. W. W.; WARDLE, J. How are habits formed: modelling habit formation in the real world. <em>European Journal of Social Psychology</em>, v. 40, n. 6, p. 998–1009, 2010.",
  gollwitzer1999: "GOLLWITZER, P. M. Implementation intentions: strong effects of simple plans. <em>American Psychologist</em>, v. 54, n. 7, p. 493–503, 1999.",
  woodNeal2007: "WOOD, W.; NEAL, D. T. A new look at habits and the habit-goal interface. <em>Psychological Review</em>, v. 114, n. 4, p. 843–863, 2007.",
  hirshkowitz2015: "HIRSHKOWITZ, M. et al. National Sleep Foundation's sleep time duration recommendations: methodology and results summary. <em>Sleep Health</em>, v. 1, n. 1, p. 40–43, 2015.",
  parq: "WARBURTON, D. E. R. et al. The Physical Activity Readiness Questionnaire for Everyone (PAR-Q+) and electronic Physical Activity Readiness Medical Examination (ePARmed-X+). <em>Health & Fitness Journal of Canada</em>, v. 4, n. 2, p. 3–23, 2011.",
};
