// Clínica parceira (Fisio Care Pet, unidade Penha): fonte única do endereço.
// Usada em Contato, Sobre e nas páginas de terapias. Para mudar o endereço, mude só aqui.
// Telefone de contato do site é sempre o da Dra. Fernanda (WhatsApp); a clínica não tem telefone exibido.

const street = 'Av. Amador Bueno da Veiga, 4800'
const district = 'Jardim Popular'
const city = 'São Paulo - SP'
const cep = '03652-000'

/** Texto usado para localizar o ponto no Google Maps */
const mapsQuery = `${street}, ${district}, ${city}, ${cep}`

export const CLINIC = {
  name: 'Fisio Care Pet',
  /** A clínica funciona dentro deste estabelecimento */
  host: 'Pet Hotel Dog Life',
  hostKind: 'Hotel e creche para cães e gatos',
  street,
  district,
  city,
  cep,
  /** Endereço completo em uma linha */
  address: `${street} - ${district}, ${city}, ${cep}`,
  /** Linha curta para listas: "Fisio Care Pet — Av. ..., 4800 (Pet Hotel Dog Life), Jardim Popular, São Paulo" */
  line: `Fisio Care Pet — ${street} (Pet Hotel Dog Life), ${district}, São Paulo`,
  site: 'https://fisiocarepet.com.br',
  /** Abre o local no Google Maps */
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
  /** Traça a rota até o local */
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`,
  /** Mapa incorporado (não exige chave de API) */
  embedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery)}&z=16&output=embed`
}
