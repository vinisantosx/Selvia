import { box, ul, ol, table, checklist, lines, field, scale, water, grid, exerciseRow, figure, refs, REF, byId, BRAND } from "../../src/ebooks/components.mjs";

// ---------------------------------------------------------------------------
// Programa de 15 dias. Progressão: fase 1 (base, ~15 min) → fase 2 (+ estabilidade, ~20–25 min) → fase 3 (+ força e fluidez, ~25–30 min).
// ---------------------------------------------------------------------------
const PHASES = {
  1: { name: "Fase 1 · Despertar e adaptação", short: "Despertar", days: "Dias 1 a 5", goal: "Desenvolver consciência corporal e começar a organizar os hábitos." },
  2: { name: "Fase 2 · Construção de consistência", short: "Consistência", days: "Dias 6 a 10", goal: "Desenvolver familiaridade com os exercícios e fortalecer a consistência." },
  3: { name: "Fase 3 · Consolidação de hábitos", short: "Consolidação", days: "Dias 11 a 15", goal: "Consolidar os comportamentos desenvolvidos e incentivar a continuidade." },
};

const days = [
  {
    n: 1, phase: 1, theme: "Respirar e perceber", goal: "Conhecer a respiração costal e observar como o corpo se sente hoje.",
    pilates: "Hoje não existe certo ou errado: o objetivo é perceber. Faça cada movimento devagar e observe onde há tensão e onde há conforto.",
    ex: [["respiracao", "8 respirações"], ["bascula", "8 repetições"], ["rotacao-joelhos", "4 por lado"], ["alongamento-posterior", "20 s por perna"]],
    min: "10–12",
    care: "Faça tudo com pouca amplitude. Se sentir tontura na respiração, volte a respirar naturalmente.",
    food: { t: "Água à vista", p: "Deixe uma garrafa ou copo de água em um lugar visível e beba ao longo do dia, especialmente se ainda não tem esse costume. A necessidade de água varia de pessoa para pessoa; a sede e a cor da urina são bons sinais para observar." },
    challenge: "Escolha o horário fixo da sua prática para os próximos 15 dias e anote-o abaixo.",
    check: ["Fiz a sessão de hoje", "Bebi água ao longo do dia", "Defini meu horário de prática"],
  },
  {
    n: 2, phase: 1, theme: "Encontrar o neutro", goal: "Reconhecer a posição neutra da pelve e da coluna.",
    pilates: "Use a báscula pélvica para encontrar o neutro: incline a pelve para trás, depois para a frente, e pare no meio do caminho. Essa é sua referência para os próximos dias.",
    ex: [["respiracao", "6 respirações"], ["bascula", "10 repetições"], ["ponte", "5 repetições, subindo pouco"], ["rotacao-joelhos", "4 por lado"], ["alongamento-posterior", "20 s por perna"]],
    min: "12–15",
    care: "Na ponte, suba só alguns centímetros. O objetivo é articular a coluna, não subir alto.",
    food: { t: "Um café da manhã simples", p: "Experimente incluir uma fruta no café da manhã — banana, mamão, laranja ou a fruta da estação. Combine com o que você já costuma comer, como pão, cuscuz, ovos, tapioca ou iogurte natural." },
    challenge: "Deixe o colchonete ou tapete em um lugar visível, pronto para amanhã.",
    check: ["Fiz a sessão de hoje", "Incluí uma fruta no café da manhã", "Deixei o espaço de prática preparado"],
  },
  {
    n: 3, phase: 1, theme: "Despertar a coluna", goal: "Mobilizar a coluna em flexão, extensão e rotação.",
    pilates: "O gato e vaca entra hoje. Pense na coluna como um colar de pérolas: cada vértebra se move um pouco, uma depois da outra.",
    ex: [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["gato-vaca", "6 ciclos"], ["ponte", "6 repetições"], ["rotacao-joelhos", "5 por lado"], ["alongamento-posterior", "25 s por perna"]],
    min: "15",
    care: "Em quatro apoios, use um colchonete dobrado sob os joelhos. Se os punhos incomodarem, faça o gato e vaca sentado em uma cadeira.",
    food: { t: "Metade do prato colorida", p: "No almoço ou no jantar, procure ocupar cerca de metade do prato com legumes e verduras — salada, legumes refogados, cozidos ou assados. Use o que estiver disponível e for da estação." },
    challenge: "A cada hora sentado, levante-se por 2 minutos: vá até a janela, beba água ou caminhe pela casa.",
    check: ["Fiz a sessão de hoje", "Prato com legumes e verduras", "Fiz pausas ativas"],
  },
  {
    n: 4, phase: 1, theme: "Ativar os glúteos", goal: "Sentir o trabalho de glúteos e posteriores de coxa com o quadril estável.",
    pilates: "Na ponte, imagine que os pés empurram o chão para longe. Na ostra, a pelve fica imóvel: só o joelho se abre.",
    ex: [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["ponte", "8 repetições"], ["ostra", "8 por lado"], ["gato-vaca", "6 ciclos"], ["alongamento-posterior", "25 s por perna"]],
    min: "15",
    care: "Na ostra, mantenha a amplitude pequena. Se sentir desconforto no quadril, reduza ainda mais.",
    food: { t: "A dupla arroz e feijão", p: "O arroz com feijão é uma combinação tradicional, acessível e nutritiva. Se ela já faz parte da sua rotina, ótimo. Se não, experimente incluí-la em uma refeição nesta semana. Lentilha, grão-de-bico e ervilha são boas alternativas ao feijão." },
    challenge: "Faça uma caminhada de 10 minutos, em qualquer ritmo — pode ser até a padaria, no quarteirão ou dentro de casa.",
    check: ["Fiz a sessão de hoje", "Incluí feijão ou outra leguminosa", "Caminhei 10 minutos"],
  },
  {
    n: 5, phase: 1, theme: "Revisão da fase 1", goal: "Repetir a sequência com mais atenção e registrar como você se sente.",
    pilates: "Repita a sequência da fase completa, sem pressa. Compare com o dia 1: a respiração está mais fácil? O neutro está mais claro?",
    ex: [["respiracao", "8 respirações"], ["bascula", "8 repetições"], ["ponte", "8 repetições"], ["ostra", "10 por lado"], ["gato-vaca", "6 ciclos"], ["rotacao-joelhos", "5 por lado"], ["alongamento-posterior", "30 s por perna"]],
    min: "15–18",
    care: "Se algum movimento provocou desconforto nos dias anteriores, mantenha a versão adaptada.",
    food: { t: "Descascar mais, desembalar menos", p: "Observe seus lanches da semana. Experimente trocar um alimento ultraprocessado (biscoito recheado, salgadinho de pacote, refrigerante) por uma opção in natura ou minimamente processada, como fruta, castanhas, pipoca feita em casa ou iogurte natural." },
    challenge: "Preencha a avaliação da fase 1 (no fim desta fase) e celebre os cinco dias concluídos.",
    check: ["Fiz a sessão de hoje", "Troquei um ultraprocessado", "Preenchi a avaliação da fase 1"],
  },
  {
    n: 6, phase: 2, theme: "Estabilidade do centro", goal: "Manter a pelve estável enquanto as pernas se movem.",
    pilates: "O toque de pé alternado é o primeiro exercício de estabilidade. Comece com um pé apoiado no chão e mova apenas a outra perna.",
    ex: [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["joelho-mesa", "6 por perna (um pé apoiado)"], ["ponte", "8 repetições"], ["gato-vaca", "6 ciclos"], ["alongamento-posterior", "30 s por perna"]],
    min: "18",
    care: "Se a lombar arquear quando a perna desce, diminua a amplitude.",
    food: { t: "Planejar a semana", p: "Reserve 15 minutos para pensar nas refeições dos próximos dias. Use o planejador semanal do bônus. Planejar ajuda a comprar melhor e a evitar decisões de última hora." },
    challenge: "Faça uma lista de compras com base no planejador.",
    check: ["Fiz a sessão de hoje", "Planejei as refeições", "Fiz a lista de compras"],
  },
  {
    n: 7, phase: 2, theme: "Força com controle", goal: "Começar o trabalho abdominal sem tensão no pescoço.",
    pilates: "Na elevação de cabeça e ombros, as mãos seguram o peso da cabeça. Suba só até a ponta das escápulas e desça devagar.",
    ex: [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["elevacao-tronco", "6 repetições"], ["joelho-mesa", "6 por perna"], ["ponte", "8 repetições"], ["ostra", "10 por lado"], ["alongamento-posterior", "30 s por perna"]],
    min: "20",
    care: "Pare a elevação se sentir tensão no pescoço; continue com a cabeça apoiada, apenas expirando e ativando o abdômen.",
    food: { t: "Lanches que sustentam", p: "Prepare duas opções de lanche para a semana: fruta com aveia, iogurte natural com fruta, pão com ovo, banana com pasta de amendoim ou uma porção de castanhas. Deixar pronto ajuda a escolher melhor quando a fome chegar." },
    challenge: "Suba escadas em vez de usar o elevador uma vez hoje — ou acrescente 5 minutos à sua caminhada.",
    check: ["Fiz a sessão de hoje", "Preparei opções de lanche", "Acrescentei movimento ao dia"],
  },
  {
    n: 8, phase: 2, theme: "Quadris estáveis", goal: "Coordenar braço e perna mantendo o tronco estável.",
    pilates: "A extensão alternada em quatro apoios entra hoje. Primeiro estenda apenas a perna; adicione o braço quando a pelve estiver estável.",
    ex: [["respiracao", "6 respirações"], ["gato-vaca", "6 ciclos"], ["quatro-apoios", "5 por lado"], ["ponte", "10 repetições"], ["ostra", "10 por lado"], ["joelho-mesa", "6 por perna"], ["alongamento-posterior", "30 s por perna"]],
    min: "20–22",
    care: "Mantenha o olhar para o chão e o pescoço alinhado com a coluna.",
    food: { t: "Proteínas variadas", p: "Alterne as fontes de proteína ao longo da semana: feijões e outras leguminosas, ovos, frango, peixe (sardinha em lata é uma opção econômica), carnes e laticínios. Variar ajuda a diversificar nutrientes." },
    challenge: "Alongue-se por 2 minutos logo ao acordar, ainda no quarto.",
    check: ["Fiz a sessão de hoje", "Variei a fonte de proteína", "Alonguei ao acordar"],
  },
  {
    n: 9, phase: 2, theme: "Coordenação", goal: "Integrar respiração e movimento em uma sequência contínua.",
    pilates: "Tente passar de um exercício a outro com calma, sem pausas longas. A respiração conduz o ritmo.",
    ex: [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["elevacao-tronco", "8 repetições"], ["joelho-mesa", "8 por perna"], ["ponte", "10 repetições"], ["quatro-apoios", "6 por lado"], ["ostra", "12 por lado"], ["alongamento-posterior", "30 s por perna"]],
    min: "22–25",
    care: "Mais fluidez não significa mais velocidade. Mantenha cada repetição controlada.",
    food: { t: "Comer com atenção", p: "Faça pelo menos uma refeição hoje sem telas, sentado à mesa, prestando atenção ao sabor e à saciedade. Comer devagar ajuda a perceber os sinais do corpo." },
    challenge: "Faça uma refeição sem celular ou televisão.",
    check: ["Fiz a sessão de hoje", "Comi com atenção", "Refeição sem telas"],
  },
  {
    n: 10, phase: 2, theme: "Revisão da fase 2", goal: "Consolidar os exercícios de estabilidade e avaliar o caminho até aqui.",
    pilates: "Repita a sequência da fase 2. Perceba quais exercícios ficaram mais fáceis e quais ainda pedem atenção.",
    ex: [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["elevacao-tronco", "8 repetições"], ["joelho-mesa", "8 por perna"], ["ponte", "10 repetições, 2 respirações no alto"], ["gato-vaca", "6 ciclos"], ["quatro-apoios", "6 por lado"], ["ostra", "12 por lado"], ["alongamento-posterior", "30 s por perna"]],
    min: "25",
    care: "Em dias de cansaço, faça a sequência da fase 1. Manter o hábito é mais importante que a intensidade.",
    food: { t: "Cozinhar com antecedência", p: "Separe um momento para adiantar preparações: cozinhar uma panela de feijão, lavar e cortar legumes, cozinhar ovos ou deixar arroz pronto. Isso facilita as refeições dos próximos dias." },
    challenge: "Prepare com antecedência pelo menos um item para os próximos dias e preencha a avaliação da fase 2.",
    check: ["Fiz a sessão de hoje", "Adiantei uma preparação", "Preenchi a avaliação da fase 2"],
  },
  {
    n: 11, phase: 3, theme: "Extensão e postura", goal: "Fortalecer a musculatura das costas e equilibrar a postura do dia a dia.",
    pilates: "A extensão de coluna deitado compensa as horas sentado e curvado. Pense em alongar o corpo para a frente, e não em dobrar as costas para trás.",
    ex: [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["ponte", "10 repetições"], ["elevacao-tronco", "8 repetições"], ["extensao-prona", "5 repetições"], ["gato-vaca", "6 ciclos"], ["quatro-apoios", "6 por lado"], ["alongamento-posterior", "30 s por perna"]],
    min: "25",
    care: "Suba pouco na extensão. Sentiu compressão na lombar? Reduza a amplitude ou mantenha a testa apoiada.",
    food: { t: "Temperos naturais", p: "Experimente temperar com alho, cebola, cheiro-verde, orégano, cominho, páprica, limão ou ervas frescas. Temperos naturais dão sabor e ajudam a usar sal em pequenas quantidades." },
    challenge: "Faça uma pausa de 3 minutos de respiração costal em um momento de tensão do dia.",
    check: ["Fiz a sessão de hoje", "Usei temperos naturais", "Fiz uma pausa de respiração"],
  },
  {
    n: 12, phase: 3, theme: "Resistência", goal: "Desenvolver resistência abdominal com o Cem preparatório.",
    pilates: "O Cem combina respiração e batidas de braço. Comece com 30 batidas e aumente apenas se conseguir manter o pescoço relaxado.",
    ex: [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["cem-preparatorio", "30 batidas"], ["joelho-mesa", "8 por perna"], ["ponte", "10 repetições"], ["extensao-prona", "6 repetições"], ["quatro-apoios", "6 por lado"], ["alongamento-posterior", "30 s por perna"]],
    min: "25",
    care: "Pescoço cansou? Apoie a cabeça e continue apenas com as batidas de braço.",
    food: { t: "Fibras e grãos", p: "Inclua alimentos ricos em fibras: aveia, arroz integral, pão integral, feijões, frutas com casca e bagaço e legumes. Aumente aos poucos e lembre-se da água." },
    challenge: "Caminhe 15 minutos hoje — sozinho, com alguém ou com uma música de que você goste.",
    check: ["Fiz a sessão de hoje", "Incluí alimentos com fibras", "Caminhei 15 minutos"],
  },
  {
    n: 13, phase: 3, theme: "Equilíbrio lateral", goal: "Fortalecer a lateral do quadril e a estabilidade deitado de lado.",
    pilates: "Na elevação lateral de perna, imagine que a perna fica mais longa, e não mais alta.",
    ex: [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["cem-preparatorio", "40 batidas"], ["ponte", "10 repetições"], ["ostra", "10 por lado"], ["perna-lateral", "8 por lado"], ["extensao-prona", "6 repetições"], ["alongamento-posterior", "30 s por perna"]],
    min: "25–28",
    care: "Mantenha os quadris empilhados. Se o tronco rolar para trás, diminua a altura da perna.",
    food: { t: "Horários e companhia", p: "Tente manter horários parecidos para as refeições e, quando possível, comer em companhia. Regularidade ajuda a evitar longos períodos sem comer e a beliscar sem perceber." },
    challenge: "Convide alguém para uma refeição ou para praticar com você.",
    check: ["Fiz a sessão de hoje", "Comi em horários regulares", "Compartilhei um momento"],
  },
  {
    n: 14, phase: 3, theme: "Fluidez", goal: "Articular a coluna sentado e em pé, com atenção ao alinhamento.",
    pilates: "Os dois exercícios novos — alongamento sentado e rolamento em pé — trabalham a coluna vértebra por vértebra. Suba sempre devagar.",
    ex: [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["cem-preparatorio", "40 batidas"], ["ponte", "10 repetições"], ["perna-lateral", "10 por lado"], ["extensao-prona", "6 repetições"], ["alongamento-sentado", "5 repetições"], ["rolamento-pe", "3 repetições"]],
    min: "28",
    care: "No rolamento em pé, se tiver pressão baixa ou labirintite, faça encostado na parede e desça só até a metade.",
    food: { t: "Água no lugar das bebidas açucaradas", p: "Se você costuma tomar refrigerante ou suco industrializado, experimente trocar por água, água com rodelas de limão ou laranja, chá sem açúcar ou suco natural." },
    challenge: "Reorganize a geladeira ou a fruteira: deixe frutas e legumes prontos e à vista.",
    check: ["Fiz a sessão de hoje", "Troquei bebidas açucaradas", "Reorganizei a geladeira ou fruteira"],
  },
  {
    n: 15, phase: 3, theme: "Sequência completa", goal: "Realizar a sequência completa do programa e celebrar o caminho.",
    pilates: "Hoje você reúne o que aprendeu. Faça a sequência inteira com calma e observe o quanto o corpo já está familiarizado com os movimentos.",
    ex: [["respiracao", "8 respirações"], ["bascula", "8 repetições"], ["ponte", "10 repetições, 2 respirações no alto"], ["joelho-mesa", "8 por perna"], ["cem-preparatorio", "50 batidas"], ["perna-lateral", "10 por lado"], ["extensao-prona", "6 repetições"], ["alongamento-sentado", "5 repetições"], ["rolamento-pe", "4 repetições"]],
    min: "30",
    care: "Use as adaptações sempre que precisar. Concluir com qualidade é melhor do que concluir rápido.",
    food: { t: "Seu jeito de comer", p: "Releia suas anotações dos últimos 15 dias. Quais mudanças foram mais fáceis? Escolha duas para manter nas próximas semanas." },
    challenge: "Preencha a comparação antes e depois e escreva seus compromissos para os próximos 30 dias.",
    check: ["Fiz a sessão completa", "Escolhi dois hábitos alimentares para manter", "Preenchi a comparação e o plano de 30 dias"],
  },
];

