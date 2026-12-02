<template>
  <!-- Layout do novo design: menu que desliza para o centro + rodapé -->
  <div class="site site-layout">
    <div class="wrap site-top">
      <SiteNav />
    </div>
    <slot />
    <TheFooter />
  </div>
</template>

<style scoped>
.site-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.site-top {
  width: 100%;
  padding-top: 2.25rem;
  /* Posição estimada do menu antes da medição (mesma conta do .wrap) */
  --nav-fallback-left: max(2rem, calc(50% - 558px));
  --nav-fallback-right: max(2rem, calc(50% - 558px));
}

@media (max-width: 1024px) {
  .site-top {
    padding-top: 1.5rem;
  }
}
</style>
