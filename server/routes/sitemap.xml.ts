// sitemap.xml gerado no build: todas as páginas públicas do site.
// Novas páginas de serviço, terapia ou blog entram sozinhas (vêm de app/utils).
import { services } from '../../app/utils/services'
import { therapies } from '../../app/utils/therapies'
import { blogPosts } from '../../app/utils/blogPosts'

export default defineEventHandler((event) => {
  const siteUrl = useRuntimeConfig(event).public.siteUrl.replace(/\/$/, '')
  const today = new Date().toISOString().slice(0, 10)

  // A página /links (bio do Instagram) fica de fora: não é conteúdo para busca
  const paths = [
    '/',
    '/sobre',
    '/servicos',
    ...services.map(s => `/servicos/${s.slug}`),
    '/terapias',
    ...therapies.map(t => `/terapias/${t.slug}`),
    '/blog',
    ...blogPosts.map(p => `/blog/${p.slug}`),
    '/contato'
  ]

  const urls = paths.map(p => [
    '  <url>',
    // Com barra final: é o endereço que o GitHub Pages serve sem redirecionar
    `    <loc>${siteUrl}${p === '/' ? '/' : `${p}/`}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    '  </url>'
  ].join('\n'))

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    ''
  ].join('\n')
})
