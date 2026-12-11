<script setup>
// Página de cada área de atuação — novo layout. Dados em app/utils/services.ts.
const route = useRoute()

// Endereço antigo: redireciona para a página atual
if (route.params.slug === 'caes-atletas') {
  await navigateTo('/servicos/pequenos-animais', { redirectCode: 301 })
}

definePageMeta({ layout: 'site' })

const service = computed(() => getService(String(route.params.slug)))

// Serviço inexistente: exibe a página 404 (app/error.vue) com status HTTP correto
if (!service.value) {
  throw createError({ statusCode: 404, statusMessage: 'Serviço não encontrado', fatal: true })
}

// Próxima área da lista (circular), para o card "Também atendo"
const other = computed(() => {
  const i = services.findIndex(s => s.slug === service.value.slug)
  return services.length > 1 ? services[(i + 1) % services.length] : null
})

// Mesma condução das demais páginas: rótulos de etapa, guia lateral e "Próximo"
const steps = [
  { id: 'sinais', label: 'Sinais' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'tratamentos', label: 'Tratamentos' },
  { id: 'contato', label: 'Contato' }
]

const isHorse = computed(() => service.value.slug === 'equinos')
const pad = i => String(i + 1).padStart(2, '0')
const wa = msg => 'https://wa.me/5511966176405?text=' + encodeURIComponent(msg)
const whatsapp = computed(() => wa(service.value.closing.message))

// Checklist de sinais (igual ao da home e das terapias): a pessoa marca o que
// nota e a mensagem do WhatsApp já vai pronta, com os sinais marcados
const checked = ref([])
watch(() => service.value.slug, () => { checked.value = [] })
const toggleSign = (i) => {
  checked.value = checked.value.includes(i) ? checked.value.filter(x => x !== i) : [...checked.value, i].sort((a, b) => a - b)
}
const signsVerdict = computed(() => {
  const n = checked.value.length
  if (n === 0) return isHorse.value ? 'Marque o que você tem notado no seu cavalo.' : 'Marque o que você tem notado no seu animal.'
  if (n === 1) return 'Um sinal sozinho já vale uma conversa, principalmente se começou de repente.'
  return `${n} sinais juntos merecem uma avaliação. Me conte o que está acontecendo.`
})
const signsWhatsApp = computed(() => {
  const list = checked.value.map(i => service.value.signs.items[i].title.toLowerCase())
  const who = isHorse.value ? 'no meu cavalo' : 'no meu animal'
  return wa(`Olá, Dra. Fernanda! Vim pela página de ${service.value.name.toLowerCase()}. Tenho notado ${who}: ${list.join('; ')}. Gostaria de agendar uma avaliação.`)
})

usePageSeo({
  title: () => service.value.seoTitle,
  description: () => service.value.seoDescription || service.value.lede,
  image: () => service.value.image,
  imageAlt: () => service.value.imageAlt
})

// Dados estruturados: o serviço e a trilha de navegação
const absoluteUrl = useAbsoluteUrl()
const business = useVetBusiness()
useJsonLd(() => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.value.headline,
    serviceType: service.value.name,
    description: service.value.lede,
    url: absoluteUrl(`/servicos/${service.value.slug}`),
    areaServed: business.areaServed,
    provider: business
  },
  breadcrumbLd([
    { name: 'Início', path: '/' },
    { name: 'Serviços', path: '/servicos' },
    { name: service.value.name, path: `/servicos/${service.value.slug}` }
  ], absoluteUrl)
])
</script>

