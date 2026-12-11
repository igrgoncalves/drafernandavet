<script setup>
// Home principal: o visitante é conduzido por etapas que respondem, em ordem,
// "é o caso do meu animal?" → "atende o meu bicho?" → "como funciona?" →
// "com o quê?" → "quem é ela?" → "posso confiar?" → "como falo com ela?".
// Cada etapa termina num link "Próximo" e um guia lateral (desktop) mostra onde se está.
// Estrutura "Retrato e manifesto". Usa layout próprio: o menu compartilhado (SiteNav) fica na coluna da direita
// da primeira dobra e, ao rolar, desliza até o centro.
definePageMeta({ layout: 'blank' }) // layout vazio (app/layouts/blank.vue), para a transição de página funcionar

// Slides da imagem principal (mesmo tamanho; só a foto alterna)
const slides = [
  { src: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1100&auto=format&fit=crop', alt: 'Mãos da veterinária examinando um golden retriever' },
  { src: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=1100&auto=format&fit=crop', alt: 'Filhote de golden retriever correndo na grama ao pôr do sol' },
  { src: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?q=80&w=1100&auto=format&fit=crop', alt: 'Cavalo branco galopando' }
]
const activeSlide = ref(0)
let slideTimer = null

// A 2ª e a 3ª foto só começam a baixar depois que a página carregou:
// a primeira dobra fica mais leve (a troca de slide só acontece após 6 s)
const slidesReady = ref(false)
const loadSlides = () => { slidesReady.value = true }
useEventListener('load', loadSlides)

onMounted(() => {
  if (document.readyState === 'complete') loadSlides()
  // Slides trocam sempre; com "reduzir movimento" no sistema, a troca é só um
  // esmaecimento, sem zoom (ver CSS)
  slideTimer = setInterval(() => {
    activeSlide.value = (activeSlide.value + 1) % slides.length
  }, 6000)
})

onUnmounted(() => clearInterval(slideTimer))

usePageSeo({
  title: 'Dra. Fernanda Moreno: veterinária integrativa em SP',
  description: 'Avaliação física e comportamental integrada para cães, gatos e cavalos. Acupuntura, fisiatria e comportamento em São Paulo e Vale do Paraíba.'
})

// Dados estruturados: o site e a profissional (atendimento no local do cliente)
const siteUrl = useSiteUrl()
useJsonLd([
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Dra. Fernanda Moreno — Medicina Veterinária Integrativa',
    url: `${siteUrl}/`,
    inLanguage: 'pt-BR'
  },
  {
    '@context': 'https://schema.org',
    ...useVetBusiness(),
    description: 'Medicina veterinária integrativa para cães, gatos e cavalos: acupuntura, fisioterapia, reabilitação e comportamento.',
    founder: { '@id': `${siteUrl}/sobre#fernanda` }
  }
])

const WHATSAPP = 'https://wa.me/5511966176405?text=' + encodeURIComponent('Olá, Dra. Fernanda! Vim pelo site e gostaria de conversar sobre o meu animal.')

// Palavras do manifesto (entram uma a uma no carregamento)
const manifesto = ['Corpo', 'e', 'mente', 'não', 'adoecem', 'separados.']

// ---------- Sinais: checklist que o visitante marca ----------
const signs = [
  { title: 'Hesita antes de pular', text: 'no sofá, na cama ou no carro.', short: 'hesita antes de pular' },
  { title: 'Lambe sempre o mesmo ponto', text: 'patas, flanco ou articulações.', short: 'lambe sempre o mesmo ponto' },
  { title: 'Demora para levantar', text: 'principalmente pela manhã ou após o descanso.', short: 'demora para levantar' },
  { title: 'Mudou de humor', text: 'ficou apático, irritado ou não aceita mais o toque.', short: 'mudou de humor' }
]
const checked = ref([])
const toggleSign = (i) => {
  checked.value = checked.value.includes(i)
    ? checked.value.filter(x => x !== i)
    : [...checked.value, i].sort()
}
// Resposta muda conforme a quantidade de sinais marcados
const signsVerdict = computed(() => {
  const n = checked.value.length
  if (n === 0) return 'Marque o que você tem notado no seu animal.'
  if (n === 1) return 'Um sinal sozinho já vale uma conversa, principalmente se começou de repente.'
  return `${n} sinais juntos merecem uma avaliação. Me conte o que está acontecendo.`
})
// Mensagem do WhatsApp já leva os sinais marcados
const signsWhatsApp = computed(() => {
  const list = checked.value.map(i => signs[i].short)
  const joined = list.length > 1 ? `${list.slice(0, -1).join(', ')} e ${list.at(-1)}` : list[0]
  return 'https://wa.me/5511966176405?text=' + encodeURIComponent(
    `Olá, Dra. Fernanda! Vim pelo site. Tenho notado que o meu animal ${joined}. Gostaria de entender se é o caso de uma avaliação.`
  )
})

// ---------- Como funciona ----------
const method = [
  { name: 'História', text: 'Rotina, ambiente e desde quando o comportamento mudou.' },
  { name: 'Exame físico', text: 'Palpação completa, exames ortopédico e neurológico, marcha e postura.' },
  { name: 'Comportamento', text: 'Sinais, gatilhos e a relação com a família.' },
  { name: 'Plano integrado', text: 'Terapias e manejo sob medida, com o tutor como parte do tratamento.' }
]

// Onde atende: versão curta, dentro de "Como funciona"
const places = [
  { icon: 'ph:house-line', title: 'Em casa', text: 'São Paulo (Zona Leste) e Vale do Paraíba / Alto Tietê' },
  { icon: 'ph:first-aid-kit', title: 'Em clínica', text: 'Fisio Care Pet, Penha (SP)' },
  { icon: 'ph:video-camera', title: 'Online', text: 'Comportamento, de qualquer lugar' }
]

// ---------- Terapias: só os nomes, agrupados; detalhes ficam nas páginas ----------
const therapyGroups = [
  { name: 'Medicina tradicional chinesa', items: [
    { name: 'Acupuntura', icon: 'ph:needle-fill', to: '/terapias/acupuntura-veterinaria' },
    { name: 'Eletroacupuntura', icon: 'ph:lightning-fill', to: '/terapias/eletroacupuntura' },
    { name: 'Moxabustão', icon: 'ph:fire-fill' }
  ] },
  { name: 'Recursos físicos', items: [
    { name: 'Laserterapia', icon: 'ph:flashlight-fill', to: '/terapias/laserterapia' },
    { name: 'Campo magnético', icon: 'ph:magnet-fill', to: '/terapias/campo-magnetico' },
    { name: 'Infrassom', icon: 'ph:waveform-bold' },
    { name: 'Eletroterapia', icon: 'ph:wave-sine-fill' }
  ] },
  { name: 'Exercício terapêutico', items: [
    { name: 'Cinesioterapia', icon: 'ph:activity-fill' },
    { name: 'Esteira aquática', icon: 'ph:waves-fill', to: '/terapias/esteira-aquatica' }
  ] }
]

// ---------- Confiança: depoimentos ----------
// Placeholders mantidos por decisão do usuário (substituir por depoimentos reais)
const testimonials = [
  { text: 'A Dra. Fernanda mudou a forma como entendemos nosso cão. Ele estava apático e descobrimos que era dor, não apenas velhice.', author: 'Mariana Silva', pet: 'tutora do Thor, golden retriever' },
  { text: 'O acompanhamento com nossos cavalos de lida e na criação fez toda a diferença. O humor e a disposição dos animais mudaram visivelmente após a acupuntura.', author: 'Ricardo Mendes', pet: 'criador e proprietário de cavalos' },
  { text: 'A consultoria online de comportamento nos ajudou a criar um ambiente muito mais saudável para nossos gatos.', author: 'Carla Ferreira', pet: 'tutora de gatos' }
]

// ---------- Formação (seção própria) ----------
const mainEducation = [
  { icon: 'ph:graduation-cap', level: 'Graduação', title: 'Medicina Veterinária', place: 'Universidade São Judas Tadeu' },
  { icon: 'ph:needle', level: 'Pós-graduação', title: 'Acupuntura Veterinária', place: 'Controle da dor e equilíbrio' },
  { icon: 'ph:person-simple-walk', level: 'Formação', title: 'Fisiatria Veterinária', place: 'Fisio Care Pet Academy' }
]

const extraEducation = [
  { title: 'Comportamento canino e adestramento positivo', place: 'Tudo de Cão' },
  { title: 'Psicofarmacologia veterinária', place: 'INSPA Animal' },
  { title: 'Aromaterapia animal', place: 'ABRATH' },
  { title: 'Dor × comportamento', place: 'Capacitação' }
]

// ---------- Guia de leitura ----------
// Etapas da página: alimentam o guia lateral e os links "Próximo"
const steps = [
  { id: 'sinais', label: 'Sinais' },
  { id: 'para-quem', label: 'Para quem' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'terapias', label: 'Terapias' },
  { id: 'formacao', label: 'Formação' },
  { id: 'confianca', label: 'Quem confia' },
  { id: 'contato', label: 'Contato' }
]
const activeStep = ref('')
const guideVisible = ref(false)
// Telas de 1200 a 1499px (sem espaço para os nomes sempre à vista): o nome da
// etapa atual aparece por um instante quando ela muda
const flashLabel = ref(false)
let flashTimer = null
watch(activeStep, (v) => {
  if (!v) return
  flashLabel.value = true
  clearTimeout(flashTimer)
  flashTimer = setTimeout(() => { flashLabel.value = false }, 1800)
})

// Progresso na página (0 a 1): preenche a linha que liga os pontos do guia
const activeIndex = computed(() => steps.findIndex(s => s.id === activeStep.value))
const guideProgress = computed(() => Math.max(0, activeIndex.value) / (steps.length - 1))

// Rola suave até a etapa (passando pelo Lenis, que controla a rolagem)
const { $lenis } = useNuxtApp()
const goTo = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  if ($lenis) $lenis.scrollTo(el, { offset: -24 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

let stepObserver = null
onMounted(() => {
  // A etapa ativa é a que cruza a linha do meio da tela
  stepObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) activeStep.value = e.target.id })
  }, { rootMargin: '-50% 0px -50% 0px' })
  steps.forEach(s => { const el = document.getElementById(s.id); if (el) stepObserver.observe(el) })
})
onUnmounted(() => { stepObserver?.disconnect(); clearTimeout(flashTimer) })

