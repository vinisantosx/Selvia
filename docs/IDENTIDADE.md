# Identidade visual — Sálvia

**Conceito:** a sálvia é uma erva de cozinha e de cuidado. Ela liga as três frentes da marca (movimento, mesa e rotina) sem cara de academia nem de dieta. O tom é calmo, acolhedor, prático e sem culpa.

## Logo
- **Símbolo:** uma folha de sálvia com nervura central, em traço simples. Fonte: `markSvg()` em `src/shared/brand.mjs`; arquivos gerados em `dist/logo.svg` e `dist/favicon.svg`.
- **Logotipo:** símbolo + "sálvia" em Fraunces, caixa baixa, peso 500.
- **Assinatura:** "Movimento, mesa e rotina".
- **Uso:** verde-escuro sobre fundo claro, ou branco quente sobre verde-escuro. Área de respiro mínima igual à altura da folha. Não distorça, não aplique sombra, não use sobre foto com muito ruído.

## Cores
| Nome | Hex | Uso |
|---|---|---|
| Verde-escuro (forest) | `#2F4A3A` | Títulos, botões, fundo de destaque |
| Verde-tinta | `#1E2F25` | Texto sobre fundos claros |
| Sálvia | `#9CAF94` | Elementos gráficos, ilustrações |
| Sálvia escuro | `#6F8A6A` | Ícones, detalhes, links |
| Sálvia claro | `#DDE5D7` | Caixas de dica, fundos |
| Bege | `#EFE7DA` | Fundos de seção |
| Areia | `#D8C7AC` | Capas, colchonete das ilustrações |
| Argila | `#A98C67` | Setas, acentos pontuais |
| Branco quente | `#FAF8F3` | Fundo principal |
| Cinza-claro | `#E6E6E1` | Divisores, tabelas |
| Pedra | `#6B706B` | Texto secundário |

Tokens em `brand/tokens.css`. O contraste do texto principal (verde-tinta sobre branco quente) atende WCAG AA.

## Tipografia
- **Fraunces** (serifada variável): títulos e números grandes; itálico para ênfase editorial.
- **Inter** (sem serifa): texto, botões, tabelas.
- Ambas sob licença SIL OFL 1.1, auto-hospedadas (`brand/fonts/`), sem Google Fonts. No Canva, ambas estão disponíveis com o mesmo nome.

## Elementos gráficos
- **Ilustrações de movimento:** figura sem rosto, em traço contínuo verde, sobre colchonete areia, com setas tracejadas em argila para a direção e ondas para a respiração. São 16 poses em `src/shared/figures.mjs`.
- **Caixas:** dica (sálvia claro), cuidado (areia, com borda argila), informação (cinza) e destaque (verde-escuro).
- **Ícones:** traço fino arredondado, em uma só cor.
- **Fotos (opcional):** luz natural, tons neutros, pessoas reais em casa, comida brasileira de verdade. Evite corpos "fitness" e antes/depois estético.

## Redes sociais
- **Formatos:** feed 1080×1350, stories/Reels/TikTok 1080×1920, Pinterest 1000×1500.
- **Base:** fundo branco quente ou bege; título em Fraunces verde-escuro; no máximo duas cores de destaque por peça.
- **Carrossel:** a capa traz a pergunta ou promessa prática; o miolo, um passo por card; o último card, o CTA.
- **Reaproveitamento:** as páginas de amostra e capas em `src/site/assets/gen/` podem ser usadas nos posts.
