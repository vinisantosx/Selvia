import { box, ul, ol, table, checklist, lines, exerciseCard, figure, refs, REF, byId, BRAND } from "../../src/ebooks/components.mjs";
import { exercises } from "../../src/content/exercises.mjs";

const order = ["respiracao", "bascula", "ponte", "rotacao-joelhos", "gato-vaca", "ostra", "alongamento-posterior", "joelho-mesa", "elevacao-tronco", "cem-preparatorio", "quatro-apoios", "extensao-prona", "perna-lateral", "alongamento-sentado", "rolamento-pe"];

const seq = (title, rows) => `<div class="avoid"><h3>${title}</h3>` + table(["Movimento", "Dose", "Foco"], rows.map(([id, dose]) => [byId[id].name, dose, byId[id].focus]), "compact") + "</div>";

export default {
  id: "pilates-do-zero",
  shortTitle: "Pilates do Zero",
  plainTitle: "Pilates do Zero — Guia Prático para Começar em Casa",
  title: "Pilates<br><em>do zero</em>",
  subtitle: "Guia prático para começar em casa: fundamentos, movimentos básicos ilustrados e sequências introdutórias.",
  kicker: "Guia para iniciantes",
  tone: "forest",
  coverNote: "Guia ilustrado",
  reviewNote: "Os movimentos são adaptações didáticas para iniciantes do repertório de solo do Pilates, com base nas referências citadas. Este guia não é prescrição individual de exercícios e não substitui a orientação de um profissional de Educação Física.",
  coverArt: `<div class="cover-art" style="bottom:4mm">${figure("ponte", { label: "Ilustração: ponte" })}</div>`,
  backText: "O melhor exercício é aquele que você consegue repetir com atenção, sem pressa e sem dor.",
  chapters: [
    {
      id: "como-usar", plain: true, title: "Antes de começar", summary: "Como este guia está organizado",
      html: `<span class="kicker">Antes de começar</span>
<h2>Um guia para dar os primeiros passos com segurança</h2>
<p class="lead">O Pilates é um método de exercícios que valoriza a qualidade do movimento: respiração, controle, precisão e atenção. Você não precisa de aparelhos, de flexibilidade nem de experiência para começar — apenas de um espaço livre, um colchonete e alguns minutos.</p>
<p>Este guia foi escrito para quem está começando. Ele apresenta os fundamentos do método, ensina 15 movimentos básicos de solo (o chamado <em>Mat Pilates</em>) e organiza esses movimentos em sequências curtas, com progressão gradual.</p>
${box("Como usar este guia", ol([
  "Leia os capítulos 1 e 2 antes de praticar. Eles explicam os princípios e a preparação.",
  "Estude cada movimento do capítulo 3 sem pressa. Leia, observe a ilustração e experimente devagar.",
  "Escolha uma sequência do capítulo 4 de acordo com o seu momento e pratique de 2 a 4 vezes por semana.",
  "Consulte o capítulo 5 sempre que algo parecer estranho ou desconfortável.",
  "Use o glossário ilustrado no fim como consulta rápida.",
]))}
${box("Antes de qualquer exercício", `<p>Se você tem alguma condição de saúde (cardíaca, respiratória, ortopédica, neurológica), está gestante, teve uma cirurgia recente, sente dor persistente ou está há muito tempo sem se exercitar, converse com um profissional de saúde antes de começar. Questionários de prontidão como o PAR-Q+ ajudam a identificar quando essa avaliação é recomendada.</p><p><strong>Pare imediatamente</strong> se sentir dor, tontura, falta de ar fora do comum ou mal-estar.</p>`, "care")}`,
    },
    {
      id: "cap-1", num: "01", title: "Conhecendo o Pilates", summary: "História, fundamentos, princípios e benefícios potenciais",
      intro: "De onde vem o método, quais são suas ideias centrais e o que a pesquisa diz sobre ele.",
      art: figure("alongamento-sentado", { label: "" }),
      html: `<h2 class="section-flow">Uma breve história</h2>
<p>O método foi criado pelo alemão <strong>Joseph Hubertus Pilates</strong> (1883–1967). Ele chamava seu sistema de <em>Contrology</em> — a arte do controle — e o descreveu no livro <em>Return to Life Through Contrology</em>, publicado em 1945 com William John Miller.</p>
<p>Joseph Pilates desenvolveu exercícios de solo e, mais tarde, aparelhos com molas (como o Reformer e o Cadillac). Em 1926, já nos Estados Unidos, abriu com a esposa, Clara, um estúdio em Nova York. Depois da morte do criador, alunos formados por ele levaram o método adiante, e diferentes escolas surgiram — algumas mais fiéis ao repertório original, outras com adaptações baseadas em conhecimentos atuais de biomecânica e reabilitação.</p>
<p>Hoje, o Pilates é praticado em estúdios, academias, clínicas e em casa, no solo ou em aparelhos. Este guia trata apenas de exercícios de solo adaptados para iniciantes.</p>

<h2 class="section-flow">Os princípios do método</h2>
<p>Uma revisão sistemática da literatura (Wells, Kolt e Bialocerkowski, 2012) analisou como o Pilates é descrito por profissionais e pesquisadores e identificou princípios que aparecem com frequência. Os mais citados estão abaixo.</p>
${table(["Princípio", "O que significa na prática"], [
  ["Respiração", "Coordenar o movimento com uma respiração ritmada e consciente, sem prender o ar."],
  ["Concentração", "Prestar atenção ao que o corpo está fazendo em cada repetição."],
  ["Centro", "Ativar a musculatura profunda do tronco, que estabiliza a coluna e a pelve."],
  ["Controle", "Mover-se com intenção, sem impulso, em velocidade que permita corrigir o movimento."],
  ["Precisão", "Buscar a forma correta antes de aumentar repetições ou amplitude."],
  ["Fluidez", "Movimentos contínuos e suaves, com transições cuidadosas."],
  ["Alinhamento", "Organizar cabeça, tronco, pelve e membros em posições equilibradas."],
])}
${box("Qualidade antes de quantidade", `<p>No Pilates, poucas repetições bem feitas valem mais que muitas repetições apressadas. Se perder a forma, pare, respire e recomece com menos amplitude.</p>`, "tip")}

<h2 class="section">Benefícios potenciais</h2>
<p>Estudos com praticantes de Pilates relatam melhorias em resistência muscular abdominal, flexibilidade e equilíbrio em diferentes grupos — por exemplo, Kloubec (2010) observou ganhos de resistência abdominal e flexibilidade após 12 semanas de aulas em adultos. Os resultados, porém, variam entre estudos, populações e protocolos, e muitas pesquisas têm amostras pequenas.</p>
<p>Por isso, preferimos falar em <strong>benefícios potenciais</strong>:</p>
<div class="grid2">
  <div class="tile"><h4>Corpo</h4>${ul(["Fortalecimento da musculatura do tronco", "Mais mobilidade da coluna e dos quadris", "Melhora da flexibilidade", "Equilíbrio e coordenação"])}</div>
  <div class="tile"><h4>Rotina</h4>${ul(["Uma forma de se movimentar em casa", "Atividade de baixo impacto", "Mais consciência da postura no dia a dia", "Um momento de atenção e respiração"])}</div>
</div>
<p style="margin-top:4mm">O Pilates é uma forma de atividade física, e o <em>Guia de Atividade Física para a População Brasileira</em> (Ministério da Saúde, 2021) lembra que exercícios de fortalecimento muscular fazem parte de uma rotina ativa, ao lado das atividades aeróbicas — como caminhar, pedalar ou dançar. O Pilates é um ótimo complemento, mas não precisa ser a única atividade da sua semana.</p>
${box("O que o Pilates não é", ul([
  "Não é tratamento para doenças nem substitui fisioterapia ou acompanhamento médico.",
  "Não é um método de emagrecimento rápido nem garante mudanças estéticas.",
  "Não exige flexibilidade de bailarino: você trabalha dentro da sua amplitude.",
]), "care")}`,
    },
    {
      id: "cap-2", num: "02", title: "Preparação", summary: "Espaço, vestuário, materiais, postura e respiração",
      intro: "Organize o ambiente e entenda duas bases que acompanham todos os exercícios: a postura neutra e a respiração.",
      art: figure("em-pe", { label: "" }),
      html: `<h2 class="section-flow">Espaço</h2>
<p>Você precisa de uma área livre de aproximadamente <strong>2 metros por 1,5 metro</strong>, onde consiga deitar e esticar braços e pernas sem bater em móveis. Prefira piso firme e plano. Afaste objetos pontiagudos e mantenha o ambiente ventilado.</p>
<h2 class="section-flow">Vestuário</h2>
<p>Roupas confortáveis, que permitam se mover e que não sejam largas demais (para que você consiga observar o alinhamento). Pratique descalço ou com meias antiderrapantes.</p>
<h2 class="section-flow">Materiais</h2>
${table(["Material", "Para que serve", "Alternativa caseira"], [
  ["Colchonete ou tapete de yoga", "Conforto e aderência", "Dois cobertores dobrados sobre um tapete firme"],
  ["Toalha de rosto", "Apoio para a cabeça e alongamentos", "Camiseta dobrada"],
  ["Almofada firme", "Apoio sob a cabeça ou o quadril", "Toalha de banho enrolada"],
  ["Faixa elástica (opcional)", "Alongamentos e resistência leve", "Toalha longa ou cinto de tecido"],
  ["Garrafa de água", "Hidratação", "—"],
])}
<h2 class="section">Postura: encontrando o neutro</h2>
<p>Muitos exercícios começam com a <strong>coluna em posição neutra</strong>: a posição em que as curvas naturais da coluna estão presentes, sem exageros. Deitado de barriga para cima com os joelhos dobrados:</p>
${ol([
  "Apoie a cabeça, as costas e o quadril. Os pés ficam paralelos, na largura do quadril.",
  "Imagine um triângulo formado pelos dois ossos salientes da frente do quadril e o osso púbico. No neutro, esse triângulo fica paralelo ao chão.",
  "Deve existir um pequeno espaço entre a lombar e o colchonete — suficiente para deslizar a ponta dos dedos, não a mão inteira.",
  "Ombros relaxados, longe das orelhas. Queixo nem erguido nem colado ao peito.",
])}
${box("Neutro não é rígido", "<p>A posição neutra é um ponto de referência, não uma pose que deve ser mantida a qualquer custo. Se sentir desconforto na lombar, uma leve inclinação da pelve para trás (como na báscula) costuma deixar a posição mais confortável para iniciantes.</p>", "tip")}
<h2 class="section-flow">Respiração</h2>
<p>No Pilates é comum usar a <strong>respiração costal lateral</strong>: o ar expande as costelas para os lados e para trás, enquanto o abdômen baixo permanece levemente ativo. A regra geral para iniciantes é simples:</p>
<div class="grid2">
  <div class="tile"><h4>Inspire</h4><p>Pelo nariz, para preparar o movimento ou voltar à posição inicial.</p></div>
  <div class="tile"><h4>Expire</h4><p>Pela boca, durante a parte mais exigente do movimento, ativando o abdômen.</p></div>
</div>
<p style="margin-top:4mm">Se em algum momento você se confundir, <strong>apenas continue respirando</strong>. Prender o ar é o único erro de verdade.</p>
<h2 class="section-flow">Aquecimento e volta à calma</h2>
<p>Comece cada prática com 1 a 2 minutos de respiração costal e movimentos suaves (báscula, rotação de joelhos). Termine com o alongamento posterior com toalha e algumas respirações lentas.</p>
${box("Checklist antes de praticar", checklist(["Espaço livre e piso firme", "Colchonete, toalha e água por perto", "Pelo menos 1 hora depois de uma refeição grande", "Sem dor aguda no dia", "Celular no silencioso", "Um relógio ou cronômetro à vista"]))}`,
    },
    {
      id: "cap-3", num: "03", title: "Movimentos fundamentais", summary: "15 exercícios ilustrados, do mais simples ao mais exigente",
      intro: "Cada movimento traz objetivo, posição inicial, execução, respiração, ilustração, cuidados e adaptações.",
      art: figure("quatro-apoios", { label: "" }),
      html: `<p class="lead section-flow">Os movimentos estão em ordem de complexidade. Os sete primeiros são a base; os oito seguintes pedem um pouco mais de controle. Os pontos ao lado do nível (●○○) indicam a exigência relativa.</p>
${table(["Base (nível ●)", "Progressão (nível ●● e ●●●)"], order.slice(7).map((id, i) => [order[i] ? byId[order[i]].name : "", byId[id].name]), "compact")}
${order.map((id, i) => exerciseCard(id, { number: i + 1 })).join("")}`,
    },
    {
      id: "cap-4", num: "04", title: "Sequências introdutórias", summary: "Rotinas de 10, 20 e 30 minutos com progressão",
      intro: "Três sequências prontas e um plano de quatro semanas para avançar com calma.",
      art: figure("joelho-mesa", { label: "" }),
      html: `<h2 class="section-flow">Como escolher sua sequência</h2>
<p>Comece pela <strong>Sequência A</strong> por pelo menos uma semana. Avance quando conseguir fazer todos os movimentos com respiração fluida, sem dor e sem perder a forma. Não há pressa: repetir a mesma sequência por semanas é uma ótima forma de aprender.</p>
${seq("Sequência A — Despertar (cerca de 10 minutos)", [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["ponte", "6 repetições"], ["rotacao-joelhos", "4 por lado"], ["gato-vaca", "6 ciclos"], ["alongamento-posterior", "20 s por perna"]])}
${seq("Sequência B — Base (cerca de 20 minutos)", [["respiracao", "6 respirações"], ["bascula", "8 repetições"], ["ponte", "8 repetições"], ["joelho-mesa", "6 por perna"], ["elevacao-tronco", "6 repetições"], ["ostra", "10 por lado"], ["gato-vaca", "6 ciclos"], ["quatro-apoios", "5 por lado"], ["alongamento-posterior", "30 s por perna"]])}
${seq("Sequência C — Fluxo (cerca de 30 minutos)", [["respiracao", "8 respirações"], ["bascula", "8 repetições"], ["ponte", "10 repetições, 2 respirações no alto"], ["joelho-mesa", "8 por perna"], ["cem-preparatorio", "30 a 50 batidas"], ["elevacao-tronco", "8 repetições"], ["rotacao-joelhos", "6 por lado"], ["perna-lateral", "10 por lado"], ["extensao-prona", "6 repetições"], ["gato-vaca", "6 ciclos"], ["quatro-apoios", "8 por lado"], ["alongamento-sentado", "5 repetições"], ["rolamento-pe", "4 repetições"]])}
<div class="avoid"><h3>Plano de quatro semanas</h3>
${table(["Semana", "Sequência", "Frequência", "Foco"], [
  ["1", "A", "3 vezes", "Aprender a respiração e o neutro"],
  ["2", "A ou B", "3 vezes", "Precisão nos movimentos novos"],
  ["3", "B", "3 a 4 vezes", "Fluidez entre os exercícios"],
  ["4", "B ou C", "3 a 4 vezes", "Controle e resistência"],
])}</div>
${box("Regras de segurança da progressão", ul([
  "Avance apenas um elemento por vez: mais repetições <em>ou</em> mais amplitude <em>ou</em> um exercício novo.",
  "Um leve cansaço muscular é esperado; dor articular, pontada ou formigamento não.",
  "Em dias de cansaço, volte para a Sequência A. Isso também é progresso.",
  "Deixe pelo menos um dia de intervalo entre as práticas nas primeiras semanas.",
]), "care")}
<h3 class="page-break">Registro das suas práticas</h3>
${table(["Data", "Sequência", "Duração", "Como me senti (1–5)", "Observações"], Array.from({ length: 12 }, () => ["", "", "", "", ""]), "write")}`,
    },
    {
      id: "cap-5", num: "05", title: "Erros comuns", summary: "Como perceber e corrigir as falhas mais frequentes",
      intro: "Pequenos ajustes fazem grande diferença no conforto e na segurança.",
      art: figure("elevacao-tronco", { label: "" }),
      html: `<p class="lead section-flow">Todo iniciante comete os mesmos erros — e isso é parte do aprendizado. Use esta tabela como um checklist de autoavaliação.</p>
${table(["Erro", "Como perceber", "Como corrigir"], [
  ["Prender a respiração", "Rosto vermelho, mandíbula travada, sensação de pressão", "Volte à respiração costal. Reduza a amplitude até conseguir respirar."],
  ["Puxar o pescoço", "Tensão na nuca durante a elevação de tronco ou o Cem", "Deixe as mãos sustentarem a cabeça. Mantenha o espaço entre queixo e peito. Apoie a cabeça quando cansar."],
  ["Arquear a lombar", "A lombar descola do chão quando as pernas se movem", "Diminua a amplitude das pernas. Volte a um pé apoiado."],
  ["Ombros nas orelhas", "Ombros tensos, sobem durante o movimento", "Expire e deslize as escápulas para baixo. Relaxe os braços."],
  ["Pressa", "Movimentos com impulso, repetições contadas rápido", "Conte 3 tempos para ir e 3 para voltar."],
  ["Afundar em quatro apoios", "Lombar cai, ombros afundam entre as escápulas", "Empurre o chão com as mãos e ative levemente o abdômen."],
  ["Girar a pelve", "Na ostra ou na extensão alternada, o quadril roda", "Reduza a amplitude. Coloque a mão no quadril para perceber."],
  ["Comparar-se", "Frustração ao ver vídeos de praticantes avançados", "Compare-se apenas com você na semana anterior."],
])}
${box("Dor não é sinal de progresso", "<p>Desconforto leve de esforço muscular é normal. Dor aguda, pontada, dor que piora durante o exercício, formigamento, dormência ou dor que persiste no dia seguinte são sinais para parar e procurar avaliação profissional.</p>", "care")}
<h3>Autoavaliação rápida</h3>
${checklist(["Consigo respirar durante todo o exercício", "Meus ombros ficam relaxados", "Minha pelve fica estável quando movo as pernas", "Consigo fazer devagar, sem impulso", "Não sinto dor durante nem depois"])}`,
    },
    {
      id: "cap-6", num: "06", title: "Continuidade", summary: "Como continuar praticando e quando buscar um profissional",
      intro: "O método ganha sentido com o tempo. Veja como manter a prática e como dar os próximos passos.",
      art: figure("rolamento-pe", { label: "" }),
      html: `<h2 class="section-flow">Mantendo a prática</h2>
${ul([
  "<strong>Agende.</strong> Escolha dias e horários fixos — por exemplo, segunda, quarta e sexta às 7h.",
  "<strong>Comece pequeno.</strong> Dez minutos feitos valem mais do que trinta minutos planejados e adiados.",
  "<strong>Prepare o ambiente.</strong> Deixe o colchonete à vista.",
  "<strong>Varie.</strong> Alterne as sequências e combine o Pilates com caminhadas ou outras atividades de que goste.",
  "<strong>Registre.</strong> Anote suas práticas; ver a sequência de dias motiva.",
])}
<h2 class="section-flow">Quando procurar acompanhamento profissional</h2>
<p>Praticar em casa é uma boa forma de começar, mas um profissional de Educação Física ou fisioterapeuta com formação em Pilates pode avaliar sua postura, corrigir detalhes que você não percebe e propor exercícios adequados às suas necessidades.</p>
${box("Procure um profissional se", ul([
  "Você tem dor, lesão ou condição de saúde que exija adaptações.",
  "Está gestante ou no pós-parto.",
  "Quer evoluir para exercícios intermediários ou aparelhos.",
  "Tem dúvidas persistentes sobre a execução.",
]), "info")}
<div class="avoid"><h3>Ao escolher um estúdio ou profissional</h3>
${checklist(["O profissional tem registro no conselho (CREF ou CREFITO)", "Faz uma avaliação inicial antes das aulas", "Pergunta sobre sua saúde e seus objetivos", "Explica o porquê dos exercícios", "Ajusta os exercícios às suas limitações"])}</div>
<h3>Minhas metas para os próximos 30 dias</h3>
${lines(5)}`,
    },
    {
      id: "glossario", num: "", title: "Glossário ilustrado", summary: "Consulta rápida dos movimentos e termos",
      plain: true,
      html: `<span class="kicker">Glossário ilustrado</span>
<h2>Movimentos em um olhar</h2>
<div class="grid3">${order.map((id) => `<div class="tile avoid" style="padding:2.5mm">${figure(id, { label: byId[id].name })}<h4 style="margin:1.5mm 0 .5mm;color:var(--forest)">${byId[id].name}</h4><p class="small muted" style="margin:0">${byId[id].alt} · ${byId[id].focus}</p></div>`).join("")}</div>
<h3 class="page-break">Termos</h3>
${table(["Termo", "Significado"], [
  ["Báscula pélvica", "Inclinação da pelve para a frente ou para trás."],
  ["Centro", "Conjunto de músculos profundos do tronco (abdominais, assoalho pélvico, multífidos e diafragma) que estabilizam coluna e pelve."],
  ["Coluna neutra", "Posição em que as curvas naturais da coluna estão presentes, sem exagero."],
  ["Escápulas", "Ossos das costas, popularmente chamados de omoplatas."],
  ["Mat Pilates", "Pilates realizado no solo, sem aparelhos."],
  ["Posição de mesa", "Pernas elevadas com joelhos sobre o quadril e canelas paralelas ao chão."],
  ["Quatro apoios", "Posição com mãos e joelhos no chão."],
  ["Respiração costal", "Respiração que expande as costelas para os lados e para trás."],
  ["Supino / prono", "Deitado de barriga para cima / de barriga para baixo."],
])}`,
    },
    {
      id: "referencias", num: "", title: "Referências", summary: "Fontes consultadas", plain: true,
      html: `<span class="kicker">Referências</span><h2>Fontes consultadas</h2>
${refs([REF.guiaAtividade, REF.whoPA, REF.pilates1945, REF.wells2012, REF.kloubec2010, REF.parq])}
<p class="small muted">As descrições dos exercícios são adaptações didáticas para iniciantes do repertório de solo do método, elaboradas para este guia. Não substituem a orientação individual de um profissional de Educação Física.</p>`,
    },
  ],
};
