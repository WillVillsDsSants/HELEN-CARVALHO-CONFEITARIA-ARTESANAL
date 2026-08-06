/**
 * Fonte única de verdade para dados institucionais.
 * Alterar aqui reflete em header, footer, contato, SEO e mensagens de WhatsApp.
 */
export const site = {
  name: 'Helen Carvalho',
  fullName: 'Helen Carvalho Doces Finos',
  tagline: 'Doces Finos',
  url: 'https://helencarvalhodocesfinos.com.br',
  description:
    'Confeitaria artesanal em Bauru. Doces finos, brigadeiros gourmet, bem casados, bolos e mesas de casamento feitos peça a peça.',
  city: 'Bauru',
  state: 'SP',
  region: 'Bauru e região',
  address: 'Atendimento com hora marcada, Bauru, SP',
  email: 'contato@helencarvalhodocesfinos.com.br',
  phoneDisplay: '(14) 98145-2635',
  whatsappNumber: '5514981452635',
  instagram: {
    handle: '@helencarvalhodocesfinos',
    url: 'https://instagram.com/helencarvalhodocesfinos',
  },
  hours: [
    { days: 'Segunda a sexta', time: '09h às 18h' },
    { days: 'Sábado', time: '09h às 13h' },
    { days: 'Domingo', time: 'Somente entregas agendadas' },
  ],
} as const

export const nav = [
  { label: 'A Casa', href: '#sobre' },
  { label: 'Categorias', href: '#categorias' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contato', href: '#contato' },
] as const
