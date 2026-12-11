<script setup>
// Página de cada post — novo layout. Posts em app/utils/blogPosts.ts.
const route = useRoute()

definePageMeta({ layout: 'site' })

const post = computed(() => blogPosts.find(p => p.slug === route.params.slug))

// Post inexistente: exibe a página 404 (app/error.vue) com status HTTP correto
if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post não encontrado', fatal: true })
}

const related = computed(() => blogPosts.filter(p => p.slug !== post.value.slug).slice(0, 2))
const baseURL = useRuntimeConfig().app.baseURL
// Links internos escritos no texto do post (href="/...") ganham o caminho base do site
const bodyHtml = computed(() => post.value.content.replace(/href="\//g, `href="${baseURL}`))
const closingMessage = computed(() => `Olá, Dra. Fernanda! Li o artigo “${post.value.title}” e gostaria de conversar sobre o meu animal.`)

usePageSeo({
  title: () => post.value.title,
  description: () => post.value.desc,
  image: () => post.value.image,
  imageAlt: () => post.value.imageAlt,
  type: 'article'
})
useSeoMeta({ articlePublishedTime: () => postIsoDate(post.value) })

// Dados estruturados: artigo (autora, data, imagem) e trilha de navegação
const siteUrl = useSiteUrl()
const absoluteUrl = useAbsoluteUrl()
useJsonLd(() => [
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.value.title,
    description: post.value.desc,
    image: ogImageUrl(post.value.image, siteUrl),
    datePublished: postIsoDate(post.value),
    inLanguage: 'pt-BR',
    mainEntityOfPage: absoluteUrl(`/blog/${post.value.slug}`),
    author: { '@type': 'Person', '@id': `${siteUrl}/sobre#fernanda`, name: 'Dra. Fernanda Moreno', url: absoluteUrl('/sobre') },
    publisher: { '@id': `${siteUrl}/#negocio`, name: 'Dra. Fernanda Moreno — Medicina Veterinária Integrativa' }
  },
  breadcrumbLd([
    { name: 'Início', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.value.title, path: `/blog/${post.value.slug}` }
  ], absoluteUrl)
])
</script>

<template>
  <main class="post">
    <article>
      <!-- ============ CABEÇALHO DO POST ============ -->
      <header class="post-head">
        <div class="wrap">
          <div class="head-col">
            <NuxtLink to="/blog" class="back">
              <Icon name="ph:arrow-left" /> Todos os artigos
            </NuxtLink>
            <h1>{{ post.title }}</h1>
            <p class="lede">{{ post.desc }}</p>
            <p class="meta">
              {{ post.category }} · <time>{{ post.date }}</time> · {{ readingTime(post) }} min de leitura
            </p>
          </div>
          <figure class="post-photo">
            <img :src="post.image.replace('w=1000', 'w=1400')" :alt="post.imageAlt" width="1400" height="788" fetchpriority="high" />
          </figure>
        </div>
      </header>

      <!-- ============ TEXTO ============ -->
      <div class="wrap">
        <div class="post-body" v-html="bodyHtml" />

        <!-- Autora -->
        <aside class="author" aria-label="Sobre a autora">
          <img :src="`${baseURL}images/fernanda-perfil.jpg`" alt="Dra. Fernanda Moreno" width="64" height="64" loading="lazy" />
          <div>
            <p class="author-name">Dra. Fernanda Moreno</p>
            <p>
              Médica veterinária integrativa. Une clínica, reabilitação e comportamento
              no atendimento a cães, gatos e cavalos.
            </p>
            <NuxtLink to="/sobre" class="link-cta">Conhecer a trajetória <Icon name="ph:arrow-right" /></NuxtLink>
          </div>
        </aside>
      </div>
    </article>

    <!-- ============ LEIA TAMBÉM ============ -->
    <section v-if="related.length" class="band related">
      <div class="wrap">
        <h2>Leia também</h2>
        <ul class="related-grid">
          <li v-for="r in related" :key="r.slug">
            <NuxtLink :to="`/blog/${r.slug}`" class="related-card">
              <div class="related-photo">
                <img :src="r.image.replace('w=1000', 'w=700')" :alt="r.imageAlt" loading="lazy" width="700" height="467" />
              </div>
              <h3>{{ r.title }}</h3>
              <p class="meta">{{ r.category }} · {{ readingTime(r) }} min de leitura</p>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <SiteClosing
      title="Reconheceu algum desses sinais no seu animal?"
      text="Uma avaliação completa mostra o que está por trás deles e qual o melhor caminho."
      :message="closingMessage"
    />
  </main>
