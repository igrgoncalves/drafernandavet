<script setup>
// Página Sobre, com a mesma condução de leitura da home: cada seção tem um
// rótulo de etapa, termina num link "Próximo" e um guia lateral (desktop)
// mostra onde se está. Ordem: o olhar → a formação → o acompanhamento → onde → contato.
// Conteúdo baseado em util/infosite.txt.
definePageMeta({ layout: 'site' })

usePageSeo({
  title: 'Sobre a Dra. Fernanda Moreno, veterinária integrativa',
  description: 'Trajetória, formação e forma de trabalhar da Dra. Fernanda Moreno: clínica, reabilitação e comportamento integrados para cães, gatos e cavalos.'
})

// Dados estruturados: a profissional
const siteUrl = useSiteUrl()
const absoluteUrl = useAbsoluteUrl()
useJsonLd([
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/sobre#fernanda`,
    name: 'Fernanda Moreno',
    honorificPrefix: 'Dra.',
    jobTitle: ['Médica veterinária', 'Fisiatra veterinária'],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Registro profissional',
      name: 'CRMV-SP 76495',
      recognizedBy: { '@type': 'Organization', name: 'Conselho Regional de Medicina Veterinária do Estado de São Paulo (CRMV-SP)' }
    },
    url: absoluteUrl('/sobre'),
    image: `${siteUrl}/images/fernanda-perfil.jpg`,
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidade São Judas Tadeu' },
    knowsAbout: ['Medicina veterinária integrativa', 'Acupuntura veterinária', 'Fisiatria veterinária', 'Comportamento animal', 'Reabilitação de cães, gatos e cavalos'],
    worksFor: { '@id': `${siteUrl}/#negocio` },
    sameAs: ['https://instagram.com/meuvinculovet']
  },
  breadcrumbLd([{ name: 'Início', path: '/' }, { name: 'Sobre', path: '/sobre' }], absoluteUrl)
])

const baseURL = useRuntimeConfig().app.baseURL

// Etapas da página: alimentam o guia lateral
const steps = [
  { id: 'olhar', label: 'Por que integrativa' },
  { id: 'formacao', label: 'Formação' },
  { id: 'acompanhamento', label: 'Acompanhamento' },
  { id: 'onde', label: 'Onde atendo' },
  { id: 'contato', label: 'Contato' }
]

// As duas pontas que a medicina integrativa junta
const ways = [
  { icon: 'ph:heartbeat', title: 'Do corpo para o comportamento', text: 'Uma agressividade repentina, uma apatia ou um medo novo muitas vezes escondem dor, desconforto ou limitação física.' },
  { icon: 'ph:brain', title: 'Do comportamento para o corpo', text: 'Estresse, rotina e ambiente agravam quadros clínicos e atrasam a recuperação.' }
]

const pillars = [
  { icon: 'ph:fingerprint', title: 'Individualidade', text: 'Nenhum protocolo se repete. Cada animal tem história, rotina e limites próprios.' },
  { icon: 'ph:hand-heart', title: 'Ciência e empatia', text: 'Métodos éticos e com fundamentação científica, com o acolhimento que o tutor precisa.' },
  { icon: 'ph:scales', title: 'Equilíbrio', text: 'O objetivo é sempre o mesmo: corpo funcional e mente tranquila, juntos.' }
]

// Formação: as três principais em destaque, as demais como especializações
const mainEducation = [
  { icon: 'ph:graduation-cap', level: 'Graduação', title: 'Medicina Veterinária', place: 'Universidade São Judas Tadeu', text: 'Base clínica para pequenos animais e equinos.' },
  { icon: 'ph:needle', level: 'Pós-graduação', title: 'Acupuntura Veterinária', place: '', text: 'Controle da dor e reequilíbrio do organismo.' },
  { icon: 'ph:person-simple-walk', level: 'Formação', title: 'Fisiatria Veterinária', place: 'Fisio Care Pet Academy', text: 'Área da medicina veterinária dedicada à reabilitação física, à fisioterapia e ao manejo da dor.' }
]

