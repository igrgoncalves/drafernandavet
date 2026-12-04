// Animações ao rolar a página (todas as páginas, exceto Links e 404).
// Cada bloco abaixo da primeira dobra aparece quando entra na tela:
// - títulos (h2): surgem da esquerda para a direita, como se fossem escritos;
// - fotos: aparecem com uma leve aproximação;
// - demais blocos (parágrafos, itens de lista, cartões): sobem suavemente;
// - itens lado a lado entram em sequência, com um pequeno intervalo.
// O que já está visível ao abrir a página não é animado (sem "piscar").
// Com "reduzir movimento" ativo no sistema, tudo vira só um esmaecer, sem deslocamento.

// Blocos animados, em ordem de prioridade: quando um bloco é animado,
// o que está dentro dele não é animado de novo
const TARGETS = [
  'h2', 'h3', 'p', 'dl', 'figure', 'img', 'aside', 'details', 'blockquote',
  'ul > li', 'ol > li', '.link-cta', 'form', 'article', 'footer .wrap > *'
].join(', ')

// Áreas que nunca animam (menu e páginas com animação própria)
const SKIP = 'header, nav, .floating-menu, .topbar-slot, .links-page'

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

  const animate = (el: HTMLElement, delay: number) => {
    el.style.opacity = ''
    const soft = reduced.matches
    let frames: Keyframe[]
    if (soft) {
      frames = [{ opacity: 0 }, { opacity: 1 }]
    } else if (el.tagName === 'H2') {
      // Efeito de "escrita": o título é revelado da esquerda para a direita
      frames = [
        { opacity: 0, clipPath: 'inset(-0.2em 100% -0.3em 0)' },
        { opacity: 1, clipPath: 'inset(-0.2em 0% -0.3em 0)' }
      ]
    } else if (el.tagName === 'IMG' || el.tagName === 'FIGURE') {
      frames = [{ opacity: 0, transform: 'scale(1.03)' }, { opacity: 1, transform: 'none' }]
    } else {
      frames = [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }]
    }
    el.animate(frames, {
      duration: el.tagName === 'H2' && !soft ? 1100 : 750,
      delay,
      easing: EASE,
      fill: 'backwards'
    })
  }

  const setup = () => {
    observer?.disconnect()
    const roots = document.querySelectorAll<HTMLElement>('main, .site > footer, .site-layout > footer')
    if (!roots.length) return

    const fold = window.innerHeight
    const picked: HTMLElement[] = []

    roots.forEach((root) => {
      if (root.closest(SKIP)) return
      root.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (el.closest(SKIP)) return
        // Dentro de um bloco já animado: segue junto com ele
        if (picked.some(p => p.contains(el))) return
        const r = el.getBoundingClientRect()
        // Invisível (ex.: resposta fechada de pergunta) ou já na tela: não anima
        if (!r.width || !r.height || r.top < fold) return
        // Elementos com animação própria ficam como estão
        if (getComputedStyle(el).animationName !== 'none') return
        picked.push(el)
      })
    })

    observer = new IntersectionObserver((entries) => {
      // Itens que entram juntos e são irmãos aparecem em sequência
      const order = new Map<Element | null, number>()
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        const el = e.target as HTMLElement
        const i = order.get(el.parentElement) ?? 0
        order.set(el.parentElement, i + 1)
        animate(el, Math.min(i * 90, 450))
        observer?.unobserve(el)
      })
    }, { rootMargin: '0px 0px -8% 0px' })

    picked.forEach((el) => {
      el.style.opacity = '0'
      observer!.observe(el)
    })
  }

  // Ao abrir o site e a cada troca de página. A espera deixa a transição de
  // página terminar a troca e a rolagem voltar ao topo antes de medir o que
  // está abaixo da primeira dobra.
  let pending: ReturnType<typeof setTimeout> | undefined
  nuxtApp.hook('page:finish', () => {
    clearTimeout(pending)
    pending = setTimeout(() => requestAnimationFrame(setup), 320)
  })
})