<template>
  <main class="servico">
    <!-- ============ ABERTURA ============ -->
    <SiteIntro
      :key="service.slug"
      :title="service.headline"
      :lede="service.lede"
      :image="service.image"
      :alt="service.imageAlt"
      :caption="service.caption"
    >
      <template #before>
        <NuxtLink to="/servicos" class="back">
          <Icon name="ph:arrow-left" /> Todos os serviços
        </NuxtLink>
      </template>

      <div class="intro-actions">
        <a :href="whatsapp" target="_blank" rel="noopener" class="link-cta">
          Conversar no WhatsApp <Icon name="ph:arrow-up-right" />
        </a>
        <NextStep to="sinais" :label="service.slug === 'comportamento' ? 'os sinais' : 'os sinais de dor'" />
      </div>
    </SiteIntro>

    <!-- ============ 1. SINAIS (checklist interativo) ============ -->
    <section id="sinais" class="band signs-band">
      <div class="wrap signs-grid">
        <div class="signs-head">
          <p class="kicker">Os sinais</p>
          <h2>{{ service.signs.title }}</h2>
          <p>{{ service.signs.intro }}</p>
          <NextStep to="como-funciona" label="como funciona o atendimento" />
        </div>

        <aside class="signs" aria-labelledby="signs-title">
          <h3 id="signs-title">{{ isHorse ? 'Você tem notado no seu cavalo?' : 'Você tem notado no seu animal?' }}</h3>
          <WritingHint class="signs-hint" text="Toque no que reconhece." :idle="!checked.length" />
          <ul class="checklist">
            <li v-for="(s, i) in service.signs.items" :key="s.title">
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
          <div :class="['verdict', { on: checked.length }]" aria-live="polite">
            <p>{{ signsVerdict }}</p>
            <a v-if="checked.length" :href="signsWhatsApp" target="_blank" rel="noopener" class="link-cta">
              Contar isso no WhatsApp <Icon name="ph:arrow-up-right" />
            </a>
          </div>
        </aside>
      </div>
    </section>

    <!-- ============ FRASE DE RESPIRO: só remédio não resolve ============ -->
    <section class="band alert" aria-label="Por que só o remédio não resolve">
      <div class="wrap alert-inner">
        <h2 class="alert-highlight">{{ service.alert.highlight }}</h2>
        <p class="alert-text"><strong>{{ service.alert.title }}.</strong> {{ service.alert.text }}</p>
      </div>
    </section>

    <!-- ============ 2. COMO FUNCIONA (faixa vinho, passos numerados) ============ -->
    <section id="como-funciona" class="band method">
      <div class="wrap">
        <div class="method-head">
          <p class="kicker on-dark">Como funciona</p>
          <h2>{{ service.method.title }}</h2>
          <p>{{ service.method.subtitle }}</p>
        </div>
        <ol class="method-steps">
          <li v-for="(m, i) in service.method.steps" :key="m.title">
            <span class="num" aria-hidden="true">{{ pad(i) }}</span>
            <h3>{{ m.title }}</h3>
            <p>{{ m.text }}</p>
          </li>
        </ol>
        <NextStep to="tratamentos" :label="isHorse ? 'os benefícios' : 'os tratamentos'" on-dark />
      </div>
    </section>

    <!-- ============ 3. TRATAMENTOS ============ -->
    <section id="tratamentos" class="band treatments">
      <div class="wrap">
        <div class="treat-head">
          <div>
            <p class="kicker">{{ isHorse ? 'Benefícios' : 'Tratamentos' }}</p>
            <h2>{{ service.treatments.title }}</h2>
          </div>
          <p>{{ service.treatments.subtitle }}</p>
        </div>
        <ul class="treat-grid">
          <li v-for="t in service.treatments.items" :key="t.title">
            <span class="treat-icon"><Icon :name="t.icon" /></span>
            <h3>{{ t.title }}</h3>
            <p>{{ t.text }}</p>
            <NuxtLink v-if="t.to" :to="t.to" class="treat-more">
              Como funciona <Icon name="ph:arrow-right" />
            </NuxtLink>
          </li>
        </ul>
        <div class="treat-foot">
          <NuxtLink to="/servicos#arsenal" class="link-cta">
            Ver todas as terapias <Icon name="ph:arrow-right" />
          </NuxtLink>
          <NextStep to="contato" label="falar com a Dra. Fernanda" />
        </div>
      </div>
    </section>

    <!-- ============ OUTRA ÁREA ============ -->
    <section v-if="other" class="band other">
      <div class="wrap">
        <NuxtLink :to="`/servicos/${other.slug}`" class="other-card">
          <img :src="other.image.replace('w=1000', 'w=1200')" :alt="other.imageAlt" loading="lazy" width="1200" height="600" />
          <div class="other-text">
            <p class="other-kicker">Também atendo</p>
            <h2>{{ other.name }}</h2>
            <p>{{ other.summary }}</p>
            <span class="other-link">Ver {{ other.name.toLowerCase() }} <Icon name="ph:arrow-right" /></span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <div id="contato">
      <SiteClosing
        :title="service.closing.title"
        :text="service.closing.text"
        :message="service.closing.message"
        :species="isHorse ? ['cavalo'] : ['cão', 'gato']"
      />
    </div>

    <ReadingGuide :steps="steps" />
  </main>
</template>

<style scoped>
/* ============================================================
   VOLTAR (acima do título)
   ============================================================ */
.back {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 1.5rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-text-light);
  transition: color 0.3s ease, gap 0.3s var(--ease-out);
}

.back:hover {
  color: var(--burgundy);
  gap: 0.6rem;
}

/* Ações da abertura: WhatsApp + "Próximo" lado a lado */
.intro-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 2.25rem;
  margin-top: 0.5rem;
}

.intro-actions :deep(.next-step) {
  margin-top: 0;
}

/* ============================================================
   1. SINAIS (texto à esquerda, checklist à direita)
   ============================================================ */
.signs-band {
  background: var(--color-bg-warm);
}

.signs-grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: clamp(2.5rem, 7vw, 6.5rem);
  align-items: start;
}

.signs-head {
  position: sticky;
  top: 6.5rem; /* abaixo da cápsula do menu */
}

.signs-head h2 {
  max-width: 16ch;
}

.signs-head p:not(.kicker) {
  font-size: 1.0625rem;
  line-height: 1.7;
  max-width: 30rem;
  margin: 0;
}

.signs {
  background: var(--color-bg);
  border: 1px solid var(--line);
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
  gap: 0.6rem;
}