const extraEducation = [
  { title: 'Comportamento canino', place: 'Tudo de Cão', text: 'Análise comportamental e adestramento positivo.' },
  { title: 'Psicofarmacologia veterinária', place: 'INSPA Animal', text: 'Como medicamentos agem no sistema nervoso e no comportamento.' },
  { title: 'Aromaterapia animal', place: 'ABRATH', text: 'Óleos essenciais como suporte físico e emocional.' },
  { title: 'Dor × comportamento', place: 'Capacitação', text: 'Reconhecer quando uma mudança de comportamento é dor.' }
]

const journey = [
  { title: 'Primeiro contato', text: 'Uma conversa para entender a queixa principal, a rotina do animal e o que você espera do tratamento.' },
  { title: 'Avaliação completa', text: 'Palpação, exames ortopédico e neurológico, marcha e postura, junto com o histórico de comportamento e ambiente.' },
  { title: 'Plano sob medida', text: 'Terapias e manejo escolhidos para o caso, em sessões avulsas ou em pacote de reabilitação.' },
  { title: 'Acompanhamento', text: 'Reavaliações e ajustes ao longo do caminho, com você participando de cada etapa.' }
]
</script>

<template>
  <main class="sobre">
    <!-- ============ ABERTURA ============ -->
    <SiteIntro
      title="Traduzo o que o seu animal não consegue dizer."
      lede="Sou médica veterinária fisiatra e uno clínica, reabilitação e comportamento em um só olhar. Uma agressividade repentina pode ser dor. Uma apatia pode ser o ambiente. Meu trabalho é encontrar a causa antes de tratar o sintoma."
      image="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1000&auto=format&fit=crop"
      alt="Mãos de veterinária examinando um golden retriever"
      caption="O exame físico vem antes de qualquer conclusão sobre comportamento."
    >
      <div class="signature">
        <img
          :src="`${baseURL}images/fernanda-perfil.jpg`"
          alt="Dra. Fernanda Moreno"
          width="64" height="64"
        />
        <p>
          <strong>Dra. Fernanda Moreno</strong>
          <span>Médica veterinária fisiatra · CRMV-SP 76495</span>
        </p>
      </div>
    </SiteIntro>

    <!-- ============ 1. POR QUE INTEGRATIVA: as duas pontas + os pilares ============ -->
    <section id="olhar" class="band why">
      <div class="wrap">
        <div class="why-head">
          <div>
            <p class="kicker">O olhar</p>
            <h2>Por que medicina integrativa</h2>
          </div>
          <p>
            Na prática convencional, corpo e comportamento nem sempre se encontram.
            Aqui, as duas pontas são avaliadas juntas.
          </p>
        </div>

        <div class="ways">
          <article v-for="(w, i) in ways" :key="w.title" class="way">
            <Icon :name="w.icon" class="way-icon" />
            <h3>{{ w.title }}</h3>
            <p>{{ w.text }}</p>
            <span v-if="i === 0" class="way-link" aria-hidden="true"><Icon name="ph:arrows-left-right" /></span>
          </article>
        </div>

        <ul class="pillars">
          <li v-for="p in pillars" :key="p.title">
            <Icon :name="p.icon" class="pillar-icon" />
            <div>
              <h3>{{ p.title }}</h3>
              <p>{{ p.text }}</p>
            </div>
          </li>
        </ul>

        <NextStep to="formacao" label="a formação" />
      </div>
    </section>

    <!-- ============ FRASE DE RESPIRO ============ -->
    <section class="statement" aria-label="Princípio do atendimento">
      <div class="wrap">
        <p>
          Antes de interpretar um problema como emocional, faço um
          <em>exame físico completo</em>.
        </p>
      </div>
    </section>

    <!-- ============ 2. FORMAÇÃO (faixa vinho, compacta) ============ -->
    <section id="formacao" class="band education">
      <div class="wrap edu-grid">
        <div class="edu-head">
          <p class="kicker on-dark">Formação</p>
          <h2>Três frentes que conversam entre si.</h2>
          <p>Atualização constante em clínica, reabilitação e comportamento.</p>
        </div>

        <div class="edu-body">
          <ul class="edu-main">
            <li v-for="e in mainEducation" :key="e.title">
              <Icon :name="e.icon" class="edu-icon" />
              <div class="edu-name">
                <h3>{{ e.title }}</h3>
                <p>{{ e.place ? `${e.place} · ` : '' }}{{ e.text }}</p>
              </div>
              <span class="edu-level">{{ e.level }}</span>
            </li>
          </ul>
        </div>

        <!-- Especializações: uma fileira só, na largura toda da faixa -->
        <div class="edu-extra">
          <h3>Especializações</h3>
          <ul>
            <li v-for="e in extraEducation" :key="e.title">
              <strong>{{ e.title }}</strong>
              <span>{{ e.place }}</span>
              <p>{{ e.text }}</p>
            </li>
          </ul>
          <NextStep to="acompanhamento" label="como é o acompanhamento" on-dark />
        </div>
      </div>
    </section>

    <!-- ============ 3. COMO É O ACOMPANHAMENTO ============ -->
    <section id="acompanhamento" class="band journey">
      <div class="wrap journey-grid">
        <div class="journey-head">
          <p class="kicker">Passo a passo</p>
          <h2>Como é o acompanhamento</h2>
          <p>
            Do primeiro contato à alta. Você participa de tudo: sem a sua observação
            do dia a dia, o tratamento não se sustenta.
          </p>
        </div>

        <div>
          <ol class="journey-list">
            <li v-for="(j, i) in journey" :key="j.title">
              <span class="journey-n" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
              <div>
                <h3>{{ j.title }}</h3>
                <p>{{ j.text }}</p>
              </div>
            </li>
          </ol>
          <NextStep to="onde" label="onde ela atende" />
        </div>
      </div>
    </section>

    <!-- ============ 4. ONDE ATENDO: três formas, lado a lado ============ -->
    <section id="onde" class="band where">
      <div class="wrap">
        <p class="kicker">Onde</p>
        <h2>Onde atendo</h2>

        <ul class="places">
          <li class="place is-main">
            <Icon name="ph:buildings" class="place-icon" />
            <h3>Na clínica</h3>
            <p>
              <strong>Fisio Care Pet</strong>, referência em fisioterapia veterinária na
              Zona Leste de São Paulo, com estrutura de reabilitação.
            </p>
            <dl>
              <div>
                <dt><Icon name="ph:map-pin" /><span class="sr-only">Endereço</span></dt>
                <dd>{{ CLINIC.address }} ({{ CLINIC.host }})</dd>
              </div>
              <div>
                <dt><Icon name="ph:globe" /><span class="sr-only">Site</span></dt>
                <dd><a :href="CLINIC.site" target="_blank" rel="noopener">fisiocarepet.com.br</a></dd>
              </div>
            </dl>
            <a :href="CLINIC.mapsUrl" target="_blank" rel="noopener" class="link-cta">
              Ver no mapa <Icon name="ph:arrow-up-right" />
            </a>
          </li>
          <li class="place">
            <Icon name="ph:house-line" class="place-icon" />
            <h3>Em domicílio</h3>
            <p>São Paulo (foco na Zona Leste) e Vale do Paraíba / Alto Tietê.</p>
          </li>
          <li class="place">
            <Icon name="ph:video-camera" class="place-icon" />
            <h3>Online</h3>
            <p>Consultoria de comportamento para tutores de qualquer lugar.</p>
          </li>
        </ul>

        <NextStep to="contato" label="falar com a Dra. Fernanda" />
      </div>
    </section>

    <!-- ============ 5. CONTATO ============ -->
    <div id="contato">
      <SiteClosing message="Olá, Dra. Fernanda! Vim pela página Sobre e gostaria de conversar sobre o meu animal." />
    </div>

    <ReadingGuide :steps="steps" />
  </main>