// O guia aparece depois da primeira dobra e some no rodapé
const { y: scrollY } = useWindowScroll()
watch(scrollY, () => {
  const footer = document.querySelector('footer.site-footer')
  const nearFooter = footer && footer.getBoundingClientRect().top < window.innerHeight * 0.6
  guideVisible.value = scrollY.value > window.innerHeight * 0.7 && !nearFooter
  guideDark.value = isDarkBehindGuide()
})

// Fundo atrás do guia: sobre as faixas vinho, o guia troca para tons claros
const guideDark = ref(false)
const isDarkBehindGuide = () => {
  const guide = document.querySelector('.guide')
  if (!guide || getComputedStyle(guide).display === 'none') return false
  const r = guide.getBoundingClientRect()
  const el = document.elementsFromPoint(r.right - 3, r.top + r.height / 2).find(e => !guide.contains(e))
  for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
    const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g)
    if (!m || (m[3] !== undefined && +m[3] === 0)) continue // transparente: sobe para o pai
    const [r2, g, b] = m.map(Number)
    return 0.2126 * r2 + 0.7152 * g + 0.0722 * b < 110 // luminância baixa = fundo escuro
  }
  return false
}
</script>

<template>
  <div class="ht site">
    <main>
    <!-- ============ PRIMEIRA DOBRA: retrato + manifesto ============ -->
    <section class="hero">
      <figure class="portrait">
        <img
          v-for="(s, i) in slides"
          :key="s.src"
          :src="i === 0 || slidesReady ? s.src : undefined"
          :alt="s.alt"
          :class="['slide', { active: i === activeSlide }]"
          :aria-hidden="i !== activeSlide"
          width="1100" height="1375"
          :fetchpriority="i === 0 ? 'high' : 'low'"
        />
        <figcaption>
          <strong>Dra. Fernanda Moreno</strong>
          <span>Médica veterinária fisiatra · CRMV-SP 76495</span>
        </figcaption>
      </figure>

      <div class="hero-side">
        <SiteNav />

        <div class="manifesto">
          <!-- Espaço real entre as palavras: sem ele, o Google lia "Corpoementenão..." -->
          <h1>
            <template v-for="(w, i) in manifesto" :key="i">
              <span :class="['w', { accent: w === 'não' }]" :style="{ '--i': i }">{{ w }}</span>{{ i < manifesto.length - 1 ? ' ' : '' }}
            </template>
          </h1>
          <p class="lede">
            Antes de tratar um comportamento como emocional, investigo a dor. Antes de tratar a dor, entendo a rotina.
            Medicina veterinária integrativa para cães, gatos e cavalos.
          </p>
          <p class="hero-cta">
            <a :href="WHATSAPP" target="_blank" rel="noopener" class="link-cta">
              Conversar no WhatsApp <Icon name="ph:arrow-up-right" />
            </a>
            <span>Em casa, em clínica ou online</span>
          </p>
        </div>

        <ul class="creds" aria-label="Formação em destaque">
          <li><strong>Acupuntura</strong>pós-graduação</li>
          <li><strong>Fisiatria</strong>Fisio Care Pet Academy</li>
          <li><strong>Comportamento</strong>adestramento positivo</li>
        </ul>
      </div>
    </section>

    <!-- ============ 1. SINAIS: checklist ("é o caso do meu animal?") ============ -->
    <section id="sinais" class="t-signs">
      <div class="wrap t-signs-grid">
        <div class="t-signs-intro">
          <p class="kicker">Antes de tudo</p>
          <h2>A dor raramente grita. Ela muda o comportamento.</h2>
          <p>
            Muitos sinais que parecem “coisa da idade” ou “manha” são desconforto físico.
            Você tem notado algum destes?
          </p>

          <!-- Resposta ao que foi marcado (lida pelo leitor de tela ao mudar) -->
          <div :class="['verdict', { on: checked.length }]" aria-live="polite">
            <p>{{ signsVerdict }}</p>
            <a v-if="checked.length" :href="signsWhatsApp" target="_blank" rel="noopener" class="link-cta">
              Contar isso no WhatsApp <Icon name="ph:arrow-up-right" />
            </a>
          </div>
        </div>

        <div class="checklist-col">
          <!-- Convite discreto: a frase se escreve ao aparecer e o 1º quadrado desenha um check fantasma até a pessoa marcar algo -->
          <WritingHint class="check-hint" text="Assinale os sinais que você suspeita no seu animal" :idle="!checked.length" />

          <ul class="checklist" aria-label="Sinais que você tem notado">
          <li v-for="(s, i) in signs" :key="s.title">
            <button
              type="button"
              :class="['check', { on: checked.includes(i), nudge: i === 0 && !checked.length }]"
              :aria-pressed="checked.includes(i)"
              @click="toggleSign(i)"
            >
              <span class="box" aria-hidden="true"><Icon name="ph:check-bold" /></span>
              <span class="check-text">
                <strong>{{ s.title }}</strong>
                <span>{{ s.text }}</span>
              </span>
            </button>
          </li>
          </ul>
        </div>
      </div>
      <div class="wrap">
        <button type="button" class="next-step" @click="goTo('para-quem')">
          <Icon name="ph:paw-print-fill" /> Próximo: quem ela atende <Icon name="ph:arrow-down" />
        </button>
      </div>
    </section>

    <!-- ============ 2. PARA QUEM ============ -->
    <section id="para-quem" class="species">
      <div class="wrap">
        <p class="kicker">Para quem</p>
        <h2>Cães, gatos e cavalos.</h2>
        <div class="species-grid">
          <NuxtLink to="/servicos/pequenos-animais" class="sp sp-pets">
            <img src="https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=1200&auto=format&fit=crop" alt="Cão de pelagem caramelo ao ar livre" loading="lazy" width="1200" height="800" />
            <div class="sp-text">
              <h3>Cães e gatos</h3>
              <p>Reabilitação, dor crônica, pós-operatório, alterações de marcha e demandas de comportamento.</p>
              <span class="sp-link">Ver pequenos animais <Icon name="ph:arrow-right" /></span>
            </div>
          </NuxtLink>
          <NuxtLink to="/servicos/equinos" class="sp sp-horse">
            <img src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?q=80&w=800&auto=format&fit=crop" alt="Cavalo branco galopando" loading="lazy" width="800" height="1000" />
            <div class="sp-text">
              <h3>Equinos</h3>
              <p>Trabalho e reprodução: fertilidade, qualidade seminal, dor e disposição na lida.</p>
              <span class="sp-link">Ver equinos <Icon name="ph:arrow-right" /></span>
            </div>
          </NuxtLink>
        </div>
        <button type="button" class="next-step" @click="goTo('como-funciona')">
          <Icon name="ph:paw-print-fill" /> Próximo: como funciona a avaliação <Icon name="ph:arrow-down" />
        </button>
      </div>
    </section>

    <!-- ============ 3. COMO FUNCIONA (avaliação numerada + onde atende) ============ -->
    <section id="como-funciona" class="t-method">
      <div class="wrap">
        <p class="kicker on-dark">Como funciona</p>
        <h2>Uma avaliação, quatro olhares.</h2>
        <ol class="t-steps">
          <li v-for="(m, i) in method" :key="m.name">
            <span class="num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            <strong>{{ m.name }}</strong>
            <p>{{ m.text }}</p>
          </li>
        </ol>

        <div class="t-places">
          <span class="t-places-label">Onde</span>
          <ul>
            <li v-for="p in places" :key="p.title">
              <Icon :name="p.icon" />
              <span><strong>{{ p.title }}</strong> {{ p.text }}</span>
            </li>
          </ul>
        </div>

        <button type="button" class="next-step on-dark" @click="goTo('terapias')">
          <Icon name="ph:paw-print-fill" /> Próximo: as terapias <Icon name="ph:arrow-down" />
        </button>
      </div>
    </section>

    <!-- ============ FRASE DE RESPIRO ============ -->
    <section class="t-statement" aria-label="Princípio do método">
      <div class="wrap">
        <p>
          Cada protocolo nasce da soma entre
          <em>clínica</em>, <em>reabilitação</em> e <em>comportamento</em>.
        </p>
      </div>
    </section>

    <!-- ============ 4. TERAPIAS: só os nomes, agrupados ============ -->
    <section id="terapias" class="t-therapies">
      <div class="wrap">
        <div class="t-therapies-head">
          <div>
            <p class="kicker">Terapias</p>
            <h2>Com o que ela trata.</h2>
          </div>
          <p>
            Combinadas em protocolos individuais. Toque numa terapia para saber como funciona
            ou conheça a <NuxtLink to="/terapias/fisioterapia-veterinaria">fisioterapia veterinária</NuxtLink>, que reúne várias delas.
          </p>
        </div>

        <div class="t-groups">
          <div v-for="g in therapyGroups" :key="g.name" class="t-group">
            <h3>{{ g.name }}</h3>
            <ul class="chips">
              <li v-for="t in g.items" :key="t.name">
                <NuxtLink v-if="t.to" :to="t.to" class="chip is-link">
                  <Icon :name="t.icon" /> {{ t.name }} <Icon name="ph:arrow-right" class="chip-arrow" />
                </NuxtLink>
                <span v-else class="chip"><Icon :name="t.icon" /> {{ t.name }}</span>
              </li>
            </ul>
          </div>
        </div>

        <NuxtLink to="/servicos" class="link-cta">Ver todos os serviços <Icon name="ph:arrow-right" /></NuxtLink>
      </div>
    </section>

    <!-- ============ 5. FORMAÇÃO (seção própria, compacta) ============
         Esquerda: chamada. Direita: as 3 formações principais em linhas
         (nome grande + instituição + nível) e as especializações em etiquetas. -->
    <section id="formacao" class="education">
      <div class="wrap edu-grid">
        <div class="edu-head">
          <p class="kicker on-dark">Quem cuida</p>
          <h2>Formação que sustenta o método</h2>
          <p>Ciência, ética e atualização constante, entre clínica, reabilitação e comportamento.</p>
          <NuxtLink to="/sobre" class="link-cta on-dark">Conhecer a trajetória completa <Icon name="ph:arrow-right" /></NuxtLink>
        </div>

        <div class="edu-body">
          <ul class="edu-main">
            <li v-for="e in mainEducation" :key="e.title">
              <Icon :name="e.icon" class="edu-icon" />
              <div class="edu-name">
                <h3>{{ e.title }}</h3>
                <p>{{ e.place }}</p>
              </div>
              <span class="edu-level">{{ e.level }}</span>
            </li>
          </ul>

          <div class="edu-extra">
            <h3>Especializações</h3>
            <ul>
              <li v-for="e in extraEducation" :key="e.title">
                <strong>{{ e.title }}</strong>
                <span>{{ e.place }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ 6. CONFIANÇA: depoimentos ============ -->
    <section id="confianca" class="t-trust">
      <div class="wrap">
        <p class="kicker">Quem confia</p>
        <div class="t-voices">
          <blockquote class="lead">
            <p>“{{ testimonials[0].text }}”</p>
            <footer><strong>{{ testimonials[0].author }}</strong> · {{ testimonials[0].pet }}</footer>
          </blockquote>
          <div class="t-voices-side">
            <blockquote v-for="t in testimonials.slice(1)" :key="t.author">
              <p>“{{ t.text }}”</p>
              <footer><strong>{{ t.author }}</strong> · {{ t.pet }}</footer>
            </blockquote>
          </div>
        </div>

      </div>
    </section>

    <!-- ============ 7. CONTATO (dúvidas + formulário) ============ -->
    <div id="contato">
      <!-- Convite antes das perguntas frequentes (conversa de exemplo + patinhas) -->
      <SiteClosing
        title="Não sabe por onde começar?"
        text="Me conte o que mudou na rotina do seu animal. A partir daí, indico o caminho: avaliação, terapia ou ajuste no manejo."
        message="Olá, Dra. Fernanda! Vim pelo site e gostaria de entender por onde começar com o meu animal."
      />
      <FAQSection />
      <ContactSection />
    </div>
    </main>
    <TheFooter />

    <!-- ============ GUIA LATERAL (desktop) ============ -->
    <!-- Todas as etapas sempre à vista: as outras ficam translúcidas, a atual em destaque.
         A linha atrás dos pontos se preenche conforme a pessoa avança. -->
    <nav :class="['guide', { visible: guideVisible, flash: flashLabel, dark: guideDark }]" :style="{ '--p': guideProgress }" aria-label="Etapas da página">
      <span class="g-track" aria-hidden="true"><span class="g-fill" /></span>
      <ol>
        <li v-for="(s, i) in steps" :key="s.id" :style="{ '--i': i }">
          <button
            type="button"
            :class="{ active: activeStep === s.id, passed: i < activeIndex }"
            :aria-current="activeStep === s.id ? 'step' : undefined"
            @click="goTo(s.id)"
          >
            <span class="g-label">{{ s.label }}</span>
            <span class="g-dot" aria-hidden="true" />
          </button>
        </li>
      </ol>
    </nav>
  </div>
</template>

<style scoped>
/* Base compartilhada (cores, .wrap, h2, .link-cta) em assets/css/site.css */
.ht section:not(.hero) {
  padding: clamp(3.5rem, 9vw, 7.5rem) 0;
}

/* Sinais -> Para quem: menos respiro entre as duas, para não forçar tanta rolagem */
.ht section.t-signs {
  padding-bottom: clamp(2rem, 4vw, 3rem);
}

.ht section.species {
  padding-top: clamp(2rem, 4vw, 3rem);
}

.t-signs .next-step {
  margin-top: clamp(1.75rem, 3vw, 2.25rem);
}

/* ============================================================
   PRIMEIRA DOBRA
   ============================================================ */
.hero {
  display: grid;
  grid-template-columns: 5fr 7fr;
  min-height: 100svh;
}

.portrait {
  position: relative;
  margin: 0;
  background: var(--burgundy-deep);
  overflow: hidden;
  /* Revelação em cortina vertical no carregamento */
  animation: curtain 1.4s var(--ease-out) both;
}

/* Slides: todas as fotos empilhadas no mesmo quadro; só a ativa aparece */
.slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 60% center;
  opacity: 0;
  transform: scale(1.06);
  transition: opacity 1.6s var(--ease-out), transform 7s linear;
}

