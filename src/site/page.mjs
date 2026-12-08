// Template da landing page. Todo o conteúdo comercial vem de config/products.json e config/site.json.
import { logoHtml, markSvg, formatBRL, docLabel, escapeHtml as esc } from "../shared/brand.mjs";

const ICON = {
  move: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="17" cy="6" r="2.6"/><path d="M8 27l5-7 4 3 4-8 5 2M13 20l2-7 6-1"/></svg>',
  food: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="16" cy="17" r="10"/><circle cx="16" cy="17" r="5.5"/><path d="M4 5v8M2 5v4a2 2 0 0 0 4 0V5M29 5c-2 0-3 3-3 6s1 3 3 3v13"/></svg>',
  habit: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="7" width="22" height="20" rx="3"/><path d="M5 13h22M11 4v5M21 4v5M11 20l3 3 6-6"/></svg>',
  check: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 10.5l3.2 3.2L15 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
};

/** Botão de compra: só vira link quando o produto está publicado e tem URL de checkout. */
function buyButton(item, label, { cls = "btn btn-primary", placement = "" } = {}) {
  const ready = item.status === "published" && /^https:\/\//.test(item.checkoutUrl || "");
  if (!ready) {
    return `<button type="button" class="${cls} is-soon" disabled aria-disabled="true" data-product="${item.id}">Em breve</button>`;
  }
  return `<a class="${cls}" href="${esc(item.checkoutUrl)}" rel="noopener" data-checkout="${item.id}" data-value="${(item.priceCents / 100).toFixed(2)}" data-placement="${placement}">${label} ${ICON.arrow}</a>`;
}

export function renderPage({ site, catalog, manifest, kitMath }) {
  const products = [...catalog.products].filter((p) => p.status !== "draft").sort((a, b) => a.order - b.order);
  const kit = catalog.kit;
  const brand = site.brand.name;
  const gen = (f) => `assets/gen/${f}`;
  const pagesOf = (id) => manifest.products[id]?.pages;
  const canonical = site.site.url ? site.site.url.replace(/\/$/, "") + "/" : "";

  const faq = [
    ["Como recebo o produto?", `Depois da confirmação do pagamento pela Kiwify, você recebe um e-mail com o acesso à área de membros, onde ficam os materiais adquiridos. Pagamentos por Pix e cartão costumam ser confirmados em poucos minutos; boleto pode levar até 3 dias úteis.`],
    ["Preciso ter experiência com Pilates?", "Não. Os materiais foram pensados para iniciantes, com movimentos básicos, progressão gradual e versões adaptadas de cada exercício."],
    ["Posso realizar os exercícios em casa?", "Sim. Você precisa de um espaço livre de cerca de 2 × 1,5 m, um colchonete ou tapete e, em alguns exercícios, uma toalha. Não é necessário nenhum aparelho."],
    ["Os materiais são digitais?", "Sim. Todos são e-books em PDF, diagramados para leitura no celular, no tablet ou no computador. Você também pode imprimir as páginas de acompanhamento para uso pessoal."],
    ["Posso adquirir somente um produto?", "Pode. Cada programa é vendido separadamente. O Kit Completo é uma opção para quem quer os quatro materiais com preço menor do que a soma dos preços individuais."],
    ["O que está incluído no kit?", `O ${esc(kit.name)} inclui os quatro materiais: ${products.map((p) => esc(p.name)).join(", ")}.`],
    ["O conteúdo substitui acompanhamento profissional?", "Não. Os materiais são educativos e não substituem consulta, avaliação ou acompanhamento médico, nutricional ou de profissional de Educação Física. Pessoas com condições de saúde, limitações físicas, gestantes ou com dores persistentes devem buscar avaliação antes de começar."],
    ["E se eu não gostar?", `Você pode pedir o reembolso em até ${site.refundDays} dias após a compra, conforme o Código de Defesa do Consumidor e a nossa <a href="reembolso.html">política de reembolso</a>.`],
  ];

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", name: brand, ...(canonical ? { url: canonical, logo: canonical + "assets/brand/logo.svg" } : {}) },
      ...products.map((p) => ({ "@type": "Product", name: p.fullName, description: p.shortDescription, brand: { "@type": "Brand", name: brand }, ...(canonical ? { image: canonical + gen(manifest.products[p.id].coverPng) } : {}), offers: { "@type": "Offer", priceCurrency: "BRL", price: (p.priceCents / 100).toFixed(2), availability: p.status === "published" ? "https://schema.org/InStock" : "https://schema.org/PreOrder" } })),
      { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) },
    ],
  };

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(site.site.title)}</title>
<meta name="description" content="${esc(site.site.description)}">
<meta name="theme-color" content="${site.site.themeColor}">
${canonical ? `<link rel="canonical" href="${canonical}">` : ""}
<meta property="og:type" content="website">
<meta property="og:locale" content="${site.site.locale}">
<meta property="og:site_name" content="${esc(brand)}">
<meta property="og:title" content="${esc(site.site.title)}">
<meta property="og:description" content="${esc(site.site.description)}">
<meta property="og:image" content="${canonical}${gen("og-image.png")}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
${canonical ? `<meta property="og:url" content="${canonical}">` : ""}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(site.site.title)}">
<meta name="twitter:description" content="${esc(site.site.description)}">
<meta name="twitter:image" content="${canonical}${gen("og-image.png")}">
<link rel="icon" href="assets/brand/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/fraunces-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/styles.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script>window.SITE_CONFIG=${JSON.stringify({ analytics: site.analytics, products: Object.fromEntries([...products, kit].map((p) => [p.id, { name: p.name, value: p.priceCents / 100 }])) })};</script>
<script src="assets/main.js" defer></script>
</head>
<body>
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="site-header" id="topo">
  <div class="wrap header-inner">
    <a href="#topo" class="brand-link" aria-label="${esc(brand)} — início">${logoHtml({ name: brand, size: 30 })}</a>
    <nav class="nav" aria-label="Principal">
      <a href="#programas">Programas</a><a href="#kit">Kit Completo</a><a href="#como-funciona">Como funciona</a><a href="#duvidas">Dúvidas</a>
    </nav>
    <a href="#programas" class="btn btn-small btn-ghost header-cta" data-cta="header">Ver programas</a>
  </div>
