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

const other = computed(() => services.find(s => s.slug !== service.value.slug))

usePageSeo({
  title: () => service.value.seoTitle,
  description: () => service.value.lede,
  image: () => service.value.image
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
    </SiteIntro>

    <!-- ============ SINAIS DE DOR ============ -->
    <section class="band signs">
      <div class="wrap signs-grid">
        <div>
          <h2>{{ service.signs.title }}</h2>
          <p>{{ service.signs.intro }}</p>
        </div>
        <ul class="sign-list">
          <li v-for="s in service.signs.items" :key="s.title">
            <strong>{{ s.title }}</strong>
            <span>{{ s.text }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ SÓ REMÉDIO NÃO RESOLVE ============ -->
    <section class="band alert">
      <div class="wrap alert-inner">
        <h2 class="alert-highlight">{{ service.alert.highlight }}</h2>
        <p class="alert-text"><strong>{{ service.alert.title }}.</strong> {{ service.alert.text }}</p>
      </div>
    </section>

    <!-- ============ COMO FUNCIONA (faixa vinho) ============ -->
    <section class="band method">
      <div class="wrap">
        <div class="method-head">
          <h2>{{ service.method.title }}</h2>
          <p>{{ service.method.subtitle }}</p>
        </div>
        <ol class="method-line">
          <li v-for="m in service.method.steps" :key="m.title">
            <strong>{{ m.title }}</strong>
            <p>{{ m.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============ TRATAMENTOS ============ -->
    <section class="band treatments">
      <div class="wrap">
        <div class="treat-head">
          <h2>{{ service.treatments.title }}</h2>
          <p>{{ service.treatments.subtitle }}</p>
        </div>
        <ul class="treat-grid">
          <li v-for="t in service.treatments.items" :key="t.title">
            <Icon :name="t.icon" class="treat-icon" />
            <h3>{{ t.title }}</h3>
            <p>{{ t.text }}</p>
            <NuxtLink v-if="t.to" :to="t.to" class="treat-more">
              Saiba mais <Icon name="ph:arrow-right" />
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink to="/servicos#arsenal" class="link-cta">
          Ver todas as terapias <Icon name="ph:arrow-right" />
        </NuxtLink>
      </div>
    </section>

    <!-- ============ OUTRA ÁREA ============ -->
    <section v-if="other" class="band other">
      <div class="wrap">
        <NuxtLink :to="`/servicos/${other.slug}`" class="other-card">
          <img :src="other.image.replace('w=1000', 'w=1200')" :alt="other.imageAlt" loading="lazy" width="1200" height="600" />
          <div class="other-text">
            <h2>Também atendo {{ other.name.toLowerCase() }}</h2>
            <p>{{ other.summary }}</p>
            <span class="other-link">Ver {{ other.name.toLowerCase() }} <Icon name="ph:arrow-right" /></span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <SiteClosing
      :title="service.closing.title"
      :text="service.closing.text"
      :message="service.closing.message"
    />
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

/* ============================================================
   SINAIS DE DOR
   ============================================================ */
.signs {
  background: var(--color-bg-warm);
}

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
   SÓ REMÉDIO NÃO RESOLVE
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
  margin-bottom: 3rem;
}

.method h2 {
  color: var(--color-bg);
}

.method-head p {
  color: rgba(255, 250, 249, 0.78);
  font-size: 1.0625rem;
  margin: 0;
}

.method-line {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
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
.treat-head p {
  margin: 0;
}

.treat-head p {
  font-size: 1.0625rem;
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
  font-size: 1.75rem;
  color: var(--rose);
  margin-bottom: 0.75rem;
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
}

@media (max-width: 680px) {
  .treat-grid {
    grid-template-columns: 1fr;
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

  .other-card {
    min-height: 30rem;
  }

  .other-card::after {
    background: linear-gradient(180deg, rgba(77, 19, 10, 0.05) 20%, rgba(77, 19, 10, 0.92) 100%);
  }
}
</style>