function dayPage(d) {
  const ph = PHASES[d.phase];
  return `<section class="day" id="dia-${d.n}">
  <div class="day-head">
    <div class="day-num"><small>Dia</small>${String(d.n).padStart(2, "0")}</div>
    <div class="day-title"><div class="phase">${ph.name}</div><h2>${d.theme}</h2></div>
  </div>
  <div class="day-meta">
    <div><p><strong>Objetivo do dia.</strong> ${d.goal}</p><p><strong>Orientação de Pilates.</strong> ${d.pilates}</p></div>
    <div class="dur">Duração<b>${d.min} min</b></div>
  </div>
  <h4>Exercícios de hoje — execução e respiração</h4><p class="small muted" style="margin:-.5mm 0 1mm">Descrição completa, cuidados e adaptações: Bônus 4.</p>
  <div class="ex-list${d.ex.length > 4 ? " compact" : ""}">${d.ex.map(([id, dose]) => exerciseRow(id, dose, { steps: d.ex.length > 4 ? "cue" : 2 })).join("")}</div>
  <div class="day-2">
  ${box("Cuidados", `<p>${d.care} Interrompa qualquer exercício que cause dor, tontura ou mal-estar.</p>`, "care")}
  <div class="grid2">
    ${box(`Alimentação · ${d.food.t}`, `<p>${d.food.p}</p>`, "info")}
    ${box("Desafio do dia", `<p>${d.challenge}</p>`, "tip")}
  </div>
  <div class="grid2 avoid">
    <div><h4>Checklist</h4>${checklist(d.check)}<h4>Água</h4>${water(8)}<p class="small muted">Marque cada copo, sem meta fixa.</p></div>
    <div><h4>Como me senti (1 = pouca disposição, 5 = muita)</h4>${scale(5)}<h4>Observações</h4>${lines(4)}</div>
  </div>
  </div>
</section>`;
}

