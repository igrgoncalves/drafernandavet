<script setup>
// TESTE da nova home (comparar com a atual em /). Não indexada pelo Google.
// Proposta: menos seções, ordem que responde às perguntas do visitante
// (é o caso do meu animal? → atende meu bicho? → como funciona? → com o quê? →
// posso confiar? → como falo com ela?), checklist de sinais e guia lateral.
// Home principal — estrutura "Retrato e manifesto".
// Usa layout próprio: o menu compartilhado (SiteNav) fica na coluna da direita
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
  title: 'Teste da nova home',
  description: 'Versão de teste da home. Não indexar.'
})
useHead({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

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

// ---------- Confiança: depoimentos + formação resumida ----------
// Placeholders mantidos por decisão do usuário (substituir por depoimentos reais)
const testimonials = [
  { text: 'A Dra. Fernanda mudou a forma como entendemos nosso cão. Ele estava apático e descobrimos que era dor, não apenas velhice.', author: 'Mariana Silva', pet: 'tutora do Thor, golden retriever' },
  { text: 'O acompanhamento com nossos cavalos de lida e na criação fez toda a diferença. O humor e a disposição dos animais mudaram visivelmente após a acupuntura.', author: 'Ricardo Mendes', pet: 'criador e proprietário de cavalos' },
  { text: 'A consultoria online de comportamento nos ajudou a criar um ambiente muito mais saudável para nossos gatos.', author: 'Carla Ferreira', pet: 'tutora de gatos' }
]
const credentials = [
  { big: 'Medicina Veterinária', small: 'Graduação · São Judas' },
  { big: 'Acupuntura', small: 'Pós-graduação · em andamento' },
  { big: 'Fisiatria', small: 'Fisio Care Pet Academy · em andamento' },
  { big: '+4', small: 'especializações em comportamento, dor e bem-estar' }
]

// ---------- Guia de leitura ----------
// Etapas da página: alimentam o guia lateral e os links "Próximo"
const steps = [
  { id: 'sinais', label: 'Sinais' },
  { id: 'para-quem', label: 'Para quem' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'terapias', label: 'Terapias' },
  { id: 'confianca', label: 'Quem confia' },
  { id: 'contato', label: 'Contato' }
]
const activeStep = ref('')
const guideVisible = ref(false)
const flashLabel = ref(false) // mostra o nome da etapa por um instante quando ela muda
let flashTimer = null
watch(activeStep, (v) => {
  if (!v) return
  flashLabel.value = true
  clearTimeout(flashTimer)
  flashTimer = setTimeout(() => { flashLabel.value = false }, 1600)
})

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
})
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
          <span>Médica veterinária · CRMV ativo</span>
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

        <ul class="checklist" aria-label="Sinais que você tem notado">
          <li v-for="(s, i) in signs" :key="s.title">
            <button
              type="button"
              :class="['check', { on: checked.includes(i) }]"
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

    <!-- Convite no meio da página (conversa de exemplo + patinhas) -->
    <SiteClosing
      title="Não sabe por onde começar?"
      text="Me conte o que mudou na rotina do seu animal. A partir daí, indico o caminho: avaliação, terapia ou ajuste no manejo."
      message="Olá, Dra. Fernanda! Vim pelo site e gostaria de entender por onde começar com o meu animal."
    />

    <!-- ============ 5. CONFIANÇA: depoimentos + formação resumida ============ -->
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

        <ul class="t-creds" aria-label="Formação">
          <li v-for="c in credentials" :key="c.big">
            <strong>{{ c.big }}</strong>
            <span>{{ c.small }}</span>
          </li>
        </ul>
        <NuxtLink to="/sobre" class="link-cta">Conhecer a trajetória completa <Icon name="ph:arrow-right" /></NuxtLink>
      </div>
    </section>

    <!-- ============ 6. CONTATO (dúvidas + formulário) ============ -->
    <div id="contato">
      <FAQSection />
      <ContactSection />
    </div>
    </main>
    <TheFooter />

    <!-- ============ GUIA LATERAL (desktop) ============ -->
    <nav :class="['guide', { visible: guideVisible, flash: flashLabel }]" aria-label="Etapas da página">
      <ol>
        <li v-for="s in steps" :key="s.id">
          <button
            type="button"
            :class="{ active: activeStep === s.id }"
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
   A DOR FALA BAIXO
   ============================================================ */
.signs-grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: clamp(2.5rem, 7vw, 6.5rem);
  align-items: start;
}

.signs-grid > div p {
  font-size: 1.0625rem;
  max-width: 30rem;
}

.sign-list li {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 1.4rem 0;
  border-top: 1px solid var(--line);
}

.sign-list li:last-child {
  border-bottom: 1px solid var(--line);
}

.sign-list strong {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--burgundy);
  letter-spacing: -0.01em;
}

.sign-list span {
  color: var(--color-text-light);
  font-size: 0.9375rem;
}

