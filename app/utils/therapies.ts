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
  /** Gráfico da seção de destaque (ex.: dado de estudo), ao lado da segunda foto */
  highlight?: {
    title: string
    unit: string
    items: { label: string, value: number }[]
    note: string
  }
  /** Lista de técnicas da seção de destaque quando não há gráfico (com links internos) */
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
  /** Fotos da página: abertura e seção de destaque (fotos ilustrativas, ver REVISAO-COM-A-DRA.md) */
  photos: { intro: TherapyPhoto, feature: TherapyPhoto & { caption: string } }
  /**
   * Arranjo da página, para as terapias não ficarem idênticas:
   * - intro: foto à direita, à esquerda ou larga (panorâmica abaixo do texto)
   * - feature: lado da foto na seção de destaque (gráfico ou lista de técnicas)
   */
  look: { intro: 'right' | 'left' | 'wide', feature: 'right' | 'left' }
}

export interface TherapyPhoto {
  /** Endereço base da foto no Unsplash (sem parâmetros) */
  src: string
  alt: string
}

const U = 'https://images.unsplash.com/photo-'

export const therapies: Therapy[] = [
  {
    slug: 'esteira-aquatica',
    name: 'Esteira aquática',
    photos: {
      intro: { src: `${U}1758426156343-c6761b1f4cb5`, alt: 'Cão nadando numa piscina com uma bolinha na boca' },
      feature: { src: `${U}1576075861274-77d2f71c675c`, alt: 'Cão de pelo dourado com a cabeça fora da água', caption: 'Na água, o corpo pesa menos e o movimento volta sem dor.' }
    },
    look: { intro: 'right', feature: 'left' },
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
    photos: {
      intro: { src: `${U}1654895716780-b4664497420d`, alt: 'Cão pequeno apoiado nas mãos de uma veterinária durante o atendimento' },
      feature: { src: `${U}1576201836106-db1758fd1c97`, alt: 'Filhote de golden retriever correndo na grama', caption: 'O objetivo final é sempre o mesmo: o animal se movendo bem, por conta própria.' }
    },
    look: { intro: 'wide', feature: 'right' },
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
        { name: 'Laserterapia', text: 'Luz que acelera a cicatrização e reduz a inflamação.', to: '/terapias/laserterapia' },
        { name: 'Eletroterapia', text: 'Estímulos elétricos para dor e perda muscular.' },
        { name: 'Campo magnético', text: 'Apoio a ossos, edemas e inflamações.', to: '/terapias/campo-magnetico' },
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
    photos: {
      intro: { src: `${U}1598555763574-dca77e10427e`, alt: 'Mãos aplicando agulhas finas de acupuntura' },
      feature: { src: `${U}1608469926865-b2d2200bb2f6`, alt: 'Cão idoso de pelo longo deitado no chão, descansando', caption: 'Cães idosos estão entre os que mais se beneficiam: menos dor, mais disposição.' }
    },
    look: { intro: 'left', feature: 'right' },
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
        { name: 'Eletroacupuntura', text: 'Agulhas com leve estímulo elétrico, para dor intensa, coluna e nervos.', to: '/terapias/eletroacupuntura' },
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
  },
  {
    slug: 'laserterapia',
    name: 'Laserterapia',
    photos: {
      intro: { src: `${U}1700665537604-412e89a285c3`, alt: 'Veterinários atendendo um cão sobre a mesa da clínica' },
      feature: { src: `${U}1599443015574-be5fe8a05783`, alt: 'Pug de colar elizabetano se recuperando de um procedimento', caption: 'No pós-operatório, o laser ajuda a cicatrização e o controle da dor.' }
    },
    look: { intro: 'wide', feature: 'left' },
    seoTitle: 'Laserterapia veterinária na Zona Leste de SP',
    seoDescription: 'Laserterapia para cães, gatos e cavalos: cicatrização, inflamação, dor articular e pós-operatório. Sessões rápidas e indolores, em clínica ou em casa.',
    headline: 'Laserterapia veterinária para cães, gatos e cavalos',
    lede: 'Luz de baixa intensidade que acelera a cicatrização, diminui a inflamação e alivia a dor. Sessões rápidas, indolores e bem toleradas, inclusive por gatos.',
    facts: [
      { label: 'Onde', value: 'Em clínica ou em casa' },
      { label: 'Para', value: 'Cães, gatos e cavalos' },
      { label: 'Sessão', value: 'De 5 a 20 minutos' }
    ],
    toolkit: {
      title: 'Onde o laser mais ajuda',
      items: [
        { name: 'Feridas e cicatrizes', text: 'Cortes cirúrgicos e feridas que demoram a fechar.' },
        { name: 'Articulações', text: 'Artrose, displasia e dor articular crônica.', to: '/terapias/fisioterapia-veterinaria' },
        { name: 'Músculos e tendões', text: 'Contraturas, distensões e tendinites.' },
        { name: 'Pele', text: 'Lesões por lambedura e inflamações localizadas.' }
      ]
    },
    benefitsTitle: 'Como o laser age',
    benefits: [
      { title: 'Acelera a regeneração', text: 'A luz estimula as células a produzirem mais energia, o que acelera a recuperação dos tecidos.' },
      { title: 'Reduz a inflamação', text: 'Diminui o inchaço e a vermelhidão, aliviando a região tratada.' },
      { title: 'Alivia a dor', text: 'Age sobre os nervos da região e reduz a sensação de dor.' },
      { title: 'Indolor e rápido', text: 'O animal sente no máximo um calor leve. Muitas sessões duram poucos minutos.' }
    ],
    indications: [
      { title: 'Pós-operatório', text: 'Cicatrização mais rápida da ferida cirúrgica e menos dor nos primeiros dias.' },
      { title: 'Artrose e displasia', text: 'Alívio da dor e da inflamação nas articulações.' },
      { title: 'Lesões musculares e tendinites', text: 'Recuperação de distensões, contraturas e tendões inflamados.' },
      { title: 'Coluna', text: 'Apoio no controle da dor em problemas de coluna, junto com outras terapias.' },
      { title: 'Feridas e lambedura', text: 'Feridas crônicas e lesões causadas por lambedura constante.' },
      { title: 'Cavalos', text: 'Tendinites, feridas e dores no dorso, aplicado no próprio haras.' }
    ],
    signs: [
      'Ferida que demora a cicatrizar',
      'Lambe sempre o mesmo ponto',
      'Inchaço ou dor ao toque numa articulação',
      'Recuperação lenta depois de uma cirurgia',
      'Rigidez ao levantar'
    ],
    session: [
      { title: 'Avaliação', text: 'Exame da região e do quadro geral, para definir a dose de luz e os pontos de aplicação.' },
      { title: 'Proteção dos olhos', text: 'O animal e quem está na sala usam proteção, porque a luz não pode atingir os olhos.' },
      { title: 'Aplicação', text: 'A ponteira passa sobre a região por alguns minutos. Não dói e quase não esquenta.' },
      { title: 'Frequência', text: 'No início, em geral de duas a três vezes por semana, espaçando com a melhora.' }
    ],
    where: {
      title: 'Em clínica ou em casa',
      text: 'O aparelho de laser é portátil. As sessões podem acontecer na clínica parceira ou em casa, onde o animal fica mais tranquilo. Para cavalos, a aplicação é feita no haras ou na propriedade.',
      details: [
        'Em casa: São Paulo (Zona Leste) e Vale do Paraíba / Alto Tietê',
        'Clínica: Fisio Care Pet — Rua Alonso Calhamares, 363 (Pet Shop Bicho Solto), Penha, São Paulo',
        'Cavalos: haras, propriedades rurais e centros de criação'
      ]
    },
    species: [
      { name: 'Cães', text: 'Do pós-operatório à artrose do cão idoso.', to: '/servicos/pequenos-animais' },
      { name: 'Gatos', text: 'Uma das terapias mais bem aceitas por gatos: rápida, sem agulhas e com pouco manuseio.', to: '/servicos/pequenos-animais' },
      { name: 'Cavalos', text: 'Tendões, feridas e dores no dorso, no próprio haras.', to: '/servicos/equinos' }
    ],
    cautionsIntro: 'O laser é seguro quando bem aplicado, mas não deve ser usado em algumas situações:',
    cautions: [
      'Sobre tumores ou suspeita de câncer',
      'Diretamente nos olhos (a proteção é obrigatória)',
      'Sobre o abdômen de fêmeas gestantes',
      'Sobre áreas com sangramento ativo',
      'Sobre as regiões de crescimento dos ossos em filhotes'
    ],
    faqs: [
      { question: 'A laserterapia dói?', answer: 'Não. O animal sente no máximo um calor leve na região. A maioria fica tranquila e alguns até cochilam durante a sessão.' },
      { question: 'Precisa raspar o pelo?', answer: 'Nem sempre. Pelo muito denso ou escuro absorve parte da luz, então em alguns casos a tosa da região melhora o resultado. Isso é avaliado caso a caso.' },
      { question: 'Quantas sessões são necessárias?', answer: 'Depende do quadro. Feridas costumam responder em poucas sessões; dores crônicas, como artrose, pedem um tratamento mais longo, com sessões de manutenção.' },
      { question: 'Pode ser combinado com outros tratamentos?', answer: 'Sim. O laser costuma ser usado junto com a acupuntura, os exercícios e as demais técnicas de fisioterapia.' },
      { question: 'Gatos aceitam bem?', answer: 'Sim. Por ser rápido, silencioso e sem agulhas, é uma das terapias mais bem toleradas pelos gatos.' }
    ],
    related: [
      { label: 'Fisioterapia veterinária', to: '/terapias/fisioterapia-veterinaria', text: 'O laser é uma das técnicas da reabilitação.' },
      { label: 'Campo magnético', to: '/terapias/campo-magnetico', text: 'Outra terapia suave, muito combinada com o laser.' },
      { label: 'Acupuntura veterinária', to: '/terapias/acupuntura-veterinaria', text: 'Alívio da dor que complementa o laser.' }
    ],
    closing: {
      title: 'Vamos ver se a laserterapia pode ajudar o seu animal?',
      text: 'Tudo começa por uma avaliação. Me conte o que está acontecendo e eu indico o melhor caminho.',
      message: 'Olá, Dra. Fernanda! Vim pela página de laserterapia e gostaria de saber se é indicada para o meu animal.'
    }
  },
  {
    slug: 'eletroacupuntura',
    name: 'Eletroacupuntura',
    photos: {
      intro: { src: `${U}1700665537650-1bf37979aae0`, alt: 'Veterinários sorrindo com um cão pequeno no colo' },
      feature: { src: `${U}1761906261799-2942df610b5d`, alt: 'Cão preto de colete deitado na areia', caption: 'Em problemas de coluna, a estimulação elétrica potencializa o efeito das agulhas.' }
    },
    look: { intro: 'left', feature: 'left' },
    seoTitle: 'Eletroacupuntura veterinária: coluna, nervos e dor',
    seoDescription: 'Eletroacupuntura para cães, gatos e cavalos com hérnia de disco, dor na coluna, paralisias e dor intensa. Em casa, em clínica na Zona Leste ou no haras.',
    headline: 'Eletroacupuntura veterinária para coluna, nervos e dor intensa',
    lede: 'Agulhas de acupuntura ligadas a um aparelho que envia um estímulo elétrico suave. O efeito sobre a dor e sobre os nervos é mais intenso, o que faz dela uma aliada em problemas de coluna e paralisias.',
    facts: [
      { label: 'Onde', value: 'Em casa, em clínica ou no haras' },
      { label: 'Para', value: 'Cães, gatos e cavalos' },
      { label: 'Sessão', value: 'Cerca de 20 a 30 minutos' }
    ],
    toolkit: {
      title: 'Acupuntura e eletroacupuntura',
      items: [
        { name: 'Acupuntura', text: 'Agulhas finas nos pontos, sem estímulo elétrico. Indicada para a maioria dos casos.', to: '/terapias/acupuntura-veterinaria' },
        { name: 'Eletroacupuntura', text: 'As mesmas agulhas, ligadas a um estímulo elétrico suave e ajustável. Efeito mais forte sobre dor e nervos.' },
        { name: 'Na prática', text: 'As duas costumam ser combinadas na mesma sessão, conforme a resposta do animal.' }
      ]
    },
    benefitsTitle: 'Por que o estímulo elétrico faz diferença',
    benefits: [
      { title: 'Analgesia mais forte', text: 'O estímulo contínuo potencializa a liberação de substâncias que controlam a dor.' },
      { title: 'Estimula os nervos', text: 'Ajuda na recuperação da função em lesões neurológicas, como fraqueza e paralisias.' },
      { title: 'Ajuste fino', text: 'Frequência e intensidade são ajustadas conforme o objetivo e o conforto do animal.' },
      { title: 'Menos medicação', text: 'Pode reduzir a necessidade de analgésicos, sempre com acompanhamento.' }
    ],
    indications: [
      { title: 'Hérnia de disco', text: 'Casos com ou sem cirurgia, conforme o exame neurológico.' },
      { title: 'Paralisias e fraqueza', text: 'Perda de força ou de movimento nas patas.' },
      { title: 'Dor na coluna', text: 'Dor cervical e lombar, aguda ou crônica.' },
      { title: 'Pós-operatório de coluna', text: 'Recuperação da função depois da cirurgia, com liberação do cirurgião.' },
      { title: 'Dor crônica intensa', text: 'Quando a acupuntura tradicional sozinha não é suficiente.' },
      { title: 'Cavalos', text: 'Dor no dorso e na região lombar, aplicada no próprio haras.' }
    ],
    signs: [
      'Arrasta ou cruza as patas traseiras ao andar',
      'Grita ou treme quando é tocado nas costas',
      'Anda curvado ou com a cabeça baixa',
      'Perdeu força nas patas',
      'Não consegue mais subir escadas ou no sofá'
    ],
    session: [
      { title: 'Avaliação neurológica', text: 'Exame completo para localizar a lesão e saber se a eletroacupuntura é indicada.' },
      { title: 'Colocação das agulhas', text: 'Agulhas finas e descartáveis nos pontos escolhidos para o caso.' },
      { title: 'Estímulo ajustado', text: 'O aparelho é ligado às agulhas. O animal sente no máximo um formigamento leve.' },
      { title: 'Frequência', text: 'No início, em geral de uma a duas vezes por semana, conforme a evolução.' }
    ],
    where: {
      title: 'Onde o seu animal estiver',
      text: 'O aparelho é portátil. As sessões podem acontecer em casa, na clínica parceira ou no haras.',
      details: [
        'Em casa: São Paulo (Zona Leste) e Vale do Paraíba / Alto Tietê',
        'Clínica: Fisio Care Pet — Rua Alonso Calhamares, 363 (Pet Shop Bicho Solto), Penha, São Paulo',
        'Cavalos: haras, propriedades rurais e centros de criação'
      ]
    },
    species: [
      { name: 'Cães', text: 'Muito usada em raças com tendência a hérnia de disco, como dachshund, buldogue francês e shih-tzu.', to: '/servicos/pequenos-animais' },
      { name: 'Gatos', text: 'Indicada em dores de coluna e alterações neurológicas, com sessões curtas.', to: '/servicos/pequenos-animais' },
      { name: 'Cavalos', text: 'Dor no dorso e na região lombar em cavalos de trabalho.', to: '/servicos/equinos' }
    ],
    cautionsIntro: 'A eletroacupuntura pede alguns cuidados a mais que a acupuntura tradicional:',
    cautions: [
      'Convulsões não controladas',
      'Doença cardíaca grave ou uso de marca-passo',
      'Gestação',
      'Feridas, infecções ou tumores na região dos pontos',
      'Animais muito agitados (a adaptação é feita aos poucos)'
    ],
    faqs: [
      { question: 'Dá choque?', answer: 'Não como um choque. O estímulo é muito suave e regulado para o conforto do animal, que sente no máximo um formigamento leve.' },
      { question: 'Qual a diferença para a acupuntura?', answer: 'As agulhas são as mesmas. Na eletroacupuntura, elas recebem um estímulo elétrico que intensifica o efeito sobre a dor e sobre os nervos.' },
      { question: 'Serve para hérnia de disco sem cirurgia?', answer: 'Pode ajudar em casos indicados pelo exame neurológico. Casos graves podem precisar de cirurgia, e a avaliação é que define o caminho.' },
      { question: 'Quantas sessões são necessárias?', answer: 'Depende da lesão e de há quanto tempo ela existe. A resposta é acompanhada a cada sessão e o plano é ajustado nas reavaliações.' },
      { question: 'O animal precisa ser sedado?', answer: 'Não. A sessão é feita com o animal acordado, num ambiente tranquilo para ele.' }
    ],
    related: [
      { label: 'Acupuntura veterinária', to: '/terapias/acupuntura-veterinaria', text: 'A base da eletroacupuntura, para a maioria dos casos.' },
      { label: 'Fisioterapia veterinária', to: '/terapias/fisioterapia-veterinaria', text: 'Reabilitação da marcha e da força depois da lesão.' },
      { label: 'Cães e gatos', to: '/servicos/pequenos-animais', text: 'Reabilitação, dor crônica e comportamento.' }
    ],
    closing: {
      title: 'Seu animal está com dor na coluna ou perdeu força nas patas?',
      text: 'Uma avaliação neurológica mostra a causa e se a eletroacupuntura é indicada. Me conte o que está acontecendo.',
      message: 'Olá, Dra. Fernanda! Vim pela página de eletroacupuntura e gostaria de saber se é indicada para o meu animal.'
    }
  },
  {
    slug: 'campo-magnetico',
    name: 'Campo magnético',
    photos: {
      intro: { src: `${U}1644675272883-0c4d582528d8`, alt: 'Veterinário sentado ao lado de um cão corgi' },
      feature: { src: `${U}1514888286974-6c03e2ca1dba`, alt: 'Gato branco e preto deitado, observando com calma', caption: 'Indolor e sem manuseio: o gato só precisa ficar deitado durante a sessão.' }
    },
    look: { intro: 'right', feature: 'right' },
    seoTitle: 'Campo magnético (magnetoterapia) veterinária em SP',
    seoDescription: 'Magnetoterapia para cães e gatos: apoio à consolidação de fraturas, redução de inchaço e inflamação e alívio da dor. Sessões tranquilas, sem dor.',
    headline: 'Campo magnético para cães e gatos: magnetoterapia veterinária',
    lede: 'Um campo magnético pulsado, aplicado por uma almofada ou bobina, estimula a recuperação de ossos e tecidos e ajuda a controlar a inflamação. O animal só precisa ficar deitado.',
    facts: [
      { label: 'Onde', value: 'Em clínica ou em casa' },
      { label: 'Para', value: 'Cães e gatos' },
      { label: 'Sessão', value: 'Cerca de 20 a 40 minutos' }
    ],
    toolkit: {
      title: 'Costuma ser combinado com',
      items: [
        { name: 'Laserterapia', text: 'Para cicatrização e inflamação localizada.', to: '/terapias/laserterapia' },
        { name: 'Fisioterapia', text: 'Exercícios e técnicas de reabilitação.', to: '/terapias/fisioterapia-veterinaria' },
        { name: 'Acupuntura', text: 'Para o controle da dor.', to: '/terapias/acupuntura-veterinaria' }
      ]
    },
    benefitsTitle: 'Como o campo magnético age',
    benefits: [
      { title: 'Apoio aos ossos', text: 'Estimula a formação óssea e ajuda na consolidação de fraturas.' },
      { title: 'Menos inchaço', text: 'Melhora a circulação e a drenagem, reduzindo edemas e hematomas.' },
      { title: 'Controle da dor', text: 'Ajuda a diminuir a inflamação e o desconforto na região.' },
      { title: 'Atravessa curativos', text: 'Age através do pelo, de bandagens e de talas, sem precisar tocar a pele.' }
    ],
    indications: [
      { title: 'Fraturas', text: 'Apoio à consolidação óssea, inclusive no pós-operatório ortopédico.' },
      { title: 'Artrose e displasia', text: 'Alívio da dor e da inflamação nas articulações.' },
      { title: 'Edemas e hematomas', text: 'Inchaços que demoram a diminuir.' },
      { title: 'Tendões e ligamentos', text: 'Lesões e inflamações em recuperação.' },
      { title: 'Coluna', text: 'Apoio no controle da dor, junto com outras terapias.' },
      { title: 'Animais idosos', text: 'Dor crônica em pacientes que toleram pouco manuseio.' }
    ],
    signs: [
      'Inchaço que demora a sumir',
      'Fratura em recuperação',
      'Dor ao se movimentar',
      'Rigidez nas articulações',
      'Recuperação lenta de uma lesão'
    ],
    session: [
      { title: 'Avaliação', text: 'Exame do quadro e da região, para definir o tempo e a intensidade do campo.' },
      { title: 'Posicionamento', text: 'O animal deita sobre a almofada ou fica com a bobina próxima da região.' },
      { title: 'Aplicação', text: 'Não dói e não esquenta. Muitos animais dormem durante a sessão.' },
      { title: 'Frequência', text: 'No início, em geral várias vezes por semana, espaçando com a melhora.' }
    ],
    where: {
      title: 'Em clínica ou em casa',
      text: 'A sessão é tranquila e pode acontecer na clínica parceira ou em casa, onde o animal descansa no próprio ambiente.',
      details: [
        'Em casa: São Paulo (Zona Leste) e Vale do Paraíba / Alto Tietê',
        'Clínica: Fisio Care Pet — Rua Alonso Calhamares, 363 (Pet Shop Bicho Solto), Penha, São Paulo'
      ]
    },
    species: [
      { name: 'Cães', text: 'Fraturas, artrose e recuperação de lesões ortopédicas.', to: '/servicos/pequenos-animais' },
      { name: 'Gatos', text: 'Ótima opção: o gato só precisa ficar deitado, sem manuseio.', to: '/servicos/pequenos-animais' },
      { name: 'Cavalos', text: 'Consulte: a indicação depende do caso e do equipamento disponível.', to: '/servicos/equinos' }
    ],
    cautionsIntro: 'É um tratamento suave, mas não é indicado em algumas situações:',
    cautions: [
      'Gestação',
      'Tumores na região a ser tratada',
      'Marca-passo ou outros aparelhos eletrônicos implantados',
      'Sangramento ativo',
      'Infecções em atividade no local (avaliar caso a caso)'
    ],
    faqs: [
      { question: 'O animal sente alguma coisa?', answer: 'Não. O campo magnético não dói, não esquenta e não faz barulho. O animal só precisa ficar deitado e confortável.' },
      { question: 'Pode ser aplicado com tala ou curativo?', answer: 'Sim. O campo atravessa o pelo, bandagens e talas, então não é preciso retirar o curativo.' },
      { question: 'E se o animal tiver placa ou pino ortopédico?', answer: 'Implantes ortopédicos não impedem automaticamente o tratamento, mas cada caso é avaliado antes de começar.' },
      { question: 'Quantas sessões são necessárias?', answer: 'Depende do quadro. Fraturas e lesões costumam pedir sessões frequentes nas primeiras semanas; dores crônicas seguem com manutenção.' },
      { question: 'Pode ser feito em casa?', answer: 'Sim. A sessão pode acontecer em casa, o que ajuda animais que ficam estressados fora do seu ambiente.' }
    ],
    related: [
      { label: 'Laserterapia', to: '/terapias/laserterapia', text: 'Outra terapia suave, muito combinada com o campo magnético.' },
      { label: 'Fisioterapia veterinária', to: '/terapias/fisioterapia-veterinaria', text: 'Todas as técnicas de reabilitação.' },
      { label: 'Cães e gatos', to: '/servicos/pequenos-animais', text: 'Reabilitação, dor crônica e comportamento.' }
    ],
    closing: {
      title: 'Vamos ver se o campo magnético pode ajudar o seu animal?',
      text: 'Tudo começa por uma avaliação. Me conte o que está acontecendo e eu indico o melhor caminho.',
      message: 'Olá, Dra. Fernanda! Vim pela página de campo magnético e gostaria de saber se é indicado para o meu animal.'
    }
  }
]

export const getTherapy = (slug: string) => therapies.find(t => t.slug === slug)
