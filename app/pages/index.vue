<script setup>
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

const signs = [
  { title: 'Hesita antes de pular', text: 'no sofá, na cama ou no carro.' },
  { title: 'Lambe sempre o mesmo ponto', text: 'patas, flanco ou articulações.' },
  { title: 'Demora para levantar', text: 'principalmente pela manhã ou após o descanso.' },
  { title: 'Mudou de humor', text: 'ficou apático, irritado ou não aceita mais o toque.' }
]

const method = [
  { name: 'História', text: 'Rotina, ambiente e desde quando o comportamento mudou.' },
  { name: 'Exame físico', text: 'Palpação completa, exames ortopédico e neurológico, marcha e postura.' },
  { name: 'Comportamento', text: 'Sinais, gatilhos e a relação com a família.' },
  { name: 'Plano integrado', text: 'Terapias e manejo sob medida, com o tutor como parte do tratamento.' }
]

// Formação principal (destaque) e cursos complementares
const mainEducation = [
  { icon: 'ph:graduation-cap', level: 'Graduação', title: 'Medicina Veterinária', place: 'Universidade São Judas Tadeu' },
  { icon: 'ph:needle', level: 'Pós-graduação · em andamento', title: 'Acupuntura Veterinária', place: 'Controle da dor e equilíbrio' },
  { icon: 'ph:person-simple-walk', level: 'Formação · em andamento', title: 'Fisiatria Veterinária', place: 'Fisio Care Pet Academy' }
]

const extraEducation = [
  { title: 'Comportamento canino e adestramento positivo', place: 'Tudo de Cão' },
  { title: 'Psicofarmacologia veterinária', place: 'INSPA Animal' },
  { title: 'Aromaterapia animal', place: 'ABRATH' },
  { title: 'Dor × comportamento', place: 'Capacitação' }
]

// Placeholders mantidos por decisão do usuário (substituir por depoimentos reais)
const testimonials = [
  { text: 'A Dra. Fernanda mudou a forma como entendemos nosso cão. Ele estava apático e descobrimos que era dor, não apenas velhice.', author: 'Mariana Silva', pet: 'tutora do Thor, golden retriever' },
  { text: 'O acompanhamento com nossos cavalos de lida e na criação fez toda a diferença. O humor e a disposição dos animais mudaram visivelmente após a acupuntura.', author: 'Ricardo Mendes', pet: 'criador e proprietário de cavalos' },
  { text: 'A consultoria online de comportamento nos ajudou a criar um ambiente muito mais saudável para nossos gatos.', author: 'Carla Ferreira', pet: 'tutora de gatos' }
]

const places = [
  { icon: 'ph:house-line', title: 'Em casa', text: 'Atendimento volante em São Paulo (foco na Zona Leste) e no Vale do Paraíba / Alto Tietê.' },
  { icon: 'ph:first-aid-kit', title: 'Em clínica', text: 'Fisio Care Pet — Rua Alonso Calhamares, 363, Penha, SP. Estrutura completa de reabilitação.' },
  { icon: 'ph:video-camera', title: 'Online', text: 'Consultoria de comportamento para tutores de qualquer lugar.' }
]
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

    <!-- ============ A DOR FALA BAIXO ============ -->
    <section class="signs">
      <div class="wrap signs-grid">
        <div>
          <h2>A dor raramente grita. Ela muda o comportamento.</h2>
          <p>
            Muitos sinais que parecem “coisa da idade” ou “manha” são desconforto físico.
            E o contrário também acontece: estresse e ambiente agravam quadros clínicos.
          </p>
        </div>
        <ul class="sign-list">
          <li v-for="s in signs" :key="s.title">
            <strong>{{ s.title }}</strong>
            <span>{{ s.text }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ MÉTODO (faixa burgundy) ============ -->
    <section class="method">
      <div class="wrap">
        <h2>Como é a avaliação</h2>
        <ol class="method-line">
          <li v-for="m in method" :key="m.name">
            <strong>{{ m.name }}</strong>
            <p>{{ m.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============ QUEM ELA ATENDE ============ -->
    <section class="species">
      <div class="wrap">
        <h2>Para quem</h2>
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
      </div>
    </section>

    <!-- ============ CONVITE NO MEIO DA PÁGINA (conversa de exemplo + patinhas) ============
         Entre "Para quem" e as terapias: alterna com as faixas claras ao redor -->
    <SiteClosing
      title="Não sabe por onde começar?"
      text="Me conte o que mudou na rotina do seu animal. A partir daí, indico o caminho: avaliação, terapia ou ajuste no manejo."
      message="Olá, Dra. Fernanda! Vim pelo site e gostaria de entender por onde começar com o meu animal."
    />

    <!-- ============ TERAPIAS (componente compartilhado) ============ -->
    <TherapiesSection />

    <!-- ============ FORMAÇÃO ============ -->
    <section class="education">
      <div class="wrap">
        <div class="edu-head">
          <h2>Formação que sustenta o método</h2>
          <p>
            Ciência, ética e atualização constante. Cada protocolo nasce da soma
            entre clínica, reabilitação e comportamento.
          </p>
        </div>

        <ul class="edu-main">
          <li v-for="e in mainEducation" :key="e.title">
            <Icon :name="e.icon" class="edu-icon" />
            <h3>{{ e.title }}</h3>
            <p>{{ e.place }}</p>
            <span class="edu-level">{{ e.level }}</span>
          </li>
        </ul>

        <div class="edu-extra">
          <h3>Especializações complementares</h3>
          <ul>
            <li v-for="e in extraEducation" :key="e.title">
              <strong>{{ e.title }}</strong>
              <span>{{ e.place }}</span>
            </li>
          </ul>
        </div>

        <NuxtLink to="/sobre" class="link-cta on-dark edu-cta">Conhecer a trajetória completa <Icon name="ph:arrow-right" /></NuxtLink>
      </div>
    </section>

    <!-- ============ DEPOIMENTOS ============ -->
    <section class="voices">
      <div class="wrap">
        <h2>Tutores e criadores</h2>
        <div class="voices-grid">
          <blockquote v-for="(t, i) in testimonials" :key="t.author" :class="{ lead: i === 0 }">
            <p>“{{ t.text }}”</p>
            <footer><strong>{{ t.author }}</strong> · {{ t.pet }}</footer>
          </blockquote>
        </div>
      </div>
    </section>

    <!-- ============ ONDE ATENDE ============ -->
    <section class="places">
      <div class="wrap">
        <h2>Onde ela atende</h2>
        <ul class="places-grid">
          <li v-for="p in places" :key="p.title">
            <Icon :name="p.icon" class="pl-icon" />
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <FAQSection />
    <ContactSection />
    </main>
    <TheFooter />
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
</style>
