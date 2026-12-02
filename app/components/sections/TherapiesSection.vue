<script setup>
// Seção de terapias (home e /servicos) — novo layout.
// Ordem agrupada: medicina tradicional chinesa, agentes físicos e exercício terapêutico.
// "to": terapias com página própria (app/utils/therapies.ts) viram link
const therapies = [
  { name: 'Acupuntura', icon: 'ph:needle-fill', benefit: 'Alívio da dor crônica e relaxamento muscular.', to: '/terapias/acupuntura-veterinaria' },
  { name: 'Eletroacupuntura', icon: 'ph:lightning-fill', benefit: 'Analgesia potente em problemas de coluna e nervos.', to: '/terapias/eletroacupuntura' },
  { name: 'Moxabustão', icon: 'ph:fire-fill', benefit: 'Calor terapêutico para dores crônicas e circulação.' },
  { name: 'Laserterapia', icon: 'ph:flashlight-fill', benefit: 'Cicatrização mais rápida e menos inflamação.', to: '/terapias/laserterapia' },
  { name: 'Campo magnético', icon: 'ph:magnet-fill', benefit: 'Redução de edemas e apoio à consolidação óssea.', to: '/terapias/campo-magnetico' },
  { name: 'Infrassom', icon: 'ph:waveform-bold', benefit: 'Liberação de contraturas e tensões profundas.' },
  { name: 'Eletroterapia', icon: 'ph:wave-sine-fill', benefit: 'Controle da dor aguda e combate à atrofia muscular.' },
  { name: 'Cinesioterapia', icon: 'ph:activity-fill', benefit: 'Mais amplitude de movimento, equilíbrio e consciência corporal.' },
  { name: 'Esteira aquática', icon: 'ph:waves-fill', benefit: 'Fortalecimento muscular sem impacto nas articulações.', to: '/terapias/esteira-aquatica' }
]
</script>

<template>
  <section id="arsenal" class="arsenal">
    <div class="wrap">
      <div class="arsenal-head">
        <h2>Arsenal terapêutico</h2>
        <p>
          Terapias combinadas em protocolos individuais para controle da dor e reabilitação.
          Conheça também a <NuxtLink to="/terapias/fisioterapia-veterinaria">fisioterapia veterinária</NuxtLink>, que reúne várias delas.
        </p>
      </div>

      <ul class="therapy-grid">
        <li v-for="t in therapies" :key="t.name" class="therapy-item">
          <span class="icon-box"><Icon :name="t.icon" /></span>
          <div class="therapy-text">
            <h3>
              <NuxtLink v-if="t.to" :to="t.to" class="therapy-link">{{ t.name }}</NuxtLink>
              <template v-else>{{ t.name }}</template>
            </h3>
            <p>{{ t.benefit }}</p>
          </div>
        </li>
      </ul>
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
.arsenal-head p {
  margin: 0;
}

.arsenal-head p {
  font-size: 1.0625rem;
}

.arsenal-head a {
  color: var(--color-primary);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-underline-offset: 4px;
}

/* Grade 3 × 3 sem caixas, separada por linhas finas */
.therapy-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  column-gap: clamp(1.5rem, 4vw, 3rem);
}

.therapy-item {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.6rem 0;
  border-top: 1px solid rgba(114, 30, 18, 0.12);
}

.icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-white);
  color: var(--color-primary);
  font-size: 1.25rem;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.therapy-item:hover .icon-box {
  background: var(--color-primary);
  color: var(--color-white);
}

.therapy-text h3 {
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0 0 0.25rem;
}

.therapy-text p {
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
}

.therapy-link {
  color: var(--color-primary);
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-underline-offset: 4px;
}

.therapy-link:hover {
  text-decoration-color: var(--color-primary);
}

/* O item inteiro fica clicável (área de toque maior) */
.therapy-link::after {
  content: '';
  position: absolute;
  inset: 0;
}

@media (prefers-reduced-motion: reduce) {
  .icon-box {
    transition: none;
  }
}

@media (max-width: 1024px) {
  .arsenal-head {
    grid-template-columns: 1fr;
  }

  .therapy-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Celular: 2 colunas compactas, ícone acima do nome */
@media (max-width: 680px) {
  .therapy-grid {
    column-gap: 1.25rem;
  }

  .therapy-item {
    flex-direction: column;
    gap: 0.6rem;
    padding: 1.25rem 0;
  }

  .icon-box {
    width: 36px;
    height: 36px;
    font-size: 1.0625rem;
  }

  .therapy-text h3 {
    font-size: 1rem;
  }

  .therapy-text p {
    font-size: 0.8125rem;
  }
}
</style>
