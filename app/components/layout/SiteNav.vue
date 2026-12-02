<script setup>
// Menu do novo layout, usado na home e no layout "site" (demais páginas).
// Desktop: o menu fica solto no lugar onde o componente foi colocado e, ao rolar,
// desliza até o centro virando uma cápsula; ao voltar ao topo, retorna ao lugar.
// Tablet/celular: o menu fica parado na página e o TheHeader (com menu
// hambúrguer) desce do topo ao rolar.
const { y: scrollY } = useWindowScroll()
const isScrolled = computed(() => scrollY.value > 80)

const WHATSAPP = 'https://wa.me/5511966176405?text=' + encodeURIComponent('Olá, Dra. Fernanda! Vim pelo site e gostaria de conversar sobre o meu animal.')

const nav = [
  { label: 'Sobre', to: '/sobre' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contato', to: '/contato' }
]

// Posição original do menu (medida no "trilho"), ponto de partida/volta da animação
const navSlot = ref(null)
const navOrigin = ref({})

const measureNav = () => {
  if (!navSlot.value) return
  const r = navSlot.value.getBoundingClientRect()
  navOrigin.value = {
    '--nav-top': `${r.top + window.scrollY}px`,
    '--nav-left': `${r.left}px`,
    '--nav-right': `${document.documentElement.clientWidth - r.right}px`
  }
}

// A transição só é ligada depois da primeira medição: sem isso, ao abrir a
// página o menu deslizaria da posição provisória até a posição real
const ready = ref(false)
const settle = () => {
  ready.value = false
  measureNav()
  requestAnimationFrame(() => requestAnimationFrame(() => { ready.value = true }))
}

// Redimensionar reposiciona sem animação; carregamento completo remede
useResizeObserver(navSlot, settle)
useEventListener('resize', settle, { passive: true })
useEventListener('load', settle)
// Remede antes de cada troca de estado: a animação sempre parte (ou volta)
// da posição real do trilho
watch(isScrolled, measureNav, { flush: 'pre' })
onMounted(settle)
</script>

<template>
  <!-- Tablet/celular: cápsula com menu hambúrguer desce ao rolar -->
  <div :class="['floating-menu', { visible: isScrolled }]" :inert="!isScrolled">
    <TheHeader />
  </div>

  <!-- Trilho: guarda o lugar do menu na página -->
  <div ref="navSlot" class="topbar-slot">
    <header :class="['topbar', { docked: isScrolled, ready }]" :style="navOrigin">
      <NuxtLink to="/" class="brand">
        <span class="brand-icon"><Icon name="ph:leaf-bold" /></span> Fernanda Moreno
      </NuxtLink>
      <nav aria-label="Principal">
        <NuxtLink v-for="n in nav" :key="n.to" :to="n.to">{{ n.label }}</NuxtLink>
        <a :href="WHATSAPP" target="_blank" rel="noopener" class="nav-wa">WhatsApp</a>
      </nav>
    </header>
  </div>
</template>

<style scoped>
/* ============================================================
   MENU QUE DESLIZA PARA O CENTRO (desktop)
   Estado 1 (topo): solto no lugar original, sem fundo.
   Estado 2 (.docked): cápsula centralizada.
   Os dois estados usam left/right/top, então a transição faz o menu
   "viajar" da posição original até o meio, e voltar ao subir.
   ============================================================ */
.topbar-slot {
  height: 2.75rem; /* guarda o espaço do menu */
}

.topbar {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --dock-inset: max(1.5rem, calc(50% - 546px));
  position: fixed;
  z-index: 1000;
  top: var(--nav-top, 2.25rem);
  /* Antes da medição, usa a posição estimada definida por quem inclui o menu */
  left: var(--nav-left, var(--nav-fallback-left, 2rem));
  right: var(--nav-right, var(--nav-fallback-right, 2rem));
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 100px;
  background: rgba(253, 251, 247, 0);
}

.topbar.ready {
  transition:
    top 0.9s var(--ease-out),
    left 0.9s var(--ease-out),
    right 0.9s var(--ease-out),
    padding 0.9s var(--ease-out),
    background-color 0.6s ease,
    border-color 0.6s ease,
    box-shadow 0.6s ease;
}

.topbar.docked {
  top: 1rem;
  left: var(--dock-inset);
  right: var(--dock-inset);
  padding: 0.5rem 0.5rem 0.5rem 1rem;
  background: rgba(253, 251, 247, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-color: rgba(114, 30, 18, 0.15);
  box-shadow: 0 10px 30px -10px rgba(77, 19, 10, 0.12);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: var(--color-primary);
  font-size: 1rem;
}

/* Ícone ganha a "caixinha" vinho quando o menu vira cápsula */
.brand-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin-left: -8px; /* no topo, alinha o desenho do ícone à coluna */
  border-radius: 10px;
  color: var(--color-primary);
  background: rgba(114, 30, 18, 0);
  transition: background-color 0.6s ease, color 0.6s ease, margin 0.9s var(--ease-out);
}

.docked .brand-icon {
  margin-left: 0;
  background: var(--color-primary);
  color: var(--color-white);
}

.topbar nav {
  display: flex;
  align-items: center;
  gap: clamp(1.25rem, 2.4vw, 2.25rem);
  font-size: 0.9375rem;
}

.topbar nav a {
  color: var(--color-text-light);
}

.topbar nav a:hover,
.topbar nav a.router-link-active {
  color: var(--color-primary);
}

/* WhatsApp: texto no topo, vira botão-pílula na cápsula */
.topbar .nav-wa {
  color: var(--color-primary);
  font-weight: 600;
  padding: 0.55rem 1.25rem;
  margin: 0 -1.25rem; /* no topo, o espaço interno da pílula não aparece como lacuna */
  border-radius: 100px;
  background: rgba(114, 30, 18, 0);
  transition: background-color 0.6s ease, color 0.6s ease, margin 0.9s var(--ease-out);
}

.topbar.docked .nav-wa {
  margin: 0;
  background: var(--color-primary);
  color: var(--color-white);
}

.topbar.docked .nav-wa:hover {
  background: var(--color-primary-dark);
}

/* ============================================================
   MENU FLUTUANTE (tablet/celular)
   ============================================================ */
.floating-menu {
  display: none;
}

.floating-menu :deep(.the-header) {
  transform: translateY(-130%);
  opacity: 0;
  pointer-events: none;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease, padding 0.4s ease;
}

.floating-menu.visible :deep(.the-header) {
  transform: none;
  opacity: 1;
  pointer-events: auto;
}

@media (max-width: 1024px) {
  .floating-menu {
    display: block;
  }

  .topbar-slot {
    height: auto;
  }

  .topbar,
  .topbar.docked {
    position: static;
    padding: 0;
    background: none;
    border: none;
    box-shadow: none;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  .docked .brand-icon {
    margin-left: -8px;
    background: none;
    color: var(--color-primary);
  }

  .topbar.docked .nav-wa {
    background: none;
    color: var(--color-primary);
    margin: 0 -1.25rem;
  }
}

@media (max-width: 680px) {
  .topbar {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .topbar nav {
    width: 100%;
    overflow-x: auto;
    gap: 1.25rem;
    font-size: 0.875rem;
    padding-bottom: 0.25rem;
    scrollbar-width: none;
  }
}
</style>
