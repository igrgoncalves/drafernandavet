<script setup>
// Página de cada terapia: página de SEO com conteúdo próprio.
// Dados em app/utils/therapies.ts. Ligada às demais páginas por links internos.
//
// Novo modelo (mesma condução da home, do Sobre e de Serviços): rótulos de etapa,
// guia lateral e links "Próximo". As duas fotos ficam separadas: uma na abertura e
// a outra no meio da página, como uma faixa larga com a lista de técnicas (ou o
// gráfico) por cima. Os sinais viram um checklist que leva ao WhatsApp.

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
  image: () => t.value.photos.intro.src,
  imageAlt: () => t.value.photos.intro.alt
})

// Fotos do Unsplash no tamanho certo para cada tela
const photo = (src, w) => `${src}?q=75&w=${w}&auto=format&fit=crop`
const srcset = (src, sizes = [600, 900, 1200]) => sizes.map(w => `${photo(src, w)} ${w}w`).join(', ')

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
    { name: 'Terapias', path: '/terapias' },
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

// ---------- Novo modelo ----------
// Etapas da página: alimentam o guia lateral
const steps = [
  { id: 'como-age', label: 'Como age' },
  { id: 'indicacoes', label: 'Indicações' },
  { id: 'sessao', label: 'A sessão' },
  { id: 'onde', label: 'Onde' },
  { id: 'cuidados', label: 'Cuidados' },
  { id: 'duvidas', label: 'Dúvidas' },
  { id: 'contato', label: 'Contato' }
]

const pad = i => String(i + 1).padStart(2, '0')
const factIcons = { Onde: 'ph:map-pin', Para: 'ph:paw-print', Sessão: 'ph:clock' }
const speciesIcons = { Cães: 'ph:dog', Gatos: 'ph:cat', Cavalos: 'ph:horse' }

// "Em casa: São Paulo..." → { label: 'Em casa', text: 'São Paulo...' }
const whereIcons = { 'Em casa': 'ph:house-line', Clínica: 'ph:buildings', Cavalos: 'ph:barn' }
const whereItems = computed(() => t.value.where.details.map((d) => {
  const i = d.indexOf(': ')
  const label = i > 0 ? d.slice(0, i) : ''
  return { label, text: i > 0 ? d.slice(i + 2) : d, icon: whereIcons[label] || 'ph:map-pin' }
}))

// Checklist de sinais: a pessoa marca o que nota e a mensagem do WhatsApp já vai pronta
const checked = ref([])
const toggleSign = (i) => {
  checked.value = checked.value.includes(i) ? checked.value.filter(x => x !== i) : [...checked.value, i].sort((a, b) => a - b)
}
const signsVerdict = computed(() => {
  const n = checked.value.length
  if (n === 0) return 'Marque o que você tem notado no seu animal.'
  if (n === 1) return 'Um sinal sozinho já vale uma conversa, principalmente se começou de repente.'
  return `${n} sinais juntos merecem uma avaliação. Me conte o que está acontecendo.`
})
const signsWhatsApp = computed(() => {
  const list = checked.value.map(i => t.value.signs[i].charAt(0).toLowerCase() + t.value.signs[i].slice(1))
  return 'https://wa.me/5511966176405?text=' + encodeURIComponent(
    `Olá, Dra. Fernanda! Vim pela página de ${t.value.name.toLowerCase()}. Tenho notado no meu animal: ${list.join('; ')}. Gostaria de saber se ${t.value.slug === 'campo-magnetico' ? 'o' : 'a'} ${t.value.name.toLowerCase()} é ${t.value.slug === 'campo-magnetico' ? 'indicado' : 'indicada'} para ele.`
  )
})
</script>

