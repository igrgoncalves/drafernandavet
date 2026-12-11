<script setup>
// Página Serviços. Diferente da home e do Sobre (que se leem em sequência),
// aqui a pessoa está escolhendo. A página se organiza em três perguntas,
// apresentadas logo na abertura como um índice:
//   01 Para quem? (área de atuação) → 02 Como? (formato) → 03 Com o quê? (terapias, com filtro por objetivo).
// Rótulos numerados, links "Próximo" e o guia lateral mantêm a mesma condução do resto do site.
// Dados das áreas em app/utils/services.ts.
definePageMeta({ layout: 'site' })

usePageSeo({
  title: 'Serviços: reabilitação, acupuntura e comportamento',
  description: 'Reabilitação, acupuntura, fisiatria e comportamento para cães, gatos e cavalos. Atendimento em clínica, em domicílio e online em São Paulo e no Vale do Paraíba.',
  image: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783',
  imageAlt: 'Pug preto usando colar de proteção após um procedimento'
})

useJsonLd(breadcrumbLd([{ name: 'Início', path: '/' }, { name: 'Serviços', path: '/servicos' }], useAbsoluteUrl()))

const goTo = useGoTo()

// As três perguntas da página (índice da abertura + guia lateral)
const questions = [
  { id: 'areas', n: '01', ask: 'Para quem?', answer: 'Cães e gatos, cavalos ou comportamento' },
  { id: 'formatos', n: '02', ask: 'Como?', answer: 'Consulta, pacote, sessão avulsa ou online' },
  { id: 'arsenal', n: '03', ask: 'Com o quê?', answer: '9 terapias combinadas' }
]

const steps = [
  { id: 'areas', label: 'Para quem' },
  { id: 'formatos', label: 'Formatos' },
  { id: 'arsenal', label: 'Terapias' },
  { id: 'contato', label: 'Contato' }
]

const areaIcons = { 'pequenos-animais': 'ph:dog', equinos: 'ph:horse', comportamento: 'ph:brain' }

// Formatos: a consulta inicial é sempre o primeiro passo; depois, um dos caminhos
const continuations = [
  { icon: 'ph:calendar-check', title: 'Pacote de reabilitação', text: 'Sequência de sessões com objetivos claros e reavaliações ao longo do caminho.', when: 'Para quem está em recuperação' },
  { icon: 'ph:repeat', title: 'Sessões avulsas', text: 'Para manutenção ou necessidades pontuais, sempre a partir da avaliação.', when: 'Para manter o que foi conquistado' }
]

const places = [
  { icon: 'ph:buildings', label: 'Clínica parceira (Penha, SP)' },
  { icon: 'ph:house-line', label: 'Em domicílio' },
  { icon: 'ph:video-camera', label: 'Online' }
]
</script>

