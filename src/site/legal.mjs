// Páginas legais. São modelos: devem ser revisados por profissional de Direito antes da publicação.
import { logoHtml, escapeHtml as esc } from "../shared/brand.mjs";

const UPDATED = "8 de dezembro de 2026";

function shell(site, title, body) {
  const b = site.business;
  const owner = b.legalName || "[RAZÃO SOCIAL OU NOME DO RESPONSÁVEL]";
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} — ${esc(site.brand.name)}</title><meta name="robots" content="noindex, follow"><link rel="icon" href="assets/brand/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="assets/styles.css"></head>
<body><main class="legal-page"><a href="./" aria-label="Voltar ao início">${logoHtml({ name: site.brand.name, size: 28 })}</a>
<h1>${title}</h1><p class="updated">Última atualização: ${UPDATED}</p>
<p class="note">Modelo preparado para revisão jurídica antes da publicação. Campos entre colchetes devem ser preenchidos em <code>config/site.json</code>.</p>
${body.replaceAll("{OWNER}", esc(owner)).replaceAll("{DOC}", esc(b.document || "[CNPJ/CPF]")).replaceAll("{EMAIL}", esc(b.email || "[E-MAIL DE CONTATO]")).replaceAll("{BRAND}", esc(site.brand.name)).replaceAll("{DAYS}", String(site.refundDays))}
<p><a href="./">← Voltar para a página inicial</a></p></main></body></html>`;
}

export const legalPages = (site) => ({
  "privacidade.html": shell(site, "Política de privacidade", `
<p>Esta política explica como {BRAND} ({OWNER}, {DOC}) trata dados pessoais neste site, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).</p>
<h2>1. Dados que coletamos</h2>
<p><strong>Neste site:</strong> não há formulários de cadastro. Podemos registrar dados de navegação agregados (páginas visitadas, origem da visita, cliques em botões) para entender o desempenho do site.</p>
<p><strong>Na compra:</strong> o pagamento e o cadastro do comprador são feitos na plataforma Kiwify, que trata os dados informados no checkout (nome, e-mail, CPF, dados de pagamento) conforme a sua própria política de privacidade. Recebemos da Kiwify os dados necessários para identificar a compra e liberar o acesso aos materiais.</p>
<h2>2. Finalidades e bases legais</h2>
<ul><li>Executar o contrato de compra e entregar os materiais (art. 7º, V, LGPD).</li><li>Cumprir obrigações legais e fiscais (art. 7º, II).</li><li>Medir o desempenho do site com ferramentas que usam cookies, somente com o seu consentimento (art. 7º, I).</li><li>Medição agregada sem cookies, com base no legítimo interesse (art. 7º, IX).</li></ul>
<h2>3. Cookies</h2>
<p>Cookies de medição e publicidade (como Google Analytics e Meta Pixel), quando utilizados, só são ativados após o seu consentimento no aviso exibido no site. Você pode mudar sua escolha a qualquer momento em "Preferências de cookies", no rodapé. A origem da visita (parâmetros UTM) é guardada apenas durante a sessão do navegador e repassada ao checkout para identificar o canal da venda.</p>
<h2>4. Compartilhamento</h2>
<p>Compartilhamos dados apenas com prestadores necessários à operação: plataforma de pagamento e entrega (Kiwify), hospedagem do site (Cloudflare) e, se você consentir, ferramentas de medição. Não vendemos dados pessoais.</p>
<h2>5. Seus direitos</h2>
<p>Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação e informações sobre compartilhamento, além de revogar o consentimento, pelo e-mail {EMAIL}.</p>
<h2>6. Retenção e segurança</h2>
<p>Mantemos os dados pelo tempo necessário às finalidades acima e às obrigações legais. Adotamos medidas técnicas e administrativas razoáveis para protegê-los.</p>
<h2>7. Contato</h2>
<p>Encarregado/contato para assuntos de privacidade: {EMAIL}.</p>`),

  "termos.html": shell(site, "Termos de uso", `
<h2>1. Sobre os materiais</h2>
<p>Os produtos {BRAND} são e-books em PDF de caráter <strong>exclusivamente educativo e informativo</strong>. Eles não constituem prescrição de exercícios ou de dieta e não substituem consulta, avaliação ou acompanhamento médico, nutricional ou de profissional de Educação Física.</p>
<h2>2. Responsabilidade do usuário</h2>
<p>Antes de iniciar exercícios ou mudanças relevantes na alimentação, procure avaliação profissional, especialmente se você tem condições de saúde, limitações físicas, dores persistentes ou está gestante. Interrompa qualquer exercício que cause dor, tontura ou mal-estar. Os resultados variam de pessoa para pessoa e não são garantidos.</p>
<h2>3. Licença de uso</h2>
<p>A compra concede licença pessoal, intransferível e não exclusiva para uso do material pelo comprador. É proibido reproduzir, revender, compartilhar ou distribuir os arquivos, no todo ou em parte (Lei nº 9.610/1998).</p>
<h2>4. Compra e entrega</h2>
<p>As compras são processadas pela Kiwify. O acesso é liberado após a confirmação do pagamento, por e-mail e na área de membros da plataforma.</p>
<h2>5. Fornecedor</h2>
<p>{OWNER} — {DOC} — {EMAIL}.</p>`),

  "reembolso.html": shell(site, "Política de reembolso", `
<p>Você pode desistir da compra em até <strong>{DAYS} dias corridos</strong> a partir da data da compra, sem necessidade de justificativa, conforme o art. 49 do Código de Defesa do Consumidor.</p>
<h2>Como solicitar</h2>
<ol><li>Pela área do comprador da Kiwify, usando a opção de reembolso da compra; ou</li><li>Pelo e-mail {EMAIL}, informando o e-mail usado na compra.</li></ol>
<h2>Como o valor é devolvido</h2>
<p>O estorno é processado pela Kiwify, pelo mesmo meio de pagamento. Em compras no cartão, o prazo de aparecimento na fatura depende da operadora. Após o reembolso, o acesso aos materiais é encerrado.</p>`),
});