<template>
  <main class="terapia-v2">
    <!-- ============ ABERTURA (primeira foto) ============ -->
    <section class="intro">
      <div class="wrap intro-grid">
        <div class="intro-text">
          <nav class="crumbs" aria-label="Você está em">
            <NuxtLink to="/">Início</NuxtLink>
            <Icon name="ph:caret-right" aria-hidden="true" />
            <NuxtLink to="/terapias">Terapias</NuxtLink>
            <Icon name="ph:caret-right" aria-hidden="true" />
            <span aria-current="page">{{ t.name }}</span>
          </nav>

          <h1>{{ t.headline }}</h1>
          <p class="lede">{{ t.lede }}</p>

          <ul class="facts">
            <li v-for="f in t.facts" :key="f.label">
              <Icon :name="factIcons[f.label] || 'ph:check'" class="fact-icon" />
              <span>
                <small>{{ f.label }}</small>
                <strong>{{ f.value }}</strong>
              </span>
            </li>
          </ul>

          <div class="intro-actions">
            <a :href="whatsapp" target="_blank" rel="noopener" class="link-cta">
              Agendar uma avaliação <Icon name="ph:arrow-up-right" />
            </a>
            <NextStep to="como-age" label="como ela age" />
          </div>
        </div>

        <div class="intro-photo">
          <img
            :src="photo(t.photos.intro.src, 900)"
            :srcset="srcset(t.photos.intro.src)"
            sizes="(max-width: 1024px) 100vw, 460px"
            :alt="t.photos.intro.alt"
            width="900"
            height="1050"
            fetchpriority="high"
          >
        </div>
      </div>
    </section>

    <!-- ============ 1. COMO AGE: quatro efeitos numerados ============ -->
    <section id="como-age" class="band how">
      <div class="wrap">
        <div class="sec-head">
          <div>
            <p class="kicker">Como age</p>
            <h2>{{ t.benefitsTitle }}</h2>
          </div>
        </div>
        <ol class="how-grid">
          <li v-for="(b, i) in t.benefits" :key="b.title">
            <span class="num" aria-hidden="true">{{ pad(i) }}</span>
            <h3>{{ b.title }}</h3>
            <p>{{ b.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============ FAIXA DE FOTO (segunda foto, longe da primeira) ============
         Foto larga com a lista de técnicas (ou o gráfico) por cima, no desktop -->
    <section class="photo-band" :aria-label="t.toolkit?.title || t.highlight?.title">
      <div class="wrap photo-wrap">
        <figure class="pb-photo">
          <img
            :src="photo(t.photos.feature.src, 1400)"
            :srcset="srcset(t.photos.feature.src, [800, 1200, 1600])"
            sizes="(max-width: 1180px) 100vw, 1116px"
            :alt="t.photos.feature.alt"
            width="1400"
            height="700"
            loading="lazy"
          >
        </figure>

        <!-- Sem gráfico: técnicas, com link para as que têm página -->
        <aside v-if="t.toolkit" class="pb-card" aria-labelledby="toolkit-title">
          <h2 id="toolkit-title">{{ t.toolkit.title }}</h2>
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

        <!-- Dado de estudo em forma de gráfico -->
        <figure v-else-if="t.highlight" class="pb-card">
          <figcaption class="hl-title">{{ t.highlight.title }}</figcaption>
          <ul class="hl-bars">
            <li v-for="(item, i) in t.highlight.items" :key="item.label" :style="{ '--v': item.value, '--i': i }">
              <div class="hl-row">
                <span>{{ item.label }}</span>
                <strong>−{{ item.value }}{{ t.highlight.unit }}</strong>
              </div>
              <span class="hl-track" aria-hidden="true"><span class="hl-fill" /></span>
            </li>
          </ul>
          <p class="hl-note">{{ t.highlight.note }}</p>
        </figure>

        <p class="pb-caption">{{ t.photos.feature.caption }}</p>
      </div>
    </section>

    <!-- ============ 2. INDICAÇÕES + CHECKLIST DE SINAIS ============ -->
    <section id="indicacoes" class="band indications">
      <div class="wrap ind-grid">
        <div>
          <p class="kicker">Indicações</p>
          <h2>Para quais casos é indicada</h2>
          <ul class="ind-list">
            <li v-for="i in t.indications" :key="i.title">
              <Icon name="ph:check-circle" class="ind-icon" />
              <span>
                <strong>{{ i.title }}</strong>
                <span>{{ i.text }}</span>
              </span>
            </li>
          </ul>
          <NextStep to="sessao" label="como é uma sessão" />
        </div>

        <aside class="signs" aria-labelledby="signs-title">
          <h3 id="signs-title">Sinais de que pode ajudar</h3>
          <WritingHint class="signs-hint" text="Toque no que você tem notado." :idle="!checked.length" />
          <ul class="checklist">
            <li v-for="(s, i) in t.signs" :key="s">
              <button
                type="button"
                :class="['check', { on: checked.includes(i) }]"
                :aria-pressed="checked.includes(i)"
                @click="toggleSign(i)"
              >
                <span class="box" aria-hidden="true"><Icon name="ph:check-bold" /></span>
                {{ s }}
              </button>
            </li>
          </ul>
          <div :class="['verdict', { on: checked.length }]" aria-live="polite">
            <p>{{ signsVerdict }}</p>
            <a v-if="checked.length" :href="signsWhatsApp" target="_blank" rel="noopener" class="link-cta">
              Contar isso no WhatsApp <Icon name="ph:arrow-up-right" />
            </a>
          </div>
        </aside>
      </div>
    </section>

    <!-- ============ 3. A SESSÃO (faixa vinho, passos numerados) ============ -->
    <section id="sessao" class="band session">
      <div class="wrap">
        <p class="kicker on-dark">A sessão</p>
        <h2>Como é uma sessão</h2>
        <ol class="session-steps">
          <li v-for="(s, i) in t.session" :key="s.title">
            <span class="num" aria-hidden="true">{{ pad(i) }}</span>
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </li>
        </ol>
        <NextStep to="onde" label="onde é feita" on-dark />
      </div>
    </section>

    <!-- ============ 4. ONDE + PARA QUAIS ANIMAIS ============ -->
    <section id="onde" class="band where">
      <div class="wrap">
        <div class="sec-head">
          <div>
            <p class="kicker">Onde</p>
            <h2>{{ t.where.title }}</h2>
          </div>
          <p>{{ t.where.text }}</p>
        </div>

        <ul class="where-list">
          <li v-for="w in whereItems" :key="w.text">
            <Icon :name="w.icon" class="where-icon" />
            <span>
              <strong v-if="w.label">{{ w.label }}</strong>
              <span>{{ w.text }}</span>
            </span>
          </li>
        </ul>

        <h3 class="species-title">Para quais animais</h3>
        <ul class="species">
          <li v-for="s in t.species" :key="s.name">
            <component :is="s.to ? 'NuxtLink' : 'div'" :to="s.to" :class="['sp-card', { link: s.to }]">
              <Icon :name="speciesIcons[s.name] || 'ph:paw-print'" class="sp-icon" />
              <strong>{{ s.name }} <Icon v-if="s.to" name="ph:arrow-right" class="sp-arrow" /></strong>
              <span>{{ s.text }}</span>
            </component>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ 5. CUIDADOS (aviso curto) ============ -->
    <section id="cuidados" class="cautions">
      <div class="wrap">
        <div class="caution-box">
          <div class="caution-head">
            <Icon name="ph:warning-circle" class="caution-icon" />
            <div>
              <p class="kicker">Cuidados</p>
              <h2>Quando não é indicada</h2>
              <p>{{ t.cautionsIntro }}</p>
            </div>
          </div>
          <ul class="caution-list">
            <li v-for="c in t.cautions" :key="c">{{ c }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ============ 6. DÚVIDAS + CONTINUE LENDO ============ -->
    <section id="duvidas" class="band faqs">
      <div class="wrap faq-grid">
        <div>
          <p class="kicker">Dúvidas</p>
          <h2>Perguntas sobre {{ t.name.toLowerCase() }}</h2>
        </div>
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

      <div class="wrap related">
        <h3>Continue lendo</h3>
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

    <!-- ============ CONTATO ============ -->
    <div id="contato">
      <SiteClosing :title="t.closing.title" :text="t.closing.text" :message="t.closing.message" />
    </div>

    <ReadingGuide :steps="steps" />
  </main>
</template>

<style scoped>
/* Base compartilhada (cores, .wrap, h2, .kicker, .link-cta) em assets/css/site.css */

.terapia-v2 .num {
  display: block;
  font-size: clamp(2.25rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--rose);
  font-variant-numeric: tabular-nums;
  margin-bottom: 1rem;
}

.sec-head {
  display: grid;
  grid-template-columns: 6fr 5fr;
  gap: clamp(1rem, 6vw, 5rem);
  align-items: end;
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.sec-head h2 {
  margin: 0;
  max-width: 16ch;
}

.sec-head > p {
  margin: 0;
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--color-text);
  max-width: 30rem;
}

/* ============================================================
   ABERTURA
   ============================================================ */
.intro {
  padding: clamp(3rem, 6vw, 5rem) 0 clamp(3.5rem, 8vw, 6.5rem);
}

.intro-grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: center;
}

.intro-photo {
  order: -1;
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
  color: var(--color-text);
  max-width: 36rem;
  margin-bottom: 2rem;
  animation: fade-up 1s var(--ease-out) 0.2s both;
}

/* Fatos rápidos: ícone + rótulo + valor */
.facts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.facts li {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
}

.fact-icon {
  flex-shrink: 0;
  margin-top: 0.15rem;
  font-size: 1.25rem;
  color: var(--rose);
}

.facts small {
  display: block;
  font-size: 0.8125rem;
  color: var(--color-text-light);
}

.facts strong {
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--burgundy);
}

.intro-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 2.25rem;
}

