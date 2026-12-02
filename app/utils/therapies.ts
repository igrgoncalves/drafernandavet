// Páginas de terapias (/terapias/[slug]) — páginas de SEO com conteúdo próprio.
// ATENÇÃO: textos de saúde em rascunho. Devem ser revisados pela Dra. Fernanda
// antes da publicação (indicações, cuidados, frequência das sessões).

export interface TherapyLink {
  label: string
  to: string
  text: string
}

export interface Therapy {
  slug: string
  name: string
  /** Título da aba / Google (até ~60 caracteres) */
  seoTitle: string
  /** Descrição no Google (até ~155 caracteres) */
  seoDescription: string
  headline: string
  lede: string
  facts: { label: string, value: string }[]
  /** Destaque visual da abertura (ex.: gráfico com dado de estudo) */
  highlight?: {
    title: string
    unit: string
    items: { label: string, value: number }[]
    note: string
  }
  /** Lista de técnicas exibida na abertura quando não há gráfico (com links internos) */
  toolkit?: {
    title: string
    items: { name: string, text: string, to?: string }[]
  }
  benefitsTitle: string
  benefits: { title: string, text: string }[]
  indications: { title: string, text: string }[]
  signs: string[]
  session: { title: string, text: string }[]
  where: { title: string, text: string, details: string[] }
  species: { name: string, text: string, to?: string }[]
  cautionsIntro: string
  cautions: string[]
  faqs: { question: string, answer: string }[]
  related: TherapyLink[]
  closing: { title: string, text: string, message: string }
}

