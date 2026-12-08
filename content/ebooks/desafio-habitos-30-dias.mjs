import { box, ul, ol, table, checklist, lines, field, scale, grid, refs, REF, BRAND } from "../../src/ebooks/components.mjs";

// Ilustração de capa: calendário com marcas — sem figura humana, para diferenciar da linha de Pilates.
const cal = `<svg class="cover-illu" viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="30" y="30" width="240" height="210" rx="18" fill="#FAF8F3"/>
  <rect x="30" y="30" width="240" height="44" rx="18" fill="#7E8F9A"/><rect x="30" y="56" width="240" height="18" fill="#7E8F9A"/>
  <rect x="80" y="18" width="10" height="30" rx="5" fill="#2F4A3A"/><rect x="210" y="18" width="10" height="30" rx="5" fill="#2F4A3A"/>
  ${Array.from({ length: 30 }, (_, i) => {
    const c = i % 6, r = Math.floor(i / 6), x = 48 + c * 36, y = 90 + r * 29;
    const done = i < 17;
    return `<rect x="${x}" y="${y}" width="28" height="22" rx="6" fill="${done ? "#DDE5D7" : "#EFEDE8"}"/>${done ? `<path d="M${x + 8} ${y + 11} l5 5 l9 -10" stroke="#2F4A3A" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ""}`;
  }).join("")}
