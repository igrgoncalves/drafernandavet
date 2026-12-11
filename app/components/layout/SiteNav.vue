<script setup>
// Menu do novo layout, usado na home e no layout "site" (demais páginas).
// Desktop: o menu fica solto no lugar onde o componente foi colocado e, ao rolar,
// desliza até o centro virando uma cápsula; ao voltar ao topo, retorna ao lugar.
// Tablet/celular: a cápsula TheHeader (com botão de menu) fica fixa no topo
// desde o início, no lugar da linha de links.
const { y: scrollY } = useWindowScroll()
const isScrolled = computed(() => scrollY.value > 80)
// No tablet/celular a cápsula com menu fica sempre ativa (ver CSS)
const isCompact = useMediaQuery('(max-width: 1024px)')
// A cápsula escondida (desktop, no topo) fica inerte para o teclado. Só é decidido
// depois de montar: o servidor não sabe o tamanho da tela e marcava "inert" também
// no celular; na hidratação o navegador não corrige o atributo, e o botão de menu
// ficava sem responder ao toque até a pessoa rolar a página.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const menuInert = computed(() => (mounted.value && !isScrolled.value && !isCompact.value) || undefined)

// "Início" aparece em todas as páginas. "Serviços" (áreas: para quem) e "Terapias" abrem
// cada um o seu submenu (itens em app/utils/menu.ts, os mesmos do menu do celular).
// O WhatsApp não fica no menu: o botão flutuante (canto inferior esquerdo) cumpre esse papel.
const nav = [
  { label: 'Início', to: '/' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Serviços', to: '/servicos', sub: 'areas' },
  { label: 'Terapias', to: '/terapias', sub: 'therapies' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contato', to: '/contato' }
]

// Submenu: abre ao passar o mouse ou ao focar pelo teclado (CSS :hover/:focus-within).
// Esc fecha e devolve o foco para o item do submenu aberto; ao trocar de página, fecha também.
const route = useRoute()
const closedSub = ref(false)
const closeSub = (e) => {
  closedSub.value = true
  e?.target?.closest?.('.has-sub')?.querySelector('.sub-trigger')?.focus()
}
watch(() => route.fullPath, () => { closedSub.value = true })
// Reabre só com uma nova intenção: o mouse sai e volta, ou o foco chega de fora
const reopenOnFocus = (e) => {
  if (!e.currentTarget.contains(e.relatedTarget)) closedSub.value = false
}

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
  <!-- Tablet/celular: cápsula com botão de menu, sempre visível -->
  <div :class="['floating-menu', { visible: isScrolled }]" :inert="menuInert">
    <TheHeader />
  </div>

  <!-- Trilho: guarda o lugar do menu na página -->
  <div ref="navSlot" class="topbar-slot">
    <header :class="['topbar', { docked: isScrolled, ready }]" :style="navOrigin">
      <NuxtLink to="/" class="brand">
        <span class="brand-icon"><Icon name="ph:leaf-bold" /></span> Fernanda Moreno
      </NuxtLink>
      <nav aria-label="Principal" @keydown.esc="closeSub">
        <template v-for="n in nav" :key="n.label">
          <!-- Serviços / Terapias: link para a página geral + submenu -->
          <div
            v-if="n.sub"
            :class="['has-sub', { 'sub-closed': closedSub }]"
            @mouseenter="closedSub = false"
            @focusin="reopenOnFocus"
          >
            <NuxtLink :to="n.to" class="sub-trigger">
              {{ n.label }} <Icon name="ph:caret-down" class="caret" aria-hidden="true" />
            </NuxtLink>
            <div class="sub-panel">
              <!-- Serviços: as áreas (para quem), com descrição -->
              <div v-if="n.sub === 'areas'" class="sub-card">
                <ul>
                  <li v-for="c in menuAreas" :key="c.to">
                    <NuxtLink :to="c.to" exact-active-class="is-current" active-class="">
                      <span class="sub-icon"><Icon :name="c.icon" /></span>
                      <span class="sub-text">
                        <strong>{{ c.label }}</strong>
                        <span>{{ c.desc }}</span>
                      </span>
                    </NuxtLink>
                  </li>
                </ul>
                <NuxtLink :to="menuAllServices.to" class="sub-more" exact-active-class="is-current" active-class="">
                  {{ menuAllServices.label }} <Icon name="ph:arrow-right" aria-hidden="true" />
                </NuxtLink>
              </div>

              <!-- Terapias: lista compacta -->
              <div v-else class="sub-card is-therapies">
                <ul>
                  <li v-for="t in menuTherapies" :key="t.to">
                    <NuxtLink :to="t.to" class="sub-therapy" exact-active-class="is-current" active-class="">
                      <Icon :name="t.icon" class="sub-therapy-icon" aria-hidden="true" />
                      {{ t.label }}
                    </NuxtLink>
                  </li>
                </ul>
                <NuxtLink :to="menuAllTherapies.to" class="sub-more" exact-active-class="is-current" active-class="">
                  {{ menuAllTherapies.label }} <Icon name="ph:arrow-right" aria-hidden="true" />
                </NuxtLink>
              </div>
            </div>
          </div>
          <!-- "Início" só fica destacado na própria home (todo caminho começa com "/") -->
          <NuxtLink
            v-else
            :to="n.to"
            :active-class="n.to === '/' ? 'nav-home' : undefined"
          >{{ n.label }}</NuxtLink>
        </template>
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
  padding: 0.5rem 1.75rem 0.5rem 1rem; /* direita: respiro depois de "Contato" (antes era o botão do WhatsApp) */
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
.topbar nav > a.router-link-active,
.topbar nav > a.router-link-exact-active,
.topbar nav .sub-trigger.router-link-active {
  color: var(--color-primary);
}

/* ---------- Submenu de Serviços ---------- */
.has-sub {
  position: relative;
}

.sub-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.caret {
  font-size: 0.8em;
  transition: transform 0.3s var(--ease-out);
}

/* O painel começa logo abaixo do link; o padding-top é a "ponte" invisível
   que mantém o submenu aberto enquanto o mouse desce até ele */
.sub-panel {
  position: absolute;
  top: 100%;
  left: 50%;
  padding-top: 0.9rem;
  transform: translate(-50%, 6px);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease, transform 0.3s var(--ease-out), visibility 0s linear 0.3s;
}

.has-sub:hover .sub-panel,
.has-sub:focus-within .sub-panel {
  transform: translate(-50%, 0);
  opacity: 1;
  visibility: visible;
  transition: opacity 0.2s ease, transform 0.3s var(--ease-out), visibility 0s;
}

.has-sub:hover .caret,
.has-sub:focus-within .caret {
  transform: rotate(180deg);
}

/* Esc ou troca de página: fecha mesmo com o mouse ou o foco ainda ali */
.has-sub.sub-closed .sub-panel {
  opacity: 0;
  visibility: hidden;
}

.has-sub.sub-closed .caret {
  transform: none;
}

.sub-card {
  display: flex;
  flex-direction: column;
  width: 19rem;
  padding: 0.5rem;
  background: var(--color-bg, #fffaf9);
  border: 1px solid rgba(114, 30, 18, 0.12);
  border-radius: 18px;
  box-shadow: 0 18px 40px -14px rgba(77, 19, 10, 0.22);
}

.sub-card.is-therapies {
  width: 15rem;
}

.sub-panel .sub-card > ul a {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.8rem;
  align-items: center;
  padding: 0.7rem 0.75rem;
  border-radius: 12px;
  transition: background-color 0.2s ease;
}

.sub-panel a:hover,
.sub-panel a:focus-visible,
.sub-panel a.is-current {
  background: #f7ede8;
}

/* Terapias: uma linha por item, ícone pequeno em rosé */
.sub-panel a.sub-therapy {
  display: flex;
  gap: 0.6rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-primary);
}

.sub-therapy-icon {
  flex: none;
  font-size: 1rem;
  color: var(--color-accent);
}

/* "Todos os serviços" / "Todas as terapias": link de rodapé de cada coluna */
.sub-panel a.sub-more {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  align-self: flex-start;
  margin-top: 0.25rem;
  padding: 0.55rem 0.75rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-primary);
}

.sub-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(114, 30, 18, 0.08);
  color: var(--color-primary);
  font-size: 1.15rem;
}

.sub-panel a:hover .sub-icon,
.sub-panel a.is-current .sub-icon {
  background: var(--color-primary);
  color: var(--color-white);
}

.sub-text strong {
  display: block;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-primary);
  line-height: 1.25;
}

.sub-text span {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.8125rem;
  line-height: 1.35;
  color: var(--color-text-light);
}

@media (prefers-reduced-motion: reduce) {
  .sub-panel,
  .caret {
    transition: none;
  }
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

/* Tablet/celular: a cápsula com botão de menu (TheHeader) fica sempre visível
   no topo e substitui a linha de links, que não cabe em telas estreitas.
   O "trilho" vira só um espaço reservado para a cápsula fixa. */
@media (max-width: 1024px) {
  .floating-menu {
    display: block;
  }

  .floating-menu :deep(.the-header) {
    transform: none;
    opacity: 1;
    pointer-events: auto;
  }

  .topbar-slot {
    height: 5.5rem;
  }

  .topbar {
    display: none;
  }
}

@media (max-width: 768px) {
  .topbar-slot {
    height: 4.5rem;
  }
}
</style>
