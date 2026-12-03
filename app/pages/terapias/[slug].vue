<script setup>
// Página de cada terapia — página de SEO com conteúdo próprio.
// Dados em app/utils/therapies.ts. Ligada às demais páginas por links internos.
const route = useRoute()

definePageMeta({ layout: 'site' })

const therapy = computed(() => getTherapy(String(route.params.slug)))

// Terapia inexistente: exibe a página 404 (app/error.vue) com status HTTP correto
if (!therapy.value) {
  throw createError({ statusCode: 404, statusMessage: 'Terapia não encontrada', fatal: true })
}

const t = therapy
const whatsapp = computed(() => 'https://wa.me/5511966176405?text=' + encodeURIComponent(t.value.closing.message))

// Título, descrição e prévia ao compartilhar (endereço oficial vem do app.vue)
usePageSeo({
  title: () => t.value.seoTitle,
  description: () => t.value.seoDescription,
  image: () => t.value.photos.intro.src
})

// Fotos do Unsplash no tamanho certo para cada tela
const photo = (src, w) => `${src}?q=75&w=${w}&auto=format&fit=crop`
const srcset = src => [600, 900, 1200].map(w => `${photo(src, w)} ${w}w`).join(', ')

// Dados estruturados: serviço, trilha de navegação e perguntas frequentes
const absoluteUrl = useAbsoluteUrl()
const business = useVetBusiness()
useJsonLd(() => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t.value.name,
    serviceType: t.value.name,
    description: t.value.seoDescription,
    url: absoluteUrl(`/terapias/${t.value.slug}`),
    areaServed: business.areaServed,
    provider: business
  },
  breadcrumbLd([
    { name: 'Início', path: '/' },
    { name: 'Terapias', path: '/servicos' },
    { name: t.value.name, path: `/terapias/${t.value.slug}` }
  ], absoluteUrl),
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.value.faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer }
    }))
  }
])
</script>

