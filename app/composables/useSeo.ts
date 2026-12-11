// Ferramentas de SEO compartilhadas pelas páginas.
// - usePageSeo: título, descrição e prévia ao compartilhar (Open Graph / X)
// - useJsonLd: dados estruturados (schema.org) para o Google
// - siteUrl / absoluteUrl: endereço público do site (nuxt.config → runtimeConfig.public.siteUrl)
import type { MaybeRefOrGetter } from 'vue'

// Prévia padrão: arte com nome e marca (public/og-image.jpg, 1200 × 630).
// Usada nas páginas sem foto própria (home, sobre, contato, links).
const DEFAULT_IMAGE = '/og-image.jpg'
const DEFAULT_IMAGE_ALT = 'Dra. Fernanda Moreno, Medicina Veterinária Integrativa'

/** Endereço público do site, sem barra no final */
export const useSiteUrl = () => useRuntimeConfig().public.siteUrl.replace(/\/$/, '')

/**
 * Converte um caminho interno ("/sobre") no endereço completo do site, sempre com
 * barra no final ("/sobre/"): o GitHub Pages redireciona (301) "/sobre" para "/sobre/",
 * então o endereço oficial precisa ser a versão final, sem redirecionamento.
 */
export const useAbsoluteUrl = () => {
  const siteUrl = useSiteUrl()
  return (path = '/') => `${siteUrl}${path === '/' ? '/' : `${path.replace(/\/$/, '')}/`}`
}

const BRAND = 'Dra. Fernanda Moreno'

/**
 * Título final da página: acrescenta o nome da Dra. só quando cabe em 60 caracteres
 * (acima disso o Google corta ou reescreve o título nos resultados).
 */
export const fitTitle = (title: string) => {
  if (title.includes('Fernanda Moreno')) return title
  const withBrand = `${title} | ${BRAND}`
  return withBrand.length <= 60 ? withBrand : title
}

/**
 * Imagem no tamanho recomendado para prévias (1200 × 630), sempre com endereço completo.
 * Fotos do Unsplash são recortadas pelo próprio serviço; arquivos do site
 * ("/og-image.jpg") recebem o endereço público na frente.
 */
export const ogImageUrl = (src: string | undefined, siteUrl: string) => {
  const url = src || DEFAULT_IMAGE
  if (url.startsWith('https://images.unsplash.com')) {
    return `${url.split('?')[0]}?q=80&w=1200&h=630&auto=format&fit=crop`
  }
  return url.startsWith('/') ? `${siteUrl}${url}` : url
}

interface PageSeo {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  image?: MaybeRefOrGetter<string | undefined>
  /** Descrição da imagem da prévia (acessibilidade) */
  imageAlt?: MaybeRefOrGetter<string | undefined>
  type?: 'website' | 'article'
}

/** Título, descrição e prévia ao compartilhar (WhatsApp, Instagram, Facebook, X) */
export const usePageSeo = ({ title, description, image, imageAlt, type = 'website' }: PageSeo) => {
  const route = useRoute()
  const absoluteUrl = useAbsoluteUrl()
  const siteUrl = useSiteUrl()

  useSeoMeta({
    title: () => fitTitle(toValue(title)),
    description: () => toValue(description),
    ogTitle: () => fitTitle(toValue(title)),
    ogDescription: () => toValue(description),
    ogUrl: () => absoluteUrl(route.path),
    ogType: type,
    ogImage: () => ogImageUrl(toValue(image), siteUrl),
    ogImageWidth: 1200,
    ogImageHeight: 630,
    // Sem imagem própria, a prévia é a arte da marca: o texto alternativo acompanha
    ogImageAlt: () => (toValue(image) && toValue(imageAlt)) || DEFAULT_IMAGE_ALT,
    twitterCard: 'summary_large_image'
  })
}

/** Dados estruturados (JSON-LD) para o Google */
export const useJsonLd = (data: MaybeRefOrGetter<object | object[]>) => {
  useHead(() => ({
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(toValue(data)) }]
  }))
}

/** A profissional como "negócio" de atendimento veterinário (usado em vários dados estruturados) */
export const useVetBusiness = () => {
  const siteUrl = useSiteUrl()
  return {
    '@type': 'VeterinaryCare',
    '@id': `${siteUrl}/#negocio`,
    name: 'Dra. Fernanda Moreno — Medicina Veterinária Integrativa',
    url: `${siteUrl}/`,
    telephone: '+55 11 96617-6405',
    image: ogImageUrl(undefined, siteUrl),
    // Atende no local do cliente (domicílio, clínica parceira, haras): sem endereço próprio
    areaServed: [
      { '@type': 'Place', name: 'Zona Leste, São Paulo - SP' },
      { '@type': 'Place', name: 'Vale do Paraíba - SP' },
      { '@type': 'Place', name: 'Alto Tietê - SP' }
    ],
    sameAs: ['https://instagram.com/meuvinculovet']
  }
}

/** Trilha de navegação (Início › … › página atual) */
export const breadcrumbLd = (items: { name: string, path: string }[], absoluteUrl: (p?: string) => string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path)
  }))
})