</svg>`;

const WEEKS = [
  { n: 1, name: "Organização e consciência", goal: "Observar a rotina como ela é e preparar o terreno para pequenas mudanças." },
  { n: 2, name: "Movimento e hidratação", goal: "Reduzir o tempo parado, colocar mais movimento no dia e lembrar de beber água." },
  { n: 3, name: "Alimentação e sono", goal: "Organizar refeições, variar o prato e cuidar da rotina da noite." },
  { n: 4, name: "Consistência e continuidade", goal: "Revisar, ajustar e escolher o que vai continuar depois do desafio." },
];

// [semana, tema, objetivo, tarefa, explicação, dica, checklist]
const DAYS = [
  [1, "Um retrato honesto", "Conhecer sua rotina atual sem julgamento.", "Anote, ao fim do dia, como foram suas horas: acordar, refeições, trabalho, telas, movimento e sono.", "Mudanças começam pela observação. Um registro simples mostra padrões que passam despercebidos no automático.", "Use o celular para anotar ao longo do dia em vez de tentar lembrar de tudo à noite.", ["Anotei minha rotina", "Identifiquei um horário mais livre"]],
  [1, "Onde vai meu tempo", "Perceber o tempo gasto em telas e em atividades paradas.", "Confira no celular o relatório de tempo de tela de ontem e anote o total.", "Saber o número real ajuda a fazer escolhas conscientes, sem culpa.", "O relatório costuma estar em Configurações > Bem-estar digital (Android) ou Tempo de Uso (iPhone).", ["Vi meu tempo de tela", "Anotei o número"]],
  [1, "Horários-âncora", "Definir dois horários fixos para o dia.", "Escolha um horário para acordar e um para a primeira refeição e tente mantê-los nesta semana.", "Horários regulares funcionam como âncoras: outros hábitos se apoiam neles.", "Escolha horários realistas para a sua vida, inclusive nos fins de semana.", ["Defini meus horários-âncora", "Cumpri ao menos um deles"]],
  [1, "Uma mudança pequena", "Escolher a primeira ação, simples o bastante para não falhar.", "Complete a frase: \"Depois de ______, eu vou ______\". Exemplo: \"Depois de escovar os dentes, eu vou beber um copo de água\".", "Associar uma ação nova a algo que você já faz, em um momento e lugar definidos, ajuda a transformar a intenção em ação.", "Quanto menor a ação, maior a chance de repeti-la.", ["Escrevi minha frase", "Fiz a ação pelo menos uma vez"]],
  [1, "Ambiente a favor", "Organizar o ambiente para facilitar boas escolhas.", "Arrume um lugar da casa: deixe a garrafa de água à vista, a fruta na mesa ou o tênis perto da porta.", "O ambiente influencia muito do que fazemos sem pensar. Deixar o que é bom mais visível e à mão facilita.", "Comece por um único lugar: a mesa de trabalho, a cozinha ou a mesa de cabeceira.", ["Organizei um espaço", "Deixei algo útil à vista"]],
  [1, "Um momento só seu", "Reservar alguns minutos de autocuidado.", "Separe 10 minutos para algo que faça você se sentir bem: ler, tomar um chá, ouvir música, conversar com alguém.", "Autocuidado também é descanso e prazer. Esses momentos ajudam a sustentar as outras mudanças.", "Coloque o momento na agenda, como um compromisso.", ["Reservei meus 10 minutos", "Anotei como me senti"]],
  [1, "Revisão da semana 1", "Olhar para a semana e planejar a próxima.", "Responda à revisão semanal e escolha o horário em que você vai se movimentar na semana 2.", "Revisar ajuda a perceber o que funcionou e a ajustar o que não funcionou.", "Seja gentil consigo: qualquer passo conta.", ["Fiz a revisão", "Planejei a semana 2"]],
  [2, "Levantar a cada hora", "Interromper longos períodos sentado.", "A cada hora sentado, levante-se por 2 ou 3 minutos.", "Reduzir o tempo sentado e interromper longos períodos parados faz parte das recomendações de atividade física.", "Use um alarme ou associe a pausa a algo frequente, como terminar uma tarefa ou uma ligação.", ["Fiz pausas ativas", "Contei quantas fiz"]],
  [2, "Água à mão", "Criar lembretes para beber água.", "Deixe uma garrafa de água sempre perto e beba ao longo do dia.", "A necessidade de água varia de pessoa para pessoa. Ter água por perto ajuda a lembrar de beber.", "Associe a água a momentos fixos: ao acordar, antes das refeições, ao voltar para casa.", ["Mantive água por perto", "Bebi ao longo do dia"]],
  [2, "Dez minutos de caminhada", "Incorporar uma caminhada curta.", "Caminhe 10 minutos em qualquer ritmo: na rua, no quintal, no corredor ou até o mercado.", "Toda atividade física conta, e começar com pouco é melhor do que não começar.", "Chame alguém ou ouça algo de que você goste.", ["Caminhei 10 minutos"]],
  [2, "Alongar ao acordar", "Despertar o corpo pela manhã.", "Ao acordar, faça 3 minutos de movimentos suaves: espreguiçar, girar os ombros, inclinar o tronco para os lados.", "Movimentos leves ajudam a perceber como o corpo amanheceu.", "Faça ainda no quarto, antes de pegar o celular.", ["Alonguei ao acordar"]],
  [2, "Respirar com atenção", "Desenvolver consciência corporal por meio da respiração.", "Faça 3 minutos de respiração lenta: inspire pelo nariz, expire devagar pela boca, sentindo as costelas se moverem.", "Prestar atenção à respiração é uma forma simples de perceber tensões e desacelerar.", "Faça sentado, com os pés no chão. Se sentir tontura, volte a respirar normalmente.", ["Fiz a pausa de respiração"]],
  [2, "Movimento escondido", "Encontrar oportunidades de movimento no dia.", "Escolha duas oportunidades: escada em vez de elevador, descer um ponto antes, brincar com as crianças, varrer a casa ouvindo música.", "Atividades do dia a dia, como tarefas domésticas e deslocamentos a pé, também são movimento.", "Anote as que funcionaram para repetir.", ["Encontrei duas oportunidades", "Fiz pelo menos uma"]],
  [2, "Revisão da semana 2", "Avaliar movimento e hidratação.", "Responda à revisão semanal e escolha duas ações para manter.", "Nem tudo precisa continuar. Escolha o que coube na sua rotina.", "Repetir o que deu certo é mais eficaz do que somar novidades.", ["Fiz a revisão", "Escolhi duas ações para manter"]],
  [3, "Planejar as refeições", "Organizar as refeições dos próximos dias.", "Anote o que vai comer no almoço e no jantar dos próximos três dias.", "Planejar ajuda a comprar melhor, cozinhar mais e decidir menos na hora da fome.", "Aproveite o que já existe em casa antes de comprar.", ["Planejei três dias de refeições"]],
  [3, "Um vegetal a mais", "Aumentar a variedade do prato.", "Inclua um legume ou verdura a mais em uma refeição de hoje.", "Variar cores e tipos de vegetais amplia a variedade de nutrientes.", "Legumes da estação costumam ser mais baratos e saborosos.", ["Incluí um vegetal a mais"]],
  [3, "Refeição sem telas", "Comer com atenção.", "Faça uma refeição sem celular, computador ou televisão.", "Comer com atenção ajuda a perceber sabores e sinais de saciedade.", "Se morar com alguém, proponha que a refeição seja um momento de conversa.", ["Fiz uma refeição sem telas"]],
  [3, "Desacelerar à noite", "Preparar o corpo para o sono.", "Defina um horário para começar a desacelerar: luz mais baixa, menos telas, atividades calmas.", "Uma rotina noturna regular ajuda a sinalizar ao corpo que é hora de descansar.", "Comece 30 minutos antes do horário em que deseja dormir.", ["Defini meu horário de desacelerar", "Cumpri hoje"]],
  [3, "Horário de dormir", "Dar regularidade ao sono.", "Escolha um horário para deitar e tente mantê-lo pelos próximos dias.", "Para a maioria dos adultos, recomenda-se de 7 a 9 horas de sono por noite. Horários regulares ajudam.", "Se não conseguir dormir, levante-se e faça algo calmo até sentir sono.", ["Escolhi meu horário", "Deitei no horário"]],
  [3, "Cozinhar algo simples", "Exercitar habilidades culinárias.", "Prepare uma refeição simples em casa: um omelete, um arroz com legumes, uma sopa.", "Cozinhar dá mais controle sobre os ingredientes e é uma habilidade valorizada pelo Guia Alimentar.", "Faça uma quantidade maior e guarde para outro dia.", ["Cozinhei algo"]],
  [3, "Revisão da semana 3", "Avaliar alimentação e sono.", "Responda à revisão semanal e observe como o sono influenciou a sua disposição.", "Alimentação, sono e disposição se influenciam mutuamente.", "Anote o que você percebeu, mesmo que pareça pequeno.", ["Fiz a revisão"]],
  [4, "Olhar para trás", "Revisar os hábitos das três semanas.", "Leia suas anotações e marque os hábitos que você ainda pratica.", "Reconhecer o caminho percorrido reforça a motivação.", "Comemore o que funcionou, por menor que seja.", ["Reli minhas anotações", "Marquei os hábitos que mantive"]],
  [4, "O que ficou difícil", "Identificar dificuldades sem culpa.", "Escolha um hábito que não funcionou e escreva o que atrapalhou: horário, ambiente, cansaço, falta de planejamento.", "Dificuldades são informações. Elas mostram o que precisa ser ajustado.", "Pergunte-se: como tornar isso mais fácil?", ["Identifiquei uma dificuldade", "Pensei em um ajuste"]],
  [4, "Plano para os dias difíceis", "Preparar uma versão mínima dos hábitos.", "Para cada hábito importante, defina a versão mínima: \"se o dia estiver difícil, eu faço pelo menos ______\".", "Ter uma versão mínima evita o tudo ou nada e ajuda a manter a continuidade.", "Exemplo: em vez de 20 minutos de caminhada, 5 minutos.", ["Defini versões mínimas"]],
  [4, "Repetir o que funciona", "Consolidar os comportamentos.", "Faça hoje as três ações que mais funcionaram para você neste desafio.", "Hábitos se fortalecem com a repetição no mesmo contexto ao longo do tempo.", "Mantenha o mesmo horário e lugar sempre que possível.", ["Fiz minhas três ações"]],
  [4, "Apoio", "Envolver outras pessoas.", "Conte para alguém sobre o desafio e convide essa pessoa para uma ação juntos: caminhar, cozinhar, combinar um horário.", "O apoio de outras pessoas pode tornar a rotina mais leve e agradável.", "Pode ser uma conversa por mensagem.", ["Conversei com alguém", "Combinei uma ação"]],
  [4, "Gentileza consigo", "Cultivar uma relação mais gentil com o processo.", "Escreva três coisas de que você cuidou bem neste mês.", "Uma postura gentil diante dos deslizes ajuda a recomeçar mais rápido.", "Fale consigo como falaria com um amigo.", ["Escrevi três conquistas"]],
  [4, "Meu plano de continuidade", "Criar um plano para os próximos 30 dias.", "Preencha o plano de continuidade no fim deste material.", "Um plano simples, com dias e horários definidos, facilita a continuidade.", "Escolha poucos hábitos: dois ou três bastam.", ["Preenchi meu plano"]],
  [4, "Avaliação final", "Comparar o início e o fim do desafio.", "Responda à avaliação final e compare com a avaliação inicial.", "Comparar ajuda a perceber mudanças que no dia a dia passam despercebidas.", "Observe também o que não mudou: isso também é informação útil.", ["Respondi à avaliação final"]],
  [4, "Celebrar", "Reconhecer o caminho e seguir em frente.", "Faça algo especial para comemorar: um passeio, uma refeição em boa companhia, um momento de descanso.", "Concluir um mês de pequenas ações é uma conquista. Reconhecê-la ajuda a continuar.", "Comemore de um jeito que combine com seus novos hábitos.", ["Celebrei!"]],
];

function dayBlock([w, theme, goal, task, why, tip, check], i) {
  const n = i + 1;
  return `<section class="hday" id="dia-${n}">
  <div class="day-head">
    <div class="day-num"><small>Dia</small>${String(n).padStart(2, "0")}</div>
    <div class="day-title"><div class="phase">Semana ${w} · ${WEEKS[w - 1].name}</div><h2>${theme}</h2></div>
  </div>
  <p><strong>Objetivo.</strong> ${goal}</p>
  <div class="task"><span class="kicker">Pequena tarefa</span><p>${task}</p></div>
  <p><strong>Por que isso ajuda.</strong> ${why}</p>
  <p class="tipline"><strong>Dica prática.</strong> ${tip}</p>
  <div class="grid2"><div><h4>Checklist</h4>${checklist(check)}</div><div><h4>Observações</h4>${lines(2)}</div></div>
