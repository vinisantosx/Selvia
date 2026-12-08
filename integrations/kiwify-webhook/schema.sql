-- Banco D1 do webhook Kiwify (opcional). Aplicar com:
--   npx wrangler d1 execute salvia-vendas --remote --file=schema.sql
CREATE TABLE IF NOT EXISTS webhook_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  order_status TEXT,
  product_id TEXT,
  product_name TEXT,
  customer_email TEXT,
  received_at TEXT NOT NULL,
  UNIQUE (order_id, event_type)
);
CREATE TABLE IF NOT EXISTS orders (
  order_id TEXT PRIMARY KEY,
  product_id TEXT,
  product_name TEXT,
  customer_email TEXT,
  status TEXT,
  access TEXT,           -- active | revoked (informativo; o acesso real é controlado pela Kiwify)
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);
