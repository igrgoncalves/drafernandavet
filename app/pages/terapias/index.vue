<script setup>
// Página Terapias (/terapias): o catálogo completo, para quem já chega sabendo a técnica
// (ex.: indicado pelo cirurgião para fazer fisioterapia) e para quem busca "acupuntura veterinária" no Google.
// Mesmas peças do resto do site: abertura, arsenal terapêutico (TherapiesSection, o mesmo de /servicos),
// atalho "por animal" e fechamento com WhatsApp. Terapias com página própria vêm de app/utils/therapies.ts.
definePageMeta({ layout: 'site' })

usePageSeo({
  title: 'Terapias veterinárias: fisioterapia, acupuntura e laser',
  description: 'Fisioterapia, acupuntura, esteira aquática, laser, eletroacupuntura e campo magnético para cães, gatos e cavalos em São Paulo e no Vale do Paraíba.',
  image: 'https://images.unsplash.com/photo-1608469926865-b2d2200bb2f6',
  imageAlt: 'Cão idoso de pelo longo deitado no chão, descansando'
})

const absoluteUrl = useAbsoluteUrl()
useJsonLd([
  breadcrumbLd([{ name: 'Início', path: '/' }, { name: 'Terapias', path: '/terapias' }], absoluteUrl),
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Terapias veterinárias',
    itemListElement: menuTherapies.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.label,
      url: absoluteUrl(t.to)
    }))
  }
])

</script>

<template>
  <main class="terapias">
    <!-- ============ ABERTURA ============ -->
    <SiteIntro
      title="Terapias que trabalham juntas."
      lede="Nenhuma terapia resolve tudo sozinha. Depois da avaliação física e do comportamento, combino as técnicas certas para cada caso. Conheça cada uma e para que ela serve."
      image="https://images.unsplash.com/photo-1608469926865-b2d2200bb2f6?q=80&w=1000&auto=format&fit=crop"
      alt="Cão idoso de pelo longo deitado no chão, descansando"
      caption="Cães idosos e animais com dor crônica estão entre os que mais se beneficiam."
    >
      <!-- Atalho para cada terapia com página própria -->
      <nav class="quick" aria-label="Terapias com página própria">
        <NuxtLink v-for="t in menuTherapies" :key="t.to" :to="t.to" class="quick-chip">
          <Icon :name="t.icon" aria-hidden="true" /> {{ t.label }}
        </NuxtLink>
      </nav>
    </SiteIntro>

    <!-- ============ CATÁLOGO: as três famílias de terapias ============ -->
    <TherapiesSection kicker="Catálogo completo">
      <NextStep to="por-animal" label="ver por animal" />
    </TherapiesSection>

    <!-- ============ POR ANIMAL: quem chegou pela técnica, mas quer ver o caso dele ============ -->
    <section id="por-animal" class="band by-animal" aria-labelledby="por-animal-titulo">
      <div class="wrap">
        <div class="by-head">
          <div>
            <p class="kicker">Por animal</p>
            <h2 id="por-animal-titulo">Prefere começar pelo seu animal?</h2>
          </div>
          <p>Cada área explica os sinais mais comuns, como funciona o atendimento e quais terapias costumam entrar no plano.</p>
        </div>
        <ul class="areas">
          <li v-for="a in menuAreas" :key="a.to">
            <NuxtLink :to="a.to" class="area">
              <span class="area-icon"><Icon :name="a.icon" aria-hidden="true" /></span>
              <span class="area-text">
                <strong>{{ a.label }}</strong>
                <span>{{ a.desc }}</span>
              </span>
              <Icon name="ph:arrow-right" class="area-arrow" aria-hidden="true" />
            </NuxtLink>
          </li>
        </ul>
        <NextStep to="contato" label="falar com a Dra. Fernanda" />
      </div>
    </section>

    <!-- ============ CONTATO ============ -->
    <div id="contato">
      <SiteClosing
        title="Não sabe qual terapia é a certa?"
        text="Não precisa saber. Me conte o que está acontecendo com o seu animal: a avaliação é que define as terapias do plano."
        message="Olá, Dra. Fernanda! Vim pela página de terapias e gostaria de saber qual tratamento é indicado para o meu animal."
      />
    </div>
  </main>
</template>

<style scoped>
/* Base compartilhada (cores, .wrap, h2, .kicker, .band) em assets/css/site.css */

/* ---------- Atalhos na abertura ---------- */
.quick {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.75rem;
}

.quick-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 40px;
  padding: 0 1rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--color-bg);
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--burgundy);
  transition: border-color 0.25s ease, background-color 0.25s ease;
}

.quick-chip .iconify {
  color: var(--rose);
}

.quick-chip:hover,
.quick-chip:focus-visible {
  border-color: var(--burgundy);
  background: var(--color-bg-warm);
}

/* ---------- Por animal ---------- */
.by-head {
  display: grid;
  grid-template-columns: 6fr 5fr;
  gap: clamp(1rem, 6vw, 5rem);
  align-items: end;
  margin-bottom: clamp(1.5rem, 3vw, 2.25rem);
}

.by-head h2,
.by-head > p {
  margin: 0;
}

.by-head > p {
  max-width: 30rem;
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--color-text);
}

.areas {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(0.75rem, 1.5vw, 1rem);
  margin: 0;
  padding: 0;
  list-style: none;
}

.area {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.9rem;
  height: 100%;
  padding: 1.1rem 1.25rem;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--color-bg);
  transition: border-color 0.25s ease, background-color 0.25s ease;
}

.area:hover,
.area:focus-visible {
  border-color: var(--burgundy);
  background: var(--color-bg-warm);
}

.area-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--burgundy);
  color: var(--color-bg);
  font-size: 1.3rem;
}

.area-text strong {
  display: block;
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--burgundy);
}

.area-text span {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--color-text-light);
}

.area-arrow {
  color: var(--rose);
  transition: transform 0.3s var(--ease-out);
}

.area:hover .area-arrow {
  transform: translateX(3px);
}

@media (prefers-reduced-motion: reduce) {
  .quick-chip,
  .area,
  .area-arrow {
    transition: none;
  }
}

@media (max-width: 1024px) {
  .by-head,
  .areas {
    grid-template-columns: 1fr;
  }
}
</style>
