import { test } from "node:test";
import assert from "node:assert/strict";
import { handle, hmacSha1Hex, verifySignature, safeEqual } from "../src/worker.js";

// Vetor oficial da documentação da Kiwify (api-reference/webhooks/receiving).
const TOKEN = "kiwify-token-de-teste";
const BODY = '{"order_id":"9b1c2d3e-0000-4000-8000-000000000001","order_status":"paid","webhook_event_type":"order_approved"}';
const SIG = "bf18f352a4f981b91dfa3f6d8742a81080ab8c86";

/** D1 falso em memória com a mesma semântica de UNIQUE / INSERT OR IGNORE usada pelo worker. */
function fakeDB() {
  const events = new Set(); const orders = new Map();
  return {
    events, orders,
    prepare(sql) {
      return { bind: (...a) => ({ run: async () => {
        if (sql.includes("webhook_events")) {
          const key = a[0] + "|" + a[1];
          if (events.has(key)) return { meta: { changes: 0 } };
          events.add(key); return { meta: { changes: 1 } };
        }
        const prev = orders.get(a[0]) || {};
        orders.set(a[0], { ...prev, status: a[4], access: a[5] ?? prev.access });
        return { meta: { changes: 1 } };
      } }) };
    },
  };
}
const req = (body, sig, method = "POST") => new Request(`https://w.example/webhooks/kiwify${sig !== null ? `?signature=${sig}` : ""}`, { method, body: method === "POST" ? body : undefined, headers: { "Content-Type": "application/json" } });
const sign = (b) => hmacSha1Hex(TOKEN, new TextEncoder().encode(b));

test("HMAC-SHA1 confere com o vetor oficial da Kiwify", async () => {
  assert.equal(await sign(BODY), SIG);
});

test("assinatura válida → 200 e pedido registrado como ativo", async () => {
  const env = { KIWIFY_WEBHOOK_TOKEN: TOKEN, DB: fakeDB() };
  const r = await handle(req(BODY, SIG), env);
  assert.equal(r.status, 200);
  assert.deepEqual(env.DB.orders.get("9b1c2d3e-0000-4000-8000-000000000001"), { status: "paid", access: "active" });
});

test("assinatura inválida, ausente ou de outro corpo → 401", async () => {
  const env = { KIWIFY_WEBHOOK_TOKEN: TOKEN, DB: fakeDB() };
  assert.equal((await handle(req(BODY, "0".repeat(40)), env)).status, 401);
  assert.equal((await handle(req(BODY, null), env)).status, 401);
  assert.equal((await handle(req(BODY.replace("paid", "refunded"), SIG), env)).status, 401);
  assert.equal(env.DB.events.size, 0);
});

test("corpo re-serializado (espaços diferentes) não passa: a assinatura usa os bytes brutos", async () => {
  const env = { KIWIFY_WEBHOOK_TOKEN: TOKEN, DB: fakeDB() };
  const reserialized = JSON.stringify(JSON.parse(BODY), null, 1);
  assert.equal((await handle(req(reserialized, SIG), env)).status, 401);
});

test("evento duplicado não é processado duas vezes", async () => {
  const env = { KIWIFY_WEBHOOK_TOKEN: TOKEN, DB: fakeDB() };
  await handle(req(BODY, SIG), env);
  const r2 = await handle(req(BODY, SIG), env);
  assert.equal(r2.status, 200);
  assert.equal((await r2.json()).duplicate, true);
  assert.equal(env.DB.events.size, 1);
});

test("reembolso depois da compra marca acesso como revogado", async () => {
  const env = { KIWIFY_WEBHOOK_TOKEN: TOKEN, DB: fakeDB() };
  await handle(req(BODY, SIG), env);
  const refund = BODY.replace('"paid"', '"refunded"').replace("order_approved", "order_refunded");
  const r = await handle(req(refund, await sign(refund)), env);
  assert.equal(r.status, 200);
  assert.equal(env.DB.orders.get("9b1c2d3e-0000-4000-8000-000000000001").access, "revoked");
});

test("token anterior é aceito durante a rotação", async () => {
  const env = { KIWIFY_WEBHOOK_TOKEN: "novo-token", KIWIFY_WEBHOOK_TOKEN_PREVIOUS: TOKEN, DB: fakeDB() };
  assert.equal((await handle(req(BODY, SIG), env)).status, 200);
});

test("método, rota e JSON inválidos", async () => {
  const env = { KIWIFY_WEBHOOK_TOKEN: TOKEN, DB: fakeDB() };
  assert.equal((await handle(req(BODY, SIG, "GET"), env)).status, 405);
  assert.equal((await handle(new Request("https://w.example/outra", { method: "POST", body: BODY }), env)).status, 404);
  const bad = "{nao-e-json";
  assert.equal((await handle(req(bad, await sign(bad)), env)).status, 400);
});

test("comparação em tempo constante e formato da assinatura", async () => {
  assert.equal(safeEqual("abc", "abc"), true);
  assert.equal(safeEqual("abc", "abd"), false);
  assert.equal(safeEqual("abc", "abcd"), false);
  assert.equal(await verifySignature(new Uint8Array(), "xyz", [TOKEN]), false);
});