<template>
  <main class="terapia">
    <!-- ============ ABERTURA ============ -->
    <section :class="['intro', `intro--${t.look.intro}`]">
      <div class="wrap intro-grid">
        <div class="intro-text">
          <nav class="crumbs" aria-label="Você está em">
            <NuxtLink to="/">Início</NuxtLink>
            <Icon name="ph:caret-right" aria-hidden="true" />
            <NuxtLink to="/servicos#arsenal">Terapias</NuxtLink>
            <Icon name="ph:caret-right" aria-hidden="true" />
            <span aria-current="page">{{ t.name }}</span>
          </nav>

          <h1>{{ t.headline }}</h1>
          <p class="lede">{{ t.lede }}</p>

          <dl class="facts">
            <div v-for="f in t.facts" :key="f.label">
              <dt>{{ f.label }}</dt>
              <dd>{{ f.value }}</dd>
            </div>
          </dl>

          <a :href="whatsapp" target="_blank" rel="noopener" class="link-cta">
            Agendar uma avaliação <Icon name="ph:arrow-up-right" />
          </a>
        </div>

        <!-- Foto da abertura: à direita, à esquerda ou larga, conforme a terapia -->
        <div class="intro-photo">
          <img
            :src="photo(t.photos.intro.src, 900)"
            :srcset="srcset(t.photos.intro.src)"
            :sizes="t.look.intro === 'wide' ? '(max-width: 1180px) 100vw, 1116px' : '(max-width: 1024px) 100vw, 460px'"
            :alt="t.photos.intro.alt"
            :width="t.look.intro === 'wide' ? 1200 : 900"
            :height="t.look.intro === 'wide' ? 514 : 1050"
            fetchpriority="high"
          >
        </div>
      </div>
    </section>

    <!-- ============ DESTAQUE: foto + gráfico ou lista de técnicas ============ -->
    <section :class="['band', 'feature', `feature--${t.look.feature}`]">
      <div class="wrap feature-grid">
        <figure class="feature-photo">
          <img
            :src="photo(t.photos.feature.src, 900)"
            :srcset="srcset(t.photos.feature.src)"
            sizes="(max-width: 1024px) 100vw, 540px"
            :alt="t.photos.feature.alt"
            width="900"
            height="900"
            loading="lazy"
          >
          <figcaption>{{ t.photos.feature.caption }}</figcaption>
        </figure>

        <!-- Dado de estudo em forma de gráfico -->
        <figure v-if="t.highlight" class="highlight">
          <figcaption class="hl-title">{{ t.highlight.title }}</figcaption>
          <ul class="hl-bars">
            <li v-for="(item, i) in t.highlight.items" :key="item.label" :style="{ '--v': item.value, '--i': i }">
              <div class="hl-row">
                <span class="hl-label">{{ item.label }}</span>
                <strong class="hl-value">−{{ item.value }}{{ t.highlight.unit }}</strong>
              </div>
              <span class="hl-track" aria-hidden="true"><span class="hl-fill" /></span>
            </li>
          </ul>
          <p class="hl-note">{{ t.highlight.note }}</p>
        </figure>

        <!-- Sem gráfico: lista das técnicas, com links para as que têm página -->
        <aside v-else-if="t.toolkit" class="highlight toolkit" aria-labelledby="toolkit-title">
          <h2 id="toolkit-title" class="hl-title">{{ t.toolkit.title }}</h2>
          <ul class="tk-list">
            <li v-for="item in t.toolkit.items" :key="item.name">
              <NuxtLink v-if="item.to" :to="item.to" class="tk-name tk-link">
                {{ item.name }} <Icon name="ph:arrow-right" />
              </NuxtLink>
              <strong v-else class="tk-name">{{ item.name }}</strong>
              <span>{{ item.text }}</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>

    <!-- ============ COMO AJUDA ============ -->
    <section class="band benefits">
      <div class="wrap">
        <h2>{{ t.benefitsTitle }}</h2>
        <ul class="benefit-grid">
          <li v-for="b in t.benefits" :key="b.title">
            <h3>{{ b.title }}</h3>
            <p>{{ b.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ INDICAÇÕES + SINAIS ============ -->
    <section class="band indications">
      <div class="wrap ind-grid">
        <div>
          <h2>Para quais casos é indicada</h2>
          <ul class="ind-list">
            <li v-for="i in t.indications" :key="i.title">
              <strong>{{ i.title }}</strong>
              <span>{{ i.text }}</span>
            </li>
          </ul>
        </div>
        <aside class="signs" aria-labelledby="signs-title">
          <h2 id="signs-title" class="signs-title">Sinais de que pode ajudar</h2>
          <ul>
            <li v-for="s in t.signs" :key="s">{{ s }}</li>
          </ul>
          <p>Percebeu algum deles? Uma avaliação mostra a causa e se a {{ t.name.toLowerCase() }} é o melhor caminho.</p>
        </aside>
      </div>
    </section>

    <!-- ============ COMO É A SESSÃO (faixa vinho) ============ -->
    <section class="band session">
      <div class="wrap">
        <h2>Como é uma sessão</h2>
        <ol class="session-line">
          <li v-for="s in t.session" :key="s.title">
            <strong>{{ s.title }}</strong>
            <p>{{ s.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============ ONDE + ESPÉCIES ============ -->
    <section class="band where">
      <div class="wrap where-grid">
        <div>
          <h2>{{ t.where.title }}</h2>
          <p class="where-text">{{ t.where.text }}</p>
          <ul class="where-details">
            <li v-for="d in t.where.details" :key="d">{{ d }}</li>
          </ul>
        </div>
        <div>
          <h3 class="species-title">Para quais animais</h3>
          <ul class="species-list">
            <li v-for="s in t.species" :key="s.name">
              <NuxtLink v-if="s.to" :to="s.to" class="species-name">{{ s.name }}</NuxtLink>
              <strong v-else class="species-name">{{ s.name }}</strong>
              <span>{{ s.text }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ============ CUIDADOS ============ -->
    <section class="band cautions">
      <div class="wrap cautions-grid">
        <div>
          <h2>Quando não é indicada</h2>
          <p>{{ t.cautionsIntro }}</p>
        </div>
        <ul class="caution-list">
          <li v-for="c in t.cautions" :key="c">{{ c }}</li>
        </ul>
      </div>
    </section>

    <!-- ============ PERGUNTAS ============ -->
    <section class="band faqs">
      <div class="wrap faq-grid">
        <h2>Perguntas sobre {{ t.name.toLowerCase() }}</h2>
        <div class="faq-list">
          <details v-for="f in t.faqs" :key="f.question" name="terapia-faq">
            <summary>
              <span>{{ f.question }}</span>
              <Icon name="ph:plus" class="faq-icon" />
            </summary>
            <p>{{ f.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- ============ RELACIONADOS (links internos) ============ -->
    <section class="band related">
      <div class="wrap">
        <h2>Continue lendo</h2>
        <ul class="related-grid">
          <li v-for="r in t.related" :key="r.to">
            <NuxtLink :to="r.to" class="related-card">
              <strong>{{ r.label }} <Icon name="ph:arrow-right" /></strong>
              <span>{{ r.text }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <SiteClosing :title="t.closing.title" :text="t.closing.text" :message="t.closing.message" />
  </main>
</template>

<style scoped>
/* ============================================================
   ABERTURA
   ============================================================ */
.intro {
  padding: clamp(3rem, 6vw, 5rem) 0 clamp(3.5rem, 9vw, 7.5rem);
}

.intro-grid {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: center;
}

.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
  color: var(--color-text-light);
}

.crumbs a {
  color: var(--color-text-light);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 4px;
  transition: color 0.25s ease, text-decoration-color 0.25s ease;
}

.crumbs a:hover {
  color: var(--burgundy);
  text-decoration-color: var(--rose);
}

.crumbs .iconify {
  font-size: 0.75rem;
  opacity: 0.6;
}

.crumbs span {
  color: var(--burgundy);
  font-weight: 500;
}

.intro h1 {
  font-size: clamp(2.25rem, 4.6vw, 4rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
  color: var(--burgundy);
  max-width: 15ch;
  margin-bottom: 1.5rem;
  text-wrap: balance;
  animation: fade-up 1s var(--ease-out) 0.1s both;
}

.lede {
  font-size: clamp(1.0625rem, 1.3vw, 1.1875rem);
  line-height: 1.65;
  max-width: 36rem;
  margin-bottom: 2rem;
  animation: fade-up 1s var(--ease-out) 0.2s both;
}

.facts {
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  gap: 1rem 2.5rem;
  margin: 0 0 2rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.facts dt {
  font-size: 0.8125rem;
  color: var(--color-text-light);
}

.facts dd {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--burgundy);
}

/* Foto da abertura */
.intro-photo {
  animation: fade-up 1.1s var(--ease-out) 0.3s both;
}

.intro-photo img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 6 / 7;
  object-fit: cover;
  border-radius: 20px;
  background: var(--color-bg-warm);
}

/* Variação "left": foto à esquerda do texto */
.intro--left .intro-grid {
  grid-template-columns: 5fr 7fr;
}

.intro--left .intro-photo {
  order: -1;
}

/* Variação "wide": título à esquerda, texto à direita e foto panorâmica embaixo */
.intro--wide .intro-grid {
  grid-template-columns: 1fr;
  gap: clamp(2.5rem, 5vw, 4rem);
}

.intro--wide .intro-text {
  display: grid;
  grid-template-columns: 6fr 5fr;
  column-gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: end;
}

.intro--wide .crumbs {
  grid-column: 1 / -1;
}

.intro--wide h1 {
  grid-column: 1;
  grid-row: 2 / span 3;
  align-self: start;
  max-width: 14ch;
}

.intro--wide .lede,
.intro--wide .facts,
.intro--wide .link-cta {
  grid-column: 2;
}

.intro--wide .link-cta {
  justify-self: start;
}

.intro--wide .facts {
  grid-template-columns: repeat(3, auto);
}

.intro--wide .intro-photo img {
  aspect-ratio: 7 / 3;
}

/* ============================================================
   DESTAQUE: foto + gráfico ou lista de técnicas
   ============================================================ */
.feature {
  padding-top: 0; /* continua a abertura, sem um vão duplo entre as duas */
}

.feature-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.5rem, 3vw, 2.5rem);
  align-items: center;
}

/* Variação "right": foto à direita do cartão */
.feature--right .feature-photo {
  order: 2;
}

.feature-photo {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin: 0;
}

.feature-photo img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 20px;
  background: var(--color-bg-warm);
}

.feature-photo figcaption {
  font-size: 0.9375rem;
  color: var(--color-text-light);
  max-width: 34rem;
}

/* Gráfico de destaque */
.highlight {
  margin: 0;
  background: var(--burgundy-deep);
  color: var(--color-bg);
  border-radius: 20px;
  padding: clamp(1.75rem, 3.5vw, 2.5rem);
}

.hl-title {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin-bottom: 1.75rem;
}

.hl-bars {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  margin-bottom: 1.75rem;
}

.hl-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.5rem;
}

.hl-label {
  font-size: 0.9375rem;
  color: rgba(255, 250, 249, 0.82);
}

.hl-value {
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--color-bg);
  font-variant-numeric: tabular-nums;
}

/* A maior redução recebe mais destaque */
.hl-bars li:last-child .hl-value {
  font-size: 2.25rem;
  color: var(--rose-soft);
}

.hl-track {
  display: block;
  height: 10px;
  border-radius: 999px;
  background: rgba(255, 250, 249, 0.12);
  overflow: hidden;
}

.hl-fill {
  display: block;
  height: 100%;
  width: calc(var(--v) * 1%);
  border-radius: 999px;
  background: var(--rose-soft);
  transform-origin: left;
  animation: grow 1.2s var(--ease-out) both;
  animation-delay: calc(0.6s + var(--i) * 0.15s);
}

.hl-note {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: rgba(255, 250, 249, 0.72);
}

/* Lista de técnicas (quando não há gráfico) */
.toolkit .hl-title {
  color: var(--color-bg);
  margin-bottom: 1rem;
}

.tk-list li {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.85rem 0;
  border-top: 1px solid rgba(255, 250, 249, 0.16);
}

.tk-name {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-bg);
}

.tk-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  align-self: flex-start;
  color: var(--rose-soft);
  text-decoration: underline;
  text-decoration-color: rgba(220, 159, 137, 0.6);
  text-underline-offset: 4px;
}

