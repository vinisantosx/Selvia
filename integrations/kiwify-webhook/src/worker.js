// Cloudflare Worker — recebe webhooks de vendas da Kiwify.
// OPCIONAL: a entrega dos materiais é feita pela área de membros da Kiwify. Este worker só registra
// transações (compras, reembolsos, chargebacks) num banco D1 para conferência, relatórios e suporte.
//
// Segurança:
// - Verifica a assinatura: query param `signature` = HMAC-SHA1 (hex) do corpo BRUTO com o token do webhook.
// - Compara em tempo constante; aceita token anterior durante a rotação (KIWIFY_WEBHOOK_TOKEN_PREVIOUS).
// - Idempotente: cada par (order_id, webhook_event_type) é processado uma única vez.
// - Não confia em nada vindo do navegador; só eventos assinados alteram o status.

const MAX_BODY = 256 * 1024;
const enc = new TextEncoder();

export async function hmacSha1Hex(key, bytes) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", k, bytes));
  return [...sig].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function verifySignature(bytes, signature, tokens) {
  if (!signature || !/^[0-9a-f]{40}$/i.test(signature)) return false;
  for (const t of tokens.filter(Boolean)) {
    if (safeEqual(await hmacSha1Hex(t, bytes), signature.toLowerCase())) return true;
  }
  return false;
}

/** Normaliza o payload. Só order_id, order_status e webhook_event_type são documentados no corpo do webhook;
 *  os demais campos são lidos de forma tolerante — confirme o formato real com "Testar Webhook" no painel. */
export function normalize(p) {
  const product = p.Product || p.product || {};
  const customer = p.Customer || p.customer || {};
  return {
    orderId: String(p.order_id || p.id || ""),
    event: String(p.webhook_event_type || ""),
    status: String(p.order_status || p.status || ""),
    productId: String(product.product_id || product.id || ""),
    productName: String(product.product_name || product.name || "").slice(0, 200),
    email: String(customer.email || "").toLowerCase().slice(0, 254),
  };
}

const ACCESS = { order_approved: "active", order_refunded: "revoked", chargeback: "revoked", subscription_canceled: "revoked" };

export async function handle(request, env, now = () => new Date().toISOString()) {
  const url = new URL(request.url);
  if (url.pathname !== "/webhooks/kiwify") return new Response("Not found", { status: 404 });
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });

  const len = Number(request.headers.get("content-length") || 0);
  if (len > MAX_BODY) return new Response("Payload too large", { status: 413 });
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (bytes.byteLength > MAX_BODY) return new Response("Payload too large", { status: 413 });

  const ok = await verifySignature(bytes, url.searchParams.get("signature"), [env.KIWIFY_WEBHOOK_TOKEN, env.KIWIFY_WEBHOOK_TOKEN_PREVIOUS]);
  if (!ok) return new Response("Invalid signature", { status: 401 });

  let payload;
  try { payload = JSON.parse(new TextDecoder().decode(bytes)); } catch { return new Response("Bad JSON", { status: 400 }); }
  const e = normalize(payload);
  if (!e.orderId || !e.event) return new Response("Missing fields", { status: 400 });

  // Idempotência: INSERT OR IGNORE na chave única (order_id, event_type).
  const res = await env.DB.prepare(
    "INSERT OR IGNORE INTO webhook_events (order_id, event_type, order_status, product_id, product_name, customer_email, received_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
  ).bind(e.orderId, e.event, e.status, e.productId, e.productName, e.email, now()).run();

  if (!res.meta || res.meta.changes === 0) return new Response(JSON.stringify({ ok: true, duplicate: true }), { status: 200, headers: { "Content-Type": "application/json" } });

  const access = ACCESS[e.event];
  await env.DB.prepare(
    `INSERT INTO orders (order_id, product_id, product_name, customer_email, status, access, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(order_id) DO UPDATE SET status = excluded.status, access = COALESCE(excluded.access, orders.access), updated_at = excluded.updated_at,
       product_id = COALESCE(NULLIF(excluded.product_id, ''), orders.product_id), product_name = COALESCE(NULLIF(excluded.product_name, ''), orders.product_name),
       customer_email = COALESCE(NULLIF(excluded.customer_email, ''), orders.customer_email)`
  ).bind(e.orderId, e.productId, e.productName, e.email, e.status, access ?? null, now()).run();

  return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { "Content-Type": "application/json" } });
}

export default { fetch: (request, env) => handle(request, env) };