.intro-actions :deep(.next-step) {
  margin-top: 0;
}

/* ============================================================
   1. COMO AGE
   ============================================================ */
.how {
  background: var(--color-bg-warm);
  padding-bottom: clamp(9rem, 16vw, 13rem); /* espaço para a foto subir por cima */
}

.how-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
}

.how-grid li {
  border-top: 2px solid var(--burgundy);
  padding-top: 1.5rem;
}

.how-grid h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.how-grid p {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text);
}

/* ============================================================
   FAIXA DE FOTO (sobe sobre o fim da seção anterior)
   ============================================================ */
.photo-band {
  margin-top: calc(-1 * clamp(6rem, 11vw, 9rem));
}

/* Foto e cartão dividem a mesma célula da grade: se o cartão for mais alto
   que a foto (muitas técnicas), a foto cresce junto, em vez de o cartão vazar */
.photo-wrap {
  display: grid;
  grid-template-columns: 1fr;
}

.pb-photo,
.pb-card {
  grid-area: 1 / 1;
}

.pb-photo {
  margin: 0;
}

.pb-photo img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
  aspect-ratio: 2 / 1;
  object-fit: cover;
  border-radius: 24px;
  background: var(--color-bg-warm);
}

.pb-caption {
  margin: 0.85rem 0 0;
  font-size: 0.9375rem;
  color: var(--color-text-light);
  max-width: 34rem;
}

