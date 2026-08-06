export type CategorySlug =
  | 'doces-finos'
  | 'brigadeiros'
  | 'bem-casados'
  | 'bolos'
  | 'casamentos'
  | 'presentes'

export interface Category {
  slug: CategorySlug
  name: string
  /** Frase curta de vitrine. Uma linha, sem adjetivo excedente. */
  blurb: string
  image: string
}

export interface Product {
  id: string
  name: string
  category: CategorySlug
  description: string
  /** Preco de referencia inicial. Ausente quando o item e sempre sob projeto. */
  price?: number
  /** Unidade de venda exibida junto ao preco e enviada no orcamento. */
  unit: string
  /** Quantidade sugerida ao adicionar, respeitando o pedido minimo. */
  minQuantity: number
  /** Incremento do seletor de quantidade. */
  step: number
  image: string
  featured?: boolean
}

export interface QuoteItem {
  id: string
  name: string
  unit: string
  quantity: number
  step: number
  minQuantity: number
  price?: number
  note?: string
}
