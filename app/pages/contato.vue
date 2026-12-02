<script setup>
// Página Contato — novo layout: formulário como abertura, locais e perguntas frequentes.
definePageMeta({ layout: 'site' })

usePageSeo({
  title: 'Contato e agendamento',
  description: 'Agende uma avaliação pelo WhatsApp. Atendimento em casa e em clínica em São Paulo e no Vale do Paraíba, e consultoria online de comportamento.'
})

useJsonLd(breadcrumbLd([{ name: 'Início', path: '/' }, { name: 'Contato', path: '/contato' }], useAbsoluteUrl()))

const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rua Alonso Calhamares, 363, Penha, São Paulo')

const places = [
  {
    icon: 'ph:house-line',
    title: 'Em casa',
    text: 'Menos estresse para o animal: o atendimento acontece no ambiente dele.',
    details: ['São Paulo, com foco na Zona Leste', 'Vale do Paraíba / Alto Tietê']
  },
  {
    icon: 'ph:first-aid-kit',
    title: 'Em clínica',
    text: 'Estrutura completa de reabilitação e fisioterapia na Fisio Care Pet.',
    details: ['Rua Alonso Calhamares, 363 (Pet Shop Bicho Solto), Penha, SP', 'Clínica: (11) 99591-1206 · (11) 95303-1449'],
    link: { href: MAPS, label: 'Ver no mapa' }
  },
  {
    icon: 'ph:video-camera',
    title: 'Online',
    text: 'Consultoria de comportamento por videochamada, para tutores de qualquer lugar.',
    details: ['Rotina, ambiente e plano de manejo', 'Adestramento positivo']
  }
]
</script>

<template>
  <main class="contato">
    <ContactSection page />

    <!-- ============ ONDE ATENDO ============ -->
    <section class="band places">
      <div class="wrap">
        <h2>Onde atendo</h2>
        <ul class="places-grid">
          <li v-for="p in places" :key="p.title">
            <Icon :name="p.icon" class="pl-icon" />
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
            <ul class="pl-details">
              <li v-for="d in p.details" :key="d">{{ d }}</li>
            </ul>
            <a v-if="p.link" :href="p.link.href" target="_blank" rel="noopener" class="link-cta pl-link">
              {{ p.link.label }} <Icon name="ph:arrow-up-right" />
            </a>
          </li>
        </ul>
      </div>
    </section>

    <FAQSection />
  </main>
</template>

<style scoped>
/* Mesmo fundo do formulário logo acima: sem espaçamento duplo entre os dois */
.places {
  background: var(--color-bg);
  padding-top: 0;
}

.places-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(2rem, 4vw, 3.5rem);
  margin-top: 1.5rem;
}

.places-grid > li {
  display: flex;
  flex-direction: column;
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
  margin-bottom: 1.25rem;
}

.pl-details li {
  font-size: 0.9375rem;
  color: var(--color-text);
  padding: 0.6rem 0;
  border-top: 1px solid var(--line);
}

.pl-link {
  margin-top: 1.25rem;
  align-self: flex-start;
}

@media (max-width: 1024px) {
  .places-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 680px) {
  .places-grid {
    grid-template-columns: 1fr;
  }
}
</style>
