// Elementos gráficos da marca reutilizados no site e nos e-books.

/** Símbolo: folha de sálvia com nervura — sugere crescimento e leveza. */
export function markSvg({ size = 40, color = "currentColor", vein = null, title = "" } = {}) {
  const v = vein ?? color;
  return `<svg class="mark" width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"${title ? ` role="img" aria-label="${title}"` : ' aria-hidden="true"'}>
  <path d="M12 52C12 29 27 12 52 12C52 35 35 52 12 52Z" fill="${color}"/>
  <path d="M15 49L41 23M24 40l-1-10M31 33l-1-9M24 40l10 0M31 33l9 0" stroke="${v}" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
</svg>`;
}

/** Logotipo horizontal: símbolo + nome em Fraunces. */
export function logoHtml({ name = "Sálvia", color = "var(--forest)", markColor = "var(--sage-deep)", size = 34, tagline = "" } = {}) {
  return `<span class="logo" style="--logo-color:${color}">
  ${markSvg({ size, color: markColor, vein: "var(--paper)" })}
  <span class="logo-text"><span class="logo-name">${name.toLowerCase()}</span>${tagline ? `<span class="logo-tag">${tagline}</span>` : ""}</span>
</span>`;
}

export const formatBRL = (cents) =>
  (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const escapeHtml = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Identificação do fornecedor (Decreto 7.962/2013, art. 2º, I): "CPF 000…" ou "CNPJ 00…".
 *  Sem CNPJ, a pessoa física informa o CPF. Tipo deduzido pelo nº de dígitos quando documentType não vier. */
export function docLabel(b = {}) {
  const doc = String(b.document || "").trim();
  if (!doc) return "[CPF ou CNPJ]";
  const type = b.documentType || (doc.replace(/\D/g, "").length === 14 ? "CNPJ" : "CPF");
  return `${type} ${doc}`;
}