</template>

<style scoped>
/* ============================================================
   CABEÇALHO
   ============================================================ */
.post-head {
  padding: clamp(3.5rem, 7vw, 6rem) 0 clamp(2.5rem, 5vw, 4rem);
}

.head-col {
  max-width: 44rem; /* mesma coluna do texto */
  margin: 0 auto clamp(2.5rem, 5vw, 3.5rem);
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 1.5rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-text-light);
  transition: color 0.3s ease, gap 0.3s var(--ease-out);
}

.back:hover {
  color: var(--burgundy);
  gap: 0.6rem;
}

.post-head h1 {
  font-size: clamp(2.25rem, 4.6vw, 3.75rem);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.035em;
  color: var(--burgundy);
  margin-bottom: 1.25rem;
  text-wrap: balance;
  animation: fade-up 1s var(--ease-out) 0.1s both;
}

.lede {
  font-size: clamp(1.125rem, 1.5vw, 1.3125rem);
  line-height: 1.6;
  margin-bottom: 1.25rem;
  animation: fade-up 1s var(--ease-out) 0.2s both;
}

.meta {
  font-size: 0.875rem;
  color: var(--color-text-light);
  margin: 0;
}

.post-photo {
  margin: 0;
  border-radius: 20px;
  overflow: hidden;
  background: var(--color-bg-warm);
  animation: fade-up 1.2s var(--ease-out) 0.3s both;
}

.post-photo img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

/* ============================================================
   TEXTO DO POST (vem como HTML de blogPosts.ts)
   ============================================================ */
.post-body {
  max-width: 44rem;
  margin: 0 auto;
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--color-text);
}

.post-body :deep(p) {
  font-size: inherit;
  line-height: inherit;
  color: inherit;
  margin-bottom: 1.5rem;
}

/* Primeiro parágrafo como abertura do texto */
.post-body :deep(p:first-child) {
  font-size: 1.25rem;
  line-height: 1.65;
  color: var(--burgundy);
}

.post-body :deep(h2) {
  font-size: 1.5rem;
  letter-spacing: -0.02em;
  margin: 3rem 0 1.25rem;
}

.post-body :deep(ul) {
  margin: 0 0 2rem;
  padding: 0;
  list-style: none;
}

.post-body :deep(li) {
  position: relative;
  padding: 0.9rem 0 0.9rem 1.5rem;
  border-top: 1px solid var(--line);
}

.post-body :deep(li:last-child) {
  border-bottom: 1px solid var(--line);
}

.post-body :deep(li)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 1.65rem;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--rose);
}

.post-body :deep(a) {
  color: var(--burgundy);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 4px;
}

.post-body :deep(a:hover) {
  text-decoration-color: var(--burgundy);
}

.post-body :deep(strong) {
  color: var(--burgundy);
  font-weight: 600;
}

/* ============================================================
   AUTORA
   ============================================================ */
.author {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 1.25rem;
  max-width: 44rem;
  margin: clamp(3rem, 6vw, 4.5rem) auto clamp(3.5rem, 9vw, 7.5rem);
  padding-top: 2rem;
  border-top: 2px solid var(--burgundy);
}

.author img {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
}

.author p {
  margin-bottom: 1rem;
}

.author .author-name {
  color: var(--burgundy);
  font-weight: 600;
  font-size: 1.0625rem;
  margin-bottom: 0.25rem;
}

/* ============================================================
   LEIA TAMBÉM
   ============================================================ */
.related {
  background: var(--color-bg-warm);
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-top: 1.5rem;
}

.related-card {
  display: block;
  color: inherit;
}

.related-photo {
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 1.25rem;
  background: var(--color-bg);
}

.related-photo img {
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  transition: transform 1.2s var(--ease-out);
}

.related-card:hover .related-photo img {
  transform: scale(1.04);
}

.related-card h3 {
  font-size: clamp(1.25rem, 2vw, 1.5rem);
  letter-spacing: -0.02em;
  margin-bottom: 0.4rem;
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .post-head h1,
  .lede,
  .post-photo {
    animation: none;
  }

  .back,
  .related-photo img {
    transition: none;
  }
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 680px) {
  .related-grid {
    grid-template-columns: 1fr;
  }

  .post-photo img {
    aspect-ratio: 4 / 3;
  }

  .post-body {
    font-size: 1.0625rem;
  }

  .post-body :deep(p:first-child) {
    font-size: 1.1875rem;
  }
}
</style>