</section>`;
}

function weekReview(w) {
  return `<section class="section"><span class="kicker">Semana ${w}</span><h2>Revisão da semana ${w}</h2>
${table(["Pergunta", "Resposta"], [["Quantos dias eu completei?", ""], ["O que foi mais fácil?", ""], ["O que foi mais difícil?", ""], ["O que vou manter?", ""], ["Como está minha disposição (1–5)?", ""]], "write")}
<h4>Planejador da próxima semana</h4>
${table(["Dia", "Ação principal", "Horário", "Feito"], ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((d) => [d, "", "", ""]), "write compact")}
</section>`;
}

const ASSESS = ["Tenho horários regulares para acordar e dormir", "Faço pausas quando passo muito tempo sentado", "Movimento meu corpo na maioria dos dias", "Bebo água ao longo do dia", "Planejo minhas refeições", "Como frutas, legumes e verduras com frequência", "Faço refeições com atenção, sem telas", "Durmo bem e acordo descansado", "Reservo tempo para o autocuidado", "Consigo manter uma rotina mesmo em dias difíceis"];
const assessTable = (title) => `${table([title, "1", "2", "3", "4", "5"], ASSESS.map((a) => [a, "", "", "", "", ""]), "grid")}<p class="small muted">1 = discordo totalmente · 5 = concordo totalmente</p>`;

export default {
  id: "desafio-habitos-30-dias",
  shortTitle: "Desafio 30 Dias",
  plainTitle: "Desafio 30 Dias — Construindo uma Rotina Mais Saudável",
  title: "Desafio<br><em>30 dias</em>",
  subtitle: "Construindo uma rotina mais saudável: uma pequena ação de autocuidado por dia, sem exageros.",
  kicker: "Hábitos · Consistência · Autocuidado",
  tone: "mist",
  coverNote: "Desafio guiado",
  coverArt: cal,
  reviewNote: "Trechos sobre atividade física: revisão por profissional de Educação Física (CREF). Alimentação: conteúdo educativo baseado em publicações oficiais (ver Referências); não é prescrição dietética nem orientação individual. Nome e registro do revisor de Educação Física: [PREENCHER APÓS A REVISÃO].",
  backText: "Consistência não é fazer tudo todos os dias. É voltar, de novo e de novo, ao que faz bem.",
  chapters: [
    {
      id: "boas-vindas", num: "01", title: "Boas-vindas", summary: "Como funciona o desafio e por que pequenas ações", tone: "mist",
      intro: "Trinta dias, trinta pequenas ações. Nenhuma delas exige muito — e é justamente essa a ideia.",
      html: `<h2 class="section-flow">Pequenas ações, repetidas</h2>
