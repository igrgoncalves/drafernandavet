<script setup>
// Arsenal terapêutico (/servicos): três colunas, uma por família de terapias
// (medicina tradicional chinesa, recursos físicos, exercício terapêutico).
// Cada terapia mostra o benefício em uma linha; as que têm página própria
// (app/utils/therapies.ts) viram link com seta. No fim, um destaque para a
// fisioterapia veterinária, que reúne várias delas.
defineProps({
  kicker: { type: String, default: '' }
})

const groups = [
  { name: 'Medicina tradicional chinesa', icon: 'ph:leaf', items: [
    { name: 'Acupuntura', icon: 'ph:needle-fill', benefit: 'Alívio da dor crônica e relaxamento muscular.', to: '/terapias/acupuntura-veterinaria' },
    { name: 'Eletroacupuntura', icon: 'ph:lightning-fill', benefit: 'Analgesia potente em problemas de coluna e nervos.', to: '/terapias/eletroacupuntura' },
    { name: 'Moxabustão', icon: 'ph:fire-fill', benefit: 'Calor terapêutico para dores crônicas e circulação.' }
  ] },
  { name: 'Recursos físicos', icon: 'ph:lightning', items: [
    { name: 'Laserterapia', icon: 'ph:flashlight-fill', benefit: 'Cicatrização mais rápida e menos inflamação.', to: '/terapias/laserterapia' },
    { name: 'Campo magnético', icon: 'ph:magnet-fill', benefit: 'Redução de edemas e apoio à consolidação óssea.', to: '/terapias/campo-magnetico' },
    { name: 'Infrassom', icon: 'ph:waveform-bold', benefit: 'Liberação de contraturas e tensões profundas.' },
    { name: 'Eletroterapia', icon: 'ph:wave-sine-fill', benefit: 'Controle da dor aguda e combate à atrofia muscular.' }
  ] },
  { name: 'Exercício terapêutico', icon: 'ph:person-simple-walk', items: [
    { name: 'Cinesioterapia', icon: 'ph:activity-fill', benefit: 'Mais amplitude de movimento, equilíbrio e consciência corporal.' },
    { name: 'Esteira aquática', icon: 'ph:waves-fill', benefit: 'Fortalecimento muscular sem impacto nas articulações.', to: '/terapias/esteira-aquatica' }
  ] }
]
</script>

<template>
  <section id="arsenal" class="arsenal">
    <div class="wrap">
      <div class="arsenal-head">
        <div>
          <p v-if="kicker" class="kicker">{{ kicker }}</p>
          <h2>Arsenal terapêutico</h2>
        </div>
        <p>Nenhuma terapia trabalha sozinha: elas se combinam em protocolos individuais, conforme o caso.</p>
      </div>

      <!-- Uma coluna por família -->
      <div class="families">
        <article v-for="g in groups" :key="g.name" class="family">
          <header class="family-head">
            <span class="family-icon"><Icon :name="g.icon" /></span>
            <h3>{{ g.name }}</h3>
            <span class="family-count">{{ g.items.length }} terapias</span>
          </header>

          <ul>
            <li v-for="t in g.items" :key="t.name" :class="['therapy', { link: t.to }]">
              <Icon :name="t.icon" class="therapy-icon" />
              <div>
                <h4>
                  <NuxtLink v-if="t.to" :to="t.to" class="therapy-link">
                    {{ t.name }} <Icon name="ph:arrow-right" class="therapy-arrow" />
                  </NuxtLink>
                  <template v-else>{{ t.name }}</template>
                </h4>
                <p>{{ t.benefit }}</p>
              </div>
            </li>
          </ul>
        </article>
      </div>

      <!-- Destaque: a fisioterapia junta várias dessas terapias -->
      <NuxtLink to="/terapias/fisioterapia-veterinaria" class="physio">
        <span class="physio-icon"><Icon name="ph:first-aid" /></span>
        <span class="physio-text">
          <strong>Fisioterapia veterinária</strong>
          <span>Reúne várias dessas terapias em um programa de reabilitação.</span>
        </span>
        <span class="physio-cta">Ver como funciona <Icon name="ph:arrow-right" /></span>
      </NuxtLink>

      <slot />
    </div>
  </section>
