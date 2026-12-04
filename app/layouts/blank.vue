<template>
  <div>
    <!-- Layout vazio da home (ela monta o próprio menu e rodapé).
         Existe só para a transição entre páginas funcionar na troca entre a home
         e as demais: o Nuxt não anima a troca de/para uma página sem layout.
         O comentário fica dentro da <div>: a transição exige um único elemento raiz. -->
    <slot />
  </div>
</template>
