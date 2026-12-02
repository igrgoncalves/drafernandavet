<script setup lang="ts">
const { revealElements } = useReveal()
const route = useRoute()

// Favicon com o caminho base do site (funciona com ou sem domínio próprio)
useHead({
  link: [{ rel: 'icon', type: 'image/x-icon', href: `${useRuntimeConfig().app.baseURL}favicon.ico` }]
})

// Re-run reveal logic on mount and on every route change
onMounted(() => {
  revealElements()
})

watch(() => route.path, () => {
  // Small delay to wait for page transition
  setTimeout(() => {
    revealElements()
  }, 100)
})
</script>

<template>
  <div class="app-wrapper">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    
    <!-- Global Floating WhatsApp Button (Hidden on /links) -->
    <!-- Oculto em /links e na home de teste (que usa CTAs discretos no próprio layout) -->
    <AppWhatsApp v-if="!['/links', '/home-teste'].includes(route.path)" />
  </div>
</template>

<style>
.app-wrapper {
  position: relative;
  min-height: 100vh;
}
</style>
