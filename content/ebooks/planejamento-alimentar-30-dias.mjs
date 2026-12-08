import { box, ul, ol, table, checklist, lines, field, grid, refs, REF, BRAND } from "../../src/ebooks/components.mjs";

// Ilustração de capa: prato visto de cima (metade legumes, um quarto cereal, um quarto proteína).
const plate = `<svg class="cover-illu" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="150" cy="150" r="128" fill="#FAF8F3"/>
  <circle cx="150" cy="150" r="104" fill="#F4EFE6" stroke="#D8C7AC" stroke-width="2"/>
  <path d="M150 46 A104 104 0 0 1 150 254 Z" fill="#9CAF94"/>
  <path d="M150 150 L150 254 A104 104 0 0 1 46 150 Z" fill="#E2D3BA"/>
  <path d="M150 150 L46 150 A104 104 0 0 1 150 46 Z" fill="#A98C67"/>
  <g fill="#6F8A6A"><circle cx="196" cy="110" r="12"/><circle cx="214" cy="150" r="10"/><circle cx="190" cy="196" r="13"/><circle cx="222" cy="186" r="7"/><circle cx="178" cy="150" r="8"/></g>
  <g fill="#C9B48F"><circle cx="100" cy="190" r="3"/><circle cx="110" cy="205" r="3"/><circle cx="90" cy="176" r="3"/><circle cx="122" cy="186" r="3"/><circle cx="104" cy="220" r="3"/><circle cx="130" cy="212" r="3"/></g>
  <g fill="#7A5E3C"><ellipse cx="92" cy="112" rx="5" ry="3.5"/><ellipse cx="108" cy="96" rx="5" ry="3.5"/><ellipse cx="118" cy="122" rx="5" ry="3.5"/><ellipse cx="84" cy="132" rx="5" ry="3.5"/><ellipse cx="128" cy="100" rx="5" ry="3.5"/></g>
  <rect x="270" y="40" width="10" height="220" rx="5" fill="#D8C7AC"/>
  <rect x="20" y="60" width="8" height="180" rx="4" fill="#D8C7AC"/>
</svg>`;

// 30 dias de sugestões: [café da manhã, almoço, lanche, jantar]
const MENU = [
  ["Pão integral com ovo mexido; mamão", "Arroz, feijão, frango grelhado, salada de alface e tomate, cenoura cozida", "Banana com aveia", "Sopa de legumes com carne moída"],
  ["Cuscuz com ovo; café com leite", "Arroz, lentilha, carne de panela com batata e cenoura, couve refogada", "Iogurte natural com fruta", "Omelete de legumes, arroz e salada de pepino"],
  ["Tapioca com queijo branco; laranja", "Macarrão com molho de tomate caseiro e carne moída; salada verde", "Pipoca feita em casa", "Arroz, feijão, ovo cozido, abobrinha refogada"],
  ["Mingau de aveia com banana e canela", "Arroz, feijão, peixe assado, purê de abóbora, salada de repolho", "Fruta da estação e castanhas", "Sanduíche de pão integral com frango desfiado e folhas"],
  ["Pão com queijo branco e tomate; maçã", "Arroz, feijão, frango ao molho, quiabo ou chuchu refogado, beterraba", "Vitamina de banana com leite", "Cuscuz com legumes e ovo"],
  ["Ovos mexidos, mandioca cozida, café", "Arroz, feijão, carne assada, legumes assados, salada de folhas", "Salada de frutas", "Caldo verde"],
  ["Panqueca de banana e aveia; café com leite", "Refeição livre em família, montando o prato com metade de vegetais", "Iogurte natural com granola sem açúcar", "Arroz, feijão, omelete e salada de tomate"],
  ["Pão integral com pasta de grão-de-bico; mamão", "Arroz, feijão, sardinha, couve refogada, cenoura ralada", "Banana com pasta de amendoim", "Creme de abóbora com frango desfiado"],
  ["Cuscuz com queijo; café", "Arroz, feijão, bife acebolado, abobrinha e salada de alface", "Pão com ovo", "Escondidinho de mandioca com carne moída; salada"],
  ["Iogurte natural, aveia e fruta picada", "Arroz com legumes, feijão, frango assado, salada de beterraba", "Fruta e um copo de leite", "Sopa de lentilha com legumes"],
  ["Tapioca com ovo; laranja", "Macarrão integral com frango desfiado, brócolis e molho de tomate", "Pipoca feita em casa", "Arroz, feijão, ovo, salada de repolho e cenoura"],
  ["Pão com manteiga; mamão; café com leite", "Arroz, feijão, peixe ensopado com tomate e pimentão, pirão ou farofa", "Bolinho de arroz assado", "Salada de grão-de-bico com folhas e tomate"],
  ["Mingau de milho ou cuscuz doce com leite", "Arroz, feijão, carne moída com legumes, salada verde", "Fruta da estação", "Omelete de forno com legumes"],
  ["Ovos cozidos, batata-doce, café", "Refeição livre em família, montando o prato com metade de vegetais", "Vitamina de mamão com leite", "Caldo de feijão com cheiro-verde e pão"],
  ["Pão integral com queijo e tomate; banana", "Arroz, lentilha, frango grelhado, legumes assados", "Iogurte natural com fruta", "Sanduíche de ovo com folhas e cenoura ralada"],
  ["Panqueca de aveia com fruta", "Arroz, feijão, carne de panela, abóbora refogada, salada de alface", "Castanhas e fruta", "Sopa de legumes com macarrão"],
  ["Cuscuz com ovo e tomate; café", "Arroz, feijão, sardinha assada, couve, beterraba", "Pão com queijo", "Arroz, feijão, omelete, salada de pepino"],
  ["Iogurte natural com aveia e banana", "Macarrão com molho de tomate e lentilha, salada verde", "Pipoca feita em casa", "Creme de abóbora; pão integral com ovo"],
  ["Tapioca com frango desfiado; laranja", "Arroz, feijão, peixe assado, purê de batata, salada de repolho", "Fruta da estação", "Escondidinho de abóbora com frango"],
  ["Pão com ovo; mamão; café com leite", "Arroz, feijão, frango ao molho, chuchu refogado, salada de tomate", "Vitamina de banana", "Cuscuz com legumes e queijo"],
  ["Mandioca cozida com ovo; café", "Refeição livre em família, montando o prato com metade de vegetais", "Salada de frutas", "Caldo verde"],
  ["Mingau de aveia com maçã e canela", "Arroz, feijão, bife, legumes refogados, salada verde", "Iogurte natural com fruta", "Sopa de feijão com legumes"],
  ["Pão integral com pasta de grão-de-bico; fruta", "Arroz com legumes, feijão, ovos cozidos, salada de beterraba e cenoura", "Banana com pasta de amendoim", "Arroz, feijão, frango desfiado, abobrinha"],
  ["Cuscuz com queijo; café com leite", "Macarrão com frango e brócolis, salada de alface", "Pão com ovo", "Omelete de espinafre com arroz e tomate"],
  ["Tapioca com queijo branco; mamão", "Arroz, lentilha, carne moída com abóbora, salada de repolho", "Fruta e castanhas", "Salada de grão-de-bico com ovo"],
  ["Ovos mexidos com tomate; pão; café", "Arroz, feijão, peixe ensopado, legumes cozidos, salada verde", "Pipoca feita em casa", "Sopa de legumes com frango"],
  ["Iogurte natural com granola sem açúcar e fruta", "Arroz, feijão, frango assado, mandioca cozida, couve", "Vitamina de mamão", "Sanduíche de sardinha com tomate e folhas"],
  ["Panqueca de banana e aveia; café com leite", "Refeição livre em família, montando o prato com metade de vegetais", "Salada de frutas", "Caldo de feijão; omelete"],
  ["Cuscuz com ovo; laranja", "Arroz, feijão, carne de panela com legumes, salada de alface e tomate", "Iogurte natural com fruta", "Creme de abóbora com pão integral"],
  ["Pão integral com queijo; mamão; café", "Arroz, feijão, frango grelhado, legumes assados, salada de beterraba", "Fruta da estação", "Monte seu prato com o que tiver na geladeira — e planeje o próximo mês"],
];

