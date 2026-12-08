# Integração com a Kiwify

O site **não** processa pagamento nem entrega arquivos. Ele leva o visitante ao checkout da Kiwify. A Kiwify cobra, emite o acesso e entrega os PDFs na **área de membros** (acesso autenticado). Nenhum link de pagamento foi inventado: todos os `checkoutUrl` estão vazios e os botões mostram "Em breve" até você configurá-los.

## 0. Conta: dá para começar sem CNPJ

Segundo materiais publicados sobre a plataforma, a Kiwify aceita cadastro com **CPF**, desde que a conta bancária de saque esteja no mesmo CPF. Confirme no cadastro, porque eu não acessei o painel.
- A conta e os dados bancários são criados por você. Eu não crio contas nem preencho documentos.
- Vendendo como pessoa física, a renda é declarada no seu CPF (carnê-leão). Confirme com um contador.
- Depois de abrir um CNPJ, é possível trocar o titular nas plataformas.

**Por que a Kiwify é o "gateway" deste projeto:** ela cobra (Pix, cartão, boleto), emite o acesso e entrega o PDF em área protegida. Um gateway puro (Mercado Pago, Stripe, PagSeguro) só cobra. A entrega segura dos PDFs teria de ser construída e mantida por nós, com servidor, links temporários e reenvio de acesso. Isso dá mais custo e mais risco, sem vantagem nesta fase.

**Alternativas equivalentes** (também aceitam produtor com CPF; confira taxas e regras atuais em cada site): Hotmart e Eduzz. O site funciona com qualquer uma: basta colar o link de checkout em `checkoutUrl`. Os dados de UTM continuam sendo anexados ao link. O webhook deste projeto, porém, é específico da Kiwify.

## 1. Criar os produtos (feito por você no painel da Kiwify)

Crie **5 produtos** do tipo e-book/área de membros:

| Produto Kiwify | Arquivo(s) a enviar (de `private/ebooks/`) | Preço |
|---|---|---|
| Projeto 15 Dias | `projeto-15-dias.pdf` | R$ 29,90 |
| Planejamento Alimentar 30 Dias | `planejamento-alimentar-30-dias.pdf` | R$ 19,90 |
| Desafio de Hábitos 30 Dias | `desafio-habitos-30-dias.pdf` | R$ 14,90 |
| Pilates do Zero | `pilates-do-zero.pdf` | R$ 19,90 |
| Kit Completo Sálvia | os 4 arquivos | R$ 49,90 |

Recomendações:
- Entregue pela **área de membros**, não por link direto de arquivo. Os PDFs nunca devem ir para o site, Google Drive público ou link permanente.
- Use as capas de `src/site/assets/gen/<id>-cover.png` como imagem do produto.
- Na descrição do checkout, repita: material educativo, não substitui acompanhamento profissional, garantia de 7 dias.
- Prazo de garantia: 7 dias (o mesmo de `refundDays` em `config/site.json` e da página de reembolso).
- Preços na Kiwify e em `config/products.json` **devem ser iguais**: o site exibe o valor da configuração.

## 2. Ligar os links no site

Para cada produto, copie o link de checkout da Kiwify e edite `config/products.json`:

```json
{
  "id": "pilates-do-zero",
  "checkoutUrl": "https://pay.kiwify.com.br/SEU-CODIGO-REAL",
  "status": "published"
}
```

O kit fica em `"kit"`, com os mesmos dois campos.

**Proteção:** o build só aceita links cujo domínio esteja em `checkoutHosts`, no topo do mesmo arquivo. O padrão é `pay.kiwify.com.br`. Um link com outro domínio, usuário/senha ou porta faz o build falhar. Confira no painel se os seus links usam mesmo esse domínio; se trocar de plataforma (Hotmart, Eduzz), adicione o domínio dela ali. Depois:

```powershell
npm run build:site
```

Status possíveis:
- `draft`: o produto não aparece no site.
- `review`: o produto aparece com o botão "Em breve" desativado.
- `published`: o botão vira link, mas só se `checkoutUrl` começar com `https://`. Caso contrário, o build falha.

**UTMs:** o site guarda `utm_source/medium/campaign/content/term` da primeira visita da sessão (ou deduz a origem pelo referrer: Instagram, TikTok, Pinterest, YouTube, WhatsApp) e anexa esses parâmetros ao link do checkout. Confira no relatório de vendas da Kiwify se as UTMs aparecem.

## 3. Webhook (opcional)

**Não é necessário para entregar os produtos**, porque a Kiwify já libera a área de membros. Ele serve para manter um registro próprio de vendas e reembolsos, ou integrações futuras (e-mail, CRM). Está em `integrations/kiwify-webhook/` e **não foi publicado**.

O que ele faz:
- **Rota:** recebe `POST /webhooks/kiwify` (limite de 256 KB).
- **Autenticidade:** valida a assinatura **HMAC-SHA1** (hex) do corpo bruto, com o token do webhook como chave, enviada no parâmetro `?signature=`.
  - A comparação é em tempo constante.
  - Uma assinatura inválida recebe resposta 401.
  - Aceita `KIWIFY_WEBHOOK_TOKEN_PREVIOUS` durante uma troca de token.
- **Idempotência:** `UNIQUE(order_id, event_type)` com `INSERT OR IGNORE`. Reenvios devolvem 200 sem duplicar.
- **Status de acesso:** grava o pedido em `orders`.
  - `order_approved` → `active`.
  - `order_refunded`, `chargeback` e `subscription_canceled` → `revoked`.
  - Os demais eventos são só registrados.
- **Dados pessoais:** não guarda dados de cartão. Do cliente, guarda apenas o e-mail, se vier no payload.

Testes:
```powershell
npm test
```
São 9 testes. Um deles usa o vetor de assinatura oficial da documentação da Kiwify.

### Publicar o webhook (somente com sua autorização)
```powershell
cd integrations/kiwify-webhook
```
```powershell
copy wrangler.toml.example wrangler.toml
```
```powershell
npx wrangler d1 create salvia-vendas
```
Cole o `database_id` devolvido no `wrangler.toml` e continue:
```powershell
npx wrangler d1 execute salvia-vendas --remote --file=schema.sql
```
```powershell
npx wrangler secret put KIWIFY_WEBHOOK_TOKEN
```
```powershell
npx wrangler deploy
```

Na Kiwify, em *Apps → Webhooks*, crie um webhook:
- URL: `https://<seu-worker>.workers.dev/webhooks/kiwify`;
- produtos: todos;
- gatilhos: compra aprovada, reembolso, chargeback (e compra recusada, se quiser registrar).

Copie o **token** que a Kiwify mostrar e use-o no `secret put`. Nunca coloque o token no código, no `config/` nem no git.

### Limitações conhecidas
- A Kiwify não tem sandbox. O botão "Testar webhook" envia dados fictícios: use-o só para ver se chega com assinatura válida.
- A documentação pública não detalha todos os nomes de campo do produto e do cliente. Por isso `normalize()` lê o tipo do evento, o `order_id` e o status de forma defensiva. Depois do primeiro evento real, confira se as colunas `product_id`, `product_name` e `customer_email` de `webhook_events` foram preenchidas (`npx wrangler d1 execute salvia-vendas --remote --command "SELECT * FROM webhook_events"`). Se vierem vazias, ajuste `normalize()` em `src/worker.js` aos nomes reais.
- O worker **não** libera acesso a nada sozinho, e o site nunca libera conteúdo com base em confirmação do navegador.