function phaseIntro(p) {
  const ph = PHASES[p];
  const list = days.filter((d) => d.phase === p);
  const newEx = { 1: ["respiracao", "bascula", "ponte", "rotacao-joelhos", "gato-vaca", "ostra", "alongamento-posterior"], 2: ["joelho-mesa", "elevacao-tronco", "quatro-apoios"], 3: ["extensao-prona", "cem-preparatorio", "perna-lateral", "alongamento-sentado", "rolamento-pe"] }[p];
  return `<section class="section" id="fase-${p}">
  <span class="kicker">${ph.days}</span>
  <h2>${ph.name}</h2>
  <p class="lead">${ph.goal}</p>
  ${table(["Dia", "Tema", "Alimentação", "Duração"], list.map((d) => [String(d.n), d.theme, d.food.t, `${d.min} min`]), "compact")}
  <h4>Movimentos ${p === 1 ? "desta fase" : "que entram nesta fase"}</h4>
  <div class="grid4">${newEx.map((id) => `<div class="tile" style="padding:1.6mm">${figure(id, { label: byId[id].name })}<p class="small" style="margin:1mm 0 0"><strong>${byId[id].name}</strong></p></div>`).join("")}</div>
  ${p === 2 ? box("Como saber se está pronto para avançar", ul(["Você completou a maior parte dos dias da fase anterior.", "Consegue respirar de forma fluida durante os exercícios.", "Não sente dor durante nem depois das sessões.", "Se não estiver pronto, repita a fase anterior: isso faz parte do processo."]), "tip") : ""}
</section>`;
}

