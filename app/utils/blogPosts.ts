// Fonte única dos posts do blog: usada pela listagem (/blog) e pela página do post (/blog/[slug]).
// Para publicar um novo post, basta adicionar um objeto nesta lista.
// Atenção: os textos dos posts 2 e 3 são rascunhos e devem ser revisados pela Dra. Fernanda.

export interface BlogPost {
  slug: string
  title: string
  date: string
  category: string
  desc: string
  image: string
  imageAlt: string // descrição da foto (acessibilidade)
  content: string // HTML do corpo do post
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'o-que-e-medicina-integrativa',
    title: 'O que é Medicina Veterinária Integrativa?',
    date: '15 Mai 2026',
    category: 'Saúde',
    desc: 'Entenda como a união de terapias convencionais e complementares cuida do corpo e do comportamento do seu animal, e quando ela é indicada.',
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=1000&auto=format&fit=crop',
    imageAlt: 'Filhote de golden retriever correndo na grama ao pôr do sol',
    content: `
      <p>A Medicina Veterinária Integrativa não é uma alternativa à medicina convencional, mas sim uma aliada poderosa. Ela foca no animal como um todo, considerando não apenas os sintomas físicos, mas também o comportamento, o ambiente e o estado emocional.</p>
      <p>Ao unir o melhor dos dois mundos — diagnóstico preciso e tratamentos convencionais com terapias complementares como acupuntura e fisiatria — conseguimos resultados muito mais profundos e duradouros.</p>
      <h2>Os pilares do cuidado integrado:</h2>
      <ul>
        <li><strong>Individualidade:</strong> Cada animal é único e seu tratamento também deve ser.</li>
        <li><strong>Prevenção:</strong> Agir antes que a doença se instale.</li>
        <li><strong>Conforto:</strong> O controle da dor é prioridade absoluta.</li>
      </ul>
      <p>Neste blog, vamos explorar como essas técnicas podem ajudar seu pet a viver mais e melhor.</p>
    `
  },
  {
    slug: 'acupuntura-caes-idosos',
    title: 'Acupuntura para cães idosos: benefícios',
    date: '10 Mai 2026',
    category: 'Reabilitação',
    desc: 'Como a acupuntura ajuda no controle da dor e na mobilidade de cães idosos, em quais casos é indicada e como são as sessões.',
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1000&auto=format&fit=crop',
    imageAlt: 'Mãos de veterinária examinando um golden retriever',
    content: `
      <p>Com o passar dos anos, é comum que o cão passe a dormir mais, hesite antes de subir no sofá ou demore para levantar. Muitos tutores atribuem esses sinais "à idade", mas, com frequência, eles indicam dor crônica — principalmente articular e muscular.</p>
      <p>A <a href="/terapias/acupuntura-veterinaria/">acupuntura veterinária</a> é uma das ferramentas mais utilizadas no controle dessa dor. Por meio do estímulo de pontos específicos, ela atua na modulação da dor, no relaxamento muscular e na melhora da circulação local.</p>
      <h2>Quando a acupuntura pode ajudar:</h2>
      <ul>
        <li><strong>Artrose e displasias:</strong> alívio da dor e mais disposição para caminhar.</li>
        <li><strong>Rigidez e contraturas:</strong> relaxamento da musculatura que compensa articulações doloridas.</li>
        <li><strong>Pós-operatórios:</strong> apoio à recuperação funcional junto com a reabilitação.</li>
        <li><strong>Qualidade de vida:</strong> cães mais confortáveis tendem a ficar mais ativos e sociáveis.</li>
      </ul>
      <p>As sessões costumam ser bem toleradas e são planejadas após uma avaliação física completa, incluindo exames ortopédico e neurológico. Assim, a acupuntura entra como parte de um plano individualizado, integrada aos demais cuidados que o seu cão já recebe, como a <a href="/terapias/fisioterapia-veterinaria/">fisioterapia</a>.</p>
    `
  },
  {
    slug: 'ansiedade-separacao-gatos',
    title: 'Ansiedade de separação em gatos',
    date: '05 Mai 2026',
    category: 'Comportamento',
    desc: 'Dicas práticas de manejo ambiental para gatos que sofrem quando os tutores saem de casa, e por que descartar a dor vem antes.',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1000&auto=format&fit=crop',
    imageAlt: 'Gato deitado olhando para a câmera',
    content: `
      <p>Ao contrário do que muitos pensam, gatos também criam vínculos fortes com seus tutores e podem sofrer quando ficam sozinhos. Os sinais costumam ser discretos: vocalização excessiva, urinar fora da caixa de areia, lambedura exagerada ou perda de apetite durante as ausências.</p>
      <p>Antes de concluir que o problema é apenas comportamental, é essencial descartar causas físicas. Dor, problemas urinários e alterações de pele podem gerar exatamente os mesmos sinais — por isso a avaliação clínica vem sempre em primeiro lugar.</p>
      <h2>Manejo ambiental que faz diferença:</h2>
      <ul>
        <li><strong>Rotina previsível:</strong> horários regulares de alimentação e brincadeira trazem segurança.</li>
        <li><strong>Enriquecimento:</strong> arranhadores, prateleiras, esconderijos e brinquedos que liberam petiscos.</li>
        <li><strong>Saídas e chegadas discretas:</strong> evitar despedidas e reencontros muito agitados.</li>
        <li><strong>Recursos bem distribuídos:</strong> água, comida e caixas de areia em locais tranquilos.</li>
      </ul>
      <p>Cada gato é único, e casos persistentes merecem uma avaliação comportamental individualizada, que considere o histórico, o ambiente e a rotina da família.</p>
    `
  }
]

// Data do post em formato ISO (AAAA-MM-DD), a partir do texto "15 Mai 2026"
const MONTHS: Record<string, string> = {
  jan: '01', fev: '02', mar: '03', abr: '04', mai: '05', jun: '06',
  jul: '07', ago: '08', set: '09', out: '10', nov: '11', dez: '12'
}
export const postIsoDate = (post: BlogPost) => {
  const [day, month, year] = post.date.split(' ')
  return `${year}-${MONTHS[month.toLowerCase()]}-${day.padStart(2, '0')}`
}

// Tempo de leitura estimado (200 palavras por minuto), no mínimo 1 minuto
export const readingTime = (post: BlogPost) => {
  const words = post.content.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}
