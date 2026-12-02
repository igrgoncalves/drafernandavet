<script setup lang="ts">
// Favicon com o caminho base do site (funciona com ou sem domínio próprio)
useHead({
  link: [{ rel: 'icon', type: 'image/x-icon', href: `${useRuntimeConfig().app.baseURL}favicon.ico` }]
})
</script>

<template>
  <div class="app-wrapper">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
.app-wrapper {
  position: relative;
  min-height: 100vh;
}
</style>
