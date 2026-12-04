import Lenis from 'lenis'

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.client) {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Volta ao topo ao trocar de página, no instante em que a página antiga já
    // sumiu (fim da saída da transição, ~0,2 s): sem isso, ela "pularia" para o
    // topo enquanto ainda está desaparecendo. Troca só de âncora (#) não volta.
    const router = useRouter()
    router.afterEach((to, from) => {
      if (to.path === from.path) return
      setTimeout(() => lenis.scrollTo(0, { immediate: true }), 230)
    })

    nuxtApp.provide('lenis', lenis)
  }
})