export const therapies: Therapy[] = [
  {
    slug: 'esteira-aquatica',
    name: 'Esteira aquática',
    seoTitle: 'Esteira aquática para cães na Zona Leste de SP',
    seoDescription: 'Hidroterapia em esteira aquática para cães: fortalecimento sem impacto no pós-operatório, na artrose e na displasia. Na Penha, Zona Leste de São Paulo.',
    headline: 'Esteira aquática para cães na Zona Leste de São Paulo',
    lede: 'Caminhar dentro da água morna fortalece a musculatura e devolve o movimento com muito menos impacto nas articulações. É uma das ferramentas mais eficazes da reabilitação de cães.',
    facts: [
      { label: 'Onde', value: 'Fisio Care Pet, Penha (Zona Leste)' },
      { label: 'Para', value: 'Cães de todas as idades' },
      { label: 'Sessão', value: 'Cerca de 30 a 40 minutos' }
    ],
    // Levine D. et al., Am J Vet Res, 2010: peso suportado por cães parcialmente
    // submersos em esteira aquática, conforme a altura da água
    highlight: {
      title: 'Quanto peso sai das articulações',
      unit: '%',
      items: [
        { label: 'Água no tornozelo', value: 9 },
        { label: 'Água no joelho', value: 15 },
        { label: 'Água no quadril', value: 62 }
      ],
      note: 'Redução aproximada do peso suportado pelas patas, conforme a altura da água. Estudo com cães em esteira aquática (Levine et al., 2010).'
    },
    benefitsTitle: 'Como a água ajuda na recuperação',
    benefits: [
      { title: 'Menos peso nas articulações', text: 'A flutuação da água sustenta parte do corpo. O cão caminha sem a carga que provoca dor em quadris, joelhos e coluna.' },
      { title: 'Músculo sem impacto', text: 'A resistência da água obriga cada passo a trabalhar mais a musculatura, sem os trancos do chão firme.' },
      { title: 'Movimento mais amplo', text: 'Na água, o cão flexiona e estende as articulações com mais conforto, recuperando a amplitude perdida.' },
      { title: 'Alívio pela água morna', text: 'A temperatura relaxa a musculatura, melhora a circulação e deixa a sessão mais confortável.' }
    ],
    indications: [
      { title: 'Pós-operatório ortopédico', text: 'Ruptura do ligamento cruzado, luxação de patela e fraturas, depois da liberação do cirurgião.' },
      { title: 'Displasia e artrose', text: 'Displasia coxofemoral ou de cotovelo e desgaste articular em cães idosos.' },
      { title: 'Quadros neurológicos', text: 'Reeducação da marcha após hérnia de disco e em outras alterações neurológicas.' },
      { title: 'Perda de massa muscular', text: 'Cães que ficaram muito tempo parados, idosos ou em recuperação.' },
      { title: 'Sobrepeso', text: 'Gasto de energia com baixo impacto, junto com o ajuste da alimentação.' },
      { title: 'Condicionamento', text: 'Cães ativos e atletas, para ganhar resistência e prevenir lesões.' }
    ],
    signs: [
      'Hesita antes de subir escadas, no sofá ou no carro',
      'Cansa rápido nos passeios ou fica para trás',
      'As patas traseiras parecem mais finas que as dianteiras',
      'Manca, principalmente depois de descansar',
      'Recuperação lenta depois de uma cirurgia'
    ],
    session: [
      { title: 'Avaliação antes de tudo', text: 'Exame físico, ortopédico e neurológico para saber se a esteira é indicada e qual o ponto de partida.' },
      { title: 'Adaptação com calma', text: 'O cão entra no tanque seco. A água morna sobe aos poucos, sempre com acompanhamento próximo.' },
      { title: 'Caminhada ajustada', text: 'A altura da água e a velocidade são definidas para o caso e aumentam conforme a evolução.' },
      { title: 'Secagem e registro', text: 'Ao final, o cão é seco e a sessão é registrada para acompanhar o progresso.' }
    ],
    where: {
      title: 'Feita na clínica, com estrutura completa',
      text: 'A esteira aquática exige equipamento próprio, por isso as sessões acontecem na Fisio Care Pet, clínica parceira de reabilitação. A avaliação e as demais terapias podem ser combinadas com atendimento em casa.',
      details: [
        'Fisio Care Pet — Rua Alonso Calhamares, 363 (Pet Shop Bicho Solto), Penha, São Paulo',
        'Atende tutores da Zona Leste e de toda a cidade'
      ]
    },
    species: [
      { name: 'Cães', text: 'Indicada para cães de todos os portes e idades, após avaliação.', to: '/servicos/pequenos-animais' },
      { name: 'Gatos', text: 'Pouco usada: a maioria dos gatos não tolera a água. Outras terapias costumam funcionar melhor.', to: '/servicos/pequenos-animais' },
      { name: 'Cavalos', text: 'Não disponível. A reabilitação de equinos é feita na propriedade, com acupuntura e fisioterapia.', to: '/servicos/equinos' }
    ],
    cautionsIntro: 'Por isso a avaliação vem sempre antes. Nestes casos, a esteira espera e outras terapias entram no lugar:',
    cautions: [
      'Feridas abertas ou pontos cirúrgicos ainda não cicatrizados',
      'Infecções de pele ou de ouvido',
      'Febre ou doença infecciosa em atividade',
      'Problemas cardíacos ou respiratórios não controlados',
      'Convulsões não controladas'
    ],
    faqs: [
      { question: 'Meu cão não gosta de água. Ele pode fazer?', answer: 'Na maioria das vezes, sim. A água sobe devagar, o cão continua com as patas no chão da esteira e a adaptação é feita no ritmo dele. Muitos cães que têm medo no começo passam a entrar tranquilos.' },
      { question: 'Ele precisa saber nadar?', answer: 'Não. Na esteira aquática o cão caminha, com as patas apoiadas o tempo todo. A altura da água é controlada e ele nunca fica sem apoio.' },
      { question: 'Quanto tempo depois da cirurgia pode começar?', answer: 'Só depois que os pontos estiverem cicatrizados e o cirurgião liberar, o que costuma levar algumas semanas. Antes disso, outras terapias já podem ajudar na recuperação.' },
      { question: 'Quantas sessões são necessárias?', answer: 'Depende do caso. Em geral, as sessões acontecem de uma a três vezes por semana, e o plano é ajustado a cada reavaliação.' },
      { question: 'Qual a diferença para a natação?', answer: 'Na natação o cão não apoia as patas e trabalha de outra forma. A esteira reproduz a caminhada, com o movimento natural das patas, o que é mais útil para reeducar a marcha.' }
    ],
    related: [
      { label: 'Cães e gatos', to: '/servicos/pequenos-animais', text: 'Reabilitação, dor crônica e comportamento.' },
      { label: 'Fisioterapia veterinária', to: '/terapias/fisioterapia-veterinaria', text: 'Todas as técnicas de reabilitação, em clínica ou em casa.' },
      { label: 'Acupuntura veterinária', to: '/terapias/acupuntura-veterinaria', text: 'Alívio da dor que combina bem com a esteira.' }
    ],
    closing: {
      title: 'Vamos ver se a esteira aquática é indicada para o seu cão?',
      text: 'Tudo começa por uma avaliação. Me conte o que está acontecendo e eu indico o melhor caminho.',
      message: 'Olá, Dra. Fernanda! Vim pela página de esteira aquática e gostaria de saber se é indicada para o meu cão.'
    }
  },
  {
    slug: 'fisioterapia-veterinaria',
    name: 'Fisioterapia veterinária',
    seoTitle: 'Fisioterapia veterinária na Zona Leste de SP',
    seoDescription: 'Fisioterapia para cães, gatos e cavalos: pós-operatório, dor crônica, artrose e problemas neurológicos. Em clínica na Penha, em casa ou no haras.',
    headline: 'Fisioterapia veterinária na Zona Leste de São Paulo',
    lede: 'Reabilitação para devolver movimento, força e conforto a cães, gatos e cavalos. Cada plano combina técnicas diferentes, escolhidas a partir de uma avaliação completa.',
    facts: [
      { label: 'Onde', value: 'Em clínica (Penha), em casa ou no haras' },
      { label: 'Para', value: 'Cães, gatos e cavalos' },
      { label: 'Sessão', value: 'De 30 a 60 minutos' }
    ],
    toolkit: {
      title: 'Técnicas que fazem parte',
      items: [
        { name: 'Esteira aquática', text: 'Caminhada na água morna, com menos peso nas articulações.', to: '/terapias/esteira-aquatica' },
        { name: 'Laserterapia', text: 'Luz que acelera a cicatrização e reduz a inflamação.' },
        { name: 'Eletroterapia', text: 'Estímulos elétricos para dor e perda muscular.' },
        { name: 'Campo magnético', text: 'Apoio a ossos, edemas e inflamações.' },
        { name: 'Infrassom', text: 'Vibração que solta contraturas profundas.' },
        { name: 'Cinesioterapia', text: 'Exercícios guiados de força e equilíbrio.' }
      ]
    },
    benefitsTitle: 'O que a fisioterapia faz pelo seu animal',
    benefits: [
      { title: 'Controla a dor', text: 'Técnicas que aliviam a dor e podem diminuir a necessidade de analgésicos, sempre com acompanhamento.' },
      { title: 'Devolve força', text: 'Recupera a massa muscular perdida com a idade, a dor ou o tempo parado.' },
      { title: 'Melhora o movimento', text: 'Amplitude das articulações, equilíbrio e coordenação para andar com segurança.' },
      { title: 'Acelera a recuperação', text: 'Depois de cirurgias e lesões, o retorno às atividades é mais rápido e mais seguro.' }
    ],
    indications: [
      { title: 'Pós-operatório', text: 'Cirurgias ortopédicas e de coluna, sempre com a liberação do cirurgião.' },
      { title: 'Coluna e hérnia de disco', text: 'Dor nas costas, fraqueza nas patas traseiras e reeducação da marcha.' },
      { title: 'Artrose e displasia', text: 'Desgaste articular, displasia coxofemoral ou de cotovelo.' },
      { title: 'Animais idosos', text: 'Rigidez, perda de força e dificuldade para levantar.' },
      { title: 'Lesões musculares', text: 'Distensões, contraturas e lesões de tendões e ligamentos.' },
      { title: 'Cavalos de trabalho', text: 'Tensões no dorso, rigidez e queda de rendimento na lida.' }
    ],
    signs: [
      'Manca ou poupa uma das patas',
      'Tem dificuldade para levantar ou deitar',
      'Escorrega ou perde o equilíbrio no piso',
      'Evita escadas, pulos ou passeios longos',
      'No cavalo: resiste à sela ou encurta a passada'
    ],
    session: [
      { title: 'Avaliação completa', text: 'Exame físico, ortopédico e neurológico, marcha e postura, para entender a causa e definir metas.' },
      { title: 'Plano sob medida', text: 'As técnicas são escolhidas para o caso, com frequência e duração definidas desde o início.' },
      { title: 'Sessões combinadas', text: 'Cada sessão pode reunir mais de uma técnica, como laser, exercícios e esteira aquática.' },
      { title: 'Casa e reavaliação', text: 'Orientações de exercícios e ajustes no ambiente, com reavaliações ao longo do tratamento.' }
    ],
    where: {
      title: 'Em clínica, em casa ou na propriedade',
      text: 'Na Fisio Care Pet, a sessão conta com estrutura completa, incluindo a esteira aquática. Em casa, os equipamentos portáteis vão até o animal e os exercícios são adaptados ao ambiente dele. Para cavalos, o atendimento acontece no haras ou na propriedade.',
      details: [
        'Clínica: Fisio Care Pet — Rua Alonso Calhamares, 363 (Pet Shop Bicho Solto), Penha, São Paulo',
        'Em casa: São Paulo (Zona Leste) e Vale do Paraíba / Alto Tietê',
        'Cavalos: haras, propriedades rurais e centros de criação'
      ]
    },
    species: [
      { name: 'Cães', text: 'Do pós-operatório ao cão idoso, é onde a fisioterapia é mais usada.', to: '/servicos/pequenos-animais' },
      { name: 'Gatos', text: 'Sessões curtas e adaptadas ao temperamento felino, de preferência em casa.', to: '/servicos/pequenos-animais' },
      { name: 'Cavalos', text: 'Alívio de tensões no dorso, rigidez e recuperação de lesões, no próprio haras.', to: '/servicos/equinos' }
    ],
    cautionsIntro: 'Algumas técnicas têm restrições. Por isso todo plano começa pela avaliação, e as técnicas são escolhidas conforme o caso. Pedem cuidado:',
    cautions: [
      'Tumores na região a ser tratada (laser e algumas eletroterapias)',
      'Gestação (algumas técnicas e regiões são evitadas)',
      'Feridas abertas ou infecções no local',
      'Fraturas ainda não estabilizadas',
      'Febre ou doença infecciosa em atividade'
    ],
    faqs: [
      { question: 'A fisioterapia dói?', answer: 'Não deveria. As técnicas são aplicadas dentro do limite do animal, e o conforto dele guia a sessão. Um leve cansaço muscular depois dos exercícios é normal, como acontece com a gente.' },
      { question: 'Quantas sessões são necessárias?', answer: 'Depende do caso. Quadros agudos podem precisar de poucas semanas; quadros crônicos, como artrose, costumam ter um tratamento inicial mais intenso e depois sessões de manutenção.' },
      { question: 'Quando começar depois de uma cirurgia?', answer: 'Muitas vezes já nos primeiros dias, com técnicas suaves, sempre com a liberação do cirurgião. Começar cedo ajuda a evitar perda muscular e rigidez.' },
      { question: 'Dá para fazer em casa?', answer: 'Sim, boa parte das técnicas usa equipamentos portáteis. Só a esteira aquática exige a estrutura da clínica.' },
      { question: 'Preciso de encaminhamento do meu veterinário?', answer: 'Não é obrigatório. Mas a fisioterapia funciona melhor junto com o veterinário clínico ou o cirurgião do seu animal. Exames recentes ajudam na avaliação.' }
    ],
    related: [
      { label: 'Esteira aquática', to: '/terapias/esteira-aquatica', text: 'Fortalecimento sem impacto nas articulações.' },
      { label: 'Acupuntura veterinária', to: '/terapias/acupuntura-veterinaria', text: 'Alívio da dor que complementa a reabilitação.' },
      { label: 'Cães e gatos', to: '/servicos/pequenos-animais', text: 'Reabilitação, dor crônica e comportamento.' }
    ],
    closing: {
      title: 'Seu animal pode voltar a se movimentar com conforto',
      text: 'Tudo começa por uma avaliação completa. Me conte o que está acontecendo e eu indico o melhor caminho.',
      message: 'Olá, Dra. Fernanda! Vim pela página de fisioterapia e gostaria de agendar uma avaliação para o meu animal.'
    }
  },
  {
    slug: 'acupuntura-veterinaria',
    name: 'Acupuntura veterinária',
    seoTitle: 'Acupuntura veterinária em São Paulo e Vale do Paraíba',
    seoDescription: 'Acupuntura para cães, gatos e cavalos: alívio da dor, problemas de coluna, artrose e bem-estar. Atendimento em casa, em clínica na Zona Leste e em haras.',
    headline: 'Acupuntura veterinária para cães, gatos e cavalos',
    lede: 'Agulhas muito finas, aplicadas em pontos específicos, estimulam o próprio organismo a controlar a dor e recuperar o equilíbrio. Um tratamento bem tolerado, que combina com a medicina convencional.',
    facts: [
      { label: 'Onde', value: 'Em casa, em clínica ou no haras' },
      { label: 'Para', value: 'Cães, gatos e cavalos' },
      { label: 'Sessão', value: 'Cerca de 20 a 40 minutos' }
    ],
    toolkit: {
      title: 'Formas de aplicação',
      items: [
        { name: 'Acupuntura com agulhas', text: 'A forma clássica, com agulhas finas e descartáveis.' },
        { name: 'Eletroacupuntura', text: 'Agulhas com leve estímulo elétrico, para dor intensa, coluna e nervos.' },
        { name: 'Moxabustão', text: 'Calor terapêutico aplicado sobre os pontos, para dores crônicas.' }
      ]
    },
    benefitsTitle: 'Como a acupuntura age',
    benefits: [
      { title: 'Alivia a dor', text: 'Estimula a liberação de substâncias analgésicas do próprio corpo e modula a dor no sistema nervoso.' },
      { title: 'Relaxa a musculatura', text: 'Solta contraturas e tensões que se formam para compensar uma articulação dolorida.' },
      { title: 'Melhora a circulação', text: 'Favorece a irrigação dos tecidos e a recuperação de lesões.' },
      { title: 'Traz equilíbrio', text: 'Pode ajudar no estresse e na ansiedade, como apoio ao manejo de comportamento.' }
    ],
    indications: [
      { title: 'Dor crônica e artrose', text: 'Cães e gatos idosos, displasias e desgaste articular.' },
      { title: 'Coluna e hérnia de disco', text: 'Dor nas costas e alterações neurológicas, com destaque para a eletroacupuntura.' },
      { title: 'Paralisias e fraqueza', text: 'Apoio à recuperação de nervos e da força nas patas.' },
      { title: 'Pós-operatório', text: 'Controle da dor e recuperação mais confortável, junto com a reabilitação.' },
      { title: 'Estresse e ansiedade', text: 'Como apoio ao manejo comportamental, nunca sozinha.' },
      { title: 'Cavalos de trabalho e reprodução', text: 'Dor no dorso, disposição na lida e apoio à fertilidade.' }
    ],
    signs: [
      'Rigidez ao levantar ou nos primeiros passos',
      'Reage com dor ao toque nas costas',
      'Lambe sempre a mesma articulação',
      'Ficou irritado, apático ou mais quieto',
      'No cavalo: irritação ao apertar a cilha ou na monta'
    ],
    session: [
      { title: 'Avaliação', text: 'Exame físico completo e histórico, para escolher os pontos e a forma de aplicação.' },
      { title: 'Aplicação', text: 'As agulhas são muito finas e a maioria dos animais mal percebe. Elas ficam de 15 a 30 minutos.' },
      { title: 'Relaxamento', text: 'Muitos animais relaxam tanto que chegam a dormir durante a sessão.' },
      { title: 'Frequência ajustada', text: 'No início, em geral uma vez por semana. Com a melhora, as sessões ficam mais espaçadas.' }
    ],
    where: {
      title: 'Onde o seu animal estiver',
      text: 'A acupuntura precisa de pouco equipamento. Por isso pode ser feita em casa, onde o animal fica mais tranquilo, na clínica parceira ou no haras.',
      details: [
        'Em casa: São Paulo (Zona Leste) e Vale do Paraíba / Alto Tietê',
        'Clínica: Fisio Care Pet — Rua Alonso Calhamares, 363 (Pet Shop Bicho Solto), Penha, São Paulo',
        'Cavalos: haras, propriedades rurais e centros de criação'
      ]
    },
    species: [
      { name: 'Cães', text: 'Muito usada em dor crônica, coluna e no cuidado de cães idosos.', to: '/servicos/pequenos-animais' },
      { name: 'Gatos', text: 'Bem tolerada pela maioria, com sessões curtas e no ritmo do gato.', to: '/servicos/pequenos-animais' },
      { name: 'Cavalos', text: 'Uma das terapias mais usadas em cavalos de trabalho e reprodução.', to: '/servicos/equinos' }
    ],
    cautionsIntro: 'A acupuntura é segura quando feita por médico-veterinário habilitado, mas algumas situações pedem cuidado ou adaptação:',
    cautions: [
      'Gestação (alguns pontos são evitados)',
      'Feridas, infecções ou tumores na região dos pontos',
      'Distúrbios de coagulação',
      'Convulsões não controladas (no caso da eletroacupuntura)',
      'Animais muito agitados (a adaptação é feita aos poucos)'
    ],
    faqs: [
      { question: 'A acupuntura dói?', answer: 'Na grande maioria dos casos, não. As agulhas são muito finas e a aplicação é feita com calma. Muitos animais relaxam e até dormem durante a sessão.' },
      { question: 'Em quanto tempo aparece o resultado?', answer: 'Alguns animais respondem já nas primeiras sessões. Em geral, avaliamos a resposta depois de quatro a seis sessões e ajustamos o plano.' },
      { question: 'A acupuntura substitui o remédio?', answer: 'Ela pode reduzir a necessidade de medicamentos, mas qualquer mudança é decidida com cuidado, junto com o veterinário que acompanha o animal.' },
      { question: 'O animal precisa ser sedado?', answer: 'Não. A sessão é feita com o animal acordado e, sempre que possível, num ambiente tranquilo para ele.' },
      { question: 'Funciona em cavalos?', answer: 'Sim. É muito usada em equinos para dor no dorso, rigidez, disposição no trabalho e como apoio na reprodução.' }
    ],
    related: [
      { label: 'Fisioterapia veterinária', to: '/terapias/fisioterapia-veterinaria', text: 'Reabilitação completa, que combina bem com a acupuntura.' },
      { label: 'Equinos', to: '/servicos/equinos', text: 'Acupuntura e fisioterapia para trabalho e reprodução.' },
      { label: 'Acupuntura para cães idosos', to: '/blog/acupuntura-caes-idosos', text: 'Como a acupuntura ajuda na dor e na mobilidade.' }
    ],
    closing: {
      title: 'Vamos ver se a acupuntura pode ajudar o seu animal?',
      text: 'Tudo começa por uma avaliação. Me conte o que está acontecendo e eu indico o melhor caminho.',
      message: 'Olá, Dra. Fernanda! Vim pela página de acupuntura e gostaria de saber se é indicada para o meu animal.'
    }
  }
]

export const getTherapy = (slug: string) => therapies.find(t => t.slug === slug)