</template>

<style scoped>
/* Base compartilhada (cores, .wrap, h2, .kicker, .link-cta) em assets/css/site.css */

/* ============================================================
   ASSINATURA (dentro da abertura)
   ============================================================ */
.signature {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
  max-width: 34rem;
}

.signature img {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
}

.signature p {
  display: flex;
  flex-direction: column;
  margin: 0;
  font-size: 0.875rem;
}

.signature strong {
  color: var(--burgundy);
  font-size: 1.0625rem;
  font-weight: 600;
}

/* Texto corrido mais legível (mesmo ajuste da home) */
.why-head p:not(.kicker),
.journey-head p:not(.kicker),
.place p {
  color: var(--color-text);
  font-size: 1.0625rem;
  line-height: 1.7;
}

/* ============================================================
   1. POR QUE INTEGRATIVA
   ============================================================ */
.why {
  background: var(--color-bg-warm);
}

.why-head {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: clamp(1.5rem, 6vw, 5.5rem);
  align-items: end;
  margin-bottom: clamp(2.5rem, 5vw, 3.5rem);
}

.why-head h2 {
  max-width: 12ch;
  margin: 0;
}

.why-head > p {
  max-width: 32rem;
  margin: 0;
}

/* As duas pontas: dois cartões ligados por uma seta de mão dupla */
.ways {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.25rem, 3vw, 2.5rem);
}

