import manifest from '@/lib/photo-manifest.json'

/**
 * Resolução da fotografia.
 *
 * Basta salvar o arquivo em /public/fotos com o nome do slot:
 *
 *   public/fotos/brigadeiro-belga.jpg  ->  slot "brigadeiro-belga"
 *
 * O manifesto é gerado por scripts/photo-manifest.mjs, que roda sozinho antes
 * de `npm run dev` e `npm run build`. Slot sem arquivo cai na placa tonal do
 * <Photo />, então a página nunca mostra imagem quebrada.
 *
 * Direção de arte: luz natural lateral, fundo limpo, madeira, linho, pedra,
 * louça branca, tons de creme, detalhe verde, profundidade de campo curta.
 */

const files: Record<string, string> = manifest

/**
 * Aponta um slot para uma URL externa (CDN da marca, por exemplo).
 * Tem prioridade sobre o arquivo local. O domínio precisa estar em
 * `images.remotePatterns` no next.config.mjs.
 */
const overrides: Record<string, string> = {}

export function getPhoto(name: string): string | null {
  return overrides[name] ?? files[name] ?? null
}

/**
 * Slots usados no site, com o enquadramento esperado de cada um.
 * Referência para a produção fotográfica e para scripts/fetch-photos.mjs.
 */
export const PHOTO_SLOTS = {
  'hero-principal': 'Vertical. Bandeja de doces finos sobre linho, luz de janela.',
  'sobre-atelie': 'Vertical. Helen finalizando uma peça, mãos em foco.',
  'sobre-detalhe': 'Quadrada. Detalhe de textura, granulado ou fondant.',
  'contato-ambiente': 'Horizontal. Bancada do ateliê com louça branca.',

  'categoria-doces-finos': 'Vertical.',
  'categoria-brigadeiros': 'Vertical.',
  'categoria-bem-casados': 'Vertical.',
  'categoria-bolos': 'Vertical.',
  'categoria-casamentos': 'Horizontal. Mesa montada no evento.',
  'categoria-presentes': 'Vertical. Caixa fechada com lacre.',

  'galeria-01': 'Horizontal.',
  'galeria-02': 'Vertical.',
  'galeria-03': 'Quadrada.',
  'galeria-04': 'Quadrada.',
  'galeria-05': 'Quadrada.',
  'galeria-06': 'Panorâmica.',

  'instagram-01': 'Quadrada.',
  'instagram-02': 'Quadrada.',
  'instagram-03': 'Quadrada.',
  'instagram-04': 'Quadrada.',
} as const
