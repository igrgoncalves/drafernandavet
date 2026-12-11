// Conteúdo das páginas de serviço (/servicos e /servicos/[slug]).
// Textos baseados em util/infosite.txt.

export interface ServiceItem {
  title: string
  text: string
  icon?: string
  /** Página da terapia (link interno), quando existir */
  to?: string
}

export interface Service {
  slug: string
  name: string
  headline: string
  /** Título da aba / Google (até ~60 caracteres) */
  seoTitle: string
  /** Descrição para o Google (até ~155 caracteres). Sem ela, usa o lede */
  seoDescription?: string
  lede: string
  image: string
  imageAlt: string
  caption: string
  /** Resumo usado no card da página /servicos */
  summary: string
  focus: string[]
  signs: { title: string, intro: string, items: ServiceItem[] }
  alert: { title: string, highlight: string, text: string }
  method: { title: string, subtitle: string, steps: ServiceItem[] }
  treatments: { title: string, subtitle: string, items: ServiceItem[] }
  closing: { title: string, text: string, message: string }
}

export const services: Service[] = [
  {
    slug: 'pequenos-animais',
    name: 'Cães e gatos',
    headline: 'Reabilitação e comportamento para cães e gatos',
    seoTitle: 'Reabilitação e comportamento para cães e gatos em SP',
    lede: 'Alívio da dor silenciosa, reabilitação física e manejo comportamental positivo para devolver mobilidade e qualidade de vida ao seu animal.',
    image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=1000&auto=format&fit=crop',
    imageAlt: 'Cão de pelagem caramelo ao ar livre',
    caption: 'Atendimento em clínica parceira ou em casa, em São Paulo e no Vale do Paraíba.',
    summary: 'Pós-operatório, dor crônica, alterações de marcha, apatia e demandas de comportamento.',
    focus: ['Pós-operatório', 'Dor crônica e artrose', 'Alterações de marcha', 'Apatia e irritabilidade'],
    signs: {
      title: 'Eles sentem dor, mas raramente reclamam',
      intro: 'Por instinto, cães e gatos escondem a dor para não demonstrar fraqueza. Em vez de gemer, eles adaptam a rotina e sofrem em silêncio.',
      items: [
        { title: 'Hesita antes de pular', text: 'Evita o sofá, a cama ou o carro, ou para antes de subir escadas.' },
        { title: 'Lambe sempre o mesmo ponto', text: 'Lambe ou morde uma pata, o carpo ou uma articulação dolorida.' },
        { title: 'Demora para levantar', text: 'Primeiros passos lentos ou rígidos depois de acordar ou descansar.' },
        { title: 'Mudou de humor', text: 'Apatia, isolamento, perda de apetite ou irritação ao ser tocado.' }
      ]
    },
    alert: {
      title: 'Por que só o remédio não resolve',
      highlight: 'O analgésico desliga o alarme de incêndio, mas não apaga o fogo.',
      text: 'Sem a dor, o animal volta a sobrecarregar a articulação ou a coluna desgastada, e a lesão piora. E o uso contínuo de anti-inflamatórios e analgésicos sobrecarrega rins, fígado e estômago.'
    },
    method: {
      title: 'Como funciona o tratamento',
      subtitle: 'Três etapas para encontrar e tratar a origem do incômodo.',
      steps: [
        { title: 'Diagnóstico minucioso', text: 'Palpação, avaliação postural, análise da marcha e exames ortopédico e neurológico.' },
        { title: 'Reabilitação ativa', text: 'Fisioterapia e acupuntura para devolver mobilidade e controlar a dor de forma natural.' },
        { title: 'Remédio só como apoio', text: 'A medicação entra apenas na crise e é reduzida conforme as terapias assumem o controle da dor.' }
      ]
    },
    treatments: {
      title: 'Tratamentos mais usados',
      subtitle: 'Protocolos confortáveis e respeitosos, montados para cada caso.',
      items: [
        { icon: 'ph:flashlight', title: 'Laserterapia', text: 'Luz terapêutica indolor que acelera a regeneração, desinflama e alivia dores articulares como artrose e displasia.', to: '/terapias/laserterapia' },
        { icon: 'ph:needle', title: 'Acupuntura', text: 'Estímulo de pontos que modulam o sistema nervoso, liberam endorfinas e aliviam a dor sem sobrecarregar os rins.', to: '/terapias/acupuntura-veterinaria' },
        { icon: 'ph:waves', title: 'Esteira aquática e cinesioterapia', text: 'Caminhada na água morna e exercícios assistidos, com pranchas de equilíbrio, para recuperar força sem impacto.', to: '/terapias/esteira-aquatica' },
        { icon: 'ph:house-line', title: 'Manejo ambiental e comportamental', text: 'Adaptações na casa (rampas, pisos antiderrapantes) e suporte de comportamento com adestramento positivo.' }
      ]
    },
    closing: {
      title: 'Seu animal merece viver sem dor',
      text: 'Atendimento em clínica parceira ou em casa, em São Paulo e no Vale do Paraíba. Comece por uma avaliação completa.',
      message: 'Olá, Dra. Fernanda! Gostaria de agendar uma avaliação para o meu cão/gato.'
    }
  },
  {
    slug: 'equinos',
    name: 'Equinos',
    headline: 'Cuidado integrativo para equinos de trabalho e reprodução',
    seoTitle: 'Acupuntura e fisioterapia para cavalos no Vale do Paraíba',
    lede: 'Alívio de dores silenciosas, fertilidade e disposição na lida. Atendimento no próprio haras ou propriedade, de forma calma e respeitosa.',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?q=80&w=1000&auto=format&fit=crop',
    imageAlt: 'Cavalo branco galopando',
    caption: 'Atendimento itinerante em haras, propriedades rurais e centros de criação.',
    summary: 'Trabalho e reprodução: fertilidade, qualidade seminal, dor e disposição na lida.',
    focus: ['Fertilidade de éguas', 'Qualidade do sêmen', 'Cavalos de lida', 'Desenvolvimento de potros'],
    signs: {
      title: 'Eles não mostram a dor: o sinal está no humor',
      intro: 'Equinos raramente demonstram dor de forma explícita. O desconforto aparece no comportamento do dia a dia, principalmente em animais de trabalho e reprodução.',
      items: [
        { title: 'Mudança de temperamento', text: 'Irritação ao ser escovado, morde ou escoiceia ao apertar a cilha, fica retraído sem motivo aparente.' },
        { title: 'Alterações reprodutivas', text: 'Garanhões que evitam a monta por dor lombar; matrizes irritadas que rejeitam o macho ou o manejo.' },
        { title: 'Resistência ao trabalho', text: 'Recusa a sela, reluta em iniciar o movimento ou perde a disposição na lida.' },
        { title: 'Passada curta e rigidez', text: 'Sai travado da baia, demora para aquecer ou encurta a passada para poupar as articulações.' }
      ]
    },
    alert: {
      title: 'Por que só o remédio não resolve',
      highlight: 'A medicação alivia por um tempo, mas não trata a dor mecânica nem devolve o equilíbrio do animal.',
      text: 'O uso contínuo de anti-inflamatórios sem fisioterapia mascara a dor e favorece úlceras gástricas, frequentes em equinos. As tensões na coluna e na bacia continuam, o estresse se mantém e a fertilidade, a qualidade seminal e a disposição no trabalho caem.'
    },
    method: {
      title: 'Como funciona o atendimento',
      subtitle: 'No haras ou na propriedade, focado no bem-estar físico e emocional.',
      steps: [
        { title: 'Avaliação física e de humor', text: 'Pontos de dor na coluna, bacia e membros, junto com o comportamento e a rotina do animal.' },
        { title: 'Acupuntura e fisioterapia no local', text: 'Técnicas suaves para soltar a musculatura, aliviar a dor profunda e acalmar o sistema nervoso.' },
        { title: 'Orientação de manejo', text: 'Ajustes práticos na baia, no pasto e na lida para manter o bem-estar, a fertilidade e a vitalidade.' }
      ]
    },
    treatments: {
      title: 'Benefícios da acupuntura e da fisioterapia',
      subtitle: 'Como as práticas integrativas ajudam na reprodução e no trabalho.',
      items: [
        { icon: 'ph:horse', title: 'Garanhões', text: 'Menos cortisol e alívio lombar e pélvico para a monta: melhor circulação, libido, qualidade e motilidade do sêmen.' },
        { icon: 'ph:heart', title: 'Éguas e matrizes', text: 'Equilíbrio hormonal, mais fluxo sanguíneo reprodutivo e pelve relaxada: mais fertilidade e conforto na gestação e no parto.' },
        { icon: 'ph:needle', title: 'Cavalos de lida', text: 'Alívio de contraturas e dores no dorso em animais de lida, tração e passeio, com mais amplitude de passada e disposição.', to: '/terapias/acupuntura-veterinaria' },
        { icon: 'ph:sparkle', title: 'Potros', text: 'Acompanhamento do crescimento postural, aliviando tensões precoces para um desenvolvimento saudável e dócil.' }
      ]
    },
    closing: {
      title: 'Mais conforto e saúde para os seus cavalos',
      text: 'Atendimento itinerante em haras, propriedades rurais e centros de criação em São Paulo e no Vale do Paraíba.',
      message: 'Olá, Dra. Fernanda! Gostaria de agendar uma avaliação para os meus cavalos.'
    }
  },
  {
    // Textos novos (dez/2026), escritos a partir de util/infosite.txt: validar com a Dra.
    slug: 'comportamento',
    name: 'Atendimento comportamental',
    headline: 'Atendimento comportamental para cães e gatos',
    seoTitle: 'Comportamento de cães e gatos: atendimento em SP e online',
    seoDescription: 'Agressividade, medo, ansiedade ou xixi fora do lugar? Primeiro investigo se há dor; depois, um plano de manejo para cães e gatos. Em SP e online.',
    lede: 'Agressividade, medo, ansiedade, xixi fora do lugar. Antes de tratar como manha, investigo se há dor por trás. Depois, montamos juntos um plano de manejo com adestramento positivo.',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1000&auto=format&fit=crop',
    imageAlt: 'Gato deitado olhando para a câmera',
    caption: 'Atendimento em casa, em clínica parceira ou por consultoria online.',
    summary: 'Agressividade, medo, ansiedade e mudanças de hábito, investigando a dor antes de tudo. Também online.',
    focus: ['Agressividade e medo', 'Ansiedade de separação', 'Xixi fora do lugar', 'Consultoria online'],
    signs: {
      title: 'Nem toda mudança de comportamento é manha',
      intro: 'Um animal que de repente rosna, se esconde ou muda de hábito está comunicando alguma coisa. Muitas vezes, é uma dor ou um desconforto que ele não consegue mostrar de outro jeito.',
      items: [
        { title: 'Rosna ou morde ao ser tocado', text: 'Reage quando é pego no colo, escovado ou tocado em certas partes do corpo.' },
        { title: 'Faz xixi fora do lugar', text: 'Urina ou defeca fora da caixa de areia ou do tapete, sem que nada tenha mudado na casa.' },
        { title: 'Sofre quando fica sozinho', text: 'Late, mia, destrói objetos ou se lambe demais durante a ausência do tutor.' },
        { title: 'Ficou medroso ou isolado', text: 'Se esconde, evita a família ou outros animais, ou perdeu o interesse por brincar.' }
      ]
    },
    alert: {
      title: 'Por que só corrigir o comportamento não basta',
      highlight: 'Bronca não cura dor. E treino sozinho não resolve um comportamento que nasce de um desconforto.',
      text: 'Quando a causa é física, o animal até muda por um tempo, mas o problema volta ou aparece de outra forma. Por isso a avaliação clínica vem antes, e o plano de comportamento caminha junto com o tratamento da dor, quando ela existe.'
    },
    method: {
      title: 'Como funciona o atendimento',
      subtitle: 'Corpo e comportamento avaliados juntos, com você participando de cada etapa.',
      steps: [
        { title: 'Exame físico primeiro', text: 'Palpação, exames ortopédico e neurológico, marcha e postura, para descartar ou tratar a dor.' },
        { title: 'Histórico, rotina e ambiente', text: 'Quando o comportamento começou, como é a rotina da casa e a relação com a família e outros animais.' },
        { title: 'Plano de manejo com você', text: 'Adestramento positivo, ajustes no ambiente e acompanhamento, com orientações que cabem na sua rotina.' }
      ]
    },
    treatments: {
      title: 'O que pode entrar no plano',
      subtitle: 'Recursos combinados conforme o caso, sempre com métodos éticos e sem punição.',
      items: [
        { icon: 'ph:paw-print', title: 'Adestramento positivo', text: 'Novos comportamentos ensinados com recompensa, sem punição, no tempo de cada animal.' },
        { icon: 'ph:house-line', title: 'Manejo ambiental', text: 'Ajustes na casa, como esconderijos, caixas de areia, rotina de passeios e enriquecimento, para reduzir o estresse.' },
        { icon: 'ph:first-aid', title: 'Medicação, quando indicada', text: 'Com formação em psicofarmacologia veterinária, avalio se e quando um medicamento ajuda o plano.' },
        { icon: 'ph:video-camera', title: 'Consultoria online', text: 'Para tutores de qualquer lugar: conversa por vídeo, plano de manejo e acompanhamento a distância.' }
      ]
    },
    closing: {
      title: 'Vamos entender o que o seu animal está dizendo?',
      text: 'Atendimento em casa ou em clínica parceira, em São Paulo e no Vale do Paraíba, e consultoria online para qualquer lugar.',
      message: 'Olá, Dra. Fernanda! Gostaria de conversar sobre o comportamento do meu cão/gato.'
    }
  }
]

export const getService = (slug: string) => services.find(s => s.slug === slug)
