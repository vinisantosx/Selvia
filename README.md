# Sálvia — movimento, mesa e rotina

Marca digital de saúde e bem-estar com quatro e-books (Pilates para iniciantes, alimentação e hábitos), um kit combinado e uma landing page estática preparada para vender pela Kiwify a partir de tráfego orgânico (Instagram, TikTok, Pinterest, YouTube Shorts e WhatsApp).

> **Nome de trabalho.** "Viva Bem" foi descartado porque *VivaBem* é a plataforma de saúde e bem-estar do UOL (desde 2017), no mesmo nicho. **Sálvia** é o nome provisório: antes de lançar, consulte o INPI (classes 41 e 16) e a disponibilidade de domínio e perfis. Para trocar o nome, altere `config/site.json` (`brand.name`, `kit.name` em `config/products.json`) e rode `npm run build`.

## Identidade

| Elemento | Definição |
|---|---|
| Símbolo | Folha de sálvia com nervura (SVG em `src/shared/brand.mjs`) |
| Logotipo | Símbolo + "sálvia" em Fraunces, caixa baixa |
| Cores | Verde-escuro `#2F4A3A` · Sálvia `#9CAF94` · Sálvia escuro `#6F8A6A` · Sálvia claro `#DDE5D7` · Bege `#EFE7DA` · Areia `#D8C7AC` · Argila `#A98C67` · Branco quente `#FAF8F3` · Cinza-claro `#E6E6E1` |
| Tipografia | Fraunces (títulos, editorial) + Inter (texto). Licença SIL OFL, auto-hospedadas |
| Ilustrações | Traço vetorial original, figuras sem rosto em vista lateral, colchonete bege, setas tracejadas em argila |
| Produtos | Cada e-book tem um tom: sálvia (Projeto 15 Dias), areia (Planejamento), névoa (Desafio), verde-escuro (Pilates do Zero) |

Detalhes em [`docs/IDENTIDADE.md`](docs/IDENTIDADE.md).

## Tecnologias

- **Node.js 20+** sem framework. O site é HTML/CSS/JS estático gerado a partir da configuração.
- **puppeteer-core + Chrome/Edge instalado**: converte os e-books (HTML) em PDF e gera capas e mockups.
- **pdf-lib** (sumário com páginas reais e metadados) e **pdfjs-dist** (miniaturas e verificação de texto).
- **Cloudflare Pages** (hospedagem) e **Cloudflare Worker + D1** (webhook opcional).
- **Kiwify**: checkout, pagamento, área de membros e entrega.

## Instalação e execução

```powershell
npm install
npm run build        # PDFs → capas/mockups → site em dist/
npm run serve        # http://localhost:4173
npm test             # webhook, site e PDFs
```

Passos isolados: `npm run build:ebooks` (ou `node scripts/build-ebooks.mjs pilates-do-zero`), `npm run mockups`, `npm run build:site`. Se o Chrome não estiver no caminho padrão, defina `CHROME_PATH`.

## Estrutura

```
config/              site.json (marca, contato, analytics) · products.json (FONTE ÚNICA: nomes, preços, links, status)
brand/               tokens.css (cores e fontes) · fonts/
src/shared/          brand.mjs (logo, moeda) · figures.mjs (ilustrações dos movimentos)
src/content/         exercises.mjs (biblioteca única dos 15 movimentos)
content/ebooks/      conteúdo dos 4 e-books
src/ebooks/          diagramação (CSS A5, componentes, template)
src/site/            landing (page.mjs, styles.css, main.js, legal.mjs) · assets/gen (capas e páginas reais geradas)
integrations/        kiwify-webhook/ (Worker opcional, schema D1, testes)
scripts/             build-ebooks, build-mockups, build-site, serve, preview-pdf, test/
docs/                identidade, estratégia de conteúdo
private/             PDFs gerados — NÃO publicar (está no .gitignore)
dist/                site pronto para publicar (gerado)
```

## Documentos

[PRODUTOS.md](PRODUTOS.md) · [DEPLOY.md](DEPLOY.md) · [INTEGRACAO_KIWIFY.md](INTEGRACAO_KIWIFY.md) · [CHECKLIST_LANCAMENTO.md](CHECKLIST_LANCAMENTO.md) · [docs/ESTRATEGIA_CONTEUDO.md](docs/ESTRATEGIA_CONTEUDO.md) · [docs/REDES_SOCIAIS.md](docs/REDES_SOCIAIS.md) (fotos de perfil, bios, e-mail) · [PROGRESSO.md](PROGRESSO.md)