.way {
  position: relative;
  background: var(--color-bg);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: clamp(1.5rem, 3vw, 2.25rem);
}

.way-icon {
  font-size: 2rem;
  color: var(--rose);
  margin-bottom: 1rem;
}

.way h3 {
  font-size: clamp(1.25rem, 1.9vw, 1.5rem);
  letter-spacing: -0.02em;
  color: var(--burgundy);
  margin-bottom: 0.5rem;
}

.way p {
  margin: 0;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--color-text);
}

/* Seta de mão dupla entre os cartões */
.way-link {
  position: absolute;
  top: 50%;
  right: calc(-1 * clamp(1.25rem, 3vw, 2.5rem) / 2);
  z-index: 1;
  transform: translate(50%, -50%);
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  font-size: 1.35rem;
  border-radius: 50%;
  background: var(--burgundy);
  color: var(--color-bg);
  box-shadow: 0 0 0 6px var(--color-bg-warm);
}

/* Pilares: ícone + nome + frase, em linha */
.pillars {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
}

.pillars li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.pillar-icon {
  font-size: 1.6rem;
  color: var(--rose);
}

.pillars h3 {
  font-size: 1.1875rem;
  margin-bottom: 0.3rem;
}

.pillars p {
  margin: 0;
  font-size: 0.9375rem;
}

/* ============================================================
   FRASE DE RESPIRO
   ============================================================ */
.statement {
  padding: clamp(4rem, 10vw, 8rem) 0;
}

.statement p {
  margin: 0;
  max-width: 22ch;
  font-size: clamp(2rem, 4.4vw, 3.5rem);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.035em;
  color: var(--burgundy);
  text-wrap: balance;
}

.statement em {
  font-style: normal;
  color: var(--rose);
}

/* ============================================================
   2. FORMAÇÃO (faixa vinho, compacta: lê-se de relance)
   ============================================================ */
.education {
  --edu-line: rgba(255, 250, 249, 0.16);
  --edu-muted: rgba(255, 250, 249, 0.74);
  background: var(--burgundy-deep);
  color: var(--color-bg);
}

.education h2,
.education h3 {
  color: var(--color-bg);
}

.edu-grid {
  display: grid;
  grid-template-columns: 4fr 7fr;
  gap: clamp(2.5rem, 4vw, 3.5rem) clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.edu-head {
  position: sticky;
  top: 6.5rem; /* abaixo da cápsula do menu */
}

.edu-head h2 {
  max-width: 12ch;
}

.edu-head p {
  color: var(--edu-muted);
  font-size: 1.0625rem;
  max-width: 24rem;
  margin: 0;
}

/* Formações principais: uma por linha, nome em destaque e nível à direita */
.edu-main li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1.25rem;
  padding: 1.35rem 0;
  border-top: 1px solid var(--edu-line);
}

.edu-main li:last-child {
  border-bottom: 1px solid var(--edu-line);
}

.edu-icon {
  font-size: 1.75rem;
  color: var(--rose-soft);
}

.edu-name h3 {
  font-size: clamp(1.25rem, 1.9vw, 1.5rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin: 0 0 0.25rem;
}

.edu-name p {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--edu-muted);
}

.edu-level {
  justify-self: end;
  white-space: nowrap;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--rose-soft);
  border: 1px solid rgba(220, 159, 137, 0.45);
  border-radius: 999px;
  padding: 0.3rem 0.85rem;
}

/* Especializações: fileira de 4 na largura toda (abaixo do título e da lista),
   nome + instituição + uma linha do que agrega */
.edu-extra {
  grid-column: 1 / -1;
}

.edu-extra h3 {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--rose-soft);
  margin-bottom: 1rem;
}

.edu-extra ul {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}