const RECIPES = [
  { name: "Feijão de todo dia", y: "8 porções", t: "1 h (panela de pressão)", ing: ["2 xícaras (chá) de feijão carioca ou preto", "Água para deixar de molho e cozinhar", "1 cebola picada", "3 dentes de alho amassados", "1 folha de louro", "1 colher (sopa) de óleo", "Sal a gosto"], prep: ["Escolha o feijão, lave e deixe de molho em água por 8 a 12 horas. Descarte a água do molho.", "Cozinhe na panela de pressão com água limpa (cerca de 3 dedos acima dos grãos) e o louro por 25 a 30 minutos após pegar pressão.", "Espere a pressão sair naturalmente antes de abrir a panela.", "Em outra panela, refogue a cebola e o alho no óleo, junte uma concha do feijão, amasse e devolva à panela. Acerte o sal e deixe engrossar por 10 minutos."], tip: "Congele em porções. Dura até 3 dias na geladeira." },
  { name: "Arroz com legumes", y: "4 porções", t: "30 min", ing: ["1 xícara (chá) de arroz", "1 cenoura em cubinhos", "1/2 xícara de vagem ou ervilha", "1/2 cebola picada", "1 dente de alho", "1 colher (sopa) de óleo", "2 xícaras de água quente", "Sal a gosto"], prep: ["Refogue cebola e alho no óleo.", "Junte o arroz e os legumes e refogue por 2 minutos.", "Acrescente a água quente e o sal. Cozinhe em fogo baixo, com a panela semitampada, até secar."], tip: "Boa forma de aproveitar legumes que sobraram da semana." },
  { name: "Omelete de forno com legumes", y: "4 porções", t: "35 min", ing: ["6 ovos", "1 tomate picado", "1 abobrinha ralada", "1/2 cebola picada", "Cheiro-verde", "1/2 xícara de queijo branco em cubos (opcional)", "Sal e orégano a gosto"], prep: ["Bata os ovos com sal.", "Misture os legumes, o queijo e os temperos.", "Despeje em forma untada e asse em forno preaquecido a 180 °C por cerca de 25 minutos, até firmar."], tip: "Serve como almoço, jantar ou lanche. Corte em quadrados e guarde na geladeira." },
  { name: "Cuscuz com legumes", y: "4 porções", t: "20 min", ing: ["2 xícaras de flocão de milho", "1 xícara de água", "Sal a gosto", "1 cenoura ralada", "1/2 xícara de couve picada fininha", "Cheiro-verde"], prep: ["Misture o flocão com o sal, a cenoura e a couve.", "Umedeça com a água aos poucos e deixe hidratar por 10 minutos.", "Coloque na cuscuzeira e cozinhe no vapor por 10 a 12 minutos."], tip: "Sirva com ovo, queijo ou frango desfiado." },
  { name: "Lentilha refogada", y: "6 porções", t: "35 min", ing: ["2 xícaras de lentilha", "1 cebola picada", "2 dentes de alho", "1 tomate picado", "1 colher (sopa) de óleo", "Cominho, sal e cheiro-verde a gosto"], prep: ["Lave a lentilha (não precisa de molho).", "Refogue cebola, alho e tomate no óleo.", "Junte a lentilha e água até cobrir com dois dedos. Cozinhe em fogo médio por 20 a 25 minutos, até ficar macia.", "Tempere com sal, cominho e cheiro-verde."], tip: "Alternativa ao feijão e ótima em sopas." },
  { name: "Frango desfiado temperado", y: "6 porções", t: "40 min", ing: ["2 peitos de frango", "1 cebola", "3 dentes de alho", "2 tomates picados", "Páprica, sal e cheiro-verde a gosto", "1 colher (sopa) de óleo"], prep: ["Cozinhe o frango em água com meia cebola e sal até ficar macio. Reserve um pouco do caldo.", "Desfie o frango.", "Refogue o restante da cebola, o alho e o tomate no óleo, junte o frango, a páprica e um pouco do caldo. Cozinhe até secar e finalize com cheiro-verde."], tip: "Rende sanduíches, tapiocas, tortas e escondidinhos. Congela bem." },
  { name: "Creme de abóbora", y: "4 porções", t: "35 min", ing: ["1/2 abóbora cabotiá em cubos", "1 cebola", "2 dentes de alho", "1 colher (sopa) de azeite", "Água", "Sal, pimenta-do-reino e cheiro-verde"], prep: ["Refogue cebola e alho no azeite.", "Junte a abóbora, cubra com água e cozinhe até ficar macia.", "Bata no liquidificador (com cuidado, morno) e volte à panela. Acerte o sal."], tip: "Acrescente frango desfiado ou lentilha para uma refeição completa." },
  { name: "Escondidinho de mandioca", y: "6 porções", t: "1 h", ing: ["1 kg de mandioca", "1/2 xícara de leite", "1 colher (sopa) de manteiga", "500 g de carne moída ou frango desfiado", "1 cebola, 2 dentes de alho, 2 tomates", "Sal e cheiro-verde"], prep: ["Cozinhe a mandioca até ficar macia, retire os fios e amasse com o leite, a manteiga e o sal.", "Refogue cebola, alho e tomate, junte a carne e cozinhe até dourar.", "Em um refratário, faça uma camada de carne e cubra com o purê. Asse a 200 °C por 20 minutos."], tip: "Pode trocar a mandioca por abóbora ou batata." },
  { name: "Salada de grão-de-bico", y: "4 porções", t: "15 min (com grão-de-bico cozido)", ing: ["2 xícaras de grão-de-bico cozido", "1 tomate picado", "1 pepino picado", "1/2 cebola roxa picada", "Cheiro-verde", "Azeite, limão e sal"], prep: ["Misture todos os ingredientes.", "Tempere com azeite, limão e sal na hora de servir."], tip: "Grão-de-bico: deixe de molho por 12 horas e cozinhe na pressão por cerca de 30 minutos." },
  { name: "Panqueca de banana e aveia", y: "2 porções", t: "15 min", ing: ["1 banana madura", "1 ovo", "4 colheres (sopa) de aveia em flocos", "Canela a gosto"], prep: ["Amasse a banana e misture com o ovo, a aveia e a canela.", "Despeje porções em frigideira antiaderente levemente untada.", "Doure dos dois lados em fogo baixo."], tip: "Sirva com fruta picada ou iogurte natural." },
  { name: "Molho de tomate caseiro", y: "cerca de 4 xícaras", t: "40 min", ing: ["8 tomates maduros picados", "1 cebola", "3 dentes de alho", "2 colheres (sopa) de azeite", "Sal, orégano e manjericão"], prep: ["Refogue cebola e alho no azeite.", "Junte os tomates e cozinhe em fogo baixo, mexendo de vez em quando, por 30 minutos.", "Tempere e, se preferir, bata no liquidificador."], tip: "Congele em potes. Base para macarrão, carne moída e pizza de frigideira." },
  { name: "Peixe ensopado", y: "4 porções", t: "35 min", ing: ["4 filés de peixe (tilápia, merluza ou outro)", "1 cebola em rodelas", "2 tomates em rodelas", "1/2 pimentão em tiras", "Suco de 1 limão", "Azeite, sal e coentro ou cheiro-verde"], prep: ["Tempere o peixe com limão e sal.", "Em uma panela, faça camadas de cebola, tomate, pimentão e peixe. Regue com azeite.", "Tampe e cozinhe em fogo baixo por 20 minutos, sem mexer. Finalize com coentro."], tip: "Sardinha fresca ou peixes da região costumam ser mais econômicos." },
  { name: "Legumes assados", y: "4 porções", t: "40 min", ing: ["Abóbora, cenoura, batata-doce, abobrinha, cebola e beterraba em cubos", "2 colheres (sopa) de azeite", "Sal, alecrim ou páprica"], prep: ["Misture os legumes com azeite e temperos.", "Espalhe em uma assadeira sem amontoar.", "Asse a 200 °C por 30 a 35 minutos, mexendo na metade do tempo."], tip: "Faça uma assadeira grande e use em saladas e acompanhamentos durante a semana." },
  { name: "Bolinho de arroz assado", y: "12 unidades", t: "35 min", ing: ["2 xícaras de arroz cozido", "1 ovo", "3 colheres (sopa) de farinha de trigo ou aveia", "Cheiro-verde e cenoura ralada", "Sal a gosto"], prep: ["Misture tudo até formar uma massa que dê para modelar.", "Faça bolinhas e coloque em assadeira untada.", "Asse a 200 °C por 25 minutos, virando na metade."], tip: "Um jeito de aproveitar o arroz que sobrou." },
  { name: "Caldo verde", y: "4 porções", t: "35 min", ing: ["4 batatas", "1 cebola", "2 dentes de alho", "1 maço de couve fatiada bem fina", "1 colher (sopa) de azeite", "Sal"], prep: ["Cozinhe as batatas com cebola e alho em água até ficarem macias.", "Bata no liquidificador com parte da água do cozimento.", "Volte à panela, junte a couve e cozinhe por 3 minutos. Finalize com azeite e sal."], tip: "Para uma versão mais completa, acrescente feijão branco ou frango." },
  { name: "Pasta de grão-de-bico", y: "1 pote médio", t: "10 min (com grão-de-bico cozido)", ing: ["2 xícaras de grão-de-bico cozido", "Suco de 1 limão", "1 dente de alho", "2 colheres (sopa) de azeite", "2 colheres (sopa) de tahine (opcional)", "Água, sal e cominho"], prep: ["Bata todos os ingredientes no processador ou liquidificador, acrescentando água aos poucos até ficar cremoso.", "Acerte o sal e o limão."], tip: "Serve no pão, com legumes em palitos ou no lanche. Dura 3 dias na geladeira." },
];