.slide.active {
  opacity: 1;
  transform: scale(1);
}

/* Primeira foto entra junto com a cortina */
.slide:first-child {
  animation: settle 2.2s var(--ease-out) both;
}

.portrait::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(77, 19, 10, 0) 50%, rgba(77, 19, 10, 0.88) 100%);
}

.portrait figcaption {
  position: absolute;
  left: clamp(1.5rem, 3.5vw, 3rem);
  bottom: clamp(1.5rem, 3.5vw, 2.75rem);
  z-index: 1;
  color: var(--color-bg);
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.portrait figcaption strong {
  font-size: 1.375rem;
  font-weight: 600;
}

.portrait figcaption span {
  font-size: 0.875rem;
  color: rgba(255, 250, 249, 0.82);
}

.hero-side {
  display: flex;
  flex-direction: column;
  padding: 2.25rem clamp(2rem, 6vw, 6rem) 2.75rem clamp(2rem, 5.5vw, 5.5rem);
  /* Posição estimada do menu antes da medição (coluna 7/12 + espaçamento) */
  --nav-fallback-left: calc(41.667% + clamp(2rem, 5.5vw, 5.5rem));
  --nav-fallback-right: clamp(2rem, 6vw, 6rem);
}

.manifesto {
  margin: auto 0;
  padding: 3.5rem 0;
}

.manifesto h1 {
  font-size: clamp(2.75rem, 5.6vw, 5.25rem);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.035em;
  color: var(--burgundy);
  max-width: 11ch;
  margin-bottom: 1.75rem;
  text-wrap: balance;
}

.manifesto .w {
  display: inline-block;
  animation: word-in 0.9s var(--ease-out) both;
  animation-delay: calc(0.45s + var(--i) * 0.09s);
}

.manifesto .w.accent {
  color: var(--rose);
}

.lede {
  font-size: clamp(1.0625rem, 1.3vw, 1.1875rem);
  line-height: 1.65;
  max-width: 34rem;
  margin-bottom: 2.25rem;
  animation: fade-up 1s var(--ease-out) 1.05s both;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.75rem;
  margin: 0;
  animation: fade-up 1s var(--ease-out) 1.2s both;
}

.hero-cta .link-cta {
  font-size: 1.0625rem;
}

.hero-cta span {
  font-size: 0.875rem;
  color: var(--color-text-light);
}

.creds {
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  gap: 2.75rem;
  border-top: 1px solid var(--line);
  padding-top: 1.5rem;
  font-size: 0.875rem;
  color: var(--color-text-light);
}

.creds strong {
  display: block;
  color: var(--burgundy);
  font-size: 1rem;
  font-weight: 600;
}

/* ============================================================
   PARA QUEM
   ============================================================ */
.species-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.25rem;
  margin-top: 1rem;
}

