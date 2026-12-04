<template>
  <div class="site site-layout">
    <!-- Layout do novo design: menu que desliza para o centro + rodapé.
         (Comentário dentro da <div>: a transição de página exige um único elemento raiz.) -->
    <div class="wrap site-top">
      <SiteNav />
    </div>
    <!-- A página fica num contêiner só dela: na transição de página, o Vue
         insere a página nova no fim do contêiner; sem esta <div>, ela entrava
         depois do rodapé (o rodapé "subia" para o começo da página). -->
    <div class="site-page">
      <slot />
    </div>
    <TheFooter />
  </div>
</template>

<style scoped>
.site-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Ocupa o espaço livre: em páginas curtas, o rodapé fica no fim da tela */
.site-page {
  flex: 1 0 auto;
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
