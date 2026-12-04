<script setup>
// Guia de leitura (sumário lateral, só em telas ≥ 1200px): todas as etapas da
// página sempre à vista; as outras ficam translúcidas e a atual em destaque.
// A linha atrás dos pontos se preenche conforme a pessoa avança e, sobre as
// faixas vinho, o guia troca para tons claros.
// Uso: <ReadingGuide :steps="[{ id: 'secao', label: 'Nome' }, ...]" />
const props = defineProps({
  steps: { type: Array, required: true }
})

const goTo = useGoTo()
const activeStep = ref('')
const guideVisible = ref(false)

// Telas de 1200 a 1499px (sem espaço para os nomes sempre à vista): o nome da
// etapa atual aparece por um instante quando ela muda
const flashLabel = ref(false)
let flashTimer = null
watch(activeStep, (v) => {
  if (!v) return
  flashLabel.value = true
  clearTimeout(flashTimer)
  flashTimer = setTimeout(() => { flashLabel.value = false }, 1800)
})

// Progresso na página (0 a 1): preenche a linha que liga os pontos
const activeIndex = computed(() => props.steps.findIndex(s => s.id === activeStep.value))
const guideProgress = computed(() => Math.max(0, activeIndex.value) / Math.max(1, props.steps.length - 1))

const guideEl = ref(null)
let stepObserver = null
onMounted(() => {
  // A etapa ativa é a que cruza a linha do meio da tela
  stepObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) activeStep.value = e.target.id })
  }, { rootMargin: '-50% 0px -50% 0px' })
  props.steps.forEach(s => { const el = document.getElementById(s.id); if (el) stepObserver.observe(el) })
})
onUnmounted(() => { stepObserver?.disconnect(); clearTimeout(flashTimer) })

// Fundo atrás do guia: sobre as faixas vinho, o guia troca para tons claros
const guideDark = ref(false)
const isDarkBehindGuide = () => {
  const guide = guideEl.value
  if (!guide || getComputedStyle(guide).display === 'none') return false
  const r = guide.getBoundingClientRect()
  const el = document.elementsFromPoint(r.right - 3, r.top + r.height / 2).find(e => !guide.contains(e))
  for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
    const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g)
    if (!m || (m[3] !== undefined && +m[3] === 0)) continue // transparente: sobe para o pai
    const [r2, g, b] = m.map(Number)
    return 0.2126 * r2 + 0.7152 * g + 0.0722 * b < 110 // luminância baixa = fundo escuro
  }
  return false
}

// O guia aparece depois da primeira dobra e some no rodapé
const { y: scrollY } = useWindowScroll()
watch(scrollY, () => {
  const footer = document.querySelector('footer.site-footer')
  const nearFooter = footer && footer.getBoundingClientRect().top < window.innerHeight * 0.6
  guideVisible.value = scrollY.value > window.innerHeight * 0.7 && !nearFooter
  guideDark.value = isDarkBehindGuide()
})
</script>

<template>
  <nav
    ref="guideEl"
    :class="['guide', { visible: guideVisible, flash: flashLabel, dark: guideDark }]"
    :style="{ '--p': guideProgress }"
    aria-label="Etapas da página"
  >
    <span class="g-track" aria-hidden="true"><span class="g-fill" /></span>
    <ol>
      <li v-for="(s, i) in steps" :key="s.id" :style="{ '--i': i }">
        <button
          type="button"
          :class="{ active: activeStep === s.id, passed: i < activeIndex }"
          :aria-current="activeStep === s.id ? 'step' : undefined"
          @click="goTo(s.id)"
        >
          <span class="g-label">{{ s.label }}</span>
          <span class="g-dot" aria-hidden="true" />
        </button>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
/* ---------- Guia lateral (só em telas largas) ---------- */
.guide {
  display: none;
}