.sp {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 30rem;
  border-radius: 20px;
  overflow: hidden;
  color: var(--color-bg);
  isolation: isolate;
}

.sp img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
  transition: transform 1.2s var(--ease-out);
}

.sp::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, rgba(77, 19, 10, 0.05) 30%, rgba(77, 19, 10, 0.9) 100%);
}

.sp:hover img {
  transform: scale(1.04);
}

.sp-text {
  padding: clamp(1.5rem, 3vw, 2.5rem);
}

.sp-text h3 {
  color: var(--color-bg);
  font-size: clamp(1.625rem, 2.6vw, 2.25rem);
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.sp-text p {
  color: rgba(255, 250, 249, 0.85);
  max-width: 30rem;
  margin-bottom: 1.25rem;
}

.sp-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--rose-soft);
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
}

/* ============================================================
   FORMAÇÃO — compacta: lê-se de relance, sem perder o destaque
   ============================================================ */
.education {
  --edu-line: rgba(255, 250, 249, 0.16);
  --edu-muted: rgba(255, 250, 249, 0.74);
  background: var(--burgundy-deep);
  color: var(--color-bg);
}

.education h2,
.education h3 {
  color: var(--color-bg);
}

.edu-grid {
  display: grid;
  grid-template-columns: 4fr 7fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.edu-head h2 {
  max-width: 12ch;
}

.edu-head p {
  color: var(--edu-muted);
  font-size: 1.0625rem;
  max-width: 24rem;
  margin-bottom: 1.75rem;
}

/* Formações principais: uma por linha, nome em destaque e nível à direita */
.edu-main li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1.25rem;
  padding: 1.35rem 0;
  border-top: 1px solid var(--edu-line);
}

