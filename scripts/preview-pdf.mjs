// Gera uma folha de contato (PNG) com miniaturas das páginas de um PDF, para revisão.
// Uso: node scripts/preview-pdf.mjs private/ebooks/x.pdf saida.png [inicio] [fim] [colunas]
import fs from "node:fs";
import { launch } from "./lib/chrome.mjs";
import { renderPages } from "./lib/pdf-pages.mjs";
const [pdf, out, a = "1", b = "999", cols = "6"] = process.argv.slice(2);
const browser = await launch();
const probe = await renderPages(browser, pdf, [1], { width: 50 });
const total = probe[0].total;
const list = []; for (let i = +a; i <= Math.min(+b, total); i++) list.push(i);
const imgs = await renderPages(browser, pdf, list, { width: 420 });
const page = await browser.newPage();
await page.setViewport({ width: 1800, height: 800 });
await page.setContent(`<body style="margin:0;background:#888;display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;padding:8px">${imgs.map((i) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/png;base64,${i.png.toString("base64")}"><figcaption style="font:12px sans-serif;color:#fff">${i.n}</figcaption></figure>`).join("")}</body>`);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log(`${list.length} de ${total} páginas → ${out}`);
