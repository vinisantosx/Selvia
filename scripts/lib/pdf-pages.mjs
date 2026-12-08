// Renderiza páginas de um PDF em PNG usando pdf.js dentro do Chrome (para revisão e mockups).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PDFJS = pathToFileURL(path.join(ROOT, "node_modules/pdfjs-dist/build/pdf.min.mjs")).href;
const WORKER = pathToFileURL(path.join(ROOT, "node_modules/pdfjs-dist/build/pdf.worker.min.mjs")).href;

/** Renderiza as páginas (1-based) do PDF. Retorna buffers PNG. */
export async function renderPages(browser, pdfFile, pages, { width = 900 } = {}) {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(path.join(ROOT, "scripts/lib/blank.html")).href);
  const data = fs.readFileSync(pdfFile).toString("base64");
  const out = [];
  for (const n of pages) {
    const dims = await page.evaluate(async ({ PDFJS, WORKER, data, n, width }) => {
      const pdfjs = await import(PDFJS);
      pdfjs.GlobalWorkerOptions.workerSrc = WORKER;
      window.__doc ??= await pdfjs.getDocument({ data: Uint8Array.from(atob(data), (c) => c.charCodeAt(0)) }).promise;
      const p = await window.__doc.getPage(n);
      const vp0 = p.getViewport({ scale: 1 });
      const vp = p.getViewport({ scale: width / vp0.width });
      const c = document.getElementById("c");
      c.width = vp.width; c.height = vp.height;
      await p.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
      return { w: Math.round(vp.width), h: Math.round(vp.height), total: window.__doc.numPages };
    }, { PDFJS, WORKER, data, n, width });
    await page.setViewport({ width: dims.w, height: dims.h });
    const el = await page.$("#c");
    out.push({ n, png: Buffer.from(await el.screenshot({ type: "png" })), total: dims.total });
  }
  await page.close();
  return out;
}

/** Procura a primeira página (1-based, a partir de `from`) cujo texto contém `needle`. */
export async function findPage(browser, pdfFile, needle, from = 4) {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(path.join(ROOT, "scripts/lib/blank.html")).href);
  const data = fs.readFileSync(pdfFile).toString("base64");
  const n = await page.evaluate(async ({ PDFJS, WORKER, data, needle, from }) => {
    const pdfjs = await import(PDFJS);
    pdfjs.GlobalWorkerOptions.workerSrc = WORKER;
    const doc = await pdfjs.getDocument({ data: Uint8Array.from(atob(data), (c) => c.charCodeAt(0)) }).promise;
    const norm = (s) => s.replace(/\s+/g, " ").toLowerCase();
    for (let i = from; i <= doc.numPages; i++) {
      const tc = await (await doc.getPage(i)).getTextContent();
      if (norm(tc.items.map((t) => t.str).join(" ")).includes(norm(needle))) return i;
    }
    return null;
  }, { PDFJS, WORKER, data, needle, from });
  await page.close();
  return n;
}
