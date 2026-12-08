// Localiza o Chrome/Edge instalado e abre o puppeteer-core (sem baixar navegador).
import fs from "node:fs";
import puppeteer from "puppeteer-core";

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);

export function chromePath() {
  const p = CANDIDATES.find((c) => fs.existsSync(c));
  if (!p) throw new Error("Chrome/Edge não encontrado. Defina CHROME_PATH.");
  return p;
}

export const launch = () => puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--allow-file-access-from-files", "--font-render-hinting=none"] });
