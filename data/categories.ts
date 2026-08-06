import type { Category } from '@/lib/types'

export const categories: Category[] = [
  {
    slug: 'doces-finos',
    name: 'Doces Finos',
    blurb: 'Camafeus, olho de sogra e bombons moldados um a um.',
    image: 'categoria-doces-finos',
  },
  {
    slug: 'brigadeiros',
    name: 'Brigadeiros',
    blurb: 'Chocolate belga cozido no ponto, sem atalhos.',
    image: 'categoria-brigadeiros',
  },
  {
    slug: 'bem-casados',
    name: 'Bem Casados',
    blurb: 'Massa aerada, doce de leite artesanal e embalagem à mão.',
    image: 'categoria-bem-casados',
  },
  {
    slug: 'bolos',
    name: 'Bolos',
    blurb: 'Camadas equilibradas e acabamento de confeitaria.',
    image: 'categoria-bolos',
  },
  {
    slug: 'casamentos',
    name: 'Casamentos',
    blurb: 'Mesas completas desenhadas junto com os noivos.',
    image: 'categoria-casamentos',
  },
  {
    slug: 'presentes',
    name: 'Presentes',
    blurb: 'Caixas assinadas para datas e cortesias corporativas.',
    image: 'categoria-presentes',
  },
]

export function categoryName(slug: string) {
  return categories.find((c) => c.slug === slug)?.name ?? slug
}
