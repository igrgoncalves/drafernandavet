<script setup lang="ts">
const route = useRoute()
const absoluteUrl = useAbsoluteUrl()
// Lido aqui (e não dentro da função abaixo), pois ela roda depois da renderização
const baseURL = useRuntimeConfig().app.baseURL

useHead(() => ({
  link: [
    // Favicon (folha do logo) com o caminho base do site (funciona com ou sem domínio próprio).
    // SVG para navegadores atuais; .ico como reserva; PNG para "Adicionar à tela de início" no iPhone.
    { rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` },
    { rel: 'icon', type: 'image/x-icon', href: `${baseURL}favicon.ico`, sizes: '32x32' },
    { rel: 'apple-touch-icon', href: `${baseURL}apple-touch-icon.png` },
    // Endereço oficial de cada página (evita versões duplicadas no Google)
    { rel: 'canonical', href: absoluteUrl(route.path) }
  ]
}))
</script>

<template>
  <div class="app-wrapper">
    <!-- Barrinha rosé no topo durante a troca de página -->
    <NuxtLoadingIndicator color="#b97462" :height="2" />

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

/* ============================================================
   TRANSIÇÃO ENTRE PÁGINAS
   A página que sai some rápido; a que entra aparece com o conteúdo
   subindo de leve. Na página que sai, só opacidade: deslocar o bloco
   inteiro tiraria o menu fixo do lugar durante a troca.
   ============================================================ */
.page-leave-active,
.layout-leave-active {
  transition: opacity 0.2s ease-in;
}

.page-enter-active,
.layout-enter-active {
  transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.page-leave-to,
.layout-leave-to,
.page-enter-from,
.layout-enter-from {
  opacity: 0;
}

/* Conteúdo principal sobe de leve ao entrar */
main.page-enter-active,
.page-enter-active main,
.layout-enter-active main {
  animation: page-rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes page-rise {
  from { translate: 0 18px; }
  to { translate: 0 0; }
}
</style>
