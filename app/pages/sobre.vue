<script setup>
// Página Sobre — novo layout ("Retrato e manifesto").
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
    jobTitle: 'Médica veterinária',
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
const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rua Alonso Calhamares, 363, Penha, São Paulo')

const pillars = [
  { title: 'Individualidade', text: 'Nenhum protocolo se repete. Cada animal tem história, rotina e limites próprios.' },
  { title: 'Ciência e empatia', text: 'Métodos éticos e com fundamentação científica, com o acolhimento que o tutor precisa.' },
  { title: 'Equilíbrio', text: 'O objetivo é sempre o mesmo: corpo funcional e mente tranquila, juntos.' }
]

// Formação completa (em ordem de peso na prática clínica)
const education = [
  { title: 'Medicina Veterinária', place: 'Universidade São Judas Tadeu', status: 'Graduação', text: 'Base clínica para pequenos animais e equinos.' },
  { title: 'Acupuntura Veterinária', place: 'Pós-graduação', status: 'Em andamento', text: 'Controle da dor e reequilíbrio do organismo.' },
  { title: 'Fisiatria Veterinária', place: 'Fisio Care Pet Academy', status: 'Em andamento', text: 'Reabilitação física, fisioterapia e manejo da dor.' },
  { title: 'Comportamento canino', place: 'Tudo de Cão', status: 'Formação', text: 'Análise comportamental e adestramento positivo.' },
  { title: 'Psicofarmacologia veterinária', place: 'INSPA Animal', status: 'Curso', text: 'Como medicamentos agem no sistema nervoso e no comportamento.' },
  { title: 'Aromaterapia animal', place: 'ABRATH', status: 'Certificação', text: 'Óleos essenciais como suporte físico e emocional.' },
  { title: 'Dor × comportamento', place: 'Formação complementar', status: 'Capacitação', text: 'Reconhecer quando uma mudança de comportamento é dor.' }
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
      lede="Sou médica veterinária e uno clínica, reabilitação e comportamento em um só olhar. Uma agressividade repentina pode ser dor. Uma apatia pode ser o ambiente. Meu trabalho é encontrar a causa antes de tratar o sintoma."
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
          <span>Médica veterinária · CRMV ativo</span>
        </p>
      </div>
    </SiteIntro>

    <!-- ============ POR QUE INTEGRATIVA ============ -->
    <section class="band why">
      <div class="wrap">
        <div class="why-grid">
          <h2>Por que medicina integrativa</h2>
          <div class="why-text">
            <p>
              Alterações de comportamento muitas vezes escondem dor, desconforto ou limitação física.
              E o caminho inverso também existe: estresse, rotina e ambiente agravam quadros clínicos.
              Na prática convencional, essas duas pontas nem sempre se encontram.
            </p>
            <p>
              Por isso, antes de interpretar um problema como emocional, faço um exame físico completo.
              Em paralelo, levanto histórico, rotina e ambiente. Você, tutor, participa de tudo:
              sem a sua observação do dia a dia, o tratamento não se sustenta.
            </p>
          </div>
        </div>

        <ul class="pillars">
          <li v-for="p in pillars" :key="p.title">
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ FORMAÇÃO COMPLETA (faixa vinho-escuro) ============ -->
    <section class="band education">
      <div class="wrap">
        <div class="edu-head">
          <h2>Formação</h2>
          <p>
            Atualização constante em três frentes que conversam entre si:
            clínica, reabilitação e comportamento.
          </p>
        </div>

        <ol class="edu-list">
          <li v-for="e in education" :key="e.title">
            <div class="edu-name">
              <h3>{{ e.title }}</h3>
              <span>{{ e.place }}</span>
            </div>
            <p>{{ e.text }}</p>
            <span class="edu-status">{{ e.status }}</span>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============ COMO É O ACOMPANHAMENTO ============ -->
    <section class="band journey">
      <div class="wrap journey-grid">
        <div class="journey-head">
          <h2>Como é o acompanhamento</h2>
          <p>Do primeiro contato à alta, cada etapa é pensada para o seu animal e para a sua rotina.</p>
        </div>

        <ol class="journey-list">
          <li v-for="(j, i) in journey" :key="j.title">
            <span class="journey-n" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            <div>
              <h3>{{ j.title }}</h3>
              <p>{{ j.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============ ONDE ATENDO ============ -->
    <section class="band where">
      <div class="wrap where-grid">
        <div class="where-text">
          <h2>Onde atendo</h2>
          <p>
            Para consultas e sessões presenciais com estrutura de reabilitação, atendo na
            <strong>Fisio Care Pet</strong>, referência em fisioterapia veterinária na Zona Leste de São Paulo.
            Também vou até você em São Paulo e no Vale do Paraíba / Alto Tietê, e ofereço consultoria
            de comportamento online.
          </p>
          <a :href="MAPS" target="_blank" rel="noopener" class="link-cta">
            Ver a clínica no mapa <Icon name="ph:arrow-up-right" />
          </a>
        </div>

        <dl class="where-card">
          <div>
            <dt>Clínica</dt>
            <dd>Fisio Care Pet — Rua Alonso Calhamares, 363 (Pet Shop Bicho Solto), Penha, São Paulo</dd>
          </div>
          <div>
            <dt>Telefones da clínica</dt>
            <dd>(11) 99591-1206 · (11) 95303-1449</dd>
          </div>
          <div>
            <dt>Site da clínica</dt>
            <dd><a href="https://fisiocarepet.com.br" target="_blank" rel="noopener">fisiocarepet.com.br</a></dd>
          </div>
          <div>
            <dt>Em domicílio</dt>
            <dd>São Paulo (foco na Zona Leste) e Vale do Paraíba / Alto Tietê</dd>
          </div>
          <div>
            <dt>Online</dt>
            <dd>Consultoria de comportamento para tutores de qualquer lugar</dd>
          </div>
        </dl>
      </div>
    </section>

    <SiteClosing message="Olá, Dra. Fernanda! Vim pela página Sobre e gostaria de conversar sobre o meu animal." />
  </main>
</template>

<style scoped>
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

/* ============================================================
   POR QUE INTEGRATIVA
   ============================================================ */
.why {
  background: var(--color-bg-warm);
}

.why-grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(2rem, 6vw, 5.5rem);
  align-items: start;
}

.why-grid h2 {
  max-width: 12ch;
}

.why-text p {
  font-size: 1.0625rem;
  line-height: 1.7;
  max-width: 40rem;
}

.why-text p:first-child {
  font-size: clamp(1.1875rem, 1.6vw, 1.375rem);
  line-height: 1.55;
  color: var(--burgundy);
  font-weight: 500;
  letter-spacing: -0.01em;
}

.pillars {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(2rem, 4vw, 3.5rem);
  margin-top: clamp(3rem, 6vw, 4.5rem);
}

.pillars li {
  border-top: 2px solid var(--burgundy);
  padding-top: 1.5rem;
}

.pillars h3 {
  font-size: 1.375rem;
  margin-bottom: 0.5rem;
}

.pillars p {
  margin: 0;
}

/* ============================================================
   FORMAÇÃO (faixa vinho-escuro, lista completa)
   ============================================================ */
.education {
  --edu-line: rgba(255, 250, 249, 0.18);
  --edu-muted: rgba(255, 250, 249, 0.74);
  background: var(--burgundy-deep);
  color: var(--color-bg);
}

.education h2,
.education h3 {
  color: var(--color-bg);
}

.edu-head {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: end;
  margin-bottom: clamp(2.5rem, 5vw, 3.5rem);
}

.edu-head h2 {
  font-size: clamp(2.25rem, 4.6vw, 3.75rem);
  margin: 0;
}

.edu-head p {
  color: var(--edu-muted);
  font-size: 1.0625rem;
  margin: 0;
}

/* Uma formação por linha: nome + instituição | o que agrega | status */
.edu-list li {
  display: grid;
  grid-template-columns: 5fr 5fr 2fr;
  gap: 1rem clamp(1.5rem, 4vw, 3rem);
  align-items: baseline;
  padding: 1.6rem 0;
  border-top: 1px solid var(--edu-line);
}

.edu-list li:last-child {
  border-bottom: 1px solid var(--edu-line);
}

/* As três formações principais ganham mais peso */
.edu-list li:nth-child(-n + 3) h3 {
  font-size: clamp(1.375rem, 2.2vw, 1.75rem);
}

.edu-name h3 {
  font-size: 1.1875rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-bottom: 0.2rem;
}

.edu-name span {
  font-size: 0.875rem;
  color: var(--rose-soft);
}

.edu-list p {
  color: var(--edu-muted);
  font-size: 0.9375rem;
  margin: 0;
}

.edu-status {
  justify-self: end;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--rose-soft);
  border: 1px solid rgba(220, 159, 137, 0.45);
  border-radius: 999px;
  padding: 0.3rem 0.85rem;
  white-space: nowrap;
}

/* ============================================================
   ACOMPANHAMENTO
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
  font-size: 1.0625rem;
  max-width: 26rem;
}

.journey-list li {
  display: grid;
  grid-template-columns: 4.5rem 1fr;
  gap: 1rem;
  padding: 2rem 0;
  border-top: 1px solid var(--line);
}

.journey-list li:last-child {
  border-bottom: 1px solid var(--line);
}

.journey-n {
  font-size: 2rem;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.03em;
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
}

/* ============================================================
   ONDE ATENDO
   ============================================================ */
.where {
  background: var(--color-bg-warm);
}

.where-grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.where-text p {
  font-size: 1.0625rem;
  line-height: 1.7;
  margin-bottom: 2rem;
}

.where-text strong {
  color: var(--burgundy);
}

.where-card {
  margin: 0;
  background: var(--color-bg);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 0.5rem clamp(1.5rem, 3vw, 2.25rem);
}

.where-card div {
  display: grid;
  grid-template-columns: 10rem 1fr;
  gap: 1rem;
  padding: 1.15rem 0;
}

.where-card div + div {
  border-top: 1px solid var(--line);
}

.where-card dt {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--burgundy);
}

.where-card dd {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--color-text);
}

.where-card a {
  color: var(--burgundy);
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 3px;
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 1024px) {
  .why-grid,
  .edu-head,
  .journey-grid,
  .where-grid {
    grid-template-columns: 1fr;
  }

  .journey-head {
    position: static;
  }

  .edu-list li {
    grid-template-columns: 1fr 1fr;
  }

  .edu-list p {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  .edu-status {
    grid-row: 1;
    grid-column: 2;
  }
}

@media (max-width: 680px) {
  .pillars {
    grid-template-columns: 1fr;
  }

  .edu-list li {
    grid-template-columns: 1fr;
  }

  .edu-status {
    grid-row: auto;
    grid-column: auto;
    justify-self: start;
  }

  .edu-list p {
    grid-row: auto;
  }

  .journey-list li {
    grid-template-columns: 3rem 1fr;
  }

  .journey-n {
    font-size: 1.5rem;
  }

  .where-card div {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
</style>
