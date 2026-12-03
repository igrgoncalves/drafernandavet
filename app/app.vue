<script setup lang="ts">
const route = useRoute()
const absoluteUrl = useAbsoluteUrl()
// Lido aqui (e não dentro da função abaixo), pois ela roda depois da renderização
const baseURL = useRuntimeConfig().app.baseURL

useHead(() => ({
  link: [
    // Favicon com o caminho base do site (funciona com ou sem domínio próprio)
    { rel: 'icon', type: 'image/x-icon', href: `${baseURL}favicon.ico` },
    // Endereço oficial de cada página (evita versões duplicadas no Google)
    { rel: 'canonical', href: absoluteUrl(route.path) }
  ]
}))
</script>

<template>
  <div class="app-wrapper">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <!-- Botão flutuante do WhatsApp (a página Links já é toda de contatos) -->
    <AppWhatsApp v-if="!route.path.startsWith('/links')" />

    <!-- De vez em quando, um bichinho espia pela lateral da tela -->
    <ClientOnly>
      <PeekingPet />
    </ClientOnly>
  </div>
</template>

<style>
.app-wrapper {
  position: relative;
  min-height: 100vh;
}
</style>