/* Cartão vinho sobre a foto (lado direito) */
.pb-card {
  position: relative;
  z-index: 1;
  justify-self: end;
  align-self: center;
  width: min(26rem, 42%);
  margin: clamp(2rem, 4vw, 3rem) clamp(1.25rem, 3vw, 2.5rem);
  background: var(--burgundy-deep);
  color: var(--color-bg);
  border-radius: 20px;
  padding: clamp(1.5rem, 3vw, 2.25rem);
  box-shadow: 0 24px 60px rgba(41, 9, 4, 0.35);
}

.pb-card h2,
.hl-title {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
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

/* Gráfico (terapias com dado de estudo) */
.hl-bars {
  display: grid;
  gap: 1.1rem;
  margin-bottom: 1.25rem;
}

.hl-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.4rem;
  font-size: 0.9375rem;
  color: rgba(255, 250, 249, 0.82);
}

.hl-row strong {
  font-size: 1.375rem;
  color: var(--color-bg);
}

.hl-track {
  display: block;
  height: 8px;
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
}

.hl-note {
  margin: 0;
  font-size: 0.8125rem;
  color: rgba(255, 250, 249, 0.72);
}

/* ============================================================
   2. INDICAÇÕES + CHECKLIST
   ============================================================ */
.ind-grid {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2.5rem, 6vw, 5rem);
  align-items: start;
}

.ind-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem 2rem;
  margin-top: 1.5rem;
}

.ind-list li {
  display: flex;
  gap: 0.75rem;
  padding: 1rem 0;
  border-top: 1px solid var(--line);
}

