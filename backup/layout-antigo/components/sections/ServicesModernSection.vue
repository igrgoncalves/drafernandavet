<template>
  <section class="services-section section">
    <div class="container">
      <div class="section-header text-center reveal">
        <h2 class="section-title">Nossos <span>Serviços</span></h2>
        <p class="section-desc">
          Abordagem especializada para diferentes perfis de pacientes, garantindo cuidado específico e resultados profundos.
        </p>
      </div>
    </div>

    <!-- Container Full-Width (Não Boxed) para os Cards -->
    <div class="services-wide-container">
      <div 
        ref="scrollContainer"
        class="services-horizontal-grid"
        @scroll.passive="onScroll"
      >
        <NuxtLink 
          v-for="service in services" 
          :key="service.title" 
          :to="service.link"
          class="service-horizontal-card reveal"
          :style="{ backgroundImage: `url(${service.image})` }"
        >
          <div class="card-overlay"></div>
          <div class="card-content">
            <div class="card-text">
              <h3>{{ service.title }}</h3>
              <p>{{ service.description }}</p>
            </div>
            <div class="btn-detail-wrapper">
              <span class="btn-fake-pill">
                <span>Ver Detalhes</span>
                <Icon name="ph:arrow-right-bold" />
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>

      <!-- Mobile Dots Indicator -->
      <div class="carousel-dots" aria-hidden="true">
        <button
          v-for="(service, idx) in services"
          :key="idx"
          class="carousel-dot"
          :class="{ active: activeDot === idx }"
          @click="scrollToIndex(idx)"
          :aria-label="`Ir para ${service.title}`"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
const services = [
  {
    title: 'Pequenos Animais',
    description: 'Reabilitação física e comportamento para cães e gatos de todas as idades.',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1000&auto=format&fit=crop',
    link: '/servicos/pequenos-animais'
  },
  {
    title: 'Equinos',
    description: 'Acupuntura e fisioterapia: melhora da fertilidade, qualidade seminal, vitalidade no trabalho e bem-estar geral.',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?q=80&w=1000&auto=format&fit=crop',
    link: '/servicos/equinos'
  }
]

const scrollContainer = ref(null)
const activeDot = ref(0)

const onScroll = () => {
  if (!scrollContainer.value) return
  const el = scrollContainer.value
  const card = el.querySelector('.service-horizontal-card')
  if (!card) return
  const cardWidth = card.offsetWidth + 16
  const index = Math.round(el.scrollLeft / cardWidth)
  activeDot.value = Math.max(0, Math.min(services.length - 1, index))
}

const scrollToIndex = (index) => {
  if (!scrollContainer.value) return
  const el = scrollContainer.value
  const cards = el.querySelectorAll('.service-horizontal-card')
  if (cards[index]) {
    cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    activeDot.value = index
  }
}
</script>

<style scoped>
.services-section {
  background-color: var(--color-white);
  padding: 3.5rem 0;
}

.section-header {
  margin-bottom: 2.5rem;
}

/* ========================================================
   CONTAINER FULL-WIDTH (NÃO BOXED)
   ======================================================== */
.services-wide-container {
  width: 100%;
  max-width: 1680px;
  margin: 0 auto;
  padding: 0 2.5rem;
}

.services-horizontal-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.75rem;
  width: 100%;
}

/* ========================================================
   CARD RETANGULAR DEITADO (LANDSCAPE WIDESCREEN)
   ======================================================== */
.service-horizontal-card {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  background-size: cover;
  background-position: center 30%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  height: 310px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px -8px rgba(114, 30, 18, 0.16);
  cursor: pointer;
  text-decoration: none;
}

.service-horizontal-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 40px -10px rgba(114, 30, 18, 0.24);
}

/* Degradê cinematográfico horizontal com base escura */
.card-overlay {
  position: absolute;
  inset: 0;
  background: 
    linear-gradient(to top, rgba(114, 30, 18, 0.75) 0%, transparent 55%),
    linear-gradient(to right, rgba(114, 30, 18, 0.94) 0%, rgba(114, 30, 18, 0.82) 42%, rgba(114, 30, 18, 0.35) 72%, rgba(114, 30, 18, 0.1) 100%);
  z-index: 1;
  transition: var(--transition-smooth);
}

.service-horizontal-card:hover .card-overlay {
  background: 
    linear-gradient(to top, rgba(114, 30, 18, 0.85) 0%, transparent 60%),
    linear-gradient(to right, rgba(114, 30, 18, 0.97) 0%, rgba(114, 30, 18, 0.88) 45%, rgba(114, 30, 18, 0.45) 75%, rgba(114, 30, 18, 0.2) 100%);
}

.card-content {
  position: relative;
  z-index: 2;
  padding: 2.25rem;
  color: var(--color-white);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  gap: 1.15rem;
  max-width: 62%;
}

.card-text h3 {
  color: var(--color-white);
  font-size: 1.65rem;
  margin-bottom: 0.5rem;
  font-weight: 700;
  line-height: 1.25;
}

.card-text p {
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.9375rem;
  line-height: 1.5;
  margin-bottom: 0;
}

/* Botão pílula com vidro fosco */
.btn-detail-wrapper {
  margin-top: 0.25rem;
}

.btn-fake-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 50px;
  border: 1.5px solid rgba(255, 255, 255, 0.7);
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  color: var(--color-white);
  transition: var(--transition-smooth);
}

.service-horizontal-card:hover .btn-fake-pill {
  background-color: var(--color-white);
  color: var(--color-primary);
  border-color: var(--color-white);
  transform: translateX(4px);
}

.carousel-dots {
  display: none;
}

/* ========================================================
   RESPONSIVIDADE: TABLETS E MOBILE
   ======================================================== */
@media (max-width: 1024px) {
  .services-wide-container {
    padding: 0 1.5rem;
  }

  .services-horizontal-grid {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
  
  .service-horizontal-card {
    height: 270px;
  }

  .card-content {
    max-width: 75%;
    padding: 1.75rem;
  }
}

@media (max-width: 768px) {
  .services-section {
    padding: 2.75rem 0;
  }

  .section-header {
    margin-bottom: 1.75rem;
  }

  .services-wide-container {
    padding: 0 1rem;
  }

  .services-horizontal-grid {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    gap: 1rem;
    padding: 0.5rem 0.5rem 1rem;
    scrollbar-width: none;
  }

  .services-horizontal-grid::-webkit-scrollbar {
    display: none;
  }

  .service-horizontal-card {
    flex: 0 0 88%;
    max-width: 88%;
    height: 280px;
    scroll-snap-align: center;
    border-radius: 20px;
  }

  .card-overlay {
    background: 
      linear-gradient(to top, rgba(114, 30, 18, 0.95) 0%, rgba(114, 30, 18, 0.7) 60%, rgba(114, 30, 18, 0.3) 100%);
  }

  .card-content {
    padding: 1.5rem 1.25rem;
    gap: 0.875rem;
    max-width: 100%;
  }

  .card-text h3 {
    font-size: 1.35rem;
    margin-bottom: 0.35rem;
  }

  .card-text p {
    font-size: 0.875rem;
    line-height: 1.4;
  }

  .btn-fake-pill {
    padding: 0.4rem 1rem;
    font-size: 0.8125rem;
  }

  .carousel-dots {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.4rem;
    margin-top: 1rem;
  }

  .carousel-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: rgba(114, 30, 18, 0.2);
    border: none;
    padding: 0;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
  }

  .carousel-dot.active {
    width: 20px;
    border-radius: 10px;
    background: var(--color-primary);
  }
}
</style>
