// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@vueuse/nuxt',
    '@nuxt/icon'
  ],

  // Ícones empacotados no próprio site (coleção Phosphor instalada localmente):
  // sem depender da API externa do Iconify a cada visita
  icon: {
    provider: 'none',
    clientBundle: {
      // Inclui os .ts (ex.: utils/services.ts guarda ícones dos tratamentos)
      scan: { globInclude: ['app/**/*.vue', 'app/**/*.ts'] },
      sizeLimitKb: 256
    }
  },

  // Endereço público do site (canônico, sitemap, dados estruturados).
  // Enquanto não há domínio, é o GitHub Pages. Para trocar: NUXT_PUBLIC_SITE_URL
  runtimeConfig: {
    public: {
      siteUrl: 'https://igrgoncalves.github.io/drafernandavet'
    }
  },

  // Links internos com barra no final ("/sobre/"): o GitHub Pages redireciona
  // "/sobre" para "/sobre/", e cada redirecionamento custa tempo e sinal de SEO
  experimental: {
    defaults: {
      nuxtLink: { trailingSlash: 'append' }
    }
  },

  // sitemap.xml e robots.txt são gerados no build (server/routes), com o siteUrl acima
  nitro: {
    prerender: {
      routes: ['/sitemap.xml', '/robots.txt']
    }
  },

  components: [
    { path: '~/components/ui', pathPrefix: false },
    { path: '~/components/layout', pathPrefix: false },
    { path: '~/components/sections', pathPrefix: false },
    '~/components'
  ],

  css: ['~/assets/css/main.css', '~/assets/css/site.css'],

  app: {
    // Transição entre páginas (estilos em app/app.vue). "layout" cobre a troca
    // entre a home (layout próprio) e as demais páginas (layout "site").
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'layout', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Dra. Fernanda Moreno — Medicina Veterinária Integrativa',
      meta: [
        { name: 'description', content: 'Cuidado integral para animais: Acupuntura, Fisiatria, Comportamento e Reabilitação em São Paulo e região.' },
        { name: 'theme-color', content: '#721e12' },
        { property: 'og:site_name', content: 'Dra. Fernanda Moreno — Medicina Veterinária Integrativa' },
        { property: 'og:locale', content: 'pt_BR' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap' }
      ]
    }
  },

})
