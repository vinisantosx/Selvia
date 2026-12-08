// Testes do build do site e dos PDFs. Rodar: npm test (exige PDFs e imagens já gerados).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { PDFDocument } from "pdf-lib";
import { launch } from "../lib/chrome.mjs";
import { findPage } from "../lib/pdf-pages.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "config/products.json"), "utf8"));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "salvia-"));
const build = (out, cfg) => spawnSync(process.execPath, ["--no-warnings", "scripts/build-site.mjs"], { cwd: ROOT, env: { ...process.env, SITE_OUT: out, ...(cfg ? { PRODUCTS_CONFIG: cfg } : {}) }, encoding: "utf8" });

// Configuração de teste: todos publicados com URLs fictícias SOMENTE para o teste (não são links reais).
const fixture = structuredClone(catalog);
fixture.checkoutHosts = ["checkout.example.test"]; // domínio fictício, só para o teste
for (const p of [...fixture.products, fixture.kit]) { p.status = "published"; p.checkoutUrl = `https://checkout.example.test/${p.id}`; }
const fixtureFile = path.join(tmp, "products.test.json");
fs.writeFileSync(fixtureFile, JSON.stringify(fixture));

test("config padrão: só links de checkout cadastrados e de host permitido", () => {
  const out = path.join(tmp, "default");
  const r = build(out);
  assert.equal(r.status, 0, r.stderr);
  const html = fs.readFileSync(path.join(out, "index.html"), "utf8");
  const sold = [...catalog.products, catalog.kit].filter((p) => p.status === "published" && p.checkoutUrl);
  for (const p of sold) {
    assert.ok(catalog.checkoutHosts.includes(new URL(p.checkoutUrl).hostname), p.id);
    assert.ok(html.includes(p.checkoutUrl), p.id);
  }
  assert.equal((html.match(/is-soon/g) || []).length, 5 - sold.length);
});

test("economia do kit calculada dos preços reais", () => {
  const html = fs.readFileSync(path.join(tmp, "default", "index.html"), "utf8");
  const sum = catalog.kit.includes.reduce((s, id) => s + catalog.products.find((p) => p.id === id).priceCents, 0);
  const fmt = (c) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  assert.ok(html.includes(fmt(sum)), "soma dos individuais");
  assert.ok(html.includes(fmt(catalog.kit.priceCents)), "preço do kit");
  assert.ok(html.includes(fmt(sum - catalog.kit.priceCents)), "economia");
  assert.ok(!/de R\$|por apenas|últimas unidades|só hoje/i.test(html), "sem preço anterior fictício ou escassez");
});

test("dist não contém PDFs nem a pasta private", () => {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  const files = walk(path.join(tmp, "default"));
  assert.equal(files.filter((f) => f.endsWith(".pdf")).length, 0);
  assert.ok(!files.some((f) => f.includes("private")));
});

test("config inválida (http, publicado sem link) é recusada", () => {
  const bad = structuredClone(catalog); bad.products[0].checkoutUrl = "http://inseguro.test"; bad.products[1].status = "published"; bad.products[1].checkoutUrl = "";
  const f = path.join(tmp, "bad.json"); fs.writeFileSync(f, JSON.stringify(bad));
  const r = build(path.join(tmp, "bad"), f);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /https/);
  assert.match(r.stderr, /publicado sem checkoutUrl/);
});

test("checkout só aceita domínios de checkoutHosts, sem credenciais nem porta", () => {
  for (const url of ["https://pagamento-falso.test/x", "https://user:senha@checkout.example.test/x", "https://checkout.example.test:8443/x", "https://checkout.example.test.golpe.test/x"]) {
    const bad = structuredClone(fixture); bad.products[0].checkoutUrl = url;
    const f = path.join(tmp, "host.json"); fs.writeFileSync(f, JSON.stringify(bad));
    const r = build(path.join(tmp, "host"), f);
    assert.equal(r.status, 1, url);
    assert.match(r.stderr, /checkoutHosts|usuário, senha ou porta/, url);
  }
});

test("_headers: COOP presente e CSP sem domínios de analytics não configurados", () => {
  const out = path.join(tmp, "default");
  const h = fs.readFileSync(path.join(out, "_headers"), "utf8");
  assert.match(h, /Cross-Origin-Opener-Policy: same-origin/);
  assert.match(h, /frame-ancestors .none./);
  for (const d of ["googletagmanager", "facebook", "cloudflareinsights", "google-analytics"]) assert.doesNotMatch(h, new RegExp(d), d);
});

test("com links configurados: cada botão vai ao checkout certo, com UTM e evento de checkout", async () => {
  const out = path.join(tmp, "published");
  const r = build(out, fixtureFile);
  assert.equal(r.status, 0, r.stderr);
  const server = http.createServer((req, res) => {
    const p = path.join(out, new URL(req.url, "http://x").pathname.replace(/\/$/, "/index.html"));
    if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
    const t = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" }[path.extname(p)] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": t }); fs.createReadStream(p).pipe(res);
  }).listen(0);
  const port = server.address().port;
  const browser = await launch();
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`http://localhost:${port}/?utm_source=tiktok&utm_campaign=lancamento`, { waitUntil: "networkidle0" });
    const links = await page.$$eval("a[data-checkout]", (as) => as.map((a) => ({ id: a.dataset.checkout, href: a.href })));
    const expected = [...fixture.products.map((p) => p.id), fixture.kit.id];
    assert.deepEqual([...new Set(links.map((l) => l.id))].sort(), expected.sort());
    for (const l of links) {
      const u = new URL(l.href);
      assert.equal(u.origin + u.pathname, `https://checkout.example.test/${l.id}`);
      assert.equal(u.searchParams.get("utm_source"), "tiktok");
      assert.equal(u.searchParams.get("utm_campaign"), "lancamento");
    }
    // Clique sem navegar: confere o evento de mensuração.
    await page.evaluate(() => document.addEventListener("click", (e) => e.preventDefault(), true));
    await page.click('a[data-checkout="kit-completo"]');
    const ev = await page.evaluate(() => window.dataLayer.filter((e) => e.event === "begin_checkout"));
    assert.equal(ev.length, 1);
    assert.equal(ev[0].product, "kit-completo");
    assert.equal(ev[0].value, fixture.kit.priceCents / 100);
    // Sem rolagem horizontal no celular e sem banner de cookies (nenhuma ferramenta com cookie configurada).
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
    assert.equal(await page.$eval("#consent", (e) => e.hidden), true);
  } finally { await browser.close(); server.close(); }
});

test("PDFs: existem, têm metadados, aviso de responsabilidade e referências", async () => {
  const browser = await launch();
  try {
    for (const p of catalog.products) {
      const file = path.join(ROOT, "private/ebooks", p.pdf);
      assert.ok(fs.existsSync(file), `${p.pdf} ausente`);
      const doc = await PDFDocument.load(fs.readFileSync(file));
      assert.ok(doc.getPageCount() >= 30, `${p.id}: poucas páginas`);
      assert.ok(doc.getTitle()?.length > 5, `${p.id}: sem título`);
      assert.ok(await findPage(browser, file, "não substitui", 2), `${p.id}: sem aviso`);
      assert.ok(await findPage(browser, file, "Fontes consultadas", 4), `${p.id}: sem referências`);
    }
  } finally { await browser.close(); }
});