.edu-main li:last-child {
  border-bottom: 1px solid var(--edu-line);
}

.edu-icon {
  font-size: 1.75rem;
  color: var(--rose-soft);
}

.edu-name h3 {
  font-size: clamp(1.25rem, 1.9vw, 1.5rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin: 0 0 0.2rem;
}

.edu-name p {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--edu-muted);
}

.edu-level {
  justify-self: end;
  white-space: nowrap;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--rose-soft);
  border: 1px solid rgba(220, 159, 137, 0.45);
  border-radius: 999px;
  padding: 0.3rem 0.85rem;
}

/* Especializações: etiquetas (mesma linguagem das terapias) */
.edu-extra {
  margin-top: 1.75rem;
}

.edu-extra h3 {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--rose-soft);
  margin-bottom: 0.9rem;
}

.edu-extra ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.edu-extra li {
  display: inline-flex;
  align-items: baseline;
  gap: 0.5rem;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  background: rgba(255, 250, 249, 0.07);
  border: 1px solid var(--edu-line);
}

.edu-extra strong {
  font-weight: 500;
  font-size: 0.9375rem;
}

.edu-extra span {
  font-size: 0.8125rem;
  color: var(--rose-soft);
}

/* ============================================================
   MOVIMENTO
   ============================================================ */
