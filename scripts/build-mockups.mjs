// Gera imagens comerciais a partir dos PDFs reais: capas, páginas de amostra, capa do kit e imagem de compartilhamento.
// Saída: src/site/assets/gen/ (versionável; não contém os PDFs).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { launch } from "./lib/chrome.mjs";
import { renderPages, findPage } from "./lib/pdf-pages.mjs";
import catalog from "../config/products.json" with { type: "json" };
import site from "../config/site.json" with { type: "json" };

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PDF = (id) => path.join(ROOT, "private", "ebooks", `${id}.pdf`);
const OUT = path.join(ROOT, "src", "site", "assets", "gen");
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// Páginas mostradas na landing (localizadas pelo texto, para não depender do número da página).
const SAMPLES = {
  "projeto-15-dias": [["Hoje não existe certo ou errado", "Dia 1 — exercícios com execução e respiração"], ["Fiz a sessão de hoje", "Dia 1 — alimentação, desafio e checklist"], ["Calendário de 15 dias", "Calendário de acompanhamento"]],
  "planejamento-alimentar-30-dias": [["Feijão de todo dia", "Receitas práticas"], ["Lanche Jantar", "Cardápio ilustrativo de 30 dias"], ["Verduras e legumes", "Lista de compras por categoria"]],
  "desafio-habitos-30-dias": [["Anote, ao fim do dia, como foram suas horas", "Um dia do desafio"], ["Rastreador de hábitos", "Rastreador de hábitos"], ["Plano de continuidade — próximos 30 dias", "Plano de continuidade"]],
  "pilates-do-zero": [["Shoulder bridge", "Ficha ilustrada de movimento"], ["Sequência A — Despertar", "Sequências introdutórias"], ["Movimentos em um olhar", "Glossário ilustrado"]],
};

const toWebp = async (browser, png, file, width) => {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 10 });
  await page.setContent(`<body style="margin:0"><img id="i" style="display:block;width:${width}px" src="data:image/png;base64,${png.toString("base64")}"></body>`);
  const el = await page.$("#i");
  await el.screenshot({ path: file, type: "webp", quality: 84 });
  await page.close();
};

const browser = await launch();
const manifest = { generatedAt: new Date().toISOString(), products: {} };
try {
  for (const p of catalog.products) {
    const pdf = PDF(p.id);
    if (!fs.existsSync(pdf)) throw new Error(`PDF ausente: ${pdf}. Rode npm run build:ebooks.`);
    const [cover] = await renderPages(browser, pdf, [1], { width: 900 });
    fs.writeFileSync(path.join(OUT, `${p.id}-cover.png`), cover.png);
    await toWebp(browser, cover.png, path.join(OUT, `${p.id}-cover.webp`), 600);
    const samples = [];
    for (const [needle, caption] of SAMPLES[p.id]) {
      const n = await findPage(browser, pdf, needle);
      if (!n) throw new Error(`${p.id}: texto "${needle}" não encontrado no PDF`);
      const [img] = await renderPages(browser, pdf, [n], { width: 900 });
      const file = `${p.id}-p${n}.webp`;
      await toWebp(browser, img.png, path.join(OUT, file), 560);
      samples.push({ file, page: n, caption });
    }
    manifest.products[p.id] = { cover: `${p.id}-cover.webp`, coverPng: `${p.id}-cover.png`, pages: cover.total, samples };
    console.log(`✓ ${p.id}: capa + ${samples.map((s) => "p" + s.page).join(", ")} (${cover.total} páginas)`);
  }

  // Capa do kit e imagem de compartilhamento (Open Graph), compostas com as capas reais.
  const img = (id) => `data:image/png;base64,${fs.readFileSync(path.join(OUT, `${id}-cover.png`)).toString("base64")}`;
  const ids = catalog.products.sort((a, b) => a.order - b.order).map((p) => p.id);
  const fonts = pathToFileURL(path.join(ROOT, "brand", "tokens.css")).href;
  const compose = async (w, h, inner, file, type = "png") => {
    const page = await browser.newPage();
    await page.setViewport({ width: w, height: h });
    const tmp = path.join(ROOT, "private", "build", `compose-${file}.html`);
    fs.mkdirSync(path.dirname(tmp), { recursive: true });
    fs.writeFileSync(tmp, `<html><head><meta charset="utf-8"><link rel="stylesheet" href="${fonts}"><style>body{margin:0;width:${w}px;height:${h}px;overflow:hidden;font-family:var(--font-body)}</style></head><body>${inner}</body></html>`);
    await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(OUT, file), type, ...(type === "png" ? {} : { quality: 88 }) });
    await page.close();
  };
  const fan = (scale) => ids.map((id, i) => `<img src="${img(id)}" style="position:absolute;width:${230 * scale}px;left:${(70 + i * 150) * scale}px;top:${(90 + (i % 2) * 26) * scale}px;transform:rotate(${(i - 1.5) * 5}deg);border-radius:${6 * scale}px;box-shadow:0 ${24 * scale}px ${50 * scale}px rgba(30,47,37,.28)">`).join("");
  await compose(1000, 1000, `<div style="position:relative;width:1000px;height:1000px;background:#EFE7DA">
    <div style="position:absolute;left:70px;right:70px;bottom:80px;font-family:var(--font-display);color:#2F4A3A"><div style="font:600 18px var(--font-body);letter-spacing:.2em;text-transform:uppercase;color:#6F8A6A">4 materiais digitais em PDF</div><div style="font-size:68px;line-height:1;margin-top:14px">${catalog.kit.name}</div></div>
    <div style="position:absolute;inset:0 0 230px 0">${fan(1)}</div></div>`, "kit-completo.png");
  await compose(1200, 630, `<div style="position:relative;width:1200px;height:630px;background:#2F4A3A;color:#F4EFE6">
    <div style="position:absolute;left:70px;top:0;bottom:0;width:500px;display:flex;flex-direction:column;justify-content:center">
      <div style="font:600 16px var(--font-body);letter-spacing:.22em;text-transform:uppercase;color:#9CAF94">${site.brand.name} · ${site.brand.tagline}</div>
      <div style="font-family:var(--font-display);font-size:58px;line-height:1.04;margin-top:22px">Sua melhor rotina começa com pequenas escolhas.</div>
      <div style="font-size:22px;line-height:1.45;margin-top:22px;color:#DDE5D7">Pilates para iniciantes, organização alimentar e hábitos saudáveis — no seu ritmo.</div>
    </div>
    <div style="position:absolute;left:560px;top:40px;width:760px;height:700px;transform:scale(.9);transform-origin:top left">${fan(1)}</div></div>`, "og-image.png");
  const { markSvg } = await import("../src/shared/brand.mjs");
  await compose(180, 180, `<div style="width:180px;height:180px;background:#2F4A3A;display:grid;place-items:center">${markSvg({ size: 120, color: "#9CAF94", vein: "#2F4A3A" })}</div>`, "apple-touch-icon.png");
  await toWebp(browser, fs.readFileSync(path.join(OUT, "kit-completo.png")), path.join(OUT, "kit-completo.webp"), 700);
  manifest.kit = { cover: "kit-completo.webp", coverPng: "kit-completo.png" };
  fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log("✓ kit-completo.png, og-image.png, manifest.json");
} finally {
  await browser.close();
}