/* ============================================================
   MÉTODO — faixa burgundy
   ============================================================ */
.method {
  background: var(--burgundy);
  color: var(--color-bg);
}

.method h2 {
  color: var(--color-bg);
  margin-bottom: 3rem;
}

.method-line {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  counter-reset: step;
  border-top: 1px solid rgba(255, 250, 249, 0.25);
}

.method-line li {
  position: relative;
  padding-top: 1.75rem;
}

/* Marcador sobre a linha: a sequência é o próprio método */
.method-line li::before {
  content: '';
  position: absolute;
  top: -5px;
  left: 0;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--rose-soft);
}

.method-line strong {
  display: block;
  font-size: 1.1875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.method-line p {
  color: rgba(255, 250, 249, 0.78);
  font-size: 0.9375rem;
  line-height: 1.6;
  margin: 0;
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
   FORMAÇÃO
   ============================================================ */
/* Faixa vinho-escuro: destaca a formação como prova de credibilidade */
.education {
  --edu-line: rgba(255, 250, 249, 0.18);
  --edu-muted: rgba(255, 250, 249, 0.74);
  background: var(--burgundy-deep);
  color: var(--color-bg);
}

.education h2,
.education h3 {
  color: var(--color-bg);
}

.edu-head {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: end;
  margin-bottom: clamp(3rem, 6vw, 4.5rem);
}

.edu-head h2 {
  font-size: clamp(2.25rem, 4.6vw, 3.75rem);
  max-width: 14ch;
  margin: 0;
}

.edu-head p {
  color: var(--edu-muted);
  font-size: 1.0625rem;
  margin: 0;
}

/* Três formações principais, lado a lado, separadas por linhas verticais */
.edu-main {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--edu-line);
}

.edu-main li {
  display: flex;
  flex-direction: column;
  padding: 2.25rem clamp(1.5rem, 3vw, 2.75rem) 2.5rem;
}

.edu-main li:first-child {
  padding-left: 0;
}

.edu-main li + li {
  border-left: 1px solid var(--edu-line);
}

.edu-icon {
  font-size: 2.25rem;
  color: var(--rose-soft);
  margin-bottom: 1.5rem;
}

.edu-main h3 {
  font-size: clamp(1.5rem, 2.3vw, 1.875rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin-bottom: 0.5rem;
}

.edu-main p {
  color: var(--edu-muted);
  font-size: 0.9375rem;
  margin-bottom: 1.25rem;
}

.edu-level {
  margin-top: auto;
  align-self: flex-start;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--rose-soft);
  border: 1px solid rgba(220, 159, 137, 0.45);
  border-radius: 999px;
  padding: 0.3rem 0.85rem;
}

/* Cursos complementares em linha, mais discretos */
.edu-extra {
  border-top: 1px solid var(--edu-line);
  padding-top: 2.25rem;
}

.edu-extra h3 {
  font-size: 1rem;
  font-weight: 500;
  color: var(--edu-muted);
  margin-bottom: 1.5rem;
}

.edu-extra ul {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem clamp(1.5rem, 3vw, 2.5rem);
}

.edu-extra li {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.edu-extra strong {
  font-weight: 500;
  font-size: 1rem;
  line-height: 1.4;
}

.edu-extra span {
  font-size: 0.875rem;
  color: var(--rose-soft);
}

.education .edu-cta {
  margin-top: 3rem;
}

/* ============================================================
   DEPOIMENTOS
   ============================================================ */
.voices {
  background: var(--color-bg-warm);
}

.voices-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: clamp(2rem, 4vw, 3.5rem);
  margin-top: 1.5rem;
  align-items: start;
}

.voices blockquote {
  margin: 0;
  border-top: 1px solid var(--line);
  padding-top: 1.5rem;
}

.voices blockquote p {
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--color-text);
}

.voices blockquote.lead p {
  font-size: clamp(1.25rem, 1.9vw, 1.5rem);
  line-height: 1.45;
  color: var(--burgundy);
  font-weight: 500;
  letter-spacing: -0.01em;
}

.voices footer {
  font-size: 0.875rem;
  color: var(--color-text-light);
}

.voices footer strong {
  color: var(--burgundy);
  font-weight: 600;
}

/* ============================================================
   ONDE ATENDE
   ============================================================ */
.places-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(2rem, 4vw, 3.5rem);
  margin-top: 1.5rem;
}

.places-grid li {
  border-top: 2px solid var(--burgundy);
  padding-top: 1.5rem;
}

.pl-icon {
  font-size: 1.75rem;
  color: var(--rose);
  margin-bottom: 0.75rem;
}

.places-grid h3 {
  font-size: 1.375rem;
  margin-bottom: 0.5rem;
}