<template>
  <main class="servicos">
    <!-- ============ ABERTURA + ÍNDICE DAS TRÊS PERGUNTAS ============ -->
    <SiteIntro
      title="Tratamentos que começam pela causa."
      lede="Cães, gatos e cavalos recebem a mesma linha de raciocínio: exame físico completo, leitura do comportamento e um plano de terapias integrativas feito para o caso."
      image="https://images.unsplash.com/photo-1599443015574-be5fe8a05783?q=80&w=1000&auto=format&fit=crop"
      alt="Pug preto usando colar de proteção após um procedimento"
      caption="Pós-operatório e reabilitação estão entre os casos mais comuns."
    >
      <nav class="ask-index" aria-label="Nesta página">
        <p class="ask-title">Encontre o atendimento em três perguntas</p>
        <ol>
          <li v-for="q in questions" :key="q.id">
            <a :href="`#${q.id}`" @click.prevent="goTo(q.id)">
              <span class="ask-n">{{ q.n }}</span>
              <span class="ask-text">
                <strong>{{ q.ask }}</strong>
                <span>{{ q.answer }}</span>
              </span>
              <Icon name="ph:arrow-down" class="ask-arrow" />
            </a>
          </li>
        </ol>
      </nav>
    </SiteIntro>

    <!-- ============ 01. PARA QUEM: as áreas de atuação ============ -->
    <section id="areas" class="band areas">
      <div class="wrap">
        <div class="sec-head">
          <div>
            <p class="kicker">01 · Para quem</p>
            <h2>Áreas de atuação</h2>
          </div>
          <p>Escolha a área para ver os sinais, como funciona o atendimento e o que pode entrar no tratamento.</p>
        </div>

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
            <h3><Icon :name="areaIcons[s.slug]" class="area-icon" /> {{ s.name }}</h3>
            <p>{{ s.summary }}</p>
            <ul class="area-focus">
              <li v-for="f in s.focus" :key="f">{{ f }}</li>
            </ul>
            <span class="area-link">Ver {{ s.name.toLowerCase() }} <Icon name="ph:arrow-right" /></span>
          </NuxtLink>
        </div>

        <NextStep to="formatos" label="os formatos de atendimento" />
      </div>
    </section>

    <!-- ============ 02. COMO: o caminho do atendimento ============ -->
    <section id="formatos" class="band formats">
      <div class="wrap">
        <div class="sec-head">
          <div>
            <p class="kicker">02 · Como</p>
            <h2>Formatos de atendimento</h2>
          </div>
          <p>Tudo começa pela consulta inicial. A partir dela, o tratamento segue no formato que fizer mais sentido para o seu animal e para a sua rotina.</p>
        </div>

        <div class="path">
          <!-- Passo obrigatório -->
          <article class="path-start">
            <Icon name="ph:stethoscope" class="path-icon" />
            <span class="path-tag">Sempre o primeiro passo</span>
            <h3>Consulta inicial</h3>
            <p>Avaliação física e comportamental completa. É a base para indicar o melhor tratamento.</p>
          </article>

          <span class="path-arrow" aria-hidden="true"><Icon name="ph:arrow-right" /></span>

          <!-- Depois, um dos caminhos -->
          <div class="path-then">
            <p class="path-then-label">Depois, um destes caminhos:</p>
            <article v-for="c in continuations" :key="c.title" class="path-option">
              <Icon :name="c.icon" class="path-icon" />
              <div>
                <h3>{{ c.title }}</h3>
                <p>{{ c.text }}</p>
                <span class="path-when">{{ c.when }}</span>
              </div>
            </article>
          </div>
        </div>

        <!-- Alternativa à parte: comportamento online -->
        <article class="online">
          <Icon name="ph:video-camera" class="path-icon" />
          <div>
            <h3>Consultoria online</h3>
            <p>Orientação de comportamento para tutores de qualquer lugar. <NuxtLink to="/servicos/comportamento" class="online-link">Ver atendimento comportamental</NuxtLink></p>
          </div>
        </article>

        <div class="places">
          <span class="places-label">Onde:</span>
          <ul>
            <li v-for="p in places" :key="p.label"><Icon :name="p.icon" /> {{ p.label }}</li>
          </ul>
          <NuxtLink to="/sobre#onde" class="places-more">Endereço e regiões <Icon name="ph:arrow-right" /></NuxtLink>
        </div>

        <NextStep to="arsenal" label="as terapias" />
      </div>
    </section>

    <!-- ============ 03. COM O QUÊ: arsenal com filtro por objetivo ============ -->
    <TherapiesSection kicker="03 · Com o quê">
      <NextStep to="contato" label="falar com a Dra. Fernanda" />
    </TherapiesSection>

    <!-- ============ CONTATO ============ -->
    <div id="contato">
      <SiteClosing
        title="Não sabe por onde começar?"
        text="Me conte o que está acontecendo com o seu animal. Eu indico o formato e o tratamento mais adequados."
        message="Olá, Dra. Fernanda! Vim pela página de serviços e gostaria de entender qual atendimento é o melhor para o meu animal."
      />
    </div>

    <ReadingGuide :steps="steps" />
  </main>
</template>

<style scoped>
/* Base compartilhada (cores, .wrap, h2, .kicker, .link-cta) em assets/css/site.css */

/* ============================================================
   ÍNDICE DAS TRÊS PERGUNTAS (abertura)
   ============================================================ */
.ask-index {
  max-width: 34rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.ask-title {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--rose);
  margin: 0 0 0.5rem;
}

.ask-index a {
  display: grid;
  grid-template-columns: 2.75rem 1fr auto;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--line);
  color: inherit;
}

.ask-n {
  font-size: 1.375rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--rose);
  font-variant-numeric: tabular-nums;
}

.ask-text strong {
  display: block;
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--burgundy);
}

.ask-text span {
  font-size: 0.9375rem;
  color: var(--color-text-light);
}

.ask-arrow {
  color: var(--rose);
  transition: transform 0.3s var(--ease-out);
}

.ask-index a:hover .ask-arrow {
  transform: translateY(3px);
}

.ask-index a:hover strong {
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 4px;
}

/* ============================================================
   CABEÇALHO DAS SEÇÕES (rótulo + título | texto curto)
   ============================================================ */