@keyframes curtain {
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 0 0); }
}

@keyframes settle {
  from { transform: scale(1.12); filter: blur(6px); }
  to { transform: scale(1); filter: blur(0); }
}

@keyframes word-in {
  from { opacity: 0; transform: translateY(0.35em); filter: blur(8px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .portrait,
  .slide,
  .manifesto .w,
  .lede,
  .hero-cta {
    animation: none;
  }

  .sp img {
    transition: none;
  }

  /* Slides: só esmaecem, sem zoom */
  .slide,
  .slide.active {
    transform: none;
    transition: opacity 1.2s ease;
  }
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 1024px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .portrait {
    order: 2;
    aspect-ratio: 4 / 3;
  }

  .hero-side {
    order: 1;
    padding: 1.5rem 2rem 3rem;
  }

  .manifesto {
    padding: 4rem 0 3rem;
  }

  .edu-grid {
    grid-template-columns: 1fr;
  }

}

@media (max-width: 680px) {
  .hero-side {
    padding: 1.25rem 1.5rem 2.5rem;
  }

  .manifesto {
    padding: 2.75rem 0 2.5rem;
  }

  /* Foto mais baixa no celular, para não empurrar o conteúdo */
  .portrait {
    aspect-ratio: 4 / 3;
  }

  .creds {
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }

  .creds li strong {
    display: inline;
    margin-right: 0.4rem;
  }

  .species-grid {
    grid-template-columns: 1fr;
  }

  .sp {
    min-height: 20rem;
  }

  /* Formação: mais enxuta; o nível desce para baixo do nome, como texto simples */
  .edu-head p {
    margin-bottom: 1.25rem;
  }

  .edu-main li {
    grid-template-columns: auto 1fr;
    align-items: start;
    gap: 0.25rem 1rem;
    padding: 1.1rem 0;
  }

  .edu-icon {
    font-size: 1.5rem;
    margin-top: 0.15rem;
  }

  .edu-level {
    grid-column: 2;
    justify-self: start;
    border: 0;
    padding: 0;
    font-size: 0.8125rem;
  }

  /* Especializações em lista corrida, separadas por linhas finas */
  .edu-extra ul {
    flex-direction: column;
    gap: 0;
  }

  .edu-extra li {
    flex-direction: column;
    gap: 0.05rem;
    padding: 0.7rem 0;
    border: 0;
    border-bottom: 1px solid var(--edu-line);
    border-radius: 0;
    background: none;
  }

  .manifesto {
    padding: 2rem 0 2.25rem;
  }
}

/* ============================================================
   CONDUÇÃO DA LEITURA E ETAPAS
   ============================================================ */
/* Rótulo acima do título: diz em que etapa a pessoa está */
.kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--rose);
  margin-bottom: 1rem;
}

.kicker::before {
  content: '';
  width: 1.75rem;
  height: 1px;
  background: currentColor;
}

.kicker.on-dark {
  color: var(--rose-soft);
}

/* Texto corrido mais legível: maior e mais escuro que antes */
.t-signs p,
.t-therapies-head p,
.t-trust p {
  color: var(--color-text);
  font-size: 1.0625rem;
  line-height: 1.7;
}

/* Link "Próximo": conduz para a etapa seguinte */
.next-step {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-text-light);
  cursor: pointer;
  transition: color 0.3s ease, gap 0.3s var(--ease-out);
}

.next-step .iconify:first-child {
  color: var(--rose);
}

.next-step:hover {
  color: var(--burgundy);
  gap: 0.8rem;
}

.next-step.on-dark {
  color: rgba(255, 250, 249, 0.75);
}

.next-step.on-dark .iconify:first-child {
  color: var(--rose-soft);
}

.next-step.on-dark:hover {
  color: var(--color-bg);
}

/* ---------- 1. Sinais (checklist) ---------- */
.t-signs-grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: clamp(2.5rem, 7vw, 6.5rem);
  align-items: center;
}

.t-signs-intro > p {
  max-width: 30rem;
}

.verdict {
  margin-top: 2rem;
  padding: 1.25rem 1.5rem;
  border-left: 3px solid var(--line);
  transition: border-color 0.4s ease, background-color 0.4s ease;
}

.verdict p {
  margin: 0;
  font-weight: 500;
  color: var(--color-text-light);
}

.verdict.on {
  border-color: var(--rose);
  background: var(--color-bg-warm);
}

.verdict.on p {
  color: var(--burgundy);
}

.verdict .link-cta {
  margin-top: 0.9rem;
}

.checklist {
  display: grid;
  gap: 0.5rem;
}

/* Frase-convite (componente WritingHint): só o espaço até a lista */
.check-hint {
  margin-bottom: 0.75rem;
}

/* Check fantasma no 1º item: aparece, some e repete, até a pessoa marcar algo */
.check.nudge .box {
  animation: box-nudge 3.2s ease-in-out infinite;
}

.check.nudge .box .iconify {
  animation: check-ghost 3.2s ease-in-out infinite;
}

