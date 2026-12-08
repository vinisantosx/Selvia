// Gera o site estático em dist/ a partir de config/ e src/site/. Não inclui PDFs.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { renderPage } from "../src/site/page.mjs";
import { legalPages } from "../src/site/legal.mjs";
import { markSvg } from "../src/shared/brand.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = process.env.SITE_OUT ? path.resolve(process.env.SITE_OUT) : path.join(ROOT, "dist");
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const site = read("config/site.json");
const catalog = process.env.PRODUCTS_CONFIG ? JSON.parse(fs.readFileSync(process.env.PRODUCTS_CONFIG, "utf8")) : read("config/products.json");
const manifestFile = path.join(ROOT, "src/site/assets/gen/manifest.json");
if (!fs.existsSync(manifestFile)) throw new Error("Imagens não geradas. Rode: npm run mockups");
const manifest = JSON.parse(fs.readFileSync(manifestFile, "utf8"));

// ---------- validação da configuração ----------
const errors = [];
// Só aceita links de checkout destes domínios (evita link trocado, digitado errado ou de terceiros).
const checkoutHosts = Array.isArray(catalog.checkoutHosts) ? catalog.checkoutHosts : [];
const ids = new Set(catalog.products.map((p) => p.id));
for (const p of [...catalog.products, catalog.kit]) {
  if (!Number.isInteger(p.priceCents) || p.priceCents <= 0) errors.push(`${p.id}: priceCents inválido`);
  if (!["draft", "review", "published"].includes(p.status)) errors.push(`${p.id}: status inválido`);
  if (p.checkoutUrl) {
    let u = null;
    try { u = new URL(p.checkoutUrl); } catch {}
    if (!u || u.protocol !== "https:" || /\s/.test(p.checkoutUrl)) errors.push(`${p.id}: checkoutUrl deve ser uma URL https:// válida`);
    else if (u.username || u.password || u.port) errors.push(`${p.id}: checkoutUrl não pode conter usuário, senha ou porta`);
    else if (!checkoutHosts.includes(u.hostname)) errors.push(`${p.id}: domínio ${u.hostname} não está em checkoutHosts (${checkoutHosts.join(", ") || "lista vazia"})`);
  }
  if (p.status === "published" && !p.checkoutUrl) errors.push(`${p.id}: publicado sem checkoutUrl`);
}
for (const id of catalog.kit.includes) if (!ids.has(id)) errors.push(`kit: produto inexistente ${id}`);
if (errors.length) { console.error("Configuração inválida:\n- " + errors.join("\n- ")); process.exit(1); }

// ---------- economia real do kit, calculada dos preços praticados ----------
const items = catalog.kit.includes.map((id) => catalog.products.find((p) => p.id === id));
const sumCents = items.reduce((s, p) => s + p.priceCents, 0);
const savingCents = sumCents - catalog.kit.priceCents;
if (savingCents <= 0) { console.error(`Kit não gera economia (soma ${sumCents}, kit ${catalog.kit.priceCents}). Ajuste os preços.`); process.exit(1); }
const kitMath = { items, sumCents, savingCents, savingPct: Math.round((savingCents / sumCents) * 100) };