.tk-link:hover {
  text-decoration-color: var(--rose-soft);
}

.tk-list span {
  font-size: 0.875rem;
  color: rgba(255, 250, 249, 0.75);
}

/* ============================================================
   COMO AJUDA
   ============================================================ */
.benefits {
  background: var(--color-bg-warm);
}

.benefit-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
  margin-top: 1.5rem;
}

.benefit-grid li {
  border-top: 2px solid var(--burgundy);
  padding-top: 1.5rem;
}

.benefit-grid h3 {
  font-size: 1.1875rem;
  margin-bottom: 0.5rem;
}

.benefit-grid p {
  margin: 0;
  font-size: 0.9375rem;
}

/* ============================================================
   INDICAÇÕES + SINAIS
   ============================================================ */
.ind-grid {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.ind-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 2.5rem;
}

.ind-list li {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--line);
}

.ind-list strong {
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--burgundy);
}

.ind-list span {
  font-size: 0.9375rem;
  color: var(--color-text-light);
}

.signs {
  background: var(--color-bg-warm);
  border-radius: 20px;
  padding: clamp(1.5rem, 3vw, 2.25rem);
}

.signs .signs-title {
  font-size: 1.375rem;
  margin-bottom: 1rem;
}

.signs ul {
  margin-bottom: 1.25rem;
}

