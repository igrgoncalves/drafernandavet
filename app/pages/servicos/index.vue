<script setup>
// Página Serviços — novo layout. Dados das áreas em app/utils/services.ts.
definePageMeta({ layout: 'site' })

usePageSeo({
  title: 'Serviços: reabilitação, acupuntura e comportamento',
  description: 'Reabilitação, acupuntura, fisiatria e comportamento para cães, gatos e cavalos. Atendimento em clínica, em domicílio e online em São Paulo e no Vale do Paraíba.',
  image: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783'
})

useJsonLd(breadcrumbLd([{ name: 'Início', path: '/' }, { name: 'Serviços', path: '/servicos' }], useAbsoluteUrl()))

const formats = [
  { title: 'Consulta inicial', text: 'Avaliação física e comportamental completa. É a base para indicar o melhor tratamento.' },
  { title: 'Pacote de reabilitação', text: 'Sequência de sessões com objetivos claros e reavaliações ao longo do caminho.' },
  { title: 'Sessões avulsas', text: 'Para manutenção ou necessidades pontuais, sempre a partir da avaliação.' },
  { title: 'Consultoria online', text: 'Orientação de comportamento para tutores de qualquer lugar.' }
]
</script>

<template>
  <main class="servicos">
    <!-- ============ ABERTURA ============ -->
    <SiteIntro
      title="Tratamentos que começam pela causa."
      lede="Cães, gatos e cavalos recebem a mesma linha de raciocínio: exame físico completo, leitura do comportamento e um plano de terapias integrativas feito para o caso."
      image="https://images.unsplash.com/photo-1599443015574-be5fe8a05783?q=80&w=1000&auto=format&fit=crop"
      alt="Pug preto usando colar de proteção após um procedimento"
      caption="Pós-operatório e reabilitação estão entre os casos mais comuns."
    >
      <nav class="jump" aria-label="Nesta página">
        <a href="#areas">Áreas de atuação</a>
        <a href="#formatos">Formatos de atendimento</a>
        <a href="#arsenal">Terapias</a>
      </nav>
    </SiteIntro>

    <!-- ============ ÁREAS DE ATUAÇÃO ============ -->
    <section id="areas" class="band areas">
      <div class="wrap">
        <h2>Áreas de atuação</h2>
        <div class="areas-grid">
          <NuxtLink
            v-for="s in services"
            :key="s.slug"
            :to="`/servicos/${s.slug}`"
            class="area"
          >
            <div class="area-photo">
              <img :src="s.image.replace('w=1000', 'w=900')" :alt="s.imageAlt" loading="lazy" width="900" height="675" />
            </div>
            <h3>{{ s.name }}</h3>
            <p>{{ s.summary }}</p>
            <ul class="area-focus">
              <li v-for="f in s.focus" :key="f">{{ f }}</li>
            </ul>
            <span class="area-link">Ver {{ s.name.toLowerCase() }} <Icon name="ph:arrow-right" /></span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ============ FORMATOS ============ -->
    <section id="formatos" class="band formats">
      <div class="wrap formats-grid">
        <div class="formats-head">
          <h2>Formatos de atendimento</h2>
          <p>
            Tudo começa pela consulta inicial. A partir dela, o tratamento segue no formato
            que fizer mais sentido para o seu animal e para a sua rotina: em clínica parceira,
            em casa ou online.
          </p>
        </div>
        <ul class="formats-list">
          <li v-for="f in formats" :key="f.title">
            <h3>{{ f.title }}</h3>
            <p>{{ f.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ TERAPIAS (componente compartilhado) ============ -->
    <TherapiesSection />

    <SiteClosing
      title="Não sabe por onde começar?"
      text="Me conte o que está acontecendo com o seu animal. Eu indico o formato e o tratamento mais adequados."
      message="Olá, Dra. Fernanda! Vim pela página de serviços e gostaria de entender qual atendimento é o melhor para o meu animal."
    />
  </main>
</template>

<style scoped>
/* ============================================================
   ATALHOS (abertura)
   ============================================================ */
.jump {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
  max-width: 34rem;
  font-size: 0.9375rem;
}

.jump a {
  color: var(--burgundy);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 5px;
}

.jump a:hover {
  text-decoration-color: var(--burgundy);
}

/* ============================================================
   ÁREAS DE ATUAÇÃO
   ============================================================ */
.areas {
  background: var(--color-bg-warm);
}

.areas-grid {
  display: grid;
  grid-template-columns: 7fr 5fr; /* pets na frente */
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-top: 1.5rem;
  align-items: start;
}

.area {
  display: flex;
  flex-direction: column;
  color: inherit;
}

.area-photo {
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 1.5rem;
  background: var(--color-bg);
}

.area-photo img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  transition: transform 1.2s var(--ease-out);
}

.area:hover .area-photo img {
  transform: scale(1.04);
}

.area h3 {
  font-size: clamp(1.625rem, 2.6vw, 2.25rem);
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.area > p {
  max-width: 32rem;
  margin-bottom: 1rem;
}

.area-focus {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.area-focus li {
  font-size: 0.8125rem;
  color: var(--burgundy);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.3rem 0.85rem;
  background: var(--color-bg);
}

.area-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  align-self: flex-start;
  color: var(--burgundy);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
  transition: gap 0.3s var(--ease-out), text-decoration-color 0.3s var(--ease-out);
}

.area:hover .area-link {
  gap: 0.65rem;
  text-decoration-color: var(--burgundy);
}

/* ============================================================
   FORMATOS
   ============================================================ */
.formats-grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.formats-head h2 {
  max-width: 11ch;
}

.formats-head p {
  font-size: 1.0625rem;
  max-width: 28rem;
}

.formats-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.5rem clamp(2rem, 4vw, 3rem);
}

.formats-list li {
  border-top: 2px solid var(--burgundy);
  padding-top: 1.5rem;
}

.formats-list h3 {
  font-size: 1.375rem;
  margin-bottom: 0.5rem;
}

.formats-list p {
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .area-photo img,
  .area-link {
    transition: none;
  }
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 1024px) {
  .formats-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .areas-grid,
  .formats-list {
    grid-template-columns: 1fr;
  }
}
</style>