<p class="lead">Este desafio não pede que você mude tudo de uma vez. A cada dia, você recebe uma tarefa curta — de 2 a 15 minutos — ligada a organização, movimento, hidratação, alimentação, sono ou autocuidado.</p>
<p>Pesquisas sobre formação de hábitos indicam que comportamentos repetidos no mesmo contexto tendem a se tornar mais automáticos com o tempo. Em um estudo conhecido, o tempo até um novo comportamento se tornar automático variou bastante entre as pessoas — de algumas semanas a vários meses (Lally et al., 2010). Ou seja: trinta dias são um começo, não uma linha de chegada.</p>
<h3>As quatro semanas</h3>
${table(["Semana", "Tema", "Foco"], WEEKS.map((w) => [String(w.n), w.name, w.goal]))}
<h3>Como cada dia funciona</h3>
${ol(["<strong>Tema e objetivo</strong> — o assunto do dia.", "<strong>Pequena tarefa</strong> — a ação concreta.", "<strong>Explicação</strong> — por que ela ajuda.", "<strong>Dica prática</strong> — como facilitar.", "<strong>Checklist e observações</strong> — para registrar."])}
${box("Regras do desafio", ul(["Flexibilidade vale mais que perfeição. Adapte as tarefas à sua realidade.", "Perdeu um dia? Siga para o próximo. Não é preciso compensar.", "Se uma tarefa não fizer sentido para você, troque por outra do mesmo tema.", "Nenhuma tarefa deve causar dor ou desconforto. Pessoas com condições de saúde devem adaptar as atividades com orientação profissional."]), "tip")}`,
    },
    {
      id: "avaliacao-inicial", num: "02", title: "Avaliação inicial", summary: "Seu ponto de partida", tone: "mist",
      intro: "Responda com sinceridade. Ela serve apenas para você comparar no dia 29.",
      html: `<div class="section-flow">${assessTable("Afirmação")}</div>
