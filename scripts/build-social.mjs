// Gera fotos de perfil (Instagram/TikTok/YouTube/WhatsApp) em brand/social/.
// Uso: npm run social
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { launch } from "./lib/chrome.mjs";
import { markSvg } from "../src/shared/brand.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "brand", "social");
const TMP = path.join(ROOT, "private", "build", "social.html");
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.dirname(TMP), { recursive: true });

const tokens = pathToFileURL(path.join(ROOT, "brand", "tokens.css")).href;

// Fotos de perfil são cortadas em círculo: o conteúdo fica dentro de ~62% do diâmetro.
const variants = [
  { file: "perfil-folha-verde.png", bg: "var(--forest)", mark: "var(--beige)", vein: "var(--forest)" },
  { file: "perfil-folha-bege.png", bg: "var(--beige)", mark: "var(--forest)", vein: "var(--beige)" },
  { file: "perfil-folha-salvia.png", bg: "var(--sage-mist)", mark: "var(--forest)", vein: "var(--sage-mist)" },
  { file: "perfil-nome-verde.png", bg: "var(--forest)", mark: "var(--sage)", vein: "var(--forest)", word: "var(--paper)" },
];

const html = (v) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link rel="stylesheet" href="${tokens}">
<style>
  html,body{margin:0}
  .a{width:1080px;height:1080px;background:${v.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px}
  .a svg{display:block}
  .w{font-family:var(--font-display,"Fraunces"),serif;font-weight:500;font-size:150px;line-height:1;letter-spacing:-.02em;color:${v.word || "transparent"};margin-top:-8px}
</style></head><body>
<div class="a" id="a">${markSvg({ size: v.word ? 520 : 780, color: v.mark, vein: v.vein })}${v.word ? `<div class="w">sálvia</div>` : ""}</div>
</body></html>`;

const browser = await launch();
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1080 });
  for (const v of variants) {
    fs.writeFileSync(TMP, html(v));
    await page.goto(pathToFileURL(TMP).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await (await page.$("#a")).screenshot({ path: path.join(OUT, v.file), type: "png" });
    console.log("✓ brand/social/" + v.file);
  }
} finally {
  await browser.close();
}
