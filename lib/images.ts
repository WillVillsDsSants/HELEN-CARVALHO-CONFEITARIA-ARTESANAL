/**
 * PONTO ÚNICO DE TROCA DA FOTOGRAFIA.
 *
 * Cada chave abaixo é um espaço de foto do site. Enquanto o valor for `null`,
 * o componente <Photo /> desenha uma placa tonal da marca no lugar.
 *
 * Para publicar as fotos definitivas:
 *   1. salve os arquivos em /public/fotos (ex.: /public/fotos/brigadeiro-belga.jpg)
 *   2. troque o `null` pelo caminho: 'brigadeiro-belga': '/fotos/brigadeiro-belga.jpg'
 *
 * Nenhum componente precisa ser alterado.
 *
 * Direção de arte das fotos: luz natural lateral, fundo limpo, madeira, linho,
 * pedra, louça branca, tons de creme e terra, detalhe verde, profundidade de
 * campo curta. Enquadramento com respiro, sem aparência de banco de imagens.
 */

type PhotoSource = string | null

export const photos: Record<string, PhotoSource> = {
  // Hero e institucional
  'hero-principal': null, // Vertical. Bandeja de doces finos sobre linho, luz de janela.
  'sobre-atelie': null, // Vertical. Helen finalizando uma peça, mãos em foco.
  'sobre-detalhe': null, // Quadrada. Detalhe de textura, granulado ou fondant.
  'contato-ambiente': null, // Horizontal. Bancada do ateliê com louça branca.

  // Categorias
  'categoria-doces-finos': null,
  'categoria-brigadeiros': null,
  'categoria-bem-casados': null,
  'categoria-bolos': null,
  'categoria-casamentos': null,
  'categoria-presentes': null,

  // Catálogo
  'camafeu-de-nozes': null,
  'olho-de-sogra': null,
  'bombom-de-uva': null,
  'trufa-de-maracuja': null,
  'brigadeiro-belga': null,
  'brigadeiro-de-pistache': null,
  'beijinho-de-coco': null,
  'brigadeiro-de-nozes': null,
  'bem-casado-tradicional': null,
  'bem-casado-limao': null,
  'bolo-red-velvet': null,
  'bolo-naked': null,
  'bolo-cenografico': null,
  'mesa-casamento': null,
  'torre-bem-casados': null,
  'caixa-assinatura': null,
  'caixa-corporativa': null,
  'kit-cha-de-bebe': null,

  // Galeria
  'galeria-01': null,
  'galeria-02': null,
  'galeria-03': null,
  'galeria-04': null,
  'galeria-05': null,
  'galeria-06': null,

  // Instagram
  'instagram-01': null,
  'instagram-02': null,
  'instagram-03': null,
  'instagram-04': null,
}

export function getPhoto(name: string): PhotoSource {
  return photos[name] ?? null
}
