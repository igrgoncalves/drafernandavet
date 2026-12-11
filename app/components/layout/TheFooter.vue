<script setup>
// Rodapé do novo layout. Vinho-escuro, para se separar da faixa de
// fechamento (vinho) que vem logo antes nas páginas internas.
const { $lenis } = useNuxtApp()

const pages = [
  { label: 'Início', to: '/' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contato', to: '/contato' }
]

// Páginas de terapias (app/utils/therapies.ts)
// Ordem: páginas principais primeiro, depois as técnicas
const therapyOrder = ['fisioterapia-veterinaria', 'acupuntura-veterinaria', 'esteira-aquatica', 'laserterapia', 'eletroacupuntura', 'campo-magnetico']
const rank = slug => (therapyOrder.includes(slug) ? therapyOrder.indexOf(slug) : therapyOrder.length)
const therapyLinks = [...therapies]
  .sort((a, b) => rank(a.slug) - rank(b.slug))
  .map(t => ({ label: t.name.replace(' veterinária', ''), to: `/terapias/${t.slug}` }))

const areas = [
  { label: 'Cães e gatos', to: '/servicos/pequenos-animais' },
  { label: 'Equinos', to: '/servicos/equinos' },
  { label: 'Comportamento', to: '/servicos/comportamento' },
  { label: 'Terapias', to: '/terapias' }
]

// Volta ao topo com a rolagem suave do site (Lenis); sem ela, rola direto
const backToTop = () => {
  if ($lenis) $lenis.scrollTo(0)
  else window.scrollTo({ top: 0 })
}

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-top">
        <div class="footer-brand">
          <NuxtLink to="/" class="brand">
            <span class="brand-icon"><Icon name="ph:leaf-bold" /></span>
            Dra. Fernanda Moreno
          </NuxtLink>
          <p>
            Medicina veterinária integrativa para cães, gatos e cavalos.
            Clínica, reabilitação e comportamento em um só olhar.
          </p>
          <p class="crmv">Médica veterinária fisiatra · CRMV-SP 76495</p>
        </div>

        <nav class="footer-col" aria-labelledby="f-pages">
          <h2 id="f-pages">Páginas</h2>
          <ul>
            <li v-for="p in pages" :key="p.to"><NuxtLink :to="p.to">{{ p.label }}</NuxtLink></li>
          </ul>
        </nav>

        <nav class="footer-col" aria-labelledby="f-areas">
          <h2 id="f-areas">Áreas</h2>
          <ul>
            <li v-for="a in areas" :key="a.to"><NuxtLink :to="a.to">{{ a.label }}</NuxtLink></li>
          </ul>
        </nav>

        <nav class="footer-col col-wide" aria-labelledby="f-therapies">
          <h2 id="f-therapies">Terapias</h2>
          <ul>
            <li v-for="t in therapyLinks" :key="t.to"><NuxtLink :to="t.to">{{ t.label }}</NuxtLink></li>
          </ul>
        </nav>

        <div class="footer-col col-wide">
          <h2>Atendimento</h2>
          <ul>
            <li>São Paulo, Zona Leste</li>
            <li>Vale do Paraíba / Alto Tietê</li>
            <li><a href="https://wa.me/5511966176405" target="_blank" rel="noopener">+55 11 96617-6405</a></li>
            <li><a href="https://instagram.com/meuvinculovet" target="_blank" rel="noopener">@meuvinculovet</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© {{ year }} Dra. Fernanda Moreno. Todos os direitos reservados.</p>
        <p class="bottom-right">
          <span>Desenvolvido com carinho.</span>
          <button type="button" class="to-top" @click="backToTop">
            Voltar ao topo <Icon name="ph:arrow-up" />
          </button>
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  --f-muted: rgba(255, 250, 249, 0.72);
  --f-line: rgba(255, 250, 249, 0.16);
  margin-top: auto;
  background: var(--color-primary-dark);
  color: var(--color-bg);
  padding: clamp(4rem, 8vw, 6rem) 0 2rem;
}

.footer-top {
  display: grid;
  grid-template-columns: 4fr 2fr 2fr 2fr 3fr;
  gap: clamp(2rem, 4vw, 3.5rem);
  padding-bottom: clamp(3rem, 6vw, 4.5rem);
}

/* ============================================================
   MARCA
   ============================================================ */
.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--color-bg);
  margin-bottom: 1.25rem;
}

.brand-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--color-bg);
  color: var(--color-primary);
}

.footer-brand p {
  color: var(--f-muted);
  font-size: 0.9375rem;
  max-width: 24rem;
  margin-bottom: 0.75rem;
}

.footer-brand .crmv {
  font-size: 0.875rem;
  color: var(--color-accent-light);
  margin: 0;
}

/* ============================================================
   COLUNAS
   ============================================================ */
.footer-col h2 {
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--color-accent-light);
  margin-bottom: 1.1rem;
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.footer-col li {
  font-size: 0.9375rem;
  color: var(--f-muted);
}

.footer-col a {
  color: var(--color-bg);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 5px;
  transition: text-decoration-color 0.25s ease;
}

.footer-col a:hover,
.footer-col a.router-link-exact-active {
  text-decoration-color: var(--color-accent-light);
}

/* ============================================================
   LINHA FINAL
   ============================================================ */
.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem 2rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--f-line);
}

.footer-bottom p {
  margin: 0;
  font-size: 0.8125rem;
  color: var(--f-muted);
}

.bottom-right {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.to-top {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-bg);
  cursor: pointer;
  text-decoration: underline;
  text-decoration-color: var(--color-accent-light);
  text-underline-offset: 4px;
}

.site-footer :focus-visible {
  outline: 2px solid var(--color-accent-light);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .footer-col a {
    transition: none;
  }
}

/* ============================================================
   RESPONSIVO
   ============================================================ */
@media (max-width: 1024px) {
  .footer-top {
    grid-template-columns: repeat(4, 1fr);
  }

  .footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 680px) {
  .footer-top {
    grid-template-columns: 1fr 1fr;
    row-gap: 2.5rem;
  }

  /* Colunas de nomes longos ocupam a largura toda no celular */
  .footer-col.col-wide {
    grid-column: 1 / -1;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }

  .bottom-right {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