.ind-icon {
  flex-shrink: 0;
  margin-top: 0.15rem;
  font-size: 1.3rem;
  color: var(--rose);
}

.ind-list strong {
  display: block;
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--burgundy);
  margin-bottom: 0.15rem;
}

.ind-list li > span > span {
  font-size: 0.9375rem;
  color: var(--color-text);
}

/* Cartão do checklist (acompanha a rolagem no desktop) */
.signs {
  position: sticky;
  top: 6.5rem;
  background: var(--color-bg-warm);
  border-radius: 22px;
  padding: clamp(1.5rem, 3vw, 2rem);
}

.signs h3 {
  font-size: 1.375rem;
  color: var(--burgundy);
  margin-bottom: 0.25rem;
}

.signs-hint {
  margin: 0 0 1rem;
  font-size: 0.875rem;
  color: var(--color-text-light);
}

.checklist {
  display: grid;
  gap: 0.5rem;
}

.check {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  width: 100%;
  padding: 0.8rem 0.95rem;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--color-bg);
  font: inherit;
  font-size: 0.9375rem;
  line-height: 1.45;
  text-align: left;
  color: var(--color-text);
  cursor: pointer;
  transition: border-color 0.3s ease, background-color 0.3s ease, color 0.3s ease;
}

.check:hover {
  border-color: var(--burgundy);
}

.check .box {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 1.3rem;
  height: 1.3rem;
  margin-top: 0.05rem;
  border: 1.5px solid var(--rose);
  border-radius: 6px;
  color: transparent;
  font-size: 0.8rem;
  transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
}

.check.on {
  border-color: var(--burgundy);
  color: var(--burgundy);
  font-weight: 500;
}

.check.on .box {
  background: var(--burgundy);
  border-color: var(--burgundy);
  color: var(--color-bg);
}

.verdict {
  margin-top: 1.1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line);
}

.verdict p {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--color-text-light);
}

.verdict.on p {
  color: var(--burgundy);
  font-weight: 500;
  margin-bottom: 0.75rem;
}

/* ============================================================
   3. SESSÃO (faixa vinho)
   ============================================================ */
.session {
  background: var(--burgundy-deep);
  color: var(--color-bg);
}

.session h2,
.session h3 {
  color: var(--color-bg);
}

.session h2 {
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.session-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
}

.session-steps li {
  border-top: 1px solid rgba(255, 250, 249, 0.22);
  padding-top: 1.5rem;
}

.session .num {
  color: var(--rose-soft);
}

.session-steps h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.session-steps p {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(255, 250, 249, 0.78);
}

/* ============================================================
   4. ONDE + ANIMAIS
   ============================================================ */
.where-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1rem, 2vw, 1.5rem);
}

.where-list li {
  display: flex;
  gap: 0.85rem;
  padding-top: 1.25rem;
  border-top: 2px solid var(--burgundy);
}

.where-icon {
  flex-shrink: 0;
  font-size: 1.5rem;
  color: var(--rose);
}

.where-list strong {
  display: block;
  font-size: 1.0625rem;
  color: var(--burgundy);
  margin-bottom: 0.2rem;
}

.where-list li > span > span {
  font-size: 0.9375rem;
  color: var(--color-text);
}

.species-title {
  font-size: 1.375rem;
  color: var(--burgundy);
  margin: clamp(2.5rem, 5vw, 3.5rem) 0 1rem;
}

.species {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(0.75rem, 2vw, 1.25rem);
}

.sp-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.4rem;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--color-bg-warm);
  color: inherit;
  transition: border-color 0.3s ease, background-color 0.3s ease;
}

.sp-card.link:hover {
  border-color: var(--burgundy);
  background: var(--color-bg);
}

.sp-icon {
  font-size: 2rem;
  color: var(--rose);
  margin-bottom: 0.75rem;
}

.sp-card strong {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1.1875rem;
  color: var(--burgundy);
  margin-bottom: 0.3rem;
}

.sp-arrow {
  font-size: 1rem;
  color: var(--rose);
  transition: transform 0.3s var(--ease-out);
}

.sp-card.link:hover .sp-arrow {
  transform: translateX(3px);
}

.sp-card > span:not(.sp-icon) {
  font-size: 0.9375rem;
  color: var(--color-text);
}