@keyframes box-nudge {
  0%, 55%, 100% { border-color: rgba(114, 30, 18, 0.35); transform: scale(1); }
  70% { border-color: var(--rose); transform: scale(1.08); }
  85% { transform: scale(1); }
}

@keyframes check-ghost {
  0%, 60%, 100% { color: transparent; clip-path: inset(0 100% 0 0); }
  75%, 88% { color: var(--rose); clip-path: inset(0 0 0 0); }
}

.check {
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
  width: 100%;
  padding: 0.9rem 1.2rem;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: transparent;
  font: inherit;
  text-align: left;
  color: inherit;
  cursor: pointer;
  transition: border-color 0.3s ease, background-color 0.3s ease, transform 0.3s var(--ease-out);
}

.check:hover {
  border-color: rgba(114, 30, 18, 0.35);
}

.check:active {
  transform: scale(0.99);
}

.check .box {
  flex: none;
  display: grid;
  place-items: center;
  width: 1.4rem;
  height: 1.4rem;
  margin-top: 0.15rem;
  border: 1.5px solid rgba(114, 30, 18, 0.35);
  border-radius: 7px;
  color: transparent;
  font-size: 0.95rem;
  transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

.check-text {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.check-text strong {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--burgundy);
  letter-spacing: -0.01em;
}

.check-text span {
  color: var(--color-text-light);
  font-size: 0.9375rem;
}

.check.on {
  border-color: var(--burgundy);
  background: var(--color-bg-warm);
}

.check.on .box {
  background: var(--burgundy);
  border-color: var(--burgundy);
  color: var(--color-bg);
}

/* ---------- 3. Como funciona ---------- */
.t-method {
  background: var(--burgundy);
  color: var(--color-bg);
}

.t-method h2 {
  color: var(--color-bg);
  margin-bottom: clamp(2.5rem, 5vw, 3.75rem);
}

.t-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
}

.t-steps li {
  border-top: 1px solid rgba(255, 250, 249, 0.25);
  padding-top: 1.5rem;
}

/* Número grande: dá para entender a sequência só passando o olho */
.t-steps .num {
  display: block;
  font-size: clamp(2.75rem, 5vw, 4rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--rose-soft);
  margin-bottom: 1.1rem;
}

.t-steps strong {
  display: block;
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.45rem;
}

.t-steps p {
  color: rgba(255, 250, 249, 0.82);
  font-size: 1rem;
  line-height: 1.6;
  margin: 0;
}

.t-places {
  display: flex;
  align-items: center;
  gap: 1.5rem 2rem;
  flex-wrap: wrap;
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
  padding: 1.25rem 1.5rem;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.14);
}

.t-places-label {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--rose-soft);
}

.t-places ul {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2.25rem;
}

.t-places li {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.9375rem;
  color: rgba(255, 250, 249, 0.82);
}

.t-places li .iconify {
  font-size: 1.25rem;
  color: var(--rose-soft);
}

.t-places strong {
  color: var(--color-bg);
  font-weight: 600;
  margin-right: 0.25rem;
}

/* ---------- Frase de respiro ---------- */
.ht section.t-statement {
  padding: clamp(4rem, 10vw, 8rem) 0;
}

.t-statement p {
  margin: 0;
  max-width: 22ch;
  font-size: clamp(2rem, 4.4vw, 3.5rem);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.035em;
  color: var(--burgundy);
  text-wrap: balance;
}

.t-statement em {
  font-style: normal;
  color: var(--rose);
}

/* ---------- 4. Terapias ---------- */
.t-therapies {
  background: var(--color-bg-warm);
}

.t-therapies-head {
  display: grid;
  grid-template-columns: 6fr 5fr;
  gap: clamp(1rem, 6vw, 5rem);
  align-items: end;
  margin-bottom: clamp(2.5rem, 5vw, 3.5rem);
}

.t-therapies-head h2 {
  margin: 0;
}

.t-therapies-head p {
  margin: 0;
}

.t-therapies-head a {
  color: var(--burgundy);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 4px;
}

.t-groups {
  display: grid;
  gap: 1.75rem;
  margin-bottom: clamp(2.5rem, 5vw, 3.25rem);
}

.t-group {
  display: grid;
  grid-template-columns: 14rem 1fr;
  gap: 1.5rem;
  align-items: center;
  padding-top: 1.75rem;
  border-top: 1px solid var(--line);
}

.t-group h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text-light);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.7rem 1.15rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--color-bg);
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-text);
}

.chip .iconify {
  color: var(--rose);
}

.chip.is-link {
  color: var(--burgundy);
  font-weight: 600;
  border-color: rgba(114, 30, 18, 0.3);
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

.chip-arrow {
  font-size: 0.9rem;
  transition: transform 0.3s var(--ease-out);
}

.chip.is-link:hover {
  background: var(--burgundy);
  border-color: var(--burgundy);
  color: var(--color-bg);
}

.chip.is-link:hover .iconify {
  color: var(--rose-soft);
}

.chip.is-link:hover .chip-arrow {
  transform: translateX(3px);
}

/* ---------- 6. Confiança ---------- */
.t-voices {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: start;
  margin-bottom: clamp(3rem, 6vw, 4.5rem);
}

.t-voices blockquote {
  margin: 0;
}

.t-voices .lead p {
  font-size: clamp(1.5rem, 2.6vw, 2.125rem);
  line-height: 1.3;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--burgundy);
  margin-bottom: 1.25rem;
}

.t-voices-side {
  display: grid;
  gap: 1.75rem;
}

.t-voices-side blockquote {
  border-top: 1px solid var(--line);
  padding-top: 1.5rem;
}

.t-voices-side p {
  margin-bottom: 0.75rem;
}

.t-voices footer {
  font-size: 0.875rem;
  color: var(--color-text-light);
}

.t-voices footer strong {
  color: var(--burgundy);
  font-weight: 600;
}


/* ---------- Guia lateral (só em telas largas) ---------- */
.guide {
  display: none;
}

