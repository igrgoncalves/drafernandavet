<script setup>
// Faixa de fechamento das páginas do novo layout: convite discreto para o
// WhatsApp, com o formulário de contato como alternativa.
const props = defineProps({
  title: { type: String, default: 'Vamos conversar sobre o seu animal?' },
  text: { type: String, default: 'Conte o que mudou na rotina dele. A partir daí, indico o melhor caminho.' },
  message: { type: String, default: 'Olá, Dra. Fernanda! Vim pelo site e gostaria de conversar sobre o meu animal.' }
})

const whatsapp = computed(() => 'https://wa.me/5511966176405?text=' + encodeURIComponent(props.message))
</script>

<template>
  <section class="closing">
    <div class="wrap closing-inner">
      <h2>{{ title }}</h2>
      <p>{{ text }}</p>
      <p class="closing-links">
        <a :href="whatsapp" target="_blank" rel="noopener" class="link-cta on-dark">
          Conversar no WhatsApp <Icon name="ph:arrow-up-right" />
        </a>
        <NuxtLink to="/contato" class="closing-alt">ou envie pelo formulário de contato</NuxtLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
.closing {
  padding: clamp(4.5rem, 9vw, 7.5rem) 0;
  background: var(--burgundy);
  color: var(--color-bg);
}

.closing-inner {
  max-width: 820px;
}

h2 {
  color: var(--color-bg);
  font-size: clamp(2rem, 4vw, 3.25rem);
}

p {
  color: rgba(255, 250, 249, 0.82);
  font-size: 1.125rem;
  margin-bottom: 2rem;
}

.closing-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 2rem;
  margin: 0;
}

.closing-links .link-cta {
  font-size: 1.0625rem;
}

.closing-alt {
  font-size: 0.9375rem;
  color: rgba(255, 250, 249, 0.82);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.closing-alt:hover {
  color: var(--color-bg);
}
</style>