.sec-head {
  display: grid;
  grid-template-columns: 6fr 5fr;
  gap: clamp(1rem, 6vw, 5rem);
  align-items: end;
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.sec-head h2,
.sec-head > p {
  margin: 0;
}

.sec-head > p {
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--color-text);
  max-width: 30rem;
}

/* ============================================================
   01. ÁREAS DE ATUAÇÃO
   ============================================================ */
.areas {
  background: var(--color-bg-warm);
}

.areas-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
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
  display: flex;
  align-items: flex-start; /* ícone alinhado à primeira linha quando o nome quebra */
  gap: 0.6rem;
  font-size: clamp(1.625rem, 2.6vw, 2.25rem);
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.area-icon {
  flex-shrink: 0;
  margin-top: 0.12em;
  color: var(--rose);
  font-size: 0.9em;
}

.area > p {
  max-width: 32rem;
  margin-bottom: 1rem;
  font-size: 1.0625rem;
  color: var(--color-text);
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
   02. FORMATOS: o caminho (consulta → pacote ou avulsas)
   ============================================================ */
.path {
  display: grid;
  grid-template-columns: 5fr auto 7fr;
  gap: clamp(1rem, 2.5vw, 1.75rem);
  align-items: center;
}

.path-icon {
  font-size: 1.75rem;
  color: var(--rose);
}

/* Passo obrigatório em destaque (vinho) */
.path-start {
  position: relative;
  background: var(--burgundy-deep);
  color: var(--color-bg);
  border-radius: 22px;
  padding: clamp(1.75rem, 3.5vw, 2.5rem);
}

.path-start .path-icon {
  display: block;
  color: var(--rose-soft);
  font-size: 2.25rem;
  margin-bottom: 1rem;
}

.path-start h3 {
  color: var(--color-bg);
  font-size: clamp(1.5rem, 2.4vw, 1.875rem);
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.path-start p {
  margin: 0;
  font-size: 1.0625rem;
  line-height: 1.6;
  color: rgba(255, 250, 249, 0.8);
}

.path-tag {
  display: inline-block;
  margin-bottom: 0.9rem;
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
  border: 1px solid rgba(220, 159, 137, 0.45);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--rose-soft);
}

.path-arrow {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  background: var(--color-bg-warm);
  color: var(--burgundy);
  font-size: 1.25rem;
}

.path-then {
  display: grid;
  gap: 0.75rem;
}

.path-then-label {
  margin: 0 0 0.25rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--burgundy);
}

.path-option,
.online {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem;
  align-items: start;
  padding: 1.25rem 1.4rem;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--color-bg);
}

.path-option h3,
.online h3 {
  font-size: 1.25rem;
  color: var(--burgundy);
  margin-bottom: 0.25rem;
}

.path-option p,
.online p {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--color-text);
}

.online-link {
  font-weight: 600;
  color: var(--burgundy);
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 4px;
  white-space: nowrap;
}

.online-link:hover {
  text-decoration-color: var(--burgundy);
}

.path-when {
  display: inline-block;
  margin-top: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--rose);
}

/* Consultoria online: alternativa à parte, abaixo do caminho */
.online {
  margin-top: clamp(1.5rem, 3vw, 2rem);
  align-items: center;
  background: var(--color-bg-warm);
  border-style: dashed;
}

.online h3 {
  margin: 0;
}

.online > div {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 1rem;
}

/* Faixa "Onde" */
.places {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.25rem;
  margin-top: clamp(1.5rem, 3vw, 2rem);
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.places-label {
  font-weight: 600;
  color: var(--burgundy);
}

.places ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
}

.places li {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9375rem;
  color: var(--color-text);
}

.places li .iconify {
  color: var(--rose);
}

.places-more {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--burgundy);
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .area-photo img,
  .area-link,
  .ask-arrow {
    transition: none;
  }
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 1024px) {
  .areas-grid {
    grid-template-columns: 1fr 1fr;
  }

  .sec-head {
    grid-template-columns: 1fr;
  }

  .path {
    grid-template-columns: 1fr;
  }

  /* A seta passa a apontar para baixo, entre o passo e os caminhos */
  .path-arrow {
    justify-self: center;
    transform: rotate(90deg);
  }

  .places-more {
    margin-left: 0;
  }
}

@media (max-width: 680px) {
  .areas-grid {
    grid-template-columns: 1fr;
  }

  .path-option,
  .online {
    padding: 1.1rem;
  }

  .places ul {
    flex-direction: column;
  }
}
</style>
