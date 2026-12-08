# Checklist de lançamento

Marque cada item antes de publicar. Os itens com ⚠ são bloqueantes.

## Marca e jurídico
- [ ] ⚠ Busca de marca "Sálvia" (ou o nome escolhido) no INPI, classes 41 (educação) e 16 (publicações). Se houver conflito, trocar o nome em `config/site.json` e `config/products.json` e rodar `npm run build`.
- [ ] Domínio registrado e perfis @ reservados (Instagram, TikTok, Pinterest, YouTube).
- [ ] ⚠ Dados do fornecedor em `config/site.json` → `business`. O Decreto 7.962/2013 exige nome, CPF ou CNPJ e endereço físico e eletrônico.
  - **Sem CNPJ:** `legalName` = seu nome completo; `documentType` = `"CPF"`; `document` = seu CPF; mais `address` e `email`.
  - O CPF aparece no rodapé e nas políticas, mas não nos PDFs.
  - Depois, rode `npm run build`, que também atualiza o nome na página de créditos dos e-books.
- [ ] Decidir com um contador ou com o Sebrae (orientação gratuita) se vale abrir MEI ou outro CNPJ. Vendendo com CPF, a renda é tributada na pessoa física (carnê-leão).
- [ ] ⚠ Revisão jurídica de `privacidade.html`, `termos.html` e `reembolso.html` (modelos em `src/site/legal.mjs`).
- [ ] Política de Privacidade atualizada se GA4/Meta Pixel forem ativados.

## Revisão profissional dos e-books
- [ ] **Alimentação (recomendado, não bloqueante):** o conteúdo é educativo geral, com redação própria a partir das publicações oficiais do Ministério da Saúde e da ANVISA listadas nas Referências.
  - Não traz prescrição individual, quantidades nem calorias.
  - Mantenha assim: prescrição dietética é atividade privativa de nutricionista (Lei 8.234/1991).
  - Não copie trechos nem imagens do Guia Alimentar, cuja licença CC BY-NC-SA proíbe uso comercial: cite e escreva com suas palavras.
  - Revisão por nutricionista continua recomendada quando houver orçamento.
- [ ] **Profissional de Educação Física (CREF) — recomendado, não bloqueante:** Pilates do Zero, Projeto 15 Dias (programa, doses, progressão, cuidados) e as partes de movimento do Desafio.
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