@media (min-width: 1200px) {
  .guide {
    --row: 2.5rem; /* altura de cada etapa (a linha de progresso usa essa medida) */
    display: block;
    position: fixed;
    right: 1.5rem;
    top: 50%;
    z-index: 40;
    transform: translateY(-50%);
    pointer-events: none;
  }

  .guide.visible {
    pointer-events: auto;
  }

  .guide ol {
    display: grid;
    justify-items: end;
  }

  /* Entrada: as etapas chegam uma a uma, da direita */
  .guide li {
    opacity: 0;
    transform: translateX(14px);
    transition: opacity 0.35s ease, transform 0.5s var(--ease-out);
  }

  .guide.visible li {
    opacity: 1;
    transform: none;
    transition-delay: calc(var(--i) * 55ms);
  }

  /* Linha que liga os pontos e se preenche até a etapa atual */
  .g-track {
    position: absolute;
    top: calc(var(--row) / 2);
    bottom: calc(var(--row) / 2);
    right: 2.5px;
    width: 1px;
    background: rgba(114, 30, 18, 0.15);
    opacity: 0;
    transition: opacity 0.5s ease 0.3s;
  }

  .guide.visible .g-track {
    opacity: 1;
  }

  .g-fill {
    position: absolute;
    inset: 0 0 auto;
    height: calc(var(--p) * 100%);
    background: var(--burgundy);
    transition: height 0.7s var(--ease-out);
  }

  .guide button {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.75rem;
    height: var(--row);
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    cursor: pointer;
    opacity: 0.42;
    transition: opacity 0.4s ease;
  }

  .guide button:hover,
  .guide button:focus-visible {
    opacity: 0.85;
  }

  .guide button.active {
    opacity: 1;
  }

  /* Ponto: sólido (cobre a linha); vira um traço na etapa atual */
  .g-dot {
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: #e9d6d2;
    transition: height 0.5s var(--ease-out), background-color 0.4s ease, transform 0.4s var(--ease-out);
  }

  .guide button.passed .g-dot {
    background: var(--burgundy);
  }

  .guide button.active .g-dot {
    height: 22px;
    background: var(--burgundy);
  }

  .guide button:hover:not(.active) .g-dot {
    transform: scale(1.5);
  }

  /* Nome da etapa: sempre visível; a atual vira pílula vinho e avança um pouco */
  .g-label {
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
    background: rgba(253, 251, 247, 0.94);
    box-shadow: 0 2px 10px rgba(77, 19, 10, 0.08);
    font-size: 0.8125rem;
    font-weight: 500;
    color: var(--burgundy);
    white-space: nowrap;
    transition: background-color 0.4s ease, color 0.4s ease, transform 0.5s var(--ease-out), box-shadow 0.4s ease;
  }

  .guide button.active .g-label {
    background: var(--burgundy);
    color: var(--color-bg);
    box-shadow: 0 6px 18px rgba(77, 19, 10, 0.22);
    transform: translateX(-4px);
  }
}

/* Sobre fundo vinho: tons claros (a pílula e os pontos vinho sumiriam) */
@media (min-width: 1200px) {
  .g-track,
  .g-fill {
    transition: background-color 0.4s ease, height 0.7s var(--ease-out), opacity 0.5s ease 0.3s;
  }

  .guide.dark .g-track {
    background: rgba(255, 250, 249, 0.22);
  }

  .guide.dark .g-fill,
  .guide.dark button.passed .g-dot,
  .guide.dark button.active .g-dot {
    background: var(--color-bg);
  }

  .guide.dark .g-dot {
    background: rgba(255, 250, 249, 0.4);
  }

  .guide.dark button.active .g-label {
    background: var(--color-bg);
    color: var(--burgundy);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  }
}

/* Telas de 1200 a 1499px: os nomes invadiriam o conteúdo. Ficam os pontos e a
   linha; o nome aparece ao passar o mouse e, por um instante, quando a etapa muda */
@media (min-width: 1200px) and (max-width: 1499px) {
  .g-label {
    opacity: 0;
    transform: translateX(8px);
    transition: opacity 0.35s ease, background-color 0.4s ease, color 0.4s ease,
      transform 0.5s var(--ease-out), box-shadow 0.4s ease;
  }

  .guide:hover .g-label,
  .guide button:focus-visible .g-label,
  .guide.flash button.active .g-label {
    opacity: 1;
    transform: none;
  }

  .guide.flash button.active .g-label,
  .guide:hover button.active .g-label {
    transform: translateX(-4px);
  }
}

/* ---------- Responsivo dos blocos novos ---------- */
@media (max-width: 1024px) {
  .t-signs-grid,
  .t-therapies-head,
  .t-voices {
    grid-template-columns: 1fr;
  }

  /* No celular, a resposta vem depois da lista: aparece logo abaixo de onde a pessoa tocou */
  .t-signs-grid {
    gap: 0;
  }

  .t-signs-intro {
    display: contents;
  }

  .t-signs-intro .verdict {
    order: 2;
  }

  .checklist-col {
    order: 1;
    margin-top: 1.5rem;
  }

  .t-steps {
    grid-template-columns: repeat(2, 1fr);
  }

  .t-group {
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }
}

@media (max-width: 680px) {
  .t-steps {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .t-steps li {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 1.1rem;
  }

  .t-steps .num {
    grid-row: span 2;
    font-size: 2.25rem;
    margin: 0;
  }

  .t-places {
    align-items: flex-start;
    flex-direction: column;
  }

  .t-places ul {
    flex-direction: column;
  }

  .check {
    padding: 0.85rem 1rem;
  }

  .check-text strong {
    font-size: 1.125rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .check {
    transition: none;
  }

  /* Sem movimento: o check fantasma não aparece */
  .check.nudge .box,
  .check.nudge .box .iconify {
    animation: none;
  }

  /* Guia: as animações são pequenas e ficam; só a entrada perde o deslize */
  .guide li {
    transform: none;
  }
}
</style>
