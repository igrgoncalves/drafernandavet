// Itens do submenu "Serviços", compartilhados pelo menu do computador (SiteNav) e o do celular (TheHeader).
// Duas colunas: "Para quem" (áreas de atuação) e "Terapias" (páginas de cada terapia).
import { therapies } from './therapies'

export interface MenuItem {
  label: string
  to: string
  icon: string
  desc?: string
}

export const menuAreas: MenuItem[] = [
  { label: 'Cães e gatos', to: '/servicos/pequenos-animais', icon: 'ph:dog', desc: 'Reabilitação, dor crônica e pós-operatório' },
  { label: 'Equinos', to: '/servicos/equinos', icon: 'ph:horse', desc: 'Trabalho e reprodução, na propriedade' },
  { label: 'Atendimento comportamental', to: '/servicos/comportamento', icon: 'ph:brain', desc: 'Medo, agressividade e ansiedade, também online' }
]

// Ordem: as mais procuradas primeiro (a mesma do rodapé)
const therapyOrder = ['fisioterapia-veterinaria', 'acupuntura-veterinaria', 'esteira-aquatica', 'laserterapia', 'eletroacupuntura', 'campo-magnetico']
const therapyIcons: Record<string, string> = {
  'fisioterapia-veterinaria': 'ph:first-aid',
  'acupuntura-veterinaria': 'ph:needle-fill',
  'esteira-aquatica': 'ph:waves-fill',
  laserterapia: 'ph:flashlight-fill',
  eletroacupuntura: 'ph:lightning-fill',
  'campo-magnetico': 'ph:magnet-fill'
}
const rank = (slug: string) => (therapyOrder.includes(slug) ? therapyOrder.indexOf(slug) : therapyOrder.length)

export const menuTherapies: MenuItem[] = [...therapies]
  .sort((a, b) => rank(a.slug) - rank(b.slug))
  .map(t => ({
    label: t.name.replace(' veterinária', ''),
    to: `/terapias/${t.slug}`,
    icon: therapyIcons[t.slug] ?? 'ph:first-aid'
  }))

export const menuAllServices: MenuItem = { label: 'Todos os serviços', to: '/servicos', icon: 'ph:squares-four', desc: 'Formatos de atendimento e terapias' }
export const menuAllTherapies: MenuItem = { label: 'Todas as terapias', to: '/terapias', icon: 'ph:squares-four' }