.edu-extra li {
  padding: 1rem 1.15rem;
  border-radius: 14px;
  background: rgba(255, 250, 249, 0.06);
  border: 1px solid var(--edu-line);
}

.edu-extra strong {
  display: block;
  font-weight: 600;
  font-size: 1rem;
}

.edu-extra span {
  display: block;
  font-size: 0.8125rem;
  color: var(--rose-soft);
  margin-bottom: 0.4rem;
}

.edu-extra p {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--edu-muted);
}

/* ============================================================
   3. ACOMPANHAMENTO
   ============================================================ */
.journey-grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.journey-head {
  position: sticky;
  top: 6.5rem; /* abaixo da cápsula do menu */
}

.journey-head h2 {
  max-width: 11ch;
}

.journey-head p {
  max-width: 26rem;
}

.journey-list li {
  display: grid;
  grid-template-columns: 5rem 1fr;
  gap: 1rem;
  padding: 2rem 0;
  border-top: 1px solid var(--line);
}

.journey-list li:last-child {
  border-bottom: 1px solid var(--line);
}

/* Números grandes: dá para entender o processo só passando o olho */
.journey-n {
  font-size: clamp(2.25rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--rose);
  font-variant-numeric: tabular-nums;
}

.journey-list h3 {
  font-size: 1.375rem;
  margin-bottom: 0.4rem;
}

.journey-list p {
  margin: 0;
  max-width: 36rem;
  color: var(--color-text);
}

/* ============================================================
   4. ONDE ATENDO
   ============================================================ */
.where {
  background: var(--color-bg-warm);
}

.places {
  display: grid;
  grid-template-columns: 6fr 4fr 4fr;
  gap: clamp(1rem, 2.5vw, 1.75rem);
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
}

.place {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: var(--color-bg);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: clamp(1.5rem, 3vw, 2.25rem);
}

.place-icon {
  font-size: 2rem;
  color: var(--rose);
  margin-bottom: 1rem;
}

.place h3 {
  font-size: 1.375rem;
  color: var(--burgundy);
  margin-bottom: 0.5rem;
}

.place p {
  margin: 0;
}

.place strong {
  color: var(--burgundy);
}

.place dl {
  margin: 1.25rem 0 1.5rem;
  display: grid;
  gap: 0.6rem;
  width: 100%;
}

.place dl div {
  display: grid;
  grid-template-columns: 1.25rem 1fr;
  gap: 0.6rem;
  align-items: start;
}

.place dt {
  color: var(--rose);
  padding-top: 0.2rem;
}

.place dd {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--color-text);
}

.place dd a {
  color: var(--burgundy);
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 3px;
}

.place .link-cta {
  margin-top: auto;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 1024px) {
  .why-head,
  .edu-grid,
  .journey-grid {
    grid-template-columns: 1fr;
  }

  .edu-head,
  .journey-head {
    position: static;
  }

  .edu-extra ul {
    grid-template-columns: 1fr 1fr;
  }

  .pillars {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .places {
    grid-template-columns: 1fr 1fr;
  }

  .place.is-main {
    grid-column: 1 / -1;
  }
}

@media (max-width: 680px) {
  /* As pontas empilham; a seta fica entre elas, girada */
  .ways {
    grid-template-columns: 1fr;
  }

  .way-link {
    top: auto;
    right: 50%;
    bottom: calc(-1 * clamp(1.25rem, 3vw, 2.5rem) / 2);
    transform: translate(50%, 50%) rotate(90deg);
  }

  /* Formação: o nível desce para baixo do nome, como texto simples */
  .edu-main li {
    grid-template-columns: auto 1fr;
    align-items: start;
    gap: 0.25rem 1rem;
    padding: 1.1rem 0;
  }

  .edu-icon {
    font-size: 1.5rem;
    margin-top: 0.15rem;
  }

  .edu-level {
    grid-column: 2;
    justify-self: start;
    border: 0;
    padding: 0;
  }

  .edu-extra ul {
    grid-template-columns: 1fr;
  }

  .journey-list li {
    grid-template-columns: 3.25rem 1fr;
    padding: 1.5rem 0;
  }

  .journey-n {
    font-size: 1.875rem;
  }

  .places {
    grid-template-columns: 1fr;
  }
}
</style>