/* ============================================================
   5. CUIDADOS (caixa de aviso)
   ============================================================ */
.cautions {
  padding-bottom: clamp(3.5rem, 9vw, 7.5rem);
}

.caution-box {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: clamp(1.5rem, 5vw, 4rem);
  padding: clamp(1.75rem, 4vw, 3rem);
  border: 1px solid rgba(220, 159, 137, 0.6);
  border-left: 4px solid var(--rose);
  border-radius: 22px;
  background: var(--color-bg-warm);
}

.caution-head {
  display: flex;
  gap: 1rem;
}

.caution-icon {
  flex-shrink: 0;
  font-size: 2rem;
  color: var(--rose);
}

.caution-head h2 {
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  margin-bottom: 0.75rem;
}

.caution-head p:not(.kicker) {
  margin: 0;
  font-size: 1rem;
  color: var(--color-text);
}

.caution-list li {
  position: relative;
  padding: 0.75rem 0 0.75rem 1.4rem;
  border-top: 1px solid var(--line);
  font-size: 0.9375rem;
  color: var(--color-text);
}

.caution-list li:first-child {
  border-top: 0;
}

.caution-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 1.3rem;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--rose);
}

/* ============================================================
   6. DÚVIDAS + CONTINUE LENDO
   ============================================================ */
.faqs {
  background: var(--color-bg-warm);
}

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
  text-underline-offset: 4px;
}

.faq-icon {
  flex-shrink: 0;
  font-size: 1.25rem;
  color: var(--rose);
  transition: transform 0.4s var(--ease-out);
}

details[open] .faq-icon {
  transform: rotate(45deg);
}

details p {
  margin: 0 0 1.4rem;
  max-width: 40rem;
  color: var(--color-text);
}

.related {
  margin-top: clamp(3rem, 6vw, 4.5rem);
}

.related h3 {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--rose);
  margin-bottom: 1rem;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(0.75rem, 2vw, 1.25rem);
}

.related-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  height: 100%;
  padding: 1.35rem;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--color-bg);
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
  color: var(--burgundy);
}

.related-card span {
  font-size: 0.9375rem;
  color: var(--color-text);
}

/* ============================================================
   MOVIMENTO
   ============================================================ */
@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .intro h1,
  .lede,
  .intro-photo {
    animation: none;
  }

  .check,
  .check .box,
  .sp-card,
  .sp-arrow,
  .related-card,
  .faq-icon,
  .crumbs a {
    transition: none;
  }
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 1024px) {
  .intro-grid,
  .sec-head,
  .ind-grid,
  .faq-grid,
  .caution-box {
    grid-template-columns: 1fr;
  }

  .intro-photo {
    order: 0;
  }

  .intro-photo img {
    aspect-ratio: 4 / 3;
  }

  .how-grid,
  .session-steps {
    grid-template-columns: repeat(2, 1fr);
  }

  .signs {
    position: static;
  }

  /* A foto e o cartão empilham */
  .pb-card {
    grid-area: 2 / 1;
    z-index: 1; /* por cima da foto (a foto ganha camada própria na animação de entrada) */
    justify-self: stretch;
    width: auto;
    margin: -3rem clamp(1rem, 4vw, 2rem) 0;
  }

  .pb-caption {
    display: none; /* o cartão sobe sobre a foto; a legenda vai para o fim */
  }

  .where-list,
  .related-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .facts {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  .how-grid,
  .session-steps,
  .ind-list,
  .species {
    grid-template-columns: 1fr;
  }

  .how-grid li,
  .session-steps li {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 1rem;
  }

  .terapia-v2 .how-grid .num,
  .terapia-v2 .session-steps .num {
    grid-row: span 2;
    font-size: 2rem;
    margin: 0;
  }

  .pb-photo img {
    aspect-ratio: 4 / 3;
    border-radius: 18px;
  }

  .pb-card {
    margin-inline: 0.75rem;
  }

  .caution-head {
    flex-direction: column;
    gap: 0.5rem;
  }

  .sp-card {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 1rem;
    padding: 1.1rem;
  }

  .sp-icon {
    grid-row: span 2;
    margin: 0;
  }
}
</style>
