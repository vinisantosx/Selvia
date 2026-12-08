// Monta o HTML completo de um e-book a partir do módulo de conteúdo.
import { logoHtml, BRAND, box } from "./components.mjs";
import site from "../../config/site.json" with { type: "json" };
import { docLabel } from "../shared/brand.mjs";

const YEAR = 2026;

export const DISCLAIMER = `Este material tem caráter exclusivamente educativo e informativo. Ele não substitui consulta, avaliação, diagnóstico ou acompanhamento médico, nutricional ou de profissional de Educação Física, e não constitui prescrição individual de exercícios ou de dieta.`;

export const SAFETY = [
  "Pessoas com condições de saúde, lesões, limitações físicas, dores persistentes, gestantes, puérperas e pessoas em tratamento devem buscar avaliação profissional antes de iniciar exercícios ou mudanças relevantes na alimentação.",
  "Interrompa imediatamente qualquer exercício que provoque dor, tontura, falta de ar fora do comum, palpitação ou mal-estar. Se os sintomas persistirem, procure atendimento.",
  "Os resultados variam de pessoa para pessoa. Nenhum resultado físico, estético ou de saúde é garantido.",
];

function legalPage(book) {
  const owner = site.business.legalName || "[RAZÃO SOCIAL OU NOME DO RESPONSÁVEL]";
  // Só CNPJ vai para o PDF do comprador; CPF (mesmo mascarado) fica fora, por privacidade.
  const isCnpj = site.business.documentType === "CNPJ" || (!site.business.documentType && String(site.business.document || "").replace(/\D/g, "").length === 14);
  const doc = isCnpj ? docLabel(site.business) : "";
  const email = site.business.email || "";
  return `<section class="legal">
  <div>${logoHtml({ name: BRAND, size: 26 })}</div>
  <div style="margin-top:8mm">
    <h4>${book.plainTitle}</h4>
    <p>${book.subtitle}</p>
    <p>Versão ${book.version || "1.0"} · ${YEAR}</p>
  </div>
  <div class="notice">
    ${box("Aviso importante", `<p>${DISCLAIMER}</p><ul>${SAFETY.map((s) => `<li>${s}</li>`).join("")}</ul>`, "care")}
    <h4>Sobre o conteúdo</h4>
    <p>${book.reviewNote}</p>
    ${email ? `<p><strong>Dúvidas e suporte:</strong> ${email}</p>` : ""}
    <h4>Direitos autorais</h4>
    <p>© ${YEAR} ${BRAND} — ${owner}${doc ? ` — ${doc}` : ""}. Todos os direitos reservados. Este arquivo é licenciado para uso pessoal do comprador. É proibido reproduzir, revender, compartilhar ou distribuir este material, no todo ou em parte, sem autorização por escrito (Lei nº 9.610/1998).</p>
    <p>Ilustrações originais ${BRAND}. Tipografia: Fraunces e Inter (SIL Open Font License).</p>
  </div>
</section>`;
}

function toc(book) {
  return `<section class="toc">
  <span class="kicker">Sumário</span>
  <h2>O que você vai encontrar</h2>
  <ol>${book.chapters
    .map((c) => `<li><span class="n">${c.num ?? ""}</span><a class="t" href="#${c.id}">${c.title}${c.summary ? `<small>${c.summary}</small>` : ""}</a><span class="p" data-for="${c.id}"></span></li>`)
    .join("")}</ol>
</section>`;
}

function opener(c, tone) {
  return `<section class="opener tone-${c.tone || tone}" id="${c.id}">
  ${c.art ? `<div class="opener-art">${c.art}</div>` : ""}
  ${c.num ? `<div class="num">${c.num}</div>` : ""}
  <h2>${c.title}</h2>
  ${c.intro ? `<p>${c.intro}</p>` : ""}
  ${c.bullets ? `<ul>${c.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}
</section>`;
}

function chapter(c, tone) {
  if (c.plain) {
    return `<section class="section" id="${c.id}">${c.html}</section>`;
  }
  return `${opener(c, tone)}<div class="chapter-body">${c.html}</div>`;
}

export function renderBook(book) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>${book.plainTitle} — ${BRAND}</title>
<meta name="author" content="${BRAND}">
<meta name="description" content="${book.subtitle}">
<link rel="stylesheet" href="../../src/ebooks/ebook.css">
<style>@page { @bottom-left { content: "${BRAND} · ${book.shortTitle}"; } }</style>
</head>
<body>
<section class="cover tone-${book.tone}">
  <div class="cover-sun"></div>
  ${book.coverArt || ""}
  <div style="position:relative;z-index:2">
    ${logoHtml({ name: BRAND, size: 30, color: "var(--tone-ink)", markColor: "currentColor", tagline: site.brand.tagline })}
    <div class="cover-kicker">${book.kicker}</div>
    <h1>${book.title}</h1>
    <div class="cover-sub">${book.subtitle}</div>
  </div>
  <div class="cover-foot"><span>${book.coverNote || "E-book"} · ${YEAR}</span></div>
</section>
${legalPage(book)}
${toc(book)}
${book.chapters.map((c) => chapter(c, book.tone)).join("\n")}
<section class="backcover">
  ${logoHtml({ name: BRAND, size: 30, color: "#F4EFE6", markColor: "#9CAF94", tagline: site.brand.tagline })}
  <div>
    <p>${book.backText || "Pequenas escolhas, repetidas com gentileza, constroem uma rotina que cabe na sua vida."}</p>
    <p class="small">${DISCLAIMER}</p>
  </div>
  <div class="small">${site.site.url || ""}${site.social.instagram ? ` · ${site.social.instagram}` : ""}</div>
</section>
</body>
</html>`;
}
