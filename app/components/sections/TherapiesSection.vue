<template>
  <section class="arsenal-section section" id="arsenal">
    <AmbientPawsTrail :opacity="0.06" />
    <div class="container">
      <div class="section-header text-center">
        <h2 class="section-title">Nosso <span>Arsenal Terapêutico</span></h2>
        <p class="section-desc">Terapias combinadas em protocolos individualizados para controle da dor e reabilitação.</p>
      </div>

      <!-- Grade limpa 3x3: ícone, nome e um benefício curto por terapia -->
      <ul class="therapy-grid">
        <li v-for="t in therapies" :key="t.name" class="therapy-item">
          <div class="icon-box">
            <Icon :name="t.icon" />
          </div>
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

<script setup>
// Ordem agrupada: medicina tradicional chinesa, agentes físicos e exercício terapêutico.
// "to": terapias com página própria (app/utils/therapies.ts) viram link
const therapies = [
  { name: 'Acupuntura', icon: 'ph:needle-fill', benefit: 'Alívio da dor crônica e relaxamento muscular.', to: '/terapias/acupuntura-veterinaria' },
  { name: 'Eletroacupuntura', icon: 'ph:lightning-fill', benefit: 'Analgesia potente em problemas de coluna e nervos.' },
  { name: 'Moxabustão', icon: 'ph:fire-fill', benefit: 'Calor terapêutico para dores crônicas e circulação.' },
  { name: 'Laserterapia', icon: 'ph:flashlight-fill', benefit: 'Cicatrização mais rápida e menos inflamação.' },
  { name: 'Campo Magnético', icon: 'ph:magnet-fill', benefit: 'Redução de edemas e apoio à consolidação óssea.' },
  { name: 'Infrassom', icon: 'ph:waveform-bold', benefit: 'Liberação de contraturas e tensões profundas.' },
  { name: 'Eletroterapia', icon: 'ph:wave-sine-fill', benefit: 'Controle da dor aguda e combate à atrofia muscular.' },
  { name: 'Cinesioterapia', icon: 'ph:activity-fill', benefit: 'Mais amplitude de movimento, equilíbrio e consciência corporal.' },
  { name: 'Esteira Aquática', icon: 'ph:waves-fill', benefit: 'Fortalecimento muscular sem impacto nas articulações.', to: '/terapias/esteira-aquatica' }
]
</script>

<style scoped>
.arsenal-section {
  background-color: var(--color-bg-warm);
  position: relative;
  overflow: hidden;
}

.section-header {
  max-width: 640px;
  margin: 0 auto 3rem;
}

/* ========================================================
   GRADE 3x3 — sem caixas, separada apenas por linhas finas
   ======================================================== */
.therapy-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  column-gap: 3rem;
  max-width: 1000px;
  margin: 0 auto;
}

.therapy-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.75rem 0;
  border-top: 1px solid rgba(114, 30, 18, 0.12);
}

.icon-box {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-white);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  flex-shrink: 0;
  transition: var(--transition-smooth);
}

.therapy-item:hover .icon-box {
  background: var(--color-primary);
  color: var(--color-white);
}

.therapy-text h3 {
  font-size: 1.0625rem;
  font-weight: 600;
  margin: 0 0 0.25rem;
  line-height: 1.3;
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
.therapy-item:has(.therapy-link) {
  position: relative;
}

.therapy-link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.therapy-text p {
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
}

/* ========================================================
   RESPONSIVIDADE
   ======================================================== */
@media (max-width: 1024px) {
  .therapy-grid {
    grid-template-columns: repeat(2, 1fr);
    column-gap: 2rem;
  }
}

/* Mobile: lista vertical compacta (sem carrossel) */
@media (max-width: 640px) {
  .section-header {
    margin-bottom: 2rem;
  }

  .therapy-grid {
    grid-template-columns: 1fr;
  }

  .therapy-item {
    padding: 1.25rem 0;
  }

  .icon-box {
    width: 40px;
    height: 40px;
    font-size: 1.125rem;
  }
}
</style>
