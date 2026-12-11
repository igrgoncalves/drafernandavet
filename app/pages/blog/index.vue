<script setup>
// Blog — novo layout. Posts em app/utils/blogPosts.ts (o primeiro é o mais recente).
definePageMeta({ layout: 'site' })

const [featured, ...others] = blogPosts

usePageSeo({
  title: 'Blog: dor, reabilitação e comportamento animal',
  description: 'Artigos sobre dor, reabilitação, comportamento e bem-estar de cães, gatos e cavalos, escritos pela Dra. Fernanda Moreno.',
  image: featured.image,
  imageAlt: featured.imageAlt
})

useJsonLd(breadcrumbLd([{ name: 'Início', path: '/' }, { name: 'Blog', path: '/blog' }], useAbsoluteUrl()))
</script>

<template>
  <main class="blog">
    <!-- ============ ABERTURA (sem foto: o destaque é o próprio post) ============ -->
    <section class="blog-intro">
      <div class="wrap">
        <h1>Para entender o que o seu animal sente.</h1>
        <p class="lede">
          Artigos sobre dor, reabilitação, comportamento e bem-estar, para tutores e criadores
          que querem perceber os sinais antes que eles virem problema.
        </p>
      </div>
    </section>

    <!-- ============ POST EM DESTAQUE ============ -->
    <section class="featured-wrap">
      <div class="wrap">
        <NuxtLink :to="`/blog/${featured.slug}`" class="featured">
          <div class="featured-photo">
            <img :src="featured.image" :alt="featured.imageAlt" width="1000" height="667" fetchpriority="high" />
          </div>
          <div class="featured-text">
            <h2>{{ featured.title }}</h2>
            <p>{{ featured.desc }}</p>
            <p class="meta">{{ featured.category }} · <time>{{ featured.date }}</time> · {{ readingTime(featured) }} min de leitura</p>
            <span class="read">Ler artigo <Icon name="ph:arrow-right" /></span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- ============ DEMAIS POSTS ============ -->
    <section v-if="others.length" class="band list">
      <div class="wrap">
        <h2 class="list-title">Mais artigos</h2>
        <ul class="post-list">
          <li v-for="post in others" :key="post.slug">
            <NuxtLink :to="`/blog/${post.slug}`" class="post-row">
              <div class="row-photo">
                <img :src="post.image.replace('w=1000', 'w=600')" :alt="post.imageAlt" loading="lazy" width="600" height="450" />
              </div>
              <div class="row-text">
                <h3>{{ post.title }}</h3>
                <p>{{ post.desc }}</p>
                <p class="meta">{{ post.category }} · <time>{{ post.date }}</time> · {{ readingTime(post) }} min de leitura</p>
              </div>
              <Icon name="ph:arrow-right" class="row-arrow" />
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <SiteClosing
      title="Ficou com alguma dúvida sobre o seu animal?"
      text="Os artigos ajudam a perceber os sinais, mas nada substitui uma avaliação. Me conte o que está acontecendo."
      message="Olá, Dra. Fernanda! Vim pelo blog e gostaria de tirar uma dúvida sobre o meu animal."
    />
  </main>
</template>

<style scoped>
/* ============================================================
   ABERTURA
   ============================================================ */
.blog-intro {
  padding: clamp(3.5rem, 7vw, 6rem) 0 clamp(2.5rem, 5vw, 4rem);
}

.blog-intro h1 {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.035em;
  color: var(--burgundy);
  max-width: 16ch;
  margin-bottom: 1.5rem;
  text-wrap: balance;
  animation: fade-up 1s var(--ease-out) 0.1s both;
}

.lede {
  font-size: clamp(1.0625rem, 1.3vw, 1.1875rem);
  line-height: 1.65;
  max-width: 38rem;
  margin: 0;
  animation: fade-up 1s var(--ease-out) 0.25s both;
}

/* ============================================================
   DESTAQUE
   ============================================================ */
.featured-wrap {
  padding-bottom: clamp(3.5rem, 9vw, 7.5rem);
}

.featured {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;
  padding-top: clamp(2rem, 4vw, 3rem);
  border-top: 1px solid var(--line);
  color: inherit;
  animation: fade-up 1s var(--ease-out) 0.4s both;
}

.featured-photo {
  border-radius: 20px;
  overflow: hidden;
  background: var(--color-bg-warm);
}

.featured-photo img {
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  transition: transform 1.2s var(--ease-out);
}

.featured:hover .featured-photo img {
  transform: scale(1.03);
}

.featured h2 {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  margin-bottom: 1rem;
}

.featured-text > p:not(.meta) {
  font-size: 1.0625rem;
  margin-bottom: 1rem;
}

.meta {
  font-size: 0.875rem;
  color: var(--color-text-light);
  margin-bottom: 1.5rem;
}

.read {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--burgundy);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
  transition: gap 0.3s var(--ease-out), text-decoration-color 0.3s var(--ease-out);
}

.featured:hover .read {
  gap: 0.65rem;
  text-decoration-color: var(--burgundy);
}

/* ============================================================
   LISTA
   ============================================================ */
.list {
  background: var(--color-bg-warm);
}

.list-title {
  margin-bottom: 2rem;
}

.post-list li + li .post-row {
  border-top: 1px solid var(--line);
}

.post-row {
  display: grid;
  grid-template-columns: 15rem 1fr auto;
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: center;
  padding: 2rem 0;
  color: inherit;
}

.row-photo {
  border-radius: 14px;
  overflow: hidden;
  background: var(--color-bg);
}

.row-photo img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  transition: transform 1.2s var(--ease-out);
}

.post-row:hover .row-photo img {
  transform: scale(1.04);
}

.row-text h3 {
  font-size: clamp(1.25rem, 2vw, 1.625rem);
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.row-text > p:not(.meta) {
  max-width: 40rem;
  margin-bottom: 0.75rem;
}

.row-text .meta {
  margin: 0;
}

.row-arrow {
  font-size: 1.5rem;
  color: var(--color-primary-light); /* rosa puro não tem contraste suficiente */
  transition: transform 0.3s var(--ease-out), color 0.3s ease;
}

.post-row:hover .row-arrow {
  transform: translateX(4px);
  color: var(--burgundy);
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .blog-intro h1,
  .lede,
  .featured {
    animation: none;
  }

  .featured-photo img,
  .row-photo img,
  .row-arrow,
  .read {
    transition: none;
  }
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 1024px) {
  .featured {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .post-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .row-arrow {
    display: none;
  }
}
</style>