function phaseReview(p) {
  return `<section class="section" id="avaliacao-fase-${p}">
  <span class="kicker">Fim da ${PHASES[p].name.split(" · ")[0].toLowerCase()}</span>
  <h2>Avaliação da fase ${p}</h2>
  ${table(["Pergunta", "Resposta"], [
    ["Quantas sessões de Pilates eu fiz?", ""],
    ["Qual exercício ficou mais fácil?", ""],
    ["Qual exercício ainda pede atenção?", ""],
    ["Que mudança na alimentação funcionou?", ""],
    ["Qual desafio foi mais difícil? Por quê?", ""],
    ["Minha disposição média (1 a 5)", ""],
  ], "write")}
  <h4>O que vou levar para a próxima fase</h4>${lines(4)}
</section>`;
}

// ---------------------------------------------------------------------------
const menu7 = [
  ["Seg", "Pão integral com ovo mexido e tomate; banana", "Arroz, feijão, frango grelhado, salada de alface e cenoura ralada", "Iogurte natural com mamão", "Sopa de legumes com carne moída ou lentilha"],
  ["Ter", "Cuscuz com ovo; café com leite; laranja", "Arroz, feijão, omelete de legumes, abobrinha refogada", "Banana com aveia", "Arroz, feijão, peixe assado, salada de tomate e pepino"],
  ["Qua", "Tapioca com queijo branco; mamão", "Macarrão com molho de tomate caseiro, carne moída e brócolis", "Pipoca feita em casa", "Omelete de espinafre, arroz e salada"],
  ["Qui", "Aveia cozida com leite e banana", "Arroz, feijão, sardinha, couve refogada, beterraba", "Fruta da estação e castanhas", "Sanduíche de pão integral com frango desfiado e salada"],
  ["Sex", "Pão com queijo branco e tomate; fruta", "Arroz, lentilha, carne de panela com legumes", "Iogurte natural com granola sem açúcar", "Cuscuz com legumes e ovo"],
  ["Sáb", "Ovos mexidos, mandioca cozida, café", "Arroz, feijão, frango assado, abóbora, salada verde", "Vitamina de banana com leite", "Pizza caseira de frigideira com legumes"],
  ["Dom", "Panqueca de banana e aveia; fruta", "Refeição em família: arroz, feijão, carne assada, salada de folhas e vinagrete", "Salada de frutas", "Caldo de feijão ou sopa de legumes"],
];

