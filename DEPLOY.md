# Publicação (deploy)

> **Nada foi publicado.** Os passos abaixo dependem da sua autorização e das suas contas. Não publique antes de concluir o [CHECKLIST_LANCAMENTO.md](CHECKLIST_LANCAMENTO.md).

## Arquitetura e custos

| Peça | Serviço | Plano |
|---|---|---|
| Landing page (HTML estático em `dist/`) | Cloudflare Pages | Gratuito (confira os limites atuais no site da Cloudflare) |
| Métricas sem cookies | Cloudflare Web Analytics | Gratuito |
| Checkout, pagamento, área de membros, entrega dos PDFs | Kiwify | Sem mensalidade; cobra taxa por venda (confira a taxa vigente na Kiwify) |
| Webhook (opcional) | Cloudflare Workers + D1 | Gratuito dentro dos limites do plano free |
| Domínio | Registro.br (.com.br) ou outro registrador | Pago, anual (confira o valor atual) |

Os PDFs **não** fazem parte do site: ficam em `private/` (fora do git) e são enviados manualmente à área de membros da Kiwify.

## 1. Antes de publicar

1. Preencha `config/site.json`: `site.url` (ex.: `https://www.seudominio.com.br`, sem barra no fim), `business.*` (razão social, CNPJ/CPF, e-mail, WhatsApp, cidade) e `social.*`.
2. Cole os links de checkout e mude `status` para `"published"` (ver [INTEGRACAO_KIWIFY.md](INTEGRACAO_KIWIFY.md)).
3. Rode:
   ```powershell
   npm run build:site
   ```
   ```powershell
   npm test
   ```
   O build falha se houver preço inválido, link sem `https://` ou produto publicado sem link. Ele também lista os botões ainda em "Em breve".
4. Confira localmente com `npm run serve` → http://localhost:4173.

Com `site.url` preenchido, o build gera `sitemap.xml`, URLs canônicas e Open Graph absolutos.

## 2. Cloudflare Pages

**Opção A — envio direto (mais simples, sem Git):**
1. Crie a conta em dash.cloudflare.com (gratuita).
2. *Workers & Pages → Create → Pages → Upload assets*, nome do projeto (ex.: `salvia`).
3. Envie o conteúdo da pasta `dist/`. Você recebe um endereço `*.pages.dev` para revisar.

Ou pela linha de comando (pede login no navegador):
```powershell
npx wrangler pages deploy dist --project-name salvia
```

**Opção B — integração com GitHub:** envie o projeto a um repositório **dedicado** (sem `private/`, que já está no `.gitignore`) e conecte em *Pages → Connect to Git*. Build command: `npm run build:site`; output: `dist`; variável `NODE_VERSION=20`. As imagens em `src/site/assets/gen/` precisam estar no repositório, porque o build da Cloudflare não tem Chrome para regerá-las.

O arquivo `dist/_headers` já aplica CSP, HSTS, `X-Frame-Options`, `Cross-Origin-Opener-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` e cache longo para fontes e imagens. A CSP só libera Google, Meta e Cloudflare Analytics quando o ID de cada um estiver preenchido em `config/site.json`. Por isso, **rode o build e publique de novo sempre que ativar um analytics**.

## Segurança das contas (o maior risco)
- Verificação em duas etapas, por app e não SMS, no e-mail da marca, Cloudflare, Kiwify, registrador do domínio e redes sociais.
- Senha única por serviço, guardada num gerenciador de senhas; códigos de recuperação guardados fora do computador.
- No registrador: renovação automática, bloqueio de transferência e DNSSEC.
- Com domínio próprio: registros SPF, DKIM e DMARC, para que ninguém envie e-mail falso em nome da marca.
- Repositório no GitHub sempre **privado**; tokens apenas como segredos do Cloudflare (`wrangler secret put`).

## 3. Domínio

1. Registre o domínio (após verificar a marca no INPI).
2. *Pages → projeto → Custom domains → Set up a domain*. Se o DNS estiver na Cloudflare, o registro é criado sozinho; caso contrário, crie o CNAME indicado.
3. HTTPS é emitido automaticamente.
4. Atualize `site.url`, rode `npm run build:site` e publique de novo.

## 4. Métricas

- **Cloudflare Web Analytics:** *Analytics & Logs → Web Analytics → Add site*. Copie o token para `analytics.cloudflareBeaconToken`. Não usa cookies e não exige consentimento.
- **GA4** (`analytics.ga4MeasurementId`, `G-XXXX`) e **Meta Pixel** (`analytics.metaPixelId`): só carregam depois que o visitante aceita no banner de consentimento. Se preencher, atualize a Política de Privacidade e **teste o banner** (não foi testado com IDs reais).
- Eventos enviados ao `dataLayer`: `cta_click`, `begin_checkout` (com produto, valor e UTMs) e `sample_view`.

## 5. Depois de publicar

- Abra o site no celular e clique em cada botão de compra: o link da Kiwify deve abrir com `utm_source` etc. anexados.
- Teste os links de rodapé (privacidade, termos, reembolso) e a página 404.
- Envie o `sitemap.xml` no Google Search Console (opcional, gratuito).
- Valide o compartilhamento com o depurador de compartilhamento do Facebook e uma mensagem de WhatsApp.

## Atualizações

Edite `config/*.json` ou o conteúdo → `npm run build` (ou só `npm run build:site` se não mudou os PDFs) → publique `dist/` novamente. Se mudar um PDF, envie a nova versão também à Kiwify.
