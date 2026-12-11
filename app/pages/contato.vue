<script setup>
// Página Contato — novo layout: formulário como abertura, locais e perguntas frequentes.
definePageMeta({ layout: 'site' })

usePageSeo({
  title: 'Contato e agendamento',
  description: 'Agende uma avaliação pelo WhatsApp. Atendimento em casa e em clínica em São Paulo e no Vale do Paraíba, e consultoria online de comportamento.'
})

useJsonLd(breadcrumbLd([{ name: 'Início', path: '/' }, { name: 'Contato', path: '/contato' }], useAbsoluteUrl()))

// Agendamento na clínica: sempre pelo WhatsApp da Dra. (a clínica não tem telefone no site)
const clinicWhatsApp = 'https://wa.me/5511966176405?text=' + encodeURIComponent('Olá, Dra. Fernanda! Gostaria de agendar um atendimento na clínica Fisio Care Pet.')

// Fachada (Pet Hotel Dog Life, nº 4800), tratada a partir do Street View: public/images/clinica-fachada.jpg
const baseURL = useRuntimeConfig().app.baseURL
const clinicPhoto = {
  src: `${baseURL}images/clinica-fachada.jpg`,
  alt: 'Fachada do Pet Hotel Dog Life, número 4800, onde fica a Fisio Care Pet'
}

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
    details: [`${CLINIC.district}, Zona Leste de São Paulo`, `Dentro do ${CLINIC.host}`],
    link: { href: '#clinica', label: 'Ver no mapa', internal: true }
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
            <a v-if="p.link?.internal" :href="p.link.href" class="link-cta pl-link">
              {{ p.link.label }} <Icon name="ph:arrow-down" />
            </a>
            <a v-else-if="p.link" :href="p.link.href" target="_blank" rel="noopener" class="link-cta pl-link">
              {{ p.link.label }} <Icon name="ph:arrow-up-right" />
            </a>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ CLÍNICA: faixa de ponta a ponta, mapa (70%) + cartão do local (30%), como no Google ============ -->
    <section id="clinica" class="band clinic" aria-labelledby="clinica-titulo">
      <div class="wrap">
        <p class="kicker">Na clínica</p>
        <h2 id="clinica-titulo">Como chegar à Fisio Care Pet</h2>
      </div>

      <div class="clinic-strip">
        <div class="clinic-map">
          <iframe
            :src="CLINIC.embedUrl"
            :title="`Mapa: ${CLINIC.name}, ${CLINIC.address}`"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          />
        </div>

        <!-- Foto da fachada ocupando o cartão; textos num painel translúcido por cima -->
        <article class="place-card">
          <img :src="clinicPhoto.src" :alt="clinicPhoto.alt" width="1170" height="982" loading="lazy" class="pc-photo">

          <div class="pc-body">
            <h3>{{ CLINIC.name }}</h3>
            <p class="pc-type">Fisioterapia e reabilitação veterinária</p>

            <address class="pc-address">
              <Icon name="ph:map-pin" />
              <span>{{ CLINIC.street }} - {{ CLINIC.district }}, {{ CLINIC.city }}, <span class="nowrap">{{ CLINIC.cep }}</span><br>
                <small>Dentro do <strong>{{ CLINIC.host }}</strong></small></span>
            </address>

            <div class="pc-actions">
              <a :href="CLINIC.directionsUrl" target="_blank" rel="noopener" class="pc-btn is-primary">
                <Icon name="ph:navigation-arrow" /> Rotas
              </a>
              <a :href="clinicWhatsApp" target="_blank" rel="noopener" class="pc-btn">
                <Icon name="ph:whatsapp-logo" /> Agendar
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- ============ INSTAGRAM: faixa baixa com perfil + últimos posts (feed da Behold) ============ -->
    <InstagramStrip />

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

/* ---------- Clínica: faixa de ponta a ponta (mapa 70% + cartão 30%) ---------- */
.clinic {
  background: var(--color-bg-warm);
  padding-bottom: 0; /* a faixa encosta na seção seguinte */
}

.clinic h2 {
  margin-bottom: clamp(1.5rem, 3vw, 2.25rem);
}

.clinic-strip {
  display: grid;
  grid-template-columns: 7fr 3fr;
  height: max(34vh, 420px);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.clinic-map {
  position: relative;
  background: var(--color-bg);
}

.clinic-map iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.place-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 0;
  overflow: hidden;
  background: var(--burgundy-deep);
}

/* A fachada ocupa o cartão, ancorada no topo: letreiro, número e portão ficam acima do painel */
.pc-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 0%;
}

/* Painel de vidro fosco sobre a foto: a fachada continua aparecendo através dele */
.pc-body {
  position: relative;
  margin: 0.6rem;
  padding: 0.7rem 0.9rem 0.75rem;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(255, 250, 249, 0.5), rgba(255, 250, 249, 0.3));
  backdrop-filter: blur(14px) saturate(1.5);
  -webkit-backdrop-filter: blur(14px) saturate(1.5);
  border: 1px solid rgba(255, 255, 255, 0.55);
  box-shadow: 0 8px 28px rgba(40, 10, 5, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.6);
}

/* Navegador sem desfoque: painel mais opaco para manter a leitura */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .pc-body {
    background: rgba(255, 250, 249, 0.88);
  }
}

.pc-body h3 {
  font-size: 1.125rem;
  line-height: 1.2;
  margin: 0;
}

.pc-type {
  margin: 0.1rem 0 0;
  font-size: 0.8125rem;
  color: var(--burgundy-deep);
}

.pc-address {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.6rem;
  margin-top: 0.4rem;
  font-style: normal;
  font-size: 0.8125rem;
  line-height: 1.4;
  color: var(--burgundy-deep);
}

.pc-address > span:first-child {
  color: var(--burgundy);
  font-size: 1.05rem;
  margin-top: 0.1rem;
}

.nowrap {
  white-space: nowrap;
}

.pc-address small {
  font-size: 0.8125rem;
}

.pc-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-top: 0.6rem;
}

.pc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-height: 38px;
  padding: 0 1rem;
  border-radius: 999px;
  border: 1px solid var(--burgundy);
  background: rgba(255, 250, 249, 0.55);
  color: var(--burgundy);
  font-size: 0.9375rem;
  font-weight: 600;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.pc-btn.is-primary,
.pc-btn:hover,
.pc-btn:focus-visible {
  background: var(--burgundy);
  color: var(--color-bg);
}

.pc-btn.is-primary:hover,
.pc-btn.is-primary:focus-visible {
  background: var(--burgundy-deep);
  border-color: var(--burgundy-deep);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .pc-btn {
    transition: none;
  }
}

@media (max-width: 1024px) {
  .places-grid {
    grid-template-columns: 1fr 1fr;
  }

  /* Tablet e celular: mapa em cima, cartão embaixo (foto ao lado do texto) */
  .clinic-strip {
    grid-template-columns: 1fr;
    height: auto;
  }

  .clinic-map {
    height: 300px;
  }

  .place-card {
    min-height: 380px;
  }

  .pc-body {
    max-width: 30rem;
  }
}

@media (max-width: 680px) {
  .places-grid {
    grid-template-columns: 1fr;
  }

  .clinic-map {
    height: 260px;
  }

  .place-card {
    min-height: 440px;
  }

  .pc-photo {
    object-position: 50% 0%;
  }
}
</style>
