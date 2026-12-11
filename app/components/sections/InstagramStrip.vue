<script setup>
/*
 * Bloco discreto "No Instagram": perfil (foto, @, seguidores e posts) + últimos posts num grid pequeno.
 * Os posts vêm do feed da Behold (INSTAGRAM.feedUrl em utils/instagram.ts), carregado no navegador
 * só quando o bloco chega perto da tela. Sem feed (ou se ele falhar): fica só a linha do perfil com "Seguir".
 */
import { INSTAGRAM, parseBeholdFeed } from '~/utils/instagram'

const baseURL = useRuntimeConfig().app.baseURL
const root = ref(null)
const status = ref(INSTAGRAM.feedUrl ? 'idle' : 'off') // 'off' | 'idle' | 'loading' | 'ready' | 'error'
const feed = ref({ followers: null, posts: null, items: [] })

const fmt = new Intl.NumberFormat('pt-BR')
const stats = computed(() => {
  const out = []
  if (feed.value.followers != null) out.push({ n: fmt.format(feed.value.followers), label: 'seguidores' })
  if (feed.value.posts != null) out.push({ n: fmt.format(feed.value.posts), label: 'posts' })
  return out
})
const hasGrid = computed(() => status.value === 'loading' || (status.value === 'ready' && feed.value.items.length))

async function load() {
  status.value = 'loading'
  try {
    const raw = await $fetch(INSTAGRAM.feedUrl, { timeout: 8000 })
    feed.value = parseBeholdFeed(raw)
    status.value = feed.value.items.length ? 'ready' : 'error'
  } catch {
    status.value = 'error'
  }
}

let observer = null
onMounted(() => {
  if (status.value !== 'idle') return
  if (!('IntersectionObserver' in window)) return load()
  observer = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    observer.disconnect()
    load()
  }, { rootMargin: '400px 0px' })
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section ref="root" :class="['ig', { 'has-grid': hasGrid }]" aria-labelledby="ig-titulo">
    <div class="wrap ig-inner">
      <!-- Perfil -->
      <div class="ig-profile">
        <a :href="INSTAGRAM.url" target="_blank" rel="noopener" class="ig-avatar" :aria-label="`Abrir o Instagram @${INSTAGRAM.handle}`">
          <img :src="`${baseURL}images/fernanda-perfil.jpg`" alt="" width="56" height="56" loading="lazy">
        </a>
        <div class="ig-id">
          <h2 id="ig-titulo" class="ig-title">
            <Icon name="ph:instagram-logo-duotone" class="ig-logo" aria-hidden="true" />
            @{{ INSTAGRAM.handle }}
          </h2>
          <p v-if="stats.length" class="ig-stats">
            <span v-for="s in stats" :key="s.label"><strong>{{ s.n }}</strong> {{ s.label }}</span>
          </p>
          <p v-else class="ig-tagline">{{ INSTAGRAM.tagline }}</p>
        </div>
        <a :href="INSTAGRAM.url" target="_blank" rel="noopener" class="ig-follow">
          Seguir <Icon name="ph:arrow-up-right" aria-hidden="true" />
        </a>
      </div>

      <!-- Últimos posts (só com feed configurado) -->
      <ul v-if="hasGrid" class="ig-grid" :aria-busy="status === 'loading'" aria-label="Últimas publicações no Instagram">
        <template v-if="status === 'loading'">
          <li v-for="n in INSTAGRAM.maxPosts" :key="n" class="ig-tile is-skeleton" aria-hidden="true" />
        </template>
        <li v-for="p in feed.items" v-else :key="p.id" class="ig-tile">
          <a :href="p.permalink" target="_blank" rel="noopener">
            <img :src="p.image" :alt="p.alt" width="320" height="320" loading="lazy" decoding="async">
            <Icon v-if="p.kind === 'video'" name="ph:play-fill" class="ig-kind" aria-hidden="true" />
            <Icon v-else-if="p.kind === 'carousel'" name="ph:copy-duotone" class="ig-kind" aria-hidden="true" />
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.ig {
  padding: clamp(1.75rem, 3.5vw, 2.5rem) 0;
  border-bottom: 1px solid var(--line);
}

.ig-inner {
  display: grid;
  gap: 1.25rem;
}

/* Com posts: perfil à esquerda, grid à direita, numa faixa baixa */
.has-grid .ig-inner {
  grid-template-columns: minmax(15rem, 19rem) 1fr;
  align-items: center;
  gap: clamp(1.5rem, 4vw, 3rem);
}

/* ---------- Perfil ---------- */
.ig-profile {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.85rem;
}

/* Com posts, o botão desce para baixo do nome (coluna estreita) */
.has-grid .ig-profile {
  grid-template-columns: auto 1fr;
}

.has-grid .ig-follow {
  grid-column: 1 / -1;
  justify-self: start;
}

.ig-avatar {
  display: block;
  width: 3.5rem;
  height: 3.5rem;
  padding: 2px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--rose), var(--burgundy));
}

.ig-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid var(--color-bg);
}

.ig-title {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0;
  font-size: 1rem;
  line-height: 1.3;
  letter-spacing: 0;
  color: var(--burgundy);
}

.ig-logo {
  font-size: 1.15rem;
  color: var(--rose);
}

.ig-stats,
.ig-tagline {
  margin: 0.15rem 0 0;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--color-text-light);
}

.ig-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0 0.9rem;
}

.ig-stats strong {
  color: var(--burgundy-deep);
  font-weight: 600;
}

.ig-follow {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 36px;
  padding: 0 1rem;
  border: 1px solid var(--burgundy);
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--burgundy);
  transition: background-color 0.25s ease, color 0.25s ease;
}

.ig-follow:hover,
.ig-follow:focus-visible {
  background: var(--burgundy);
  color: var(--color-bg);
}

/* ---------- Grid de posts ---------- */
.ig-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ig-tile {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 10px;
  background: var(--color-bg-warm);
}

.ig-tile a {
  display: block;
  height: 100%;
}

.ig-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease-out), filter 0.3s ease;
}

.ig-tile a:hover img,
.ig-tile a:focus-visible img {
  transform: scale(1.05);
  filter: brightness(0.92);
}

.ig-tile a:focus-visible {
  outline: 2px solid var(--burgundy);
  outline-offset: 2px;
}

/* Marca de vídeo/carrossel, como no próprio Instagram */
.ig-kind {
  position: absolute;
  top: 0.4rem;
  right: 0.4rem;
  font-size: 0.95rem;
  color: #fff;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45));
}

.is-skeleton {
  animation: ig-pulse 1.4s ease-in-out infinite;
}

@keyframes ig-pulse {
  50% { opacity: 0.55; }
}

@media (max-width: 900px) {
  .has-grid .ig-inner {
    grid-template-columns: 1fr;
  }

  .has-grid .ig-profile {
    grid-template-columns: auto 1fr auto;
  }

  .has-grid .ig-follow {
    grid-column: auto;
  }
}

/* Celular: 2 fileiras de 3 */
@media (max-width: 560px) {
  .ig-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 480px) {
  /* Sem posts: o botão desce para a linha de baixo no celular */
  .ig-profile {
    grid-template-columns: auto 1fr;
  }

  .ig-follow,
  .has-grid .ig-follow {
    grid-column: 1 / -1;
    justify-self: start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ig-tile img,
  .ig-follow {
    transition: none;
  }

  .is-skeleton {
    animation: none;
  }
}
</style>