</template>

<style scoped>
.arsenal {
  padding: clamp(3.5rem, 9vw, 7.5rem) 0;
  background: var(--color-bg-warm);
}

.arsenal-head {
  display: grid;
  grid-template-columns: 6fr 5fr;
  gap: clamp(1rem, 6vw, 5rem);
  align-items: end;
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.arsenal-head h2,
.arsenal-head > p {
  margin: 0;
}

.arsenal-head > p {
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--color-text);
  max-width: 30rem;
}

/* ---------- Famílias (3 colunas) ---------- */
.families {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1rem, 2vw, 1.5rem);
  align-items: start;
}

.family {
  background: var(--color-bg);
  border: 1px solid var(--line);
  border-radius: 22px;
  padding: clamp(1.4rem, 2.5vw, 1.9rem);
}

.family-head {
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 0.85rem;
  align-items: center;
  align-content: center; /* nome e contagem juntos, mesmo com o cabeçalho esticado */
  padding-bottom: 1.1rem;
  margin-bottom: 0.25rem;
  border-bottom: 2px solid var(--burgundy);
}

.family-icon {
  grid-row: span 2;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--burgundy);
  color: var(--color-bg);
  font-size: 1.3rem;
}

.family-head h3 {
  font-size: 1.1875rem;
  line-height: 1.25;
  letter-spacing: -0.01em;
  color: var(--burgundy);
  margin: 0;
}

.family-count {
  font-size: 0.8125rem;
  color: var(--rose);
  font-weight: 500;
}

/* Terapias: uma por linha, separadas por linhas finas */
.therapy {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  padding: 1rem 0;
}

.therapy + .therapy {
  border-top: 1px solid var(--line);
}

.therapy-icon {
  margin-top: 0.2rem;
  font-size: 1.15rem;
  color: var(--rose);
}

.therapy h4 {
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--burgundy);
  margin: 0 0 0.2rem;
}

.therapy p {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--color-text);
}

.therapy-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 4px;
  transition: gap 0.3s var(--ease-out), text-decoration-color 0.3s ease;
}

.therapy-arrow {
  font-size: 0.95rem;
  color: var(--rose);
}

/* A linha inteira fica clicável (área de toque maior) */
.therapy-link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.therapy.link:hover .therapy-link {
  gap: 0.6rem;
  text-decoration-color: var(--burgundy);
}

/* ---------- Destaque da fisioterapia ---------- */
.physio {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1.25rem;
  margin-top: clamp(1rem, 2vw, 1.5rem);
  padding: 1.25rem clamp(1.4rem, 2.5vw, 1.9rem);
  border-radius: 22px;
  background: var(--burgundy-deep);
  color: var(--color-bg);
  transition: background-color 0.3s ease;
}

.physio:hover {
  background: var(--burgundy);
}

.physio-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 250, 249, 0.1);
  color: var(--rose-soft);
  font-size: 1.3rem;
}

.physio-text strong {
  display: block;
  font-size: 1.125rem;
  font-weight: 600;
}

.physio-text span {
  font-size: 0.9375rem;
  color: rgba(255, 250, 249, 0.78);
}

.physio-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
  white-space: nowrap;
  text-decoration: underline;
  text-decoration-color: var(--rose-soft);
  text-underline-offset: 5px;
  transition: gap 0.3s var(--ease-out);
}

.physio:hover .physio-cta {
  gap: 0.65rem;
}

/* Telas largas: os cabeçalhos das três colunas ficam na mesma altura
   (o nome mais longo quebra em duas linhas) */
@media (min-width: 1025px) {
  .family {
    display: grid;
    grid-row: span 2;
    grid-template-rows: subgrid;
    row-gap: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .therapy-link,
  .physio,
  .physio-cta {
    transition: none;
  }
}

@media (max-width: 1024px) {
  .arsenal-head,
  .families {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .family {
    padding: 1.25rem;
  }

  .physio {
    grid-template-columns: auto 1fr;
  }

  .physio-cta {
    grid-column: 2;
  }
}
</style>