export default {
  id: "projeto-15-dias",
  shortTitle: "Projeto 15 Dias",
  plainTitle: "Projeto 15 Dias — Movimento, Alimentação e Bem-Estar",
  title: "Projeto<br><em>15 dias</em>",
  subtitle: "Uma jornada prática para movimentar o corpo, melhorar seus hábitos alimentares e construir uma rotina mais saudável.",
  kicker: "Movimento · Alimentação · Bem-estar",
  tone: "sage",
  coverNote: "Programa guiado",
  reviewNote: "Exercícios: revisão obrigatória por profissional de Educação Física (CREF). Alimentação: conteúdo educativo baseado em publicações oficiais (ver Referências); não é prescrição dietética nem orientação individual. Nome e registro do revisor de Educação Física: [PREENCHER APÓS A REVISÃO].",
  coverArt: `<div class="cover-art">${figure("rotacao-joelhos", { label: "Ilustração" })}</div>`,
  backText: "Quinze dias não mudam uma vida. Mas podem ser o começo de uma rotina que muda.",
  chapters: [
    {
      id: "cap-1", num: "01", title: "Boas-vindas", summary: "O programa, os objetivos e como usar este material",
      intro: "Um convite para cuidar de si com pequenas ações diárias — sem pressa, sem cobrança, no seu ritmo.",
      art: figure("respiracao", { label: "" }),
      html: `<h2 class="section-flow">Que bom ter você aqui</h2>
<p class="lead">O Projeto 15 Dias é um ponto de partida. Durante duas semanas, você vai dedicar de 10 a 30 minutos por dia ao Pilates, observar sua alimentação com mais carinho e experimentar pequenos desafios de hábito.</p>
<p>Não é uma dieta, não é um desafio de resistência e não promete transformações rápidas. É um programa para quem quer <strong>começar</strong> — e começar de um jeito que possa continuar.</p>
<h3>Os objetivos do programa</h3>
<div class="grid3">
  <div class="tile"><h4>Movimento</h4><p>Aprender os fundamentos do Pilates de solo e criar o hábito de se movimentar.</p></div>
  <div class="tile"><h4>Alimentação</h4><p>Organizar refeições com base em alimentos in natura e minimamente processados.</p></div>
  <div class="tile"><h4>Hábitos</h4><p>Experimentar pequenas mudanças de rotina e perceber quais funcionam para você.</p></div>
</div>
<h3>Como o programa está organizado</h3>
${table(["Fase", "Dias", "Foco", "Tempo por dia"], [
  ["1 · Despertar e adaptação", "1 a 5", "Respiração, postura neutra e mobilidade", "10–18 min"],
  ["2 · Construção de consistência", "6 a 10", "Estabilidade do centro e coordenação", "18–25 min"],
  ["3 · Consolidação de hábitos", "11 a 15", "Força, extensão e fluidez", "25–30 min"],
])}
<h3>Como usar este material</h3>
${ol([
  "<strong>Leia os capítulos 2, 3 e 4</strong> antes do dia 1. Eles explicam os movimentos, a alimentação e a preparação.",
  "<strong>Siga um dia por vez.</strong> Cada dia tem tema, objetivo, exercícios, orientação alimentar, desafio, checklist e espaço para anotações.",
  "<strong>Pode imprimir ou usar no celular.</strong> Se usar no celular, anote em um caderno ou no aplicativo de notas.",
  "<strong>Perdeu um dia?</strong> Sem problema. Continue de onde parou. Não tente compensar fazendo dois dias seguidos.",
  "<strong>Respeite seus limites.</strong> Todas as sessões podem ser feitas na versão adaptada.",
])}
<h3>Como acompanhar sua evolução</h3>
<p>No capítulo 7 você encontra o calendário dos 15 dias, o controle de hidratação, o registro de exercícios, o diário de disposição e a comparação entre antes e depois. Preencha a avaliação inicial agora e volte a ela no dia 15. Observe disposição, sono, facilidade nos movimentos e organização da rotina — mudanças que você sente no dia a dia.</p>
${box("Antes de começar", `<p>Se você tem alguma condição de saúde, está gestante, teve cirurgia recente, sente dores persistentes ou está há muito tempo sem se exercitar, converse com um profissional de saúde antes de iniciar o programa.</p>`, "care")}
<h3>Preparação para começar</h3>
${checklist(["Li os capítulos 2, 3 e 4", "Separei um espaço e um colchonete", "Defini o horário da prática", "Preenchi a avaliação inicial dos hábitos (capítulo 4)", "Avisei as pessoas da casa sobre meu horário"])}`,
    },
    {
      id: "cap-2", num: "02", title: "Entendendo o Pilates", summary: "História, princípios e os movimentos do programa",
      intro: "Um método que valoriza a qualidade do movimento e a atenção ao corpo.",
      art: figure("gato-vaca", { label: "" }),
      html: `<h2 class="section-flow">Um pouco de história</h2>
<p>O Pilates foi criado pelo alemão Joseph Hubertus Pilates (1883–1967), que chamava seu sistema de <em>Contrology</em>. Em 1945, ele publicou com William John Miller o livro <em>Return to Life Through Contrology</em>, que descreve exercícios de solo. Ao longo do século XX, o método se espalhou pelo mundo e ganhou diferentes abordagens. Neste programa usamos exercícios de solo adaptados para iniciantes.</p>
<h2 class="section-flow">Princípios fundamentais</h2>
<div class="grid2">
  <div class="tile"><h4>Respiração</h4><p>Coordenar a respiração com o movimento, sem prender o ar. Em geral, expire no esforço.</p></div>
  <div class="tile"><h4>Controle</h4><p>Mover-se com intenção e sem impulso, em uma velocidade que permita corrigir o gesto.</p></div>
  <div class="tile"><h4>Concentração</h4><p>Prestar atenção ao que cada parte do corpo está fazendo.</p></div>
  <div class="tile"><h4>Alinhamento</h4><p>Organizar cabeça, tronco, pelve e membros, partindo da posição neutra da coluna.</p></div>
  <div class="tile"><h4>Mobilidade e flexibilidade</h4><p>Movimentar as articulações em amplitudes confortáveis e alongar com suavidade.</p></div>
  <div class="tile"><h4>Fortalecimento</h4><p>Ativar a musculatura do tronco, dos glúteos e das costas com exercícios progressivos.</p></div>
</div>
<h3>Respiração costal</h3>
<p>A respiração usada no programa expande as costelas para os lados e para trás. Pratique deitado, com as mãos sobre as costelas: inspire pelo nariz sentindo as costelas se afastarem e expire pela boca sentindo-as se aproximarem, enquanto o abdômen baixo se recolhe suavemente.</p>
<h3>Postura neutra</h3>
<p>Deitado com os joelhos dobrados, a coluna neutra mantém uma pequena curva na lombar. Os ossos da frente do quadril e o osso púbico ficam no mesmo plano, paralelos ao chão. Essa é a posição de partida da maioria dos exercícios.</p>
<h2 class="section">Benefícios potenciais</h2>
<p>Estudos com praticantes de Pilates relatam melhorias em resistência muscular abdominal, flexibilidade e equilíbrio, embora os resultados variem entre pesquisas e pessoas. O Pilates também é uma forma de cumprir parte das recomendações de atividade física: o Ministério da Saúde (2021) e a Organização Mundial da Saúde (2020) recomendam que adultos façam atividades de fortalecimento muscular pelo menos duas vezes por semana, além de atividades aeróbicas ao longo da semana.</p>
${box("Para não esquecer", ul(["O Pilates é um complemento: caminhadas, dança, bicicleta e outras atividades também fazem parte de uma rotina ativa.", "Os benefícios dependem de regularidade ao longo do tempo.", "Este programa não promete emagrecimento nem resultados estéticos."]), "tip")}
<h2 class="section-flow">Os movimentos do programa</h2>
<p>Estes são os 15 movimentos usados ao longo das três fases. Cada dia traz um resumo da execução e da respiração; a descrição completa, os cuidados e as adaptações estão no Bônus 4 — Resumo ilustrado dos movimentos.</p>
${table(["Movimento", "Fase em que entra", "Foco"], [
  ...["respiracao", "bascula", "ponte", "rotacao-joelhos", "gato-vaca", "ostra", "alongamento-posterior"].map((id) => [byId[id].name, "1", byId[id].focus]),
  ...["joelho-mesa", "elevacao-tronco", "quatro-apoios"].map((id) => [byId[id].name, "2", byId[id].focus]),
  ...["extensao-prona", "cem-preparatorio", "perna-lateral", "alongamento-sentado", "rolamento-pe"].map((id) => [byId[id].name, "3", byId[id].focus]),
], "compact")}`,
    },
    {
      id: "cap-3", num: "03", title: "Alimentação e bem-estar", summary: "Nutrientes, hidratação e organização das refeições",
      intro: "Comer bem não depende de regras rígidas. Depende de comida de verdade, variedade e organização.",
      tone: "sand",
      html: `<h2 class="section-flow">A base: comida de verdade</h2>
<p class="lead">O <em>Guia Alimentar para a População Brasileira</em>, publicado pelo Ministério da Saúde, organiza os alimentos pelo grau de processamento — e recomenda que a base da alimentação seja formada por alimentos in natura ou minimamente processados.</p>
${table(["Categoria", "O que é", "Exemplos"], [
  ["In natura ou minimamente processados", "Alimentos obtidos diretamente de plantas ou animais, ou que passaram por processos simples, como limpeza, moagem, secagem ou congelamento", "Frutas, legumes, verduras, arroz, feijão, ovos, carnes, leite, farinhas, aveia"],
  ["Ingredientes culinários", "Usados para temperar e cozinhar", "Óleos, azeite, manteiga, sal, açúcar"],
  ["Processados", "Alimentos in natura com adição de sal, açúcar ou óleo", "Pães feitos na hora, queijos, conservas, sardinha em lata"],
  ["Ultraprocessados", "Formulações industriais com muitos ingredientes e aditivos", "Refrigerantes, biscoitos recheados, salgadinhos, macarrão instantâneo"],
])}
<p>A recomendação do Guia é: priorizar os in natura e minimamente processados, usar ingredientes culinários em pequenas quantidades, limitar os processados e evitar os ultraprocessados.</p>
<h2 class="section">Os nutrientes, de forma simples</h2>
<div class="grid2">
  <div class="tile"><h4>Proteínas</h4><p>Participam da construção e manutenção dos tecidos do corpo. Fontes: feijões, lentilha, grão-de-bico, ovos, carnes, peixes, leite e derivados.</p></div>
  <div class="tile"><h4>Carboidratos</h4><p>Principal fonte de energia. Prefira arroz, mandioca, batata, milho, aveia, pães e massas, de preferência integrais quando possível.</p></div>
  <div class="tile"><h4>Gorduras</h4><p>Necessárias em quantidades adequadas. Fontes: azeite, óleos vegetais, castanhas, amendoim, abacate, peixes. Use óleos com moderação ao cozinhar.</p></div>
  <div class="tile"><h4>Fibras</h4><p>Ajudam no funcionamento do intestino e na saciedade. Estão em feijões, frutas, verduras, legumes e cereais integrais.</p></div>
  <div class="tile"><h4>Hidratação</h4><p>A água participa de praticamente todas as funções do corpo. A necessidade varia com o clima, a atividade e a pessoa. Beba ao longo do dia.</p></div>
  <div class="tile"><h4>Frutas e vegetais</h4><p>Fontes de vitaminas, minerais e fibras. Variar as cores do prato ajuda a variar os nutrientes.</p></div>
</div>
<h2 class="section">Organizando as refeições</h2>
${ol([
  "<strong>Comer com regularidade.</strong> Horários parecidos ajudam a evitar longos períodos sem comer.",
  "<strong>Comer com atenção.</strong> Sem pressa e, se possível, sem telas.",
  "<strong>Comer em companhia</strong> quando possível — a refeição também é um momento social.",
  "<strong>Planejar.</strong> Pensar nas refeições da semana facilita compras e preparo.",
  "<strong>Cozinhar.</strong> Preparações simples feitas em casa dão mais controle sobre os ingredientes.",
])}
<h3>Um prato equilibrado, sem balança</h3>
<p>Uma forma visual de montar o prato do almoço e do jantar, sem contar calorias ou pesar alimentos:</p>
${table(["Parte do prato", "O que colocar"], [
  ["Cerca de metade", "Legumes e verduras, crus ou cozidos"],
  ["Cerca de um quarto", "Arroz, mandioca, batata, macarrão, milho ou outro cereal ou tubérculo"],
  ["Cerca de um quarto", "Feijão ou outra leguminosa e/ou ovos, carnes ou peixes"],
  ["Acompanhando", "Uma fruta de sobremesa, se desejar, e água"],
])}
<p class="small muted">Esta é uma referência visual educativa, não uma prescrição. Quantidades e combinações variam de pessoa para pessoa.</p>
<h3>Exemplos de refeições equilibradas</h3>
${table(["Refeição", "Exemplo"], [
  ["Café da manhã", "Cuscuz com ovo e uma fruta · Pão integral com queijo branco e mamão · Aveia com banana e leite"],
  ["Almoço", "Arroz, feijão, frango grelhado, salada de folhas e abobrinha refogada"],
  ["Lanche", "Iogurte natural com fruta · Banana com pasta de amendoim · Pipoca feita em casa"],
  ["Jantar", "Omelete de legumes com arroz e salada · Sopa de legumes com lentilha"],
])}
${box("Importante", "<p>As orientações deste capítulo são gerais e educativas. Pessoas com diabetes, hipertensão, doença renal, alergias ou intolerâncias, gestantes e pessoas com necessidades específicas devem buscar orientação individual com nutricionista.</p>", "care")}`,
    },
    {
      id: "cap-4", num: "04", title: "Preparação", summary: "Materiais, rotina, planejamento e avaliação inicial",
      intro: "Alguns minutos de organização hoje deixam os próximos 15 dias muito mais leves.",
      art: figure("em-pe", { label: "" }),
      html: `<h2 class="section-flow">Materiais necessários</h2>
${table(["Item", "Alternativa"], [
  ["Colchonete ou tapete de yoga", "Dois cobertores dobrados sobre um tapete firme"],
  ["Toalha de rosto", "Camiseta dobrada"],
  ["Almofada firme", "Toalha de banho enrolada"],
  ["Toalha longa ou faixa", "Cinto de tecido"],
  ["Garrafa de água", "Copo sempre à vista"],
  ["Relógio ou cronômetro", "Celular no modo silencioso"],
])}
<h2 class="section-flow">Organização da rotina</h2>
<p>Escolha um horário realista. Pela manhã, a prática pode ajudar a começar o dia; à noite, pode ser um momento de desacelerar. O melhor horário é aquele que você consegue manter.</p>
<div class="grid2">
  ${box("Meu horário de prática", `${field("Dias:")}${field("Horário:")}${field("Local:")}${field("Plano B se não der:")}`, "tip")}
  ${box("Definição de horários das refeições", `${field("Café da manhã:")}${field("Almoço:")}${field("Lanche:")}${field("Jantar:")}`, "tip")}
</div>
<h2 class="section">Planejamento alimentar</h2>
<p>Antes do dia 1, faça uma lista de compras com alimentos que você já consome e alguns que deseja incluir. Use a lista de compras do Bônus 1 e o cardápio ilustrativo do capítulo 6 como inspiração.</p>
${checklist(["Frutas para a semana", "Legumes e verduras", "Arroz e feijão (ou outra leguminosa)", "Ovos ou outra proteína", "Aveia, pão ou cuscuz para o café da manhã", "Temperos naturais"])}
<h2 class="section">Avaliação inicial dos hábitos</h2>
<p>Responda com sinceridade. Não existe resposta certa: o objetivo é ter um ponto de partida para comparar no dia 15.</p>
${table(["Pergunta", "1", "2", "3", "4", "5"], [
  ["Disposição no dia a dia", "", "", "", "", ""],
  ["Qualidade do sono", "", "", "", "", ""],
  ["Frequência de atividade física", "", "", "", "", ""],
  ["Organização das refeições", "", "", "", "", ""],
  ["Consumo de frutas e vegetais", "", "", "", "", ""],
  ["Hidratação ao longo do dia", "", "", "", "", ""],
  ["Facilidade para manter uma rotina", "", "", "", "", ""],
  ["Tensão no pescoço e nos ombros (1 = muita, 5 = nenhuma)", "", "", "", "", ""],
], "grid")}
<p class="small muted">1 = muito ruim / muito pouco · 5 = muito bom / bastante</p>
<h4>O que me motiva a começar</h4>${lines(3)}`,
    },
    {
      id: "cap-5", num: "05", title: "Programa intensivo de 15 dias", summary: "Três fases, quinze dias guiados",
      intro: "Um dia por vez. Cada página traz tudo o que você precisa: movimento, alimentação e um pequeno desafio.",
      art: figure("ponte", { label: "" }),
      bullets: ["Fase 1 · Dias 1 a 5", "Fase 2 · Dias 6 a 10", "Fase 3 · Dias 11 a 15", "Avaliação ao fim de cada fase"],
      html: [1, 2, 3].map((p) => phaseIntro(p) + days.filter((d) => d.phase === p).map(dayPage).join("") + phaseReview(p)).join(""),
    },
    {
      id: "cap-6", num: "06", title: "Guia de alimentação", summary: "Cardápio ilustrativo, refeições econômicas, compras e lanches",
      intro: "Ideias práticas para comer bem durante o programa — e depois dele.",
      tone: "sand",
      html: `<h2 class="section-flow">Sugestão ilustrativa de cardápio de sete dias</h2>
<p>Este cardápio é um <strong>exemplo</strong> de como combinar alimentos ao longo de uma semana. Não indica quantidades e não é uma dieta individualizada. Adapte aos seus gostos, ao seu orçamento e ao que estiver disponível.</p>
${table(["Dia", "Café da manhã", "Almoço", "Lanche", "Jantar"], menu7, "menu compact")}
<h2 class="section">Ideias de refeições econômicas</h2>
<div class="grid2">
  <div class="tile"><h4>Ovos</h4><p>Omelete com sobras de legumes, ovo mexido com tomate e cebola, ovo cozido no lanche.</p></div>
  <div class="tile"><h4>Leguminosas</h4><p>Feijão, lentilha e grão-de-bico rendem muito. Cozinhe uma panela e congele em porções.</p></div>
  <div class="tile"><h4>Sardinha em lata</h4><p>Opção prática e acessível de peixe. Combine com arroz, salada ou no pão.</p></div>
  <div class="tile"><h4>Legumes da estação</h4><p>Costumam estar mais baratos e saborosos. Abóbora, chuchu, cenoura, repolho e beterraba rendem várias preparações.</p></div>
  <div class="tile"><h4>Sopas</h4><p>Aproveitam legumes e sobras, são fáceis de congelar e alimentam a família inteira.</p></div>
  <div class="tile"><h4>Mandioca, batata e cuscuz</h4><p>Bases baratas e versáteis para café da manhã, almoço e jantar.</p></div>
</div>
<h2 class="section-flow">Combinações de alimentos</h2>
${table(["Base", "+ Proteína", "+ Vegetal", "Ideia"], [
  ["Arroz", "Feijão", "Couve refogada", "O clássico do dia a dia"],
  ["Cuscuz", "Ovo", "Tomate e cebola", "Café da manhã ou jantar rápido"],
  ["Macarrão", "Carne moída ou lentilha", "Molho de tomate e abobrinha", "Prato único"],
  ["Mandioca", "Frango desfiado", "Salada de folhas", "Almoço de domingo"],
  ["Pão integral", "Ovo ou queijo branco", "Alface e tomate", "Lanche completo"],
  ["Batata", "Peixe", "Brócolis", "Assado no forno"],
], "compact")}
<h2 class="section">Lanches</h2>
${ul(["Fruta inteira ou picada", "Iogurte natural com fruta ou aveia", "Banana com pasta de amendoim", "Pipoca feita na panela", "Castanhas, amendoim ou mix de sementes", "Pão com ovo ou queijo", "Vitamina de fruta com leite", "Cenoura, pepino ou tomate-cereja em palitos"])}
<h2 class="section-flow">Organização antecipada das refeições</h2>
<p>Um momento de preparo na semana (por exemplo, no domingo) facilita os dias corridos.</p>
${table(["Preparar", "Como guardar", "Ideia de uso"], [
  ["Feijão cozido", "Porções na geladeira (até 3 dias) ou congeladas", "Almoço e caldo"],
  ["Arroz", "Pote fechado na geladeira", "Almoço, jantar, bolinho"],
  ["Legumes lavados e cortados", "Potes fechados na geladeira", "Saladas, refogados, sopas"],
  ["Folhas higienizadas", "Pote com papel-toalha", "Saladas da semana"],
  ["Ovos cozidos", "Geladeira, com casca", "Lanches e saladas"],
  ["Frango desfiado", "Porções congeladas", "Sanduíches, tortas, arroz"],
], "compact")}
<p class="small muted">Siga sempre as orientações de higiene e conservação. Na dúvida sobre prazos, consulte um nutricionista ou as orientações da vigilância sanitária.</p>`,
    },
    {
      id: "cap-7", num: "07", title: "Acompanhamento", summary: "Calendário, hidratação, exercícios, disposição e hábitos",
      intro: "Registrar ajuda a enxergar o caminho. Marque, anote e celebre cada dia concluído.",
      art: figure("alongamento-sentado", { label: "" }),
      html: `<h2 class="section-flow">Calendário de 15 dias</h2>
<p>Pinte ou marque cada dia concluído. As cores indicam as fases.</p>
<div class="calendar">${days.map((d) => `<div class="phase-${d.phase}">${d.n}<small>${d.theme}</small></div>`).join("")}</div>
<h2 class="section">Controle de hidratação</h2>
<p>Marque cada copo de água ao longo do dia. Não há meta fixa: o objetivo é perceber o seu padrão.</p>
${grid(days.map((d) => `Dia ${d.n}`), 8, ["", "", "", "", "", "", "", ""])}
<h2 class="section">Registro de exercícios</h2>
${table(["Dia", "Fiz?", "Duração", "Exercício mais fácil", "Exercício mais difícil"], days.map((d) => [String(d.n), "", "", "", ""]), "write compact")}
<h2 class="section">Diário de disposição</h2>
<p>Marque de 1 (pouca) a 5 (muita) sua disposição e a qualidade do sono a cada dia.</p>
${grid(["Disposição", "Sono", "Humor"], 15)}
<h2 class="section-flow">Registro de hábitos</h2>
${grid(["Pilates", "Água à vista", "Fruta no dia", "Legumes no prato", "Pausas ativas", "Caminhada", "Refeição sem telas"], 15)}
<h2 class="section">Comparação entre antes e depois</h2>
<p>Volte à avaliação inicial (capítulo 4) e preencha a coluna do dia 15.</p>
${table(["Aspecto", "Dia 1 (1–5)", "Dia 15 (1–5)", "O que mudou"], [
  ["Disposição no dia a dia", "", "", ""],
  ["Qualidade do sono", "", "", ""],
  ["Frequência de atividade física", "", "", ""],
  ["Organização das refeições", "", "", ""],
  ["Consumo de frutas e vegetais", "", "", ""],
  ["Hidratação", "", "", ""],
  ["Facilidade para manter uma rotina", "", "", ""],
  ["Tensão no pescoço e nos ombros", "", "", ""],
], "write")}
<h4>O que eu percebi nestes 15 dias</h4>${lines(4)}`,
    },
    {
      id: "cap-8", num: "08", title: "Continuidade", summary: "Plano para os próximos 30 dias",
      intro: "O fim do programa é o começo da sua rotina. Este plano ajuda a manter o que foi construído.",
      art: figure("quatro-apoios", { label: "" }),
      html: `<h2 class="section-flow">Plano para os próximos 30 dias</h2>
<p>Agora o objetivo é <strong>manter</strong>, não intensificar. Pratique 3 a 4 vezes por semana, alternando as sequências abaixo, e escolha dois ou três hábitos para continuar.</p>
${table(["Sequência", "Exercícios", "Tempo"], [
  ["A · Leve", "Respiração, báscula, ponte, rotação de joelhos, gato e vaca, alongamento posterior", "15 min"],
  ["B · Estabilidade", "Respiração, báscula, toque de pé, elevação de tronco, ponte, quatro apoios, ostra, alongamento", "20–25 min"],
  ["C · Completa", "A sequência do dia 15", "30 min"],
], "compact")}
${table(["Semana", "Pilates", "Movimento extra", "Foco de hábito"], [
  ["1 (dias 1–7)", "A · B · A · B", "2 caminhadas de 15 min", "Manter água à vista e fruta no café"],
  ["2 (dias 8–14)", "B · C · B", "2 a 3 caminhadas de 20 min", "Planejar refeições da semana"],
  ["3 (dias 15–21)", "B · C · B · C", "3 caminhadas ou outra atividade de que goste", "Uma refeição sem telas por dia"],
  ["4 (dias 22–28)", "C · B · C · C", "Atividade aeróbica 3 vezes", "Preparo antecipado no fim de semana"],
  ["Dias 29–30", "Sessão livre", "Livre", "Revisar e planejar o próximo mês"],
])}
<p>O Guia de Atividade Física para a População Brasileira recomenda, para adultos, pelo menos 150 minutos semanais de atividade física moderada, além de fortalecimento muscular em dois ou mais dias da semana. Use o plano acima como ponto de partida e aumente aos poucos, conforme seu condicionamento e com orientação profissional quando necessário.</p>
<h3>Meus compromissos</h3>
${field("Dias e horário do Pilates:")}${field("Atividade aeróbica que vou experimentar:")}${field("Hábito alimentar 1:")}${field("Hábito alimentar 2:")}${field("Quem pode me apoiar:")}
<h3>Calendário dos próximos 30 dias</h3>
<div class="calendar c6">${Array.from({ length: 30 }, (_, i) => `<div>${i + 1}<small> </small></div>`).join("")}</div>`,
    },
    {
      id: "cap-9", num: "09", title: "Conclusão", summary: "Uma mensagem para seguir em frente",
      intro: "Você chegou até aqui. Isso já diz muito sobre a sua capacidade de cuidar de si.",
      tone: "forest",
      html: `<h2 class="section-flow">Obrigado por caminhar com a gente</h2>
<p class="lead">Durante quinze dias, você reservou um tempo para o seu corpo, olhou para o seu prato com mais atenção e experimentou pequenas mudanças. Talvez alguns dias tenham sido fáceis e outros, nem tanto. Tudo isso faz parte.</p>
<p>Hábitos não se constroem com perfeição, e sim com repetição gentil. Pesquisas sobre formação de hábitos mostram que o tempo para um comportamento se tornar automático varia bastante entre as pessoas e os comportamentos — por isso, continuar é mais importante do que acertar sempre.</p>
<div class="pull">Não é sobre fazer tudo. É sobre voltar, sempre que puder, ao que faz bem.</div>
<p>Leve com você o que funcionou, deixe para trás o que não fez sentido e siga ajustando. Se quiser dar o próximo passo, procure um profissional de Educação Física, um nutricionista ou um estúdio de Pilates para um acompanhamento individual.</p>
<p>Com carinho,<br><strong>Equipe ${BRAND}</strong></p>`,
    },
    {
      id: "bonus-1", num: "B1", title: "Bônus 1 · Lista de compras inteligente", summary: "Organizada por setor do mercado", plain: true,
      html: `<span class="kicker">Bônus 1</span><h2>Lista de compras inteligente</h2>
<p>Organizada por setor do mercado para agilizar a compra. Marque o que precisa e acrescente o que quiser.</p>
<div class="grid2">
  <div><h4>Hortifrúti — frutas</h4>${checklist(["Banana", "Mamão", "Laranja ou tangerina", "Maçã", "Fruta da estação", "Limão"])}<h4>Hortifrúti — legumes e verduras</h4>${checklist(["Alface ou outras folhas", "Tomate", "Cenoura", "Abobrinha ou chuchu", "Abóbora", "Couve", "Cebola e alho", "Cheiro-verde"])}</div>
  <div><h4>Mercearia</h4>${checklist(["Arroz", "Feijão", "Lentilha ou grão-de-bico", "Aveia", "Flocão de milho (cuscuz)", "Macarrão", "Molho ou tomate pelado", "Sardinha em lata", "Azeite ou óleo", "Temperos secos"])}<h4>Proteínas e laticínios</h4>${checklist(["Ovos", "Frango", "Carne", "Peixe", "Leite", "Iogurte natural", "Queijo branco"])}</div>
</div>
<h4>Outros</h4>${lines(3)}`,
    },
    {
      id: "bonus-2", num: "B2", title: "Bônus 2 · Calendário de hábitos", summary: "Um mês para marcar seus hábitos", plain: true,
      html: `<span class="kicker">Bônus 2</span><h2>Calendário de hábitos</h2>
<p>Escreva até cinco hábitos na primeira coluna e marque os dias em que os realizou. Pule dias sem culpa: o que importa é a tendência.</p>
${grid(["", "", "", "", ""], 16, Array.from({ length: 16 }, (_, i) => i + 1))}
${grid(["", "", "", "", ""], 15, Array.from({ length: 15 }, (_, i) => i + 17))}`,
    },
    {
      id: "bonus-3", num: "B3", title: "Bônus 3 · Guia de refeições rápidas", summary: "Dez ideias prontas em até 15 minutos", plain: true,
      html: `<span class="kicker">Bônus 3</span><h2>Guia de refeições rápidas</h2>
<p>Para os dias corridos. Todas usam ingredientes simples e ficam prontas em cerca de 15 minutos, especialmente se você tiver feito o preparo antecipado.</p>
${table(["Refeição", "Como fazer"], [
  ["Omelete de legumes", "Bata ovos com sal e cheiro-verde, junte legumes picados (tomate, abobrinha, espinafre) e cozinhe em frigideira tampada."],
  ["Cuscuz recheado", "Hidrate o flocão com água e sal, cozinhe no vapor e sirva com ovo mexido e tomate."],
  ["Arroz de forno rápido", "Misture arroz pronto, frango desfiado, legumes e um pouco de queijo; leve ao forno ou à frigideira para aquecer."],
  ["Sanduíche completo", "Pão integral, ovo ou frango, folhas, tomate e cenoura ralada."],
  ["Wrap de tapioca", "Tapioca com frango desfiado, queijo branco e folhas."],
  ["Salada completa", "Folhas, tomate, grão-de-bico ou ovo cozido, cenoura ralada, azeite e limão."],
  ["Macarrão ao sugo com sardinha", "Macarrão cozido, molho de tomate aquecido com sardinha e cebola."],
  ["Caldo de feijão", "Bata feijão pronto com o caldo, aqueça com alho refogado e sirva com cheiro-verde."],
  ["Pizza de frigideira", "Massa de aveia e ovo na frigideira, coberta com tomate, queijo e orégano."],
  ["Mexido de mandioca", "Mandioca cozida amassada, refogada com cebola, ovo e cheiro-verde."],
])}`,
    },
    {
      id: "bonus-4", num: "B4", title: "Bônus 4 · Resumo ilustrado dos movimentos", summary: "Execução, cuidados e adaptações", plain: true,
      html: `<span class="kicker">Bônus 4</span><h2>Resumo ilustrado dos movimentos</h2>
<p>Consulta rápida dos 15 movimentos do programa. Use sempre as adaptações quando precisar.</p>
${["respiracao", "bascula", "ponte", "rotacao-joelhos", "gato-vaca", "ostra", "alongamento-posterior", "joelho-mesa", "elevacao-tronco", "quatro-apoios", "extensao-prona", "cem-preparatorio", "perna-lateral", "alongamento-sentado", "rolamento-pe"].map((id) => {
  const e = byId[id];
  return `<div class="ex-row">${figure(id, { label: e.name })}<div><h4>${e.name} · <span class="dose">${e.dose}</span></h4><p><strong>Posição:</strong> ${e.start}</p><p><strong>Execução:</strong> ${e.steps.join(" ")}</p><p class="breath"><strong>Respiração:</strong> ${e.breath}</p><p><strong>Cuidados:</strong> ${e.care.join(" ")} <strong>Adaptação:</strong> ${e.adapt[0]}</p></div></div>`;
}).join("")}`,
    },
    {
      id: "bonus-5", num: "B5", title: "Bônus 5 · Planejador semanal", summary: "Movimento, refeições e compras da semana", plain: true,
      html: `<span class="kicker">Bônus 5</span><h2>Planejador semanal</h2>
${field("Semana de:")}
${table(["Dia", "Pilates / movimento", "Almoço", "Jantar"], ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((d) => [d, "", "", ""]), "write")}
<div class="grid2"><div><h4>Preparar com antecedência</h4>${lines(4)}</div><div><h4>Comprar</h4>${lines(4)}</div></div>
<h4>Intenção da semana</h4>${lines(2)}`,
    },
    {
      id: "referencias", num: "", title: "Referências", summary: "Fontes consultadas", plain: true,
      html: `<span class="kicker">Referências</span><h2>Fontes consultadas</h2>
${refs([REF.guiaAlimentar, REF.guiaAtividade, REF.whoPA, REF.whoDiet, REF.alimentosRegionais, REF.pilates1945, REF.wells2012, REF.kloubec2010, REF.lally2010, REF.parq])}
<p class="small muted">Os exercícios são adaptações didáticas para iniciantes do repertório de solo do Pilates e devem ser revisados por profissional de Educação Física. As orientações alimentares seguem as recomendações gerais do Guia Alimentar para a População Brasileira e devem ser revisadas por nutricionista.</p>`,
    },
  ],
};
