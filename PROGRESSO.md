# Progresso do projeto — retomada de sessão

> Para retomar em outra sessão: "Leia PROGRESSO.md e CLAUDE.md e continue a partir de 'Próximos passos'".
> Atualize este arquivo ao concluir cada etapa.

## Decisões tomadas
- **Nome de trabalho: Sálvia** (tagline "Movimento, mesa e rotina"). "Viva Bem" foi descartado porque **VivaBem** é a plataforma de saúde do UOL (desde 2017), no mesmo nicho. O nome fica em `config/site.json` → `brand.name`; INPI e domínio ainda precisam ser verificados pelo responsável.
- Paleta e fontes em `brand/tokens.css` (Fraunces + Inter, auto-hospedadas, licença OFL, em `brand/fonts/`).
- Fonte única de produtos/preços/links: `config/products.json` (preços em centavos; `checkoutUrl` vazio até o responsável colar o link Kiwify; `status` draft/review/published).
- E-books: HTML → PDF com Chrome instalado (puppeteer-core), formato A5, sumário com páginas reais (2 passes lendo os links do PDF com pdf-lib). PDFs saem em `private/ebooks/` (fora do site, no .gitignore).
- Ilustrações: originais, vetoriais, geradas em `src/shared/figures.mjs` a partir da biblioteca única de movimentos `src/content/exercises.mjs` (15 movimentos).
- Kiwify: assinatura de webhook = query param `signature` = HMAC-SHA1 hex do corpo bruto com o token do webhook (docs.kiwify.com.br/api-reference/webhooks/receiving). Vetor de teste: token `kiwify-token-de-teste`, corpo `{"order_id":"9b1c2d3e-0000-4000-8000-000000000001","order_status":"paid","webhook_event_type":"order_approved"}` → `bf18f352a4f981b91dfa3f6d8742a81080ab8c86`. Eventos: order_approved, order_refunded, chargeback, order_rejected, billet_created, pix_created. Deduplicar por order_id + webhook_event_type. Não há sandbox.
- Git: a raiz do repositório atual é `C:/Users/vinis` (pasta de usuário inteira, branch `teste`). **Nenhum commit foi feito.** Recomendar ao responsável um repositório próprio na pasta Pilates.

## Estado (08/12/2026) — implementação concluída, nada publicado
| Item | Estado |
|---|---|
| Identidade (tokens, fontes, logo, ilustrações) + `docs/IDENTIDADE.md` | ✅ |
| E-books em `private/ebooks/`: Projeto 15 Dias 88 p. · Planejamento 49 p. (com bônus Detetive de Rótulos) · Desafio 44 p. · Pilates do Zero 48 p. | ✅ aguardam revisão CREF; alimentação baseada em fontes oficiais (CRN recomendado) |
| Mockups/capas/OG (`src/site/assets/gen/`) com páginas reais | ✅ |
| Landing page (`dist/`), SEO, OG, UTM, eventos, consentimento LGPD, páginas legais | ✅ links de checkout vazios ("Em breve") |
| Webhook Kiwify (Worker + D1) | ✅ código e testes; não publicado |
| Docs: README, PRODUTOS, DEPLOY, INTEGRACAO_KIWIFY, CHECKLIST_LANCAMENTO, docs/ESTRATEGIA_CONTEUDO | ✅ |
| `npm test` | ✅ 15/15 (9 webhook + 6 site/PDF) |

## Pendências (dependem do responsável)
Ver `CHECKLIST_LANCAMENTO.md`: INPI/domínio, dados do negócio, revisões CRN/CREF, revisão jurídica, produtos e links na Kiwify, autorização para publicar. Não testado: banner com GA4/Meta reais e checkout real.

## Comandos
- `npm install` · `npm run build` · `npm run build:ebooks` (ou `node scripts/build-ebooks.mjs <id>`) · `npm run mockups` · `npm run build:site` · `npm run serve` · `npm test`
- Revisão visual: `node scripts/preview-pdf.mjs private/ebooks/<id>.pdf saida.png 1 40 10`

## Rodada 2 (08/12/2026)
- Fotos de perfil: `brand/social/` (`npm run social`); bios, @ sugeridos e plano de e-mail em `docs/REDES_SOCIAIS.md`.
- Alimentação: referências oficiais adicionadas (MS 2016 ×2, ANVISA RDC 429/2020 e IN 75/2020); avisos de revisão CRN trocados por "conteúdo educativo, não é prescrição (Lei 8.234/1991)". Guia Alimentar é CC BY-NC-SA: citar e parafrasear, nunca copiar.
- Diferencial: bônus "Detetive de Rótulos" no Planejamento Alimentar (limites do Anexo XV conferidos no PDF oficial da IN 75/2020); amostra no site + selo no card.
- Rodapé: `business.documentType` / `address` + `docLabel()`; CPF não vai para os PDFs; aviso no build se houver venda sem dados do fornecedor.
- Corrigido: ilustração da capa do Projeto 15 Dias vazava para a página 2 (`.cover` box-sizing + bottom 4mm).
- Pagamento: Kiwify mantida (aceita CPF segundo fontes secundárias; confirmar no cadastro). Alternativas: Hotmart, Eduzz.
