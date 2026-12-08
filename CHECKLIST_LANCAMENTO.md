# Checklist de lançamento

Marque cada item antes de publicar. Os itens com ⚠ são bloqueantes.

## Marca e jurídico
- [ ] ⚠ Busca de marca "Sálvia" (ou o nome escolhido) no INPI, classes 41 (educação) e 16 (publicações). Se houver conflito, trocar o nome em `config/site.json` e `config/products.json` e rodar `npm run build`.
- [ ] Domínio registrado e perfis @ reservados (Instagram, TikTok, Pinterest, YouTube).
- [ ] ⚠ Dados do negócio em `config/site.json` → `business` (razão social, CNPJ/CPF, e-mail, cidade).
- [ ] ⚠ Substituir os marcadores `[RAZÃO SOCIAL…]` da página de créditos dos e-books (`src/ebooks/template.mjs`) e rodar `npm run build:ebooks`.
- [ ] ⚠ Revisão jurídica de `privacidade.html`, `termos.html` e `reembolso.html` (modelos em `src/site/legal.mjs`).
- [ ] Política de Privacidade atualizada se GA4/Meta Pixel forem ativados.

## Revisão profissional dos e-books
- [ ] ⚠ **Nutricionista (CRN):** Planejamento Alimentar (inteiro) e as partes de alimentação do Projeto 15 Dias e do Desafio.
- [ ] ⚠ **Profissional de Educação Física (CREF):** Pilates do Zero, Projeto 15 Dias (programa, doses, progressão, cuidados) e as partes de movimento do Desafio.
- [ ] Após a revisão: ajustar `content/ebooks/*.mjs`, preencher `reviewNote` com nome e registro do revisor (se ele autorizar) e regerar os PDFs e mockups (`npm run build`).
- [ ] Revisão ortográfica final de cada PDF.
- [ ] Conferir que nenhum texto promete emagrecimento, cura ou resultado garantido.

## Kiwify
- [ ] 5 produtos criados (4 individuais + kit), com preços iguais aos de `config/products.json`.
- [ ] PDFs enviados à **área de membros** (nunca como link público).
- [ ] Garantia de 7 dias configurada.
- [ ] Compra de teste real feita por você (por exemplo, com cupom de 100% se a Kiwify permitir, ou compra e reembolso), conferindo e-mail de acesso, download e reembolso.
- [ ] Links de checkout colados e `status: "published"` em `config/products.json`.
- [ ] (Opcional) Webhook publicado e testado com o botão "Testar webhook".

## Técnico
- [ ] `npm run build` sem erros; `npm test` com todos os testes passando.
- [ ] `site.url` preenchido (gera sitemap e Open Graph absolutos).
- [ ] Nenhum PDF em `dist/` (um teste automático já verifica).
- [ ] Navegação no celular real (Android e iPhone): menu, abas de amostras, FAQ, botões.
- [ ] Banner de consentimento testado com GA4/Meta reais, se forem usados.
- [ ] Cloudflare Web Analytics ativo.
- [ ] Prévia de link no WhatsApp e no Instagram mostrando a imagem `og-image.png`.

## Comercial e conteúdo
- [ ] Bio do Instagram/TikTok com link que tenha UTM (ver `docs/ESTRATEGIA_CONTEUDO.md`).
- [ ] 9 a 12 posts prontos antes do lançamento (3 por pilar).
- [ ] Mensagem padrão de atendimento no WhatsApp Business.
- [ ] Nada de depoimentos inventados: só publique depoimentos reais, com autorização por escrito.
- [ ] Nada de escassez falsa (contadores, "últimas vagas", "preço de" fictício).

## Publicação
- [ ] ⚠ Sua autorização explícita para publicar.
- [ ] Deploy (ver [DEPLOY.md](DEPLOY.md)) e conferência pós-deploy.
- [ ] Backup do projeto, incluindo `private/ebooks/`, fora do computador (os PDFs não vão para o git).