</header>

<main id="conteudo">
<!-- 1. HERO -->
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy reveal">
      <p class="eyebrow">${esc(site.brand.descriptor)}</p>
      <h1>Sua melhor rotina começa com <em>pequenas escolhas.</em></h1>
      <p class="hero-sub">Descubra programas práticos de Pilates, alimentação e hábitos saudáveis para desenvolver uma rotina mais equilibrada, no seu próprio ritmo.</p>
      <div class="hero-ctas">
        <a href="#programas" class="btn btn-primary" data-cta="hero-primary">Conheça nossos programas ${ICON.arrow}</a>
        <a href="#kit" class="btn btn-ghost" data-cta="hero-kit">Ver Kit Completo</a>
      </div>
      <ul class="hero-facts">
        <li>${ICON.check} Para iniciantes</li><li>${ICON.check} Para fazer em casa</li><li>${ICON.check} E-books em PDF</li>
      </ul>
    </div>
    <div class="hero-visual reveal" aria-hidden="true">
      <div class="hero-sun"></div>
      ${products.map((p, i) => `<img class="hero-book hb-${i + 1}" src="${gen(manifest.products[p.id].cover)}" alt="" width="600" height="851" ${i < 2 ? 'fetchpriority="high"' : 'loading="lazy"'}>`).join("")}
    </div>
  </div>
</section>

<!-- 2. IDENTIFICAÇÃO -->
<section class="section identify" aria-labelledby="t-identify">
  <div class="wrap">
    <p class="eyebrow">Talvez você se reconheça</p>
    <h2 id="t-identify" class="reveal">Cuidar de si deveria ser simples. <span class="muted-ink">Mas a rotina nem sempre ajuda.</span></h2>
    <div class="id-grid">
      ${[
        ["Você começa com vontade, mas a rotina engole os planos", "E a semana termina sem o tempo que você queria para si."],
        ["As refeições acabam sendo decididas na correria", "Falta tempo para planejar, comprar e cozinhar com calma."],
        ["Você passa a maior parte do dia sentado", "Sente vontade de se movimentar, mas não sabe por onde começar."],
        ["Começar parece mais difícil do que deveria", "Tanta informação, tantas regras — e pouca orientação prática."],
        ["Manter a constância é o maior desafio", "Os primeiros dias vão bem; depois, a motivação diminui."],
      ].map(([t, d]) => `<article class="id-card reveal"><h3>${t}</h3><p>${d}</p></article>`).join("")}
      <article class="id-card id-card-answer reveal"><h3>Você não precisa mudar tudo de uma vez.</h3><p>Pequenas ações, repetidas com gentileza, já fazem diferença. Nossos programas foram criados para isso.</p></article>
    </div>
  </div>
</section>

<!-- 3. PROPOSTA -->
<section class="section pillars-sec" aria-labelledby="t-pillars">
  <div class="wrap">
    <p class="eyebrow">Nossa proposta</p>
    <h2 id="t-pillars" class="reveal">Três pilares, um mesmo cuidado.</h2>
    <div class="pillars">
      <article class="pillar reveal"><span class="pillar-icon">${ICON.move}</span><h3>Movimento</h3><p>Pilates de solo para iniciantes, mobilidade e atividade física adequada ao seu momento, com progressão gradual e segurança.</p></article>
      <article class="pillar reveal"><span class="pillar-icon">${ICON.food}</span><h3>Alimentação</h3><p>Educação alimentar baseada no Guia Alimentar para a População Brasileira: organização, variedade e comida de verdade.</p></article>
      <article class="pillar reveal"><span class="pillar-icon">${ICON.habit}</span><h3>Hábitos</h3><p>Consistência, planejamento e autocuidado — com pequenas ações que cabem na rotina real.</p></article>
    </div>
  </div>