// ---------- saída ----------
fs.rmSync(DIST, { recursive: true, force: true });
const A = path.join(DIST, "assets");
fs.mkdirSync(path.join(A, "brand"), { recursive: true });
fs.cpSync(path.join(ROOT, "brand/fonts"), path.join(A, "fonts"), { recursive: true });
fs.cpSync(path.join(ROOT, "src/site/assets/gen"), path.join(A, "gen"), { recursive: true });
fs.rmSync(path.join(A, "gen", "manifest.json"));
fs.copyFileSync(path.join(ROOT, "brand/tokens.css"), path.join(A, "tokens.css"));
fs.copyFileSync(path.join(ROOT, "src/site/styles.css"), path.join(A, "styles.css"));
fs.copyFileSync(path.join(ROOT, "src/site/main.js"), path.join(A, "main.js"));
fs.writeFileSync(path.join(A, "brand/favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2F4A3A"/>${markSvg({ color: "#9CAF94", vein: "#2F4A3A" }).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>`);
fs.writeFileSync(path.join(A, "brand/logo.svg"), markSvg({ size: 64, color: "#6F8A6A", vein: "#FAF8F3" }));
if (fs.existsSync(path.join(ROOT, "src/site/assets/gen/apple-touch-icon.png"))) fs.renameSync(path.join(A, "gen/apple-touch-icon.png"), path.join(A, "brand/apple-touch-icon.png"));

let html = renderPage({ site, catalog, manifest, kitMath });
fs.writeFileSync(path.join(DIST, "index.html"), html);
for (const [file, content] of Object.entries(legalPages(site))) fs.writeFileSync(path.join(DIST, file), content);
fs.writeFileSync(path.join(DIST, "404.html"), `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Página não encontrada — ${site.brand.name}</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/assets/styles.css"></head><body><main class="legal-page"><h1>Página não encontrada</h1><p>O endereço pode ter mudado.</p><p><a class="btn btn-primary" href="/">Ir para a página inicial</a></p></main></body></html>`);

// SEO
const base = site.site.url ? site.site.url.replace(/\/$/, "") : "";
fs.writeFileSync(path.join(DIST, "robots.txt"), `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ""}`);
if (base) fs.writeFileSync(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url></urlset>\n`);

// Cabeçalhos de segurança e cache (Cloudflare Pages lê o arquivo _headers).
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${crypto.createHash("sha256").update(m[1]).digest("base64")}'`);
// Só libera domínios de analytics que estiverem de fato configurados em site.analytics.
const an = site.analytics || {};
const ga = !!an.ga4MeasurementId, meta = !!an.metaPixelId, cf = !!an.cloudflareBeaconToken;
const src = (...xs) => xs.filter(Boolean).join(" ");
const csp = [
  "default-src 'self'",
  src("script-src 'self'", ...inline, ga && "https://www.googletagmanager.com", meta && "https://connect.facebook.net", cf && "https://static.cloudflareinsights.com"),
  "style-src 'self'",
  src("img-src 'self' data:", meta && "https://www.facebook.com", ga && "https://www.google-analytics.com"),
  "font-src 'self'",
  src("connect-src 'self'", ga && "https://*.google-analytics.com https://*.analytics.google.com", meta && "https://www.facebook.com", cf && "https://cloudflareinsights.com"),
  "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'", "object-src 'none'",
].join("; ");
fs.writeFileSync(path.join(DIST, "_headers"), `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Strict-Transport-Security: max-age=31536000
  X-Frame-Options: DENY
  Cross-Origin-Opener-Policy: same-origin

/assets/*
  Cache-Control: public, max-age=86400

/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`);

const size = (dir) => fs.readdirSync(dir, { withFileTypes: true }).reduce((s, d) => s + (d.isDirectory() ? size(path.join(dir, d.name)) : fs.statSync(path.join(dir, d.name)).size), 0);
console.log(`✓ dist/ gerado — ${Math.round(size(DIST) / 1024)} KB · kit: soma ${sumCents / 100} → ${catalog.kit.priceCents / 100} (economia ${savingCents / 100}, ${kitMath.savingPct}%)`);
const pending = [...catalog.products, catalog.kit].filter((p) => p.status !== "published" || !p.checkoutUrl).map((p) => p.id);
if (pending.length) console.log(`ℹ Botões em "Em breve" (status ≠ published ou sem checkoutUrl): ${pending.join(", ")}`);

// Aviso: vender exige identificação do fornecedor (Decreto 7.962/2013, art. 2º).
const sells = [...catalog.products, catalog.kit].some((p) => p.status === "published" && p.checkoutUrl);
const missing = ["legalName", "document", "address", "email"].filter((k) => !String(site.business[k] || "").trim());
if (sells && missing.length) console.warn(`⚠ Há produtos à venda, mas faltam dados do fornecedor em config/site.json → business: ${missing.join(", ")} (Decreto 7.962/2013).`);