function recipePage(r, i) {
  return `<article class="recipe ${i % 2 === 0 ? "section" : ""}" id="receita-${i + 1}">
  <div class="recipe-head"><span class="kicker">Receita ${String(i + 1).padStart(2, "0")}</span>
  <h3>${r.name}</h3>
  <p class="small muted">Rendimento: ${r.y} · Tempo: ${r.t}</p></div>
  <div class="recipe-cols"><div><h4>Ingredientes</h4>${ul(r.ing)}</div><div><h4>Modo de preparo</h4>${ol(r.prep)}</div></div>
  <p class="recipe-tip"><strong>Dica.</strong> ${r.tip}</p>
</article>`;
}

const weekNames = ["Semana 1", "Semana 2", "Semana 3", "Semana 4", "Dias 29 e 30"];
const weekRanges = [[0, 7], [7, 14], [14, 21], [21, 28], [28, 30]];

export default {
  id: "planejamento-alimentar-30-dias",
  shortTitle: "Planejamento Alimentar",
  plainTitle: "Planejamento Alimentar — 30 Dias de Organização e Equilíbrio",
  title: "Planejamento<br><em>alimentar</em>",
  subtitle: "30 dias de organização e equilíbrio: ideias de refeições, receitas práticas, lista de compras e planejadores.",
  kicker: "30 dias de organização e equilíbrio",
  tone: "sand",
  coverNote: "Guia de organização alimentar",
  coverArt: plate,
  reviewNote: "Conteúdo educativo elaborado a partir de publicações públicas do Ministério da Saúde e de normas da ANVISA (ver Referências), com redação própria. Não é prescrição dietética, atividade privativa de nutricionista (Lei nº 8.234/1991), e não substitui orientação individual.",
  backText: "Comer bem é, antes de tudo, comer comida de verdade — com planejamento, prazer e companhia.",
  chapters: [
    {
      id: "antes", plain: true, title: "Antes de começar", summary: "Como usar e o que este material não é",
      html: `<span class="kicker">Antes de começar</span>
<h2>Um guia para organizar, não para restringir</h2>
<p class="lead">Este material reúne ideias para planejar suas refeições durante 30 dias: o que comer no café da manhã, no almoço, no lanche e no jantar; como fazer compras; como preparar com antecedência; e como economizar.</p>
${box("Importante: o que este material não é", ul([
  "Não é uma dieta. Não há contagem de calorias, porções obrigatórias nem alimentos proibidos.",
  "Não é um cardápio individualizado. As sugestões são exemplos educativos, baseados nas recomendações gerais do <em>Guia Alimentar para a População Brasileira</em>.",
  "Não substitui o acompanhamento de nutricionista. Pessoas com diabetes, hipertensão, doença renal, alergias, intolerâncias, gestantes, lactantes, crianças, idosos com necessidades específicas e atletas devem buscar orientação individual.",
]), "care")}
<h3>Como usar</h3>
${ol([
  "Leia os capítulos 1 e 2 para entender os princípios e a organização.",
  "Use o cardápio do capítulo 3 como inspiração. Troque dias, repita refeições de que gostou e adapte ao que tem em casa.",
  "Faça as receitas do capítulo 4 que combinam com sua rotina.",
  "Monte sua lista de compras com o capítulo 5 e economize com as dicas do capítulo 6.",
  "Planeje cada semana nas tabelas do capítulo 7.",
])}
<p class="small muted">As quantidades de cada refeição dependem da fome, da idade, da rotina e da saúde de cada pessoa, por isso não são indicadas aqui. Para orientação individual, procure um nutricionista.</p>`,
    },
    {
      id: "cap-1", num: "01", title: "Introdução à alimentação equilibrada", summary: "Fundamentos, nutrientes, fibras, hidratação e diversidade",
      intro: "Os fundamentos que orientam todas as sugestões deste guia.",
      html: `<h2 class="section-flow">Fundamentos da alimentação saudável</h2>
<p>O <em>Guia Alimentar para a População Brasileira</em> (Ministério da Saúde, 2014) propõe que a alimentação seja pensada a partir do <strong>grau de processamento dos alimentos</strong> e das <strong>formas de comer</strong>, e não apenas de nutrientes isolados. Em linhas gerais, o Guia orienta:</p>
${ol([
  "Fazer de alimentos in natura ou minimamente processados a base da alimentação.",
  "Usar óleos, gorduras, sal e açúcar em pequenas quantidades ao temperar e cozinhar.",
  "Limitar o consumo de alimentos processados.",
  "Evitar o consumo de alimentos ultraprocessados.",
  "Comer com regularidade e atenção, em ambientes apropriados e, sempre que possível, com companhia.",
  "Fazer compras em locais que ofertem variedade de alimentos in natura.",
  "Desenvolver, exercitar e partilhar habilidades culinárias.",
  "Planejar o uso do tempo para dar à alimentação o espaço que ela merece.",
  "Fora de casa, preferir locais que servem refeições feitas na hora.",
  "Ser crítico quanto a informações e propagandas sobre alimentação.",
])}
<p class="small muted">Texto adaptado dos dez passos do Guia Alimentar para a População Brasileira.</p>
<h2 class="section">Macronutrientes</h2>
${table(["Nutriente", "Função principal", "Onde encontrar"], [
  ["Carboidratos", "Fonte de energia para o corpo e o cérebro", "Arroz, feijão, mandioca, batata, milho, aveia, pães, massas, frutas"],
  ["Proteínas", "Construção e manutenção de músculos, pele, enzimas e outros tecidos", "Feijões, lentilha, grão-de-bico, ovos, carnes, peixes, leite, iogurte, queijos"],
  ["Gorduras", "Energia, absorção de algumas vitaminas, estrutura das células", "Azeite, óleos vegetais, castanhas, amendoim, abacate, peixes, ovos"],
])}
<h2 class="section-flow">Micronutrientes</h2>
<p>Vitaminas e minerais são necessários em pequenas quantidades, mas participam de inúmeras funções. Uma alimentação variada, com frutas, legumes, verduras, leguminosas, cereais e alimentos de origem animal, é a forma mais simples de obtê-los.</p>
${table(["Micronutriente", "Exemplos de fontes"], [
  ["Ferro", "Feijões, lentilha, carnes, folhas verde-escuras (com uma fonte de vitamina C na mesma refeição, como laranja ou tomate)"],
  ["Cálcio", "Leite, iogurte, queijos, couve, sardinha com espinha"],
  ["Vitamina A", "Cenoura, abóbora, manga, mamão, folhas verde-escuras"],
  ["Vitamina C", "Laranja, acerola, goiaba, caju, limão, tomate, pimentão"],
  ["Potássio", "Banana, feijões, batata, abacate, folhas"],
], "compact")}
<h2 class="section">Fibras</h2>
<p>As fibras ajudam no funcionamento do intestino e contribuem para a saciedade. Estão em feijões e outras leguminosas, frutas (especialmente com casca e bagaço), verduras, legumes e cereais integrais, como aveia e arroz integral. Aumente o consumo aos poucos e beba água ao longo do dia.</p>
<h2 class="section-flow">Hidratação</h2>
<p>A água é a melhor bebida para acompanhar o dia. A quantidade necessária varia com o clima, a atividade física, a idade e a saúde. Tenha água sempre por perto, beba ao sentir sede e observe a cor da urina — clara costuma indicar boa hidratação. Sucos industrializados e refrigerantes não substituem a água.</p>
<h2 class="section-flow">Diversidade alimentar</h2>
<p>Variar os alimentos ao longo da semana — cores, tipos de grãos, fontes de proteína — amplia a oferta de nutrientes e torna as refeições mais interessantes. Os alimentos regionais e da estação são aliados: costumam ser mais frescos, saborosos e baratos.</p>
${box("Monte o prato sem balança", `<p>Para almoço e jantar, uma referência visual: cerca de <strong>metade do prato</strong> com legumes e verduras; cerca de <strong>um quarto</strong> com cereais ou tubérculos (arroz, mandioca, batata, macarrão); cerca de <strong>um quarto</strong> com feijão ou outra leguminosa e/ou ovos, carnes ou peixes. Trata-se de uma referência educativa, não de uma regra.</p>`, "forest")}`,
    },
    {
      id: "cap-2", num: "02", title: "Organizando a rotina", summary: "Planejamento, compras, armazenamento e preparo antecipado",
      intro: "Um pouco de organização torna mais fácil comer bem nos dias corridos.",
      html: `<h2 class="section-flow">Planejamento das refeições</h2>
${ol(["Escolha um dia fixo para planejar (por exemplo, sexta à noite ou sábado de manhã).", "Veja o que já existe na geladeira, no congelador e no armário.", "Defina os almoços e jantares da semana, aproveitando ingredientes em mais de uma preparação.", "Anote os lanches e cafés da manhã: eles costumam se repetir, e tudo bem.", "Faça a lista de compras a partir do plano."])}
<h2 class="section-flow">Organização semanal</h2>
${table(["Momento", "O que fazer", "Tempo"], [
  ["Planejamento", "Definir cardápio e lista de compras", "15–20 min"],
  ["Compras", "Feira, mercado ou sacolão", "1 h"],
  ["Preparo antecipado", "Cozinhar grãos, higienizar folhas, cortar legumes, preparar molhos", "1–2 h"],
  ["Meio da semana", "Revisar o que falta e repor frutas e folhas", "10 min"],
])}
<h2 class="section">Compras</h2>
${ul(["Vá com a lista e, se possível, depois de comer.", "Compre frutas, legumes e verduras em feiras e sacolões, que costumam ter mais variedade e melhores preços.", "Prefira itens da estação.", "Leia a lista de ingredientes dos produtos embalados: listas longas, com nomes pouco familiares, indicam ultraprocessados.", "Compare o preço por quilo, e não por embalagem."])}
<h2 class="section-flow">Armazenamento</h2>
${table(["Alimento", "Como guardar"], [
  ["Folhas", "Higienizadas e secas, em pote com papel-toalha, na geladeira"],
  ["Legumes", "Na gaveta da geladeira; abóbora, batata, cebola e alho fora da geladeira, em local fresco e arejado"],
  ["Frutas", "Maduras na geladeira; verdes fora dela, para amadurecer"],
  ["Grãos cozidos", "Potes fechados na geladeira por até 3 dias ou congelados"],
  ["Carnes", "Na parte mais fria da geladeira ou congeladas em porções; descongele na geladeira"],
], "compact")}
<p class="small muted">Siga as orientações de higiene da vigilância sanitária e as instruções dos rótulos. Em caso de dúvida sobre segurança dos alimentos, descarte.</p>
<h2 class="section">Preparação antecipada</h2>
${checklist(["Cozinhar uma panela de feijão ou lentilha", "Cozinhar arroz para 2 ou 3 dias", "Higienizar folhas e frutas", "Cortar legumes para refogados e sopas", "Preparar um molho de tomate", "Cozinhar ovos", "Desfiar frango", "Assar uma assadeira de legumes"])}
<h2 class="section-flow">Alimentação fora de casa</h2>
${ul(["Prefira restaurantes de comida feita na hora, como os de buffet por quilo ou prato feito.", "Monte o prato com metade de vegetais, como faria em casa.", "Leve marmita quando possível: o preparo antecipado facilita.", "Tenha um lanche na bolsa (fruta, castanhas, sanduíche) para os dias longos.", "Água em vez de refrigerante."])}`,
    },
    {
      id: "cap-3", num: "03", title: "Cardápio de 30 dias", summary: "Café da manhã, almoço, lanche e jantar para cada dia",
      intro: "Sugestões variadas, acessíveis e realistas. Use como inspiração, não como obrigação.",
      html: `<p class="lead section-flow">Os cardápios a seguir são <strong>exemplos educativos</strong>. Não indicam quantidades e não são dietas individualizadas. Troque refeições entre os dias, repita o que funcionou e adapte ao seu gosto, ao seu orçamento e à sua região.</p>
${box("Como ler", ul(["As refeições usam receitas do capítulo 4 sempre que possível.", "Os dias marcados como <em>refeição livre em família</em> são um lembrete de que comer também é um momento social.", "Se você faz mais ou menos refeições por dia, ajuste livremente."]), "tip")}
${weekRanges.map(([a, b], w) => `<div class="section"><h3 style="margin-top:0">${weekNames[w]}</h3>${table(["Dia", "Café da manhã", "Almoço", "Lanche", "Jantar"], MENU.slice(a, b).map((m, i) => [String(a + i + 1), ...m]), "menu compact")}</div>`).join("")}`,
    },
    {
      id: "cap-4", num: "04", title: "Receitas práticas", summary: "16 receitas simples com ingredientes acessíveis no Brasil",
      intro: "Preparações simples, que rendem e se combinam entre si ao longo do mês.",
      html: `<div class="section-flow">${table(["Receita", "Tempo", "Rendimento"], RECIPES.map((r) => [r.name, r.t, r.y]), "compact")}</div>${RECIPES.map(recipePage).join("")}`,
    },
    {
      id: "cap-5", num: "05", title: "Lista de compras", summary: "Organizada por categorias",
      intro: "Uma lista-base para o mês. Marque o que precisa e ajuste à sua casa.",
      html: `<div class="tight"><div class="grid2 section-flow">
  <div><h4>Frutas</h4>${checklist(["Banana", "Mamão", "Laranja ou tangerina", "Maçã", "Limão", "Fruta da estação", "Fruta regional"])}
  <h4>Verduras e legumes</h4>${checklist(["Alface e outras folhas", "Couve", "Tomate", "Cebola e alho", "Cenoura", "Abóbora", "Abobrinha", "Chuchu ou quiabo", "Beterraba", "Repolho", "Pepino", "Brócolis", "Pimentão", "Cheiro-verde e coentro"])}</div>
  <div><h4>Proteínas</h4>${checklist(["Feijão (carioca, preto ou outro)", "Lentilha", "Grão-de-bico", "Ovos", "Frango", "Carne bovina (moída, de panela)", "Peixe", "Sardinha em lata"])}
  <h4>Cereais e tubérculos</h4>${checklist(["Arroz", "Aveia em flocos", "Flocão de milho", "Goma de tapioca", "Macarrão", "Pão integral ou pão do dia", "Mandioca", "Batata e batata-doce"])}</div>
</div>
<div class="grid2">
  <div><h4>Laticínios e alternativas</h4>${checklist(["Leite", "Iogurte natural", "Queijo branco", "Manteiga"])}</div>
  <div><h4>Outros alimentos</h4>${checklist(["Azeite e óleo", "Sal", "Temperos secos (orégano, páprica, cominho, louro)", "Castanhas ou amendoim", "Milho para pipoca", "Café", "Farinha de trigo ou de mandioca"])}</div>
</div>
<h4>Minha lista extra</h4>${lines(3)}</div>`,
    },
    {
      id: "cap-6", num: "06", title: "Substituições e economia", summary: "Alternativas, aproveitamento e orçamento",
      intro: "Comer bem pode caber no orçamento. Algumas escolhas fazem bastante diferença.",
      html: `<h2 class="section-flow">Alternativas econômicas</h2>
${table(["Em vez de", "Experimente", "Por quê"], [
  ["Carne todos os dias", "Alternar com ovos, feijões, lentilha e sardinha", "Fontes de proteína mais baratas"],
  ["Iogurte saborizado", "Iogurte natural com fruta", "Menos açúcar e menor custo"],
  ["Suco de caixinha", "Fruta inteira ou suco natural", "Mais fibras e menos açúcar adicionado"],
  ["Biscoitos e salgadinhos", "Pipoca feita em casa, frutas, pão com ovo", "Menos ultraprocessados"],
  ["Temperos prontos em cubo", "Alho, cebola, ervas e especiarias", "Menos sódio e mais sabor"],
  ["Legumes fora de época", "Legumes da estação", "Mais baratos e saborosos"],
])}
<h2 class="section-flow">Substituições de ingredientes</h2>
${table(["Ingrediente", "Pode ser substituído por"], [
  ["Feijão", "Lentilha, grão-de-bico, ervilha seca"],
  ["Arroz", "Mandioca, batata, cuscuz, milho, macarrão"],
  ["Frango", "Ovos, peixe, carne moída, leguminosas"],
  ["Abóbora", "Cenoura, batata-doce, mandioquinha"],
  ["Couve", "Espinafre, repolho, folhas de beterraba"],
  ["Leite (em receitas)", "Bebida vegetal sem açúcar, se não houver orientação contrária"],
], "compact")}
<p class="small muted">Em caso de alergias, intolerâncias ou restrições por saúde, as substituições devem ser orientadas por nutricionista.</p>
<h2 class="section">Aproveitamento de alimentos</h2>
${ul(["Talos de couve, brócolis e cheiro-verde vão bem em refogados, sopas e omeletes.", "Folhas de beterraba e cenoura podem ser refogadas como couve.", "Arroz que sobrou vira bolinho assado ou arroz de forno.", "Bananas muito maduras viram panqueca, vitamina ou bolo.", "Cascas de abóbora bem lavadas podem ser assadas junto com a polpa.", "Pão amanhecido vira torrada ou farinha de rosca."])}
<h2 class="section-flow">Organização do orçamento</h2>
${table(["Categoria", "Valor previsto no mês (R$)", "Valor gasto (R$)"], [["Hortifrúti", "", ""], ["Proteínas", "", ""], ["Mercearia", "", ""], ["Laticínios", "", ""], ["Outros", "", ""], ["Total", "", ""]], "write")}
${ul(["Defina um valor mensal e divida por semana.", "Anote os gastos para enxergar onde dá para ajustar.", "Compre a granel itens que você usa muito, como arroz, feijão e aveia, quando houver vantagem.", "Planejar reduz desperdício — e desperdício também é gasto."])}`,
    },
    {
      id: "cap-7", num: "07", title: "Planejador alimentar", summary: "Tabelas de organização e acompanhamento semanal",
      intro: "Imprima ou copie estas páginas para planejar cada semana do mês.",
      html: [1, 2, 3, 4].map((w) => `<section class="${w === 1 ? "" : "section"}">
<h3 style="margin-top:0">Semana ${w}</h3>${field("De ____/____ a ____/____")}
${table(["Dia", "Café da manhã", "Almoço", "Lanche", "Jantar"], ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((d) => [d, "", "", "", ""]), "write compact")}
<div class="grid2"><div><h4>Preparar com antecedência</h4>${lines(3)}</div><div><h4>Comprar</h4>${lines(3)}</div></div>
</section>`).join("") + `<section class="section"><h3 style="margin-top:0">Acompanhamento semanal</h3>
<p>Marque os dias em que conseguiu cada ação. Ninguém precisa marcar todos — use para perceber padrões.</p>
${grid(["Planejei as refeições", "Frutas no dia", "Legumes no almoço/jantar", "Feijão ou leguminosa", "Água ao longo do dia", "Refeição sem telas", "Cozinhei em casa"], 7, ["S", "T", "Q", "Q", "S", "S", "D"])}
<h4>O que funcionou nesta semana</h4>${lines(3)}<h4>O que vou ajustar</h4>${lines(3)}</section>`,
    },
    {
      id: "detetive", num: "B", title: "Bônus — Detetive de rótulos", summary: "A lupa da ANVISA, a lista de ingredientes e o teste de 30 segundos",
      intro: "O rótulo conta a história do alimento. Depois deste capítulo, você vai ler uma embalagem em 30 segundos.",
      html: `<h2 class="section-flow">Por que virar detetive</h2>
<p>O <em>Guia Alimentar para a População Brasileira</em> organiza os alimentos pelo <strong>grau de processamento</strong>: in natura ou minimamente processados, ingredientes culinários, processados e ultraprocessados. Arroz, feijão, frutas e ovos não precisam de rótulo para contar sua história. Já os produtos embalados escondem pistas na embalagem — e a lei obriga que algumas delas fiquem bem à vista.</p>
${box("Curiosidade", "<p>Desde a nova regra de rotulagem da ANVISA (RDC nº 429/2020 e IN nº 75/2020), muitos produtos passaram a exibir na frente da embalagem um selo com uma <strong>lupa</strong>. Pouca gente sabe exatamente o que ele significa — e o que ele <em>não</em> diz.</p>", "tip")}
<h2 class="section-flow">Pista 1 — A lupa</h2>
<div class="lupa-row">${["AÇÚCAR ADICIONADO", "GORDURA SATURADA", "SÓDIO"].map((n) => `<div class="lupa"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M14.5 14.5 20 20" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg><span>ALTO EM<br>${n}</span></div>`).join("")}</div>
<p class="small muted">Representação simplificada, para fins didáticos.</p>
<p>A lupa aparece quando o produto atinge ou passa destes limites, definidos no Anexo XV da IN nº 75/2020:</p>
${table(["Nutriente", "Alimentos sólidos ou semissólidos", "Alimentos líquidos"], [
  ["Açúcares adicionados", "15 g ou mais em 100 g", "7,5 g ou mais em 100 ml"],
  ["Gorduras saturadas", "6 g ou mais em 100 g", "3 g ou mais em 100 ml"],
  ["Sódio", "600 mg ou mais em 100 g", "300 mg ou mais em 100 ml"],
], "compact")}
${box("O que a lupa não diz", `<ul><li><strong>Sem lupa não quer dizer saudável.</strong> Ela só avalia três nutrientes. Um produto pode não ter lupa e ainda assim ser ultraprocessado.</li><li><strong>Adoçante não acende a lupa de açúcar.</strong> A regra trata de açúcares <em>adicionados</em>; adoçantes não entram nessa conta.</li><li><strong>Frutas, hortaliças, cereais e outros alimentos básicos</strong> estão na lista do Anexo XVI, que proíbe a lupa nesses itens.</li></ul>`, "care")}
<h2 class="section-flow">Pista 2 — A lista de ingredientes</h2>
<p>Os ingredientes aparecem em <strong>ordem decrescente de quantidade</strong>: o primeiro é o que existe em maior proporção. Três perguntas rápidas:</p>
${ol([
  "<strong>Qual é o primeiro ingrediente?</strong> Em um \"pão integral\", ele é farinha integral ou farinha de trigo comum?",
  "<strong>Quantos ingredientes há?</strong> Listas longas costumam indicar formulações industriais.",
  "<strong>Eu usaria esses ingredientes na minha cozinha?</strong> O Guia Alimentar aponta que nomes pouco familiares e que não usamos ao cozinhar — como aromatizantes, realçadores de sabor e emulsificantes — são um sinal típico de ultraprocessados.",
])}
<div class="keep"><h3>Os apelidos do açúcar</h3>
<p>Na lista de ingredientes, o açúcar pode aparecer com outros nomes. Alguns comuns:</p>
<div class="grid3">${["Xarope de glicose", "Xarope de milho", "Açúcar invertido", "Maltodextrina", "Dextrose", "Frutose", "Glucose de milho", "Açúcar mascavo / demerara", "Mel e melado"].map((x) => `<div class="tag">${x}</div>`).join("")}</div></div>
<h2 class="section-flow">Pista 3 — A tabela por 100 g</h2>
<p>A tabela nutricional traz os valores <strong>por porção</strong> e também <strong>por 100 g ou 100 ml</strong>. Para comparar dois produtos parecidos — dois iogurtes, dois molhos —, use sempre a coluna de 100 g ou 100 ml: as porções mudam de marca para marca, os 100 g não.</p>
<div class="keep"><h2 class="section-flow">Missão na despensa</h2>
<p>Escolha cinco produtos embalados da sua casa e investigue. Não é para jogar nada fora nem para sentir culpa: é para escolher melhor na próxima compra.</p>
${table(["Produto", "Tem lupa? Qual?", "1º ingrediente", "Nº de ingredientes", "Grupo (Guia)"], [1, 2, 3, 4, 5].map(() => ["", "", "", "", ""]), "write")}</div>
<div class="keep"><h3>Teste de 30 segundos no mercado</h3>
${checklist(["Olhei a frente da embalagem: tem lupa?", "Li o primeiro ingrediente.", "Contei os ingredientes por cima.", "Procurei apelidos do açúcar.", "Comparei com outra marca pela coluna de 100 g.", "Me perguntei: existe uma versão in natura ou feita em casa?"])}
<p class="small muted">Fontes: RDC nº 429/2020 e IN nº 75/2020 (ANVISA); Guia Alimentar para a População Brasileira (2014). Redação própria, com finalidade educativa.</p></div>`,
    },
    {
      id: "referencias", num: "", title: "Referências", summary: "Fontes consultadas", plain: true,
      html: `<span class="kicker">Referências</span><h2>Fontes consultadas</h2>
${refs([REF.guiaAlimentar, REF.alimentosRegionais, REF.cozinhaFLV, REF.desmistificando, REF.rdc429, REF.in75, REF.whoDiet, REF.taco])}
<p class="small muted">As sugestões de refeições e as receitas foram elaboradas para fins educativos, com base nas recomendações gerais do Guia Alimentar para a População Brasileira e das demais publicações acima, com redação própria (sem reprodução de trechos). As publicações do Ministério da Saúde citadas são de acesso gratuito na Biblioteca Virtual em Saúde (bvsms.saude.gov.br). Este material não é prescrição dietética nem orientação individual.</p>`,
    },
  ],
};
