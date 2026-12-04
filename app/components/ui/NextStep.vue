<script setup>
// Link "🐾 Próximo: …" no fim de uma seção: rola até a etapa seguinte da página.
const props = defineProps({
  to: { type: String, required: true }, // id da seção de destino
  label: { type: String, required: true },
  onDark: { type: Boolean, default: false } // versão para faixas vinho
})
const goTo = useGoTo()
</script>

<template>
  <button type="button" :class="['next-step', { 'on-dark': onDark }]" @click="goTo(props.to)">
    <Icon name="ph:paw-print-fill" /> Próximo: {{ label }} <Icon name="ph:arrow-down" />
  </button>
</template>

<style scoped>
.next-step {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-size: 0.9375rem;
  font-weight: 500;
  text-align: left; /* botão centraliza por padrão; quando quebra linha, fica alinhado */
  color: var(--color-text-light);
  cursor: pointer;
  transition: color 0.3s ease, gap 0.3s var(--ease-out);
}

.next-step .iconify:first-child {
  color: var(--rose);
}

.next-step:hover {
  color: var(--burgundy);
  gap: 0.8rem;
}

.next-step.on-dark {
  color: rgba(255, 250, 249, 0.75);
}

.next-step.on-dark .iconify:first-child {
  color: var(--rose-soft);
}

.next-step.on-dark:hover {
  color: var(--color-bg);
}
</style>