.places-grid p {
  margin: 0;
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

  .signs-grid,
  .edu-head {
    grid-template-columns: 1fr;
  }

  .edu-extra ul {
    grid-template-columns: repeat(2, 1fr);
  }

  .method-line {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 2.5rem;
  }

  .voices-grid {
    grid-template-columns: 1fr 1fr;
  }

  .voices blockquote.lead {
    grid-column: 1 / -1;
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

  .method-line {
    grid-template-columns: 1fr;
    border-top: none;
    border-left: 1px solid rgba(255, 250, 249, 0.25);
    gap: 2rem;
  }

  .method-line li {
    padding: 0 0 0 1.5rem;
  }

  .method-line li::before {
    top: 0.45rem;
    left: -5px;
  }

  .species-grid,
  .voices-grid,
  .places-grid {
    grid-template-columns: 1fr;
  }

  .sp {
    min-height: 20rem;
  }

  /* Formação: as três principais empilham, separadas por linhas horizontais */
  .edu-main {
    grid-template-columns: 1fr;
  }

  .edu-main li,
  .edu-main li:first-child {
    padding: 1.5rem 0;
  }

  /* Formação mais compacta: ícone menor e mais perto do título */
  .edu-icon {
    font-size: 1.75rem;
    margin-bottom: 0.75rem;
  }

  .edu-main p {
    margin-bottom: 0.85rem;
  }

  .edu-head {
    margin-bottom: 2rem;
  }

  .edu-main li + li {
    border-left: none;
    border-top: 1px solid var(--edu-line);
  }

  .edu-extra ul {
    grid-template-columns: 1fr;
    gap: 1.1rem;
  }

  .education .edu-cta {
    margin-top: 2.25rem;
  }

  .manifesto {
    padding: 2rem 0 2.25rem;
  }
}

/* ============================================================
   TESTE — estilos novos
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
  align-items: start;
}

.t-signs-intro {
  position: sticky;
  top: 7rem;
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
  gap: 0.75rem;
}

.check {
  display: flex;
  align-items: flex-start;
  gap: 1.1rem;
  width: 100%;
  padding: 1.35rem 1.5rem;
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
  width: 1.6rem;
  height: 1.6rem;
  margin-top: 0.1rem;
  border: 1.5px solid rgba(114, 30, 18, 0.35);
  border-radius: 7px;
  color: transparent;
  font-size: 0.95rem;
  transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

.check-text {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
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

/* ---------- 5. Confiança ---------- */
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

.t-creds {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  padding: 2rem 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  margin-bottom: 2.25rem;
}

.t-creds li {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.t-creds strong {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--burgundy);
  letter-spacing: -0.01em;
}

.t-creds span {
  font-size: 0.875rem;
  color: var(--color-text-light);
}

/* ---------- Guia lateral (só em telas largas) ---------- */
.guide {
  display: none;
}

@media (min-width: 1200px) {
  .guide {
    display: block;
    position: fixed;
    right: 1.5rem;
    top: 50%;
    z-index: 40;
    transform: translate(12px, -50%);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.4s ease, transform 0.6s var(--ease-out);
  }

  .guide.visible {
    opacity: 1;
    transform: translate(0, -50%);
    pointer-events: auto;
  }

  /* Botões alinhados à direita: os pontos ficam numa coluna só */
  .guide ol {
    display: grid;
    justify-items: end;
    gap: 0.35rem;
  }

  .guide button {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.75rem;
    padding: 0.35rem 0;
    border: 0;
    background: none;
    font: inherit;
    cursor: pointer;
  }

  .g-dot {
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: rgba(114, 30, 18, 0.25);
    transition: height 0.4s var(--ease-out), background-color 0.3s ease;
  }

  .guide button.active .g-dot {
    height: 22px;
    background: var(--burgundy);
  }

  /* Nome da etapa: aparece ao passar o mouse e, por um instante, quando a etapa muda */
  .g-label {
    padding: 0.3rem 0.7rem;
    border-radius: 999px;
    background: rgba(253, 251, 247, 0.92);
    box-shadow: 0 2px 10px rgba(77, 19, 10, 0.08);
    font-size: 0.8125rem;
    font-weight: 500;
    color: var(--burgundy);
    white-space: nowrap;
    opacity: 0;
    transform: translateX(6px);
    transition: opacity 0.3s ease, transform 0.4s var(--ease-out);
  }

  .guide:hover .g-label,
  .guide button:focus-visible .g-label,
  .guide.flash button.active .g-label {
    opacity: 1;
    transform: none;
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

  .checklist {
    order: 1;
    margin-top: 1.5rem;
  }

  .t-steps,
  .t-creds {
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

  .t-creds {
    grid-template-columns: 1fr 1fr;
  }

  .t-places {
    align-items: flex-start;
    flex-direction: column;
  }

  .t-places ul {
    flex-direction: column;
  }

  .check {
    padding: 1.1rem 1.15rem;
  }

  .check-text strong {
    font-size: 1.125rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .check,
  .guide,
  .g-dot,
  .g-label {
    transition: none;
  }
}
</style>