@media (min-width: 1200px) {
  .guide {
    --row: 2.5rem; /* altura de cada etapa (a linha de progresso usa essa medida) */
    display: block;
    position: fixed;
    right: 1.5rem;
    top: 50%;
    z-index: 40;
    transform: translateY(-50%);
    pointer-events: none;
  }

  .guide.visible {
    pointer-events: auto;
  }

  .guide ol {
    display: grid;
    justify-items: end;
  }

  /* Entrada: as etapas chegam uma a uma, da direita */
  .guide li {
    opacity: 0;
    transform: translateX(14px);
    transition: opacity 0.35s ease, transform 0.5s var(--ease-out);
  }

  .guide.visible li {
    opacity: 1;
    transform: none;
    transition-delay: calc(var(--i) * 55ms);
  }

  /* Linha que liga os pontos e se preenche até a etapa atual */
  .g-track {
    position: absolute;
    top: calc(var(--row) / 2);
    bottom: calc(var(--row) / 2);
    right: 2.5px;
    width: 1px;
    background: rgba(114, 30, 18, 0.15);
    opacity: 0;
    transition: opacity 0.5s ease 0.3s;
  }

  .guide.visible .g-track {
    opacity: 1;
  }

  .g-fill {
    position: absolute;
    inset: 0 0 auto;
    height: calc(var(--p) * 100%);
    background: var(--burgundy);
    transition: height 0.7s var(--ease-out);
  }

  .guide button {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.75rem;
    height: var(--row);
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    cursor: pointer;
    opacity: 0.42;
    transition: opacity 0.4s ease;
  }

  .guide button:hover,
  .guide button:focus-visible {
    opacity: 0.85;
  }

  .guide button.active {
    opacity: 1;
  }

  /* Ponto: sólido (cobre a linha); vira um traço na etapa atual */
  .g-dot {
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: #e9d6d2;
    transition: height 0.5s var(--ease-out), background-color 0.4s ease, transform 0.4s var(--ease-out);
  }

  .guide button.passed .g-dot {
    background: var(--burgundy);
  }

  .guide button.active .g-dot {
    height: 22px;
    background: var(--burgundy);
  }

  .guide button:hover:not(.active) .g-dot {
    transform: scale(1.5);
  }

  /* Nome da etapa: sempre visível; a atual vira pílula vinho e avança um pouco */
  .g-label {
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
    background: rgba(253, 251, 247, 0.94);
    box-shadow: 0 2px 10px rgba(77, 19, 10, 0.08);
    font-size: 0.8125rem;
    font-weight: 500;
    color: var(--burgundy);
    white-space: nowrap;
    transition: background-color 0.4s ease, color 0.4s ease, transform 0.5s var(--ease-out), box-shadow 0.4s ease;
  }

  .guide button.active .g-label {
    background: var(--burgundy);
    color: var(--color-bg);
    box-shadow: 0 6px 18px rgba(77, 19, 10, 0.22);
    transform: translateX(-4px);
  }
}

/* Sobre fundo vinho: tons claros (a pílula e os pontos vinho sumiriam) */
@media (min-width: 1200px) {
  .g-track,
  .g-fill {
    transition: background-color 0.4s ease, height 0.7s var(--ease-out), opacity 0.5s ease 0.3s;
  }

  .guide.dark .g-track {
    background: rgba(255, 250, 249, 0.22);
  }

  .guide.dark .g-fill,
  .guide.dark button.passed .g-dot,
  .guide.dark button.active .g-dot {
    background: var(--color-bg);
  }

  .guide.dark .g-dot {
    background: rgba(255, 250, 249, 0.4);
  }

  .guide.dark button.active .g-label {
    background: var(--color-bg);
    color: var(--burgundy);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  }
}

/* Telas de 1200 a 1499px: os nomes invadiriam o conteúdo. Ficam os pontos e a
   linha; o nome aparece ao passar o mouse e, por um instante, quando a etapa muda */
@media (min-width: 1200px) and (max-width: 1499px) {
  .g-label {
    opacity: 0;
    transform: translateX(8px);
    transition: opacity 0.35s ease, background-color 0.4s ease, color 0.4s ease,
      transform 0.5s var(--ease-out), box-shadow 0.4s ease;
  }

  .guide:hover .g-label,
  .guide button:focus-visible .g-label,
  .guide.flash button.active .g-label {
    opacity: 1;
    transform: none;
  }

  .guide.flash button.active .g-label,
  .guide:hover button.active .g-label {
    transform: translateX(-4px);
  }
}

@media (prefers-reduced-motion: reduce) {
  /* As animações são pequenas e ficam; só a entrada perde o deslize */
  .guide li {
    transform: none;
  }
}
</style>