</section>

<!-- 4. CATÁLOGO -->
<section class="section catalog" id="programas" aria-labelledby="t-catalog">
  <div class="wrap">
    <p class="eyebrow">Programas</p>
    <h2 id="t-catalog" class="reveal">Escolha por onde começar.</h2>
    <p class="section-lead">Quatro materiais independentes. Compare e escolha o que faz sentido para você agora.</p>
    <div class="cards">
      ${products.map((p) => `<article class="card reveal" style="--accent:${p.accent}" id="produto-${p.id}">
        <div class="card-cover">${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}<img src="${gen(manifest.products[p.id].cover)}" alt="Capa do e-book ${esc(p.fullName)}" width="600" height="851" loading="lazy"></div>
        <div class="card-body">
          <h3>${esc(p.name)}</h3>
          <p class="card-sub">${esc(p.shortDescription)}</p>
          <ul class="benefits">${p.benefits.map((b) => `<li>${ICON.check}<span>${esc(b)}</span></li>`).join("")}</ul>
          <details class="contents"><summary>O que tem dentro</summary><ul>${p.contents.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></details>
          <div class="card-foot">
            <div class="price"><span class="price-label">${esc(p.format)}${pagesOf(p.id) ? ` · ${pagesOf(p.id)} páginas` : ""}</span><strong>${formatBRL(p.priceCents)}</strong></div>
            ${buyButton(p, "Comprar", { placement: "catalogo" })}
          </div>
        </div>
      </article>`).join("")}
    </div>
  </div>
</section>

<!-- 5. KIT -->
<section class="section kit" id="kit" aria-labelledby="t-kit">
  <div class="wrap kit-grid">
    <div class="kit-visual reveal"><img src="${gen(manifest.kit.cover)}" alt="Os quatro e-books do ${esc(kit.name)}" width="700" height="700" loading="lazy"></div>
    <div class="kit-copy reveal">
      <p class="eyebrow eyebrow-light">Oferta combinada</p>
      <h2 id="t-kit">${esc(kit.name)}</h2>
      <p class="kit-sub">${esc(kit.subtitle)}</p>
      <table class="kit-table">
        <caption class="sr-only">Preço individual de cada material</caption>
        <tbody>${kitMath.items.map((p) => `<tr><th scope="row">${esc(p.name)}</th><td>${formatBRL(p.priceCents)}</td></tr>`).join("")}</tbody>
        <tfoot>
          <tr class="sum"><th scope="row">Soma dos preços individuais</th><td>${formatBRL(kitMath.sumCents)}</td></tr>
          <tr class="kit-price"><th scope="row">Preço do kit</th><td><s class="was"><span class="sr-only">De </span>${formatBRL(kitMath.sumCents)}</s> <span class="sr-only">por </span>${formatBRL(kit.priceCents)}</td></tr>
        </tfoot>
      </table>
      <p class="saving">Você economiza <strong>${formatBRL(kitMath.savingCents)}</strong> (${kitMath.savingPct}%) em relação à compra separada, pelos preços praticados hoje.</p>
      ${buyButton(kit, "Quero o Kit Completo", { cls: "btn btn-light btn-wide", placement: "kit" })}
    </div>
  </div>
</section>

<!-- 6. COMO FUNCIONA -->
<section class="section how" id="como-funciona" aria-labelledby="t-how">
  <div class="wrap">
    <p class="eyebrow">Como funciona</p>
    <h2 id="t-how" class="reveal">Do clique ao primeiro dia, em três passos.</h2>
    <ol class="steps">
      <li class="reveal"><span class="step-n">1</span><h3>Escolha seu programa</h3><p>Veja o conteúdo de cada material e escolha um ou o Kit Completo.</p></li>
      <li class="reveal"><span class="step-n">2</span><h3>Realize o pagamento</h3><p>O pagamento é feito em ambiente seguro da Kiwify, por Pix, cartão ou boleto.</p></li>
      <li class="reveal"><span class="step-n">3</span><h3>Receba o acesso</h3><p>Após a confirmação, você recebe por e-mail o acesso aos materiais digitais na área de membros.</p></li>
    </ol>
  </div>
</section>