.check {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  width: 100%;
  padding: 0.95rem 1.05rem;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--color-bg);
  font: inherit;
  text-align: left;
  color: var(--color-text);
  cursor: pointer;
  transition: border-color 0.3s ease, background-color 0.3s ease;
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
  margin-top: 0.15rem;
  border: 1.5px solid var(--rose);
  border-radius: 6px;
  color: transparent;
  font-size: 0.8rem;
  transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
}

.check-text strong {
  display: block;
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--burgundy);
}

.check-text span {
  display: block;
  margin-top: 0.2rem;
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--color-text-light);
}

.check.on {
  border-color: var(--burgundy);
  background: #fbf3f0;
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
   FRASE DE RESPIRO: SÓ REMÉDIO NÃO RESOLVE
   ============================================================ */
.alert-inner {
  max-width: 900px;
}

/* A frase-síntese é o destaque da seção */
.alert .alert-highlight {
  font-size: clamp(1.75rem, 3.6vw, 2.75rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--burgundy);
  text-wrap: balance;
  margin-bottom: 1.75rem;
}

.alert-text strong {
  color: var(--burgundy);
}

.alert-text {
  font-size: 1.0625rem;
  line-height: 1.7;
  max-width: 44rem;
  margin: 0;
}

/* ============================================================
   COMO FUNCIONA — faixa vinho
   ============================================================ */
.method {
  background: var(--burgundy);
  color: var(--color-bg);
}

.method-head {
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.method h2,
.method h3 {
  color: var(--color-bg);
}

.method-head p:not(.kicker) {
  color: rgba(255, 250, 249, 0.78);
  font-size: 1.0625rem;
  margin: 0;
}

.method-steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
}

.method-steps li {
  border-top: 1px solid rgba(255, 250, 249, 0.22);
  padding-top: 1.5rem;
}

.num {
  display: block;
  font-size: clamp(2.25rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--rose-soft);
  font-variant-numeric: tabular-nums;
  margin-bottom: 1rem;
}

.method-steps h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.method-steps p {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(255, 250, 249, 0.78);
}

/* ============================================================
   TRATAMENTOS
   ============================================================ */
.treat-head {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: end;
  margin-bottom: clamp(2.5rem, 5vw, 3.5rem);
}

.treat-head h2,
.treat-head > p {
  margin: 0;
}

.treat-head > p {
  font-size: 1.0625rem;
  max-width: 30rem;
}

.treat-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.75rem clamp(2rem, 5vw, 4rem);
  margin-bottom: 3rem;
}

.treat-grid li {
  border-top: 2px solid var(--burgundy);
  padding-top: 1.5rem;
}

.treat-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 1rem;
  border-radius: 50%;
  background: var(--color-bg-warm);
  color: var(--burgundy);
  font-size: 1.4rem;
}

.treat-grid h3 {
  font-size: 1.375rem;
  margin-bottom: 0.5rem;
}

.treat-grid p {
  margin: 0;
  max-width: 32rem;
}

.treat-more {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.75rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--burgundy);
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 5px;
}

.treat-more:hover {
  text-decoration-color: var(--burgundy);
}

.treat-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 2.25rem;
}

.treat-foot :deep(.next-step) {
  margin-top: 0;
}

/* ============================================================
   OUTRA ÁREA
   ============================================================ */
.other {
  padding-top: 0;
}

.other-card {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 26rem;
  border-radius: 20px;
  overflow: hidden;
  color: var(--color-bg);
  isolation: isolate;
}

.other-card img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
  transition: transform 1.2s var(--ease-out);
}

.other-card::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(90deg, rgba(77, 19, 10, 0.9) 0%, rgba(77, 19, 10, 0.55) 45%, rgba(77, 19, 10, 0.05) 100%);
}

.other-card:hover img {
  transform: scale(1.04);
}

.other-text {
  padding: clamp(1.75rem, 4vw, 3rem);
  max-width: 34rem;
}

.other-kicker {
  margin: 0 0 0.4rem;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--rose-soft);
}

.other h2 {
  color: var(--color-bg);
  margin-bottom: 0.75rem;
}

.other-text p {
  color: rgba(255, 250, 249, 0.85);
  margin-bottom: 1.25rem;
}

.other-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--rose-soft);
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
}

@media (prefers-reduced-motion: reduce) {
  .other-card img,
  .back {
    transition: none;
  }
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 1024px) {
  .signs-grid,
  .treat-head {
    grid-template-columns: 1fr;
  }

  .signs-head {
    position: static;
  }

  .method-steps {
    grid-template-columns: 1fr;
  }

  .method-steps li {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 1.25rem;
  }

  .num {
    grid-row: span 2;
    font-size: 2rem;
    margin: 0;
  }
}

@media (max-width: 680px) {
  .treat-grid {
    grid-template-columns: 1fr;
  }

  .other-card {
    min-height: 30rem;
  }

  .other-card::after {
    background: linear-gradient(180deg, rgba(77, 19, 10, 0.05) 20%, rgba(77, 19, 10, 0.92) 100%);
  }
}
</style>
