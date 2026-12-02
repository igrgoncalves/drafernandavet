<script setup>
// Abertura das páginas internas do novo layout: título + texto à esquerda,
// foto à direita. Slot "before" fica acima do título (ex.: link de voltar);
// o slot padrão fica abaixo do texto (ex.: assinatura, links).
defineProps({
  title: { type: String, required: true },
  lede: { type: String, default: '' },
  image: { type: String, required: true },
  alt: { type: String, required: true },
  caption: { type: String, default: '' }
})
</script>

<template>
  <section class="site-intro">
    <div class="wrap intro-grid">
      <div class="intro-text">
        <slot name="before" />
        <h1>{{ title }}</h1>
        <p v-if="lede" class="lede">{{ lede }}</p>
        <div class="intro-extra">
          <slot />
        </div>
      </div>

      <figure class="intro-photo">
        <img :src="image" :alt="alt" width="1000" height="1250" fetchpriority="high" />
        <figcaption v-if="caption">{{ caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.site-intro {
  padding: clamp(3.5rem, 7vw, 6rem) 0 clamp(3.5rem, 9vw, 7.5rem);
}

.intro-grid {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: center;
}

h1 {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.035em;
  color: var(--burgundy);
  max-width: 14ch;
  margin-bottom: 1.75rem;
  text-wrap: balance;
  animation: fade-up 1s var(--ease-out) 0.1s both;
}

.lede {
  font-size: clamp(1.0625rem, 1.3vw, 1.1875rem);
  line-height: 1.65;
  max-width: 34rem;
  margin-bottom: 2.5rem;
  animation: fade-up 1s var(--ease-out) 0.25s both;
}

.intro-extra {
  animation: fade-up 1s var(--ease-out) 0.4s both;
}

.intro-extra:empty {
  display: none;
}

.intro-photo {
  margin: 0;
}

.intro-photo img {
  width: 100%;
  height: auto; /* sem isso, o atributo height estica a foto */
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 20px;
  background: var(--color-bg-warm);
  animation: curtain 1.4s var(--ease-out) both;
}

.intro-photo figcaption {
  margin-top: 0.9rem;
  font-size: 0.875rem;
  color: var(--color-text-light);
}

@keyframes curtain {
  from { clip-path: inset(0 0 100% 0 round 20px); }
  to { clip-path: inset(0 0 0 0 round 20px); }
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  h1,
  .lede,
  .intro-extra,
  .intro-photo img {
    animation: none;
  }
}

@media (max-width: 1024px) {
  .intro-grid {
    grid-template-columns: 1fr;
  }

  .intro-photo img {
    aspect-ratio: 4 / 3;
  }
}

@media (max-width: 680px) {
  .intro-photo img {
    aspect-ratio: 4 / 5;
  }
}
</style>