.signs li {
  position: relative;
  padding: 0.65rem 0 0.65rem 1.4rem;
  border-top: 1px solid var(--line);
  font-size: 0.9375rem;
  color: var(--color-text);
}

.signs li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 1.2rem;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--rose);
}

.signs p {
  margin: 0;
  font-size: 0.9375rem;
}

/* ============================================================
   SESSÃO — faixa vinho
   ============================================================ */
.session {
  background: var(--burgundy);
  color: var(--color-bg);
}

.session h2 {
  color: var(--color-bg);
  margin-bottom: 3rem;
}

.session-line {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  border-top: 1px solid rgba(255, 250, 249, 0.25);
}

.session-line li {
  position: relative;
  padding-top: 1.75rem;
}

.session-line li::before {
  content: '';
  position: absolute;
  top: -5px;
  left: 0;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--rose-soft);
}

.session-line strong {
  display: block;
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.session-line p {
  color: rgba(255, 250, 249, 0.78);
  font-size: 0.9375rem;
  line-height: 1.6;
  margin: 0;
}

/* ============================================================
   ONDE + ESPÉCIES
   ============================================================ */
.where-grid {
  display: grid;
  grid-template-columns: 6fr 5fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.where-text {
  font-size: 1.0625rem;
  margin-bottom: 1.5rem;
}

.where-details li {
  padding: 0.75rem 0;
  border-top: 1px solid var(--line);
  font-size: 0.9375rem;
  color: var(--color-text);
}

.where-details li:last-child {
  border-bottom: 1px solid var(--line);
}

.species-title {
  font-size: 1.375rem;
  margin-bottom: 1rem;
}

.species-list li {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 1rem 0;
  border-top: 1px solid var(--line);
}

.species-list li:last-child {
  border-bottom: 1px solid var(--line);
}

.species-name {
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--burgundy);
  align-self: flex-start;
}

a.species-name {
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 4px;
}

a.species-name:hover {
  text-decoration-color: var(--burgundy);
}

.species-list span {
  font-size: 0.9375rem;
  color: var(--color-text-light);
}

/* ============================================================
   CUIDADOS
   ============================================================ */
.cautions {
  background: var(--color-bg-warm);
}

.cautions-grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.cautions-grid > div p {
  font-size: 1.0625rem;
  max-width: 26rem;
}

.caution-list li {
  padding: 1rem 0;
  border-top: 1px solid var(--line);
  font-size: 1rem;
  color: var(--color-text);
}

.caution-list li:last-child {
  border-bottom: 1px solid var(--line);
}

/* ============================================================
   PERGUNTAS
   ============================================================ */
.faq-grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.faq-grid h2 {
  max-width: 12ch;
}

details {
  border-top: 1px solid var(--line);
}

details:last-child {
  border-bottom: 1px solid var(--line);
}

summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 1.3rem 0;
  cursor: pointer;
  list-style: none;
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--burgundy);
}