<!-- 7. O QUE VOCÊ RECEBE -->
<section class="section inside" id="por-dentro" aria-labelledby="t-inside">
  <div class="wrap">
    <p class="eyebrow">O que você recebe</p>
    <h2 id="t-inside" class="reveal">Veja as páginas por dentro.</h2>
    <p class="section-lead">Estas são páginas reais dos materiais, exatamente como você vai recebê-las.</p>
    <div class="tabs" role="tablist" aria-label="Materiais">
      ${products.map((p, i) => `<button role="tab" id="tab-${p.id}" aria-controls="panel-${p.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(p.name)}</button>`).join("")}
    </div>
    ${products.map((p, i) => `<div class="tab-panel" role="tabpanel" id="panel-${p.id}" aria-labelledby="tab-${p.id}" ${i === 0 ? "" : "hidden"}>
      <div class="spread">
        ${[{ file: manifest.products[p.id].cover, caption: "Capa" }, ...manifest.products[p.id].samples].map((s) => `<figure class="page-shot"><img src="${gen(s.file)}" alt="${esc(p.name)} — ${esc(s.caption)}" width="560" height="794" loading="lazy"><figcaption>${esc(s.caption)}</figcaption></figure>`).join("")}
      </div>
    </div>`).join("")}
  </div>
</section>

<!-- 8. FAQ -->
<section class="section faq" id="duvidas" aria-labelledby="t-faq">
  <div class="wrap faq-grid">
    <div><p class="eyebrow">Dúvidas</p><h2 id="t-faq" class="reveal">Perguntas frequentes</h2><p class="section-lead">Não encontrou o que procurava? ${site.business.email ? `Escreva para <a href="mailto:${esc(site.business.email)}">${esc(site.business.email)}</a>.` : "Fale com a gente pelos canais do rodapé."}</p></div>
    <div class="faq-list">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
  </div>
</section>

<!-- 9. CTA FINAL -->
<section class="final">
  <div class="wrap final-inner reveal">
    ${markSvg({ size: 44, color: "var(--sage)", vein: "var(--forest)" })}
    <h2>Não precisa ser perfeito.<br><em>Precisa ser possível.</em></h2>
    <p>Escolha um primeiro passo e comece hoje, no seu ritmo.</p>
    <a href="#programas" class="btn btn-light" data-cta="final">Escolher meu programa ${ICON.arrow}</a>
  </div>
</section>
</main>

<!-- 10. RODAPÉ -->
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      ${logoHtml({ name: brand, size: 30, color: "#F4EFE6", markColor: "#9CAF94", tagline: site.brand.tagline })}
      <p>${esc(site.brand.descriptor)}.</p>
      <p class="disclaimer">Materiais educativos. Não substituem acompanhamento médico, nutricional ou de profissional de Educação Física.</p>
    </div>
    <div>
      <h3>Contato</h3>
      <ul>
        ${site.business.email ? `<li><a href="mailto:${esc(site.business.email)}">${esc(site.business.email)}</a></li>` : `<li class="todo">E-mail de contato</li>`}
        ${site.business.whatsapp ? `<li><a href="https://wa.me/${esc(site.business.whatsapp.replace(/\D/g, ""))}" rel="noopener">WhatsApp</a></li>` : ""}
      </ul>
      <h3>Redes sociais</h3>
      <ul class="social">${Object.entries(site.social).filter(([, v]) => v).map(([k, v]) => `<li><a href="${esc(v)}" rel="noopener me">${k[0].toUpperCase() + k.slice(1)}</a></li>`).join("") || `<li class="todo">Perfis em breve</li>`}</ul>
    </div>
    <div>
      <h3>Informações</h3>
      <ul>
        <li><a href="privacidade.html">Política de privacidade</a></li>
        <li><a href="termos.html">Termos de uso</a></li>
        <li><a href="reembolso.html">Política de reembolso</a></li>
        <li><button type="button" class="linklike" data-open-consent>Preferências de cookies</button></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-legal">
    <p>${site.business.legalName ? esc(site.business.legalName) : "[Razão social ou nome do responsável]"} · ${esc(docLabel(site.business))}${site.business.address ? ` · ${esc(site.business.address)}` : (site.business.city ? ` · ${esc(site.business.city)}` : " · [Endereço]")}</p>
    <p>Pagamentos processados pela Kiwify. © ${new Date().getFullYear()} ${esc(brand)}. Todos os direitos reservados.</p>
  </div>
</footer>

<div class="consent" id="consent" hidden role="dialog" aria-labelledby="consent-title" aria-describedby="consent-text">
  <p id="consent-title"><strong>Sua privacidade</strong></p>
  <p id="consent-text">Usamos cookies de medição apenas com o seu consentimento, para entender quais conteúdos são úteis. Saiba mais na <a href="privacidade.html">política de privacidade</a>.</p>
  <div class="consent-actions"><button type="button" class="btn btn-small btn-ghost" data-consent="deny">Recusar</button><button type="button" class="btn btn-small btn-primary" data-consent="accept">Aceitar</button></div>
</div>
</body>
</html>`;
}
