// Rola suave até um elemento da página pelo id, passando pelo Lenis
// (que controla a rolagem do site). Usado pelo guia lateral e pelos links "Próximo".
export const useGoTo = () => {
  const { $lenis } = useNuxtApp() as { $lenis?: { scrollTo: (el: Element, opts: object) => void } }
  return (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    if ($lenis) $lenis.scrollTo(el, { offset: -24 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }
}