summary::-webkit-details-marker {
  display: none;
}

summary:hover span {
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 5px;
}

.faq-icon {
  flex-shrink: 0;
  font-size: 1.25rem;
  color: var(--color-primary-light);
  transition: transform 0.4s var(--ease-out);
}

details[open] .faq-icon {
  transform: rotate(45deg);
}

details p {
  margin: 0;
  padding: 0 3rem 1.4rem 0;
}

/* ============================================================
   RELACIONADOS
   ============================================================ */
.related {
  background: var(--color-bg-warm);
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1.25rem, 3vw, 2rem);
  margin-top: 1.5rem;
}

.related-card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  height: 100%;
  padding: 1.5rem;
  background: var(--color-bg);
  border: 1px solid var(--line);
  border-radius: 20px;
  color: inherit;
  transition: border-color 0.3s ease;
}

.related-card:hover {
  border-color: var(--burgundy);
}

.related-card strong {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--burgundy);
}

.related-card span {
  font-size: 0.9375rem;
  color: var(--color-text-light);
}

/* ============================================================
   MOVIMENTO
   ============================================================ */
@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@keyframes grow {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@media (prefers-reduced-motion: reduce) {
  .intro h1,
  .lede,
  .intro-photo,
  .hl-fill {
    animation: none;
  }

  .faq-icon,
  .crumbs a,
  .related-card {
    transition: none;
  }
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 1024px) {
  /* Tablet/celular: texto primeiro, foto depois, em qualquer variação */
  .intro-grid,
  .intro--left .intro-grid,
  .intro--wide .intro-text,
  .feature-grid,
  .ind-grid,
  .where-grid,
  .cautions-grid,
  .faq-grid {
    grid-template-columns: 1fr;
  }

  .benefit-grid,
  .session-line {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 2.5rem;
  }

  .faq-grid h2 {
    max-width: none;
  }

  .intro--left .intro-photo {
    order: 0;
  }

  /* A segunda foto vem depois do cartão, para não ficar colada na foto da abertura */
  .feature-photo,
  .feature--right .feature-photo {
    order: 2;
  }

  .intro--wide h1,
  .intro--wide .lede,
  .intro--wide .facts,
  .intro--wide .link-cta {
    grid-column: 1;
    grid-row: auto;
  }

  .intro-photo img,
  .intro--wide .intro-photo img {
    aspect-ratio: 3 / 2;
  }

  .feature-photo img {
    aspect-ratio: 3 / 2;
  }
}

@media (max-width: 680px) {
  .facts {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  .benefit-grid,
  .ind-list,
  .related-grid {
    grid-template-columns: 1fr;
  }

  .session-line {
    grid-template-columns: 1fr;
    border-top: none;
    border-left: 1px solid rgba(255, 250, 249, 0.25);
  }

  .session-line li {
    padding: 0 0 0 1.5rem;
  }

  .session-line li::before {
    top: 0.45rem;
    left: -5px;
  }

  details p {
    padding-right: 0;
  }
}
</style>
