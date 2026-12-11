// Instagram da Dra. — fonte única para o bloco "No Instagram" (página Contato) e links do perfil.
//
// O grid de posts vem da Behold (behold.so): a Dra. conecta o Instagram dela lá e a Behold gera
// um link de feed em JSON, atualizado sozinho. É só colar esse link em `feedUrl`.
// Enquanto `feedUrl` estiver vazio (ou o feed falhar), o bloco mostra só o perfil e o botão "Seguir".
// O Instagram não permite exibir as imagens dele direto em outro site; a Behold hospeda cópias liberadas.

export const INSTAGRAM = {
  handle: 'meuvinculovet',
  url: 'https://www.instagram.com/meuvinculovet/',
  name: 'Dra. Fernanda Moreno',
  tagline: 'Bastidores dos atendimentos, dicas de dor e comportamento.',
  feedUrl: '', // ex.: 'https://feeds.behold.so/XXXXXXXXXXXX'
  maxPosts: 6
}

export type InstagramPost = {
  id: string
  permalink: string
  image: string
  alt: string
  kind: 'image' | 'video' | 'carousel'
}

export type InstagramFeed = {
  followers: number | null
  posts: number | null
  items: InstagramPost[]
}

// Converte o JSON da Behold (formato atual, com perfil + posts, ou o antigo, só a lista) no que o bloco usa
export function parseBeholdFeed(raw: any, max = INSTAGRAM.maxPosts): InstagramFeed {
  const list: any[] = Array.isArray(raw) ? raw : (raw?.posts ?? [])
  const items = list
    .map((p) => {
      const image = p?.sizes?.medium?.mediaUrl || p?.sizes?.small?.mediaUrl || p?.thumbnailUrl || p?.mediaUrl
      if (!image || !p?.permalink) return null
      const caption = String(p.prunedCaption || p.caption || '').replace(/\s+/g, ' ').trim()
      const kind = p.mediaType === 'VIDEO' || p.isReel ? 'video' : p.mediaType === 'CAROUSEL_ALBUM' ? 'carousel' : 'image'
      return {
        id: String(p.id ?? p.permalink),
        permalink: p.permalink,
        image,
        alt: caption ? `Publicação no Instagram: ${caption.slice(0, 110)}${caption.length > 110 ? '…' : ''}` : `Publicação no Instagram de @${INSTAGRAM.handle}`,
        kind
      } as InstagramPost
    })
    .filter(Boolean)
    .slice(0, max) as InstagramPost[]

  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null)
  return {
    followers: Array.isArray(raw) ? null : num(raw?.followersCount),
    posts: Array.isArray(raw) ? null : num(raw?.mediaCount ?? raw?.postsCount),
    items
  }
}
