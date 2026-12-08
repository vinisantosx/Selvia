// Gera os PDFs dos e-books em private/ebooks (pasta fora do site público).
// Uso: node scripts/build-ebooks.mjs [id-do-livro]
// Dois passes: o primeiro descobre em que página cai cada capítulo (pelos links do sumário);
// o segundo grava o PDF final com os números corretos no sumário.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { PDFDocument, PDFName, PDFArray, PDFDict, PDFRef, PDFString, PDFHexString } from "pdf-lib";
import { launch } from "./lib/chrome.mjs";
import { renderBook } from "../src/ebooks/template.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BUILD = path.join(ROOT, "private", "build");
const OUT = path.join(ROOT, "private", "ebooks");
fs.mkdirSync(BUILD, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const only = process.argv[2];
const books = ["projeto-15-dias", "planejamento-alimentar-30-dias", "desafio-habitos-30-dias", "pilates-do-zero"].filter((b) => !only || b === only);

/** Lê as anotações de link de uma página e devolve o índice (0-based) da página de destino de cada uma, na ordem visual. */
function linkTargets(pdf, pageIndex) {
  const pages = pdf.getPages();
  const refToIndex = new Map(pages.map((p, i) => [p.ref.toString(), i]));
  const ctx = pdf.context;
  // Destinos nomeados (se houver)
  const named = new Map();
  const names = pdf.catalog.lookupMaybe(PDFName.of("Names"), PDFDict);
  const destsTree = names?.lookupMaybe(PDFName.of("Dests"), PDFDict);
  const walk = (node) => {
    if (!node) return;
    const arr = node.lookupMaybe(PDFName.of("Names"), PDFArray);
    if (arr) for (let i = 0; i < arr.size(); i += 2) named.set(arr.lookup(i).decodeText?.() ?? arr.lookup(i).toString(), arr.lookup(i + 1));
    const kids = node.lookupMaybe(PDFName.of("Kids"), PDFArray);
    if (kids) for (let i = 0; i < kids.size(); i++) walk(kids.lookup(i, PDFDict));
  };
  walk(destsTree);
  const oldDests = pdf.catalog.lookupMaybe(PDFName.of("Dests"), PDFDict);

  const resolveDest = (d) => {
    if (!d) return null;
    if (d instanceof PDFString || d instanceof PDFHexString) d = named.get(d.decodeText());
    else if (d instanceof PDFName) d = oldDests?.lookup(d);
    if (d instanceof PDFDict) d = d.lookup(PDFName.of("D"));
    if (d instanceof PDFRef) d = ctx.lookup(d);
    if (d instanceof PDFArray) {
      const pageRef = d.get(0);
      return refToIndex.get(pageRef.toString()) ?? null;
    }
    return null;
  };

  const annots = pages[pageIndex].node.Annots();
  const out = [];
  if (!annots) return out;
  for (let i = 0; i < annots.size(); i++) {
    const a = annots.lookup(i, PDFDict);
    if (a.lookup(PDFName.of("Subtype"))?.toString() !== "/Link") continue;
    let dest = a.lookup(PDFName.of("Dest"));
    const action = a.lookupMaybe(PDFName.of("A"), PDFDict);
    if (!dest && action) dest = action.lookup(PDFName.of("D"));
    const rect = a.lookupMaybe(PDFName.of("Rect"), PDFArray);
    const top = rect ? rect.lookup(3).asNumber() : 0;
    out.push({ top, target: resolveDest(dest) });
  }
  return out.sort((a, b) => b.top - a.top).map((o) => o.target);
}

async function renderPdf(browser, htmlFile) {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(htmlFile).href, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
  await page.close();
  return buf;
}

const browser = await launch();
const report = [];
try {
  for (const id of books) {
    const mod = await import(pathToFileURL(path.join(ROOT, "content", "ebooks", `${id}.mjs`)).href);
    const book = mod.default;
    let html = renderBook(book);
    const htmlFile = path.join(BUILD, `${id}.html`);
    fs.writeFileSync(htmlFile, html);

    // Passe 1
    const first = await PDFDocument.load(await renderPdf(browser, htmlFile));
    // O sumário é a 3ª página (capa, créditos, sumário). Pode ocupar mais de uma página.
    let targets = [];
    for (let p = 2; p < Math.min(5, first.getPageCount()) && targets.length < book.chapters.length; p++) {
      targets = targets.concat(linkTargets(first, p).filter((t) => t !== null));
    }
    if (targets.length !== book.chapters.length) {
      throw new Error(`${id}: esperava ${book.chapters.length} links no sumário, encontrei ${targets.length}.`);
    }
    book.chapters.forEach((c, i) => {
      html = html.replace(`<span class="p" data-for="${c.id}"></span>`, `<span class="p" data-for="${c.id}">${targets[i] + 1}</span>`);
    });
    fs.writeFileSync(htmlFile, html);

    // Passe 2
    const finalBuf = await renderPdf(browser, htmlFile);
    const pdf = await PDFDocument.load(finalBuf);
    pdf.setTitle(`${book.plainTitle}`);
    pdf.setAuthor("Sálvia");
    pdf.setSubject(book.subtitle);
    pdf.setLanguage("pt-BR");
    pdf.setCreator("Sálvia — build-ebooks");
    pdf.setProducer("Sálvia");
    const bytes = await pdf.save();
    const outFile = path.join(OUT, `${id}.pdf`);
    fs.writeFileSync(outFile, bytes);
    report.push({ id, pages: pdf.getPageCount(), kb: Math.round(bytes.length / 1024) });
    console.log(`✓ ${id}: ${pdf.getPageCount()} páginas, ${Math.round(bytes.length / 1024)} KB`);
  }
} finally {
  await browser.close();
}
fs.writeFileSync(path.join(OUT, "build-report.json"), JSON.stringify({ generatedAt: new Date().toISOString(), books: report }, null, 2));