<h4>Por que quero fazer este desafio</h4>${lines(3)}
<h4>O que pode atrapalhar — e como vou lidar com isso</h4>${lines(3)}
${field("Data de início:")}`,
    },
    ...WEEKS.map((wk) => ({
      id: `semana-${wk.n}`, num: `S${wk.n}`, title: `Semana ${wk.n} · ${wk.name}`, summary: wk.goal, tone: "mist",
      intro: wk.goal,
      bullets: DAYS.map((d, i) => [d, i]).filter(([d]) => d[0] === wk.n).map(([d, i]) => `Dia ${i + 1} · ${d[1]}`),
      html: DAYS.map((d, i) => [d, i]).filter(([d]) => d[0] === wk.n).map(([d, i]) => dayBlock(d, i)).join("") + weekReview(wk.n),
    })),
    {
      id: "ferramentas", num: "03", title: "Ferramentas", summary: "Calendário, rastreador, diário, avaliação final e plano de continuidade", tone: "mist",
      intro: "Calendário de 30 dias, rastreador de hábitos, diário de evolução, avaliação final e plano de continuidade.",
      html: `<h2 class="section-flow">Calendário de 30 dias</h2>
<div class="calendar c6">${DAYS.map((d, i) => `<div class="${d[0] >= 3 ? "phase-3" : d[0] === 2 ? "phase-2" : ""}">${i + 1}<small>${d[1]}</small></div>`).join("")}</div>
<h2 class="section">Rastreador de hábitos</h2>
<p>Escreva os hábitos que você quer acompanhar e marque os dias em que os praticou.</p>
${grid(["", "", "", "", "", ""], 15)}
${grid(["", "", "", "", "", ""], 15, Array.from({ length: 15 }, (_, i) => i + 16))}
<h2 class="section">Diário de evolução</h2>
${table(["Dia", "Disposição (1–5)", "Sono (1–5)", "Uma frase sobre o dia"], Array.from({ length: 15 }, (_, i) => [String(i + 1), "", "", ""]), "write compact")}
<div class="section">${table(["Dia", "Disposição (1–5)", "Sono (1–5)", "Uma frase sobre o dia"], Array.from({ length: 15 }, (_, i) => [String(i + 16), "", "", ""]), "write compact")}</div>
<h2 class="section">Avaliação final</h2>
<p>Responda sem olhar a avaliação inicial. Depois, compare as duas.</p>
${assessTable("Afirmação")}
<h4>O que mudou</h4>${lines(3)}
<h2 class="section">Plano de continuidade — próximos 30 dias</h2>
${table(["Hábito", "Quando e onde", "Versão mínima", "Como vou lembrar"], [["", "", "", ""], ["", "", "", ""], ["", "", "", ""]], "write")}
${field("Vou revisar este plano em:")}${field("Quem pode me apoiar:")}
<div class="pull">Não precisa ser perfeito. Precisa ser possível.</div>`,
    },
    {
      id: "referencias", num: "", title: "Referências", summary: "Fontes consultadas", plain: true,
      html: `<span class="kicker">Referências</span><h2>Fontes consultadas</h2>
${refs([REF.lally2010, REF.gollwitzer1999, REF.woodNeal2007, REF.guiaAtividade, REF.whoPA, REF.guiaAlimentar, REF.hirshkowitz2015])}
<p class="small muted">${BRAND} — material educativo. As tarefas são sugestões gerais e não substituem orientação de profissionais de saúde.</p>`,
    },
  ],
};
