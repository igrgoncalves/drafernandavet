// robots.txt gerado no build, apontando para o sitemap.
// Observação: no GitHub Pages sem domínio próprio, o Google só lê o robots.txt da raiz
// (igrgoncalves.github.io/robots.txt). Por isso o sitemap também deve ser enviado pelo
// Google Search Console. Com domínio próprio, este arquivo passa a valer.
export default defineEventHandler((event) => {
  const siteUrl = useRuntimeConfig(event).public.siteUrl.replace(/\/$/, '')
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${siteUrl}/sitemap.xml`, ''].join('\n')
})
