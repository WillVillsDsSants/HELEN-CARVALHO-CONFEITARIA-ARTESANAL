/**
 * Gera o favicon e a imagem de compartilhamento.
 *
 *   node scripts/brand-assets.mjs
 *
 * A imagem de compartilhamento é o que aparece quando o link do site é enviado
 * no WhatsApp, que é justamente o canal da marca. Sem ela, o link chega como um
 * retângulo vazio.
 *
 * Depende do `sharp`, que já vem junto do Next.
 */

import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const FOTO_BASE = join(ROOT, 'public', 'fotos', 'hero-principal.jpg')

const OLIVE_NIGHT = '#39422A'
const CHAMPAGNE = '#C5A46A'
const CREAM = '#F6F2EA'

async function icon() {
  const size = 512
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
      <rect width="${size}" height="${size}" fill="${OLIVE_NIGHT}"/>
      <circle cx="256" cy="256" r="170" fill="none" stroke="${CHAMPAGNE}" stroke-opacity="0.55" stroke-width="3"/>
      <text x="256" y="256" text-anchor="middle" dominant-baseline="central"
            font-family="Georgia, 'Times New Roman', serif" font-size="180"
            letter-spacing="6" fill="${CREAM}">HC</text>
    </svg>`

  await sharp(Buffer.from(svg)).png().toFile(join(ROOT, 'app', 'icon.png'))
  await sharp(Buffer.from(svg)).resize(180, 180).png().toFile(join(ROOT, 'app', 'apple-icon.png'))
  console.log('✓ app/icon.png e app/apple-icon.png')
}

async function openGraph() {
  const width = 1200
  const height = 630

  const overlay = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <defs>
        <linearGradient id="veil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stop-color="${OLIVE_NIGHT}" stop-opacity="0.96"/>
          <stop offset="46%"  stop-color="${OLIVE_NIGHT}" stop-opacity="0.86"/>
          <stop offset="78%"  stop-color="${OLIVE_NIGHT}" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="${OLIVE_NIGHT}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#veil)"/>

      <text x="86" y="243" font-family="Helvetica, Arial, sans-serif" font-size="20"
            letter-spacing="7" fill="${CHAMPAGNE}">CONFEITARIA ARTESANAL</text>

      <rect x="86" y="272" width="54" height="2" fill="${CHAMPAGNE}"/>

      <text x="86" y="366" font-family="Georgia, 'Times New Roman', serif" font-size="82"
            fill="${CREAM}">Helen Carvalho</text>

      <text x="86" y="440" font-family="Georgia, 'Times New Roman', serif" font-size="56"
            font-style="italic" fill="${CHAMPAGNE}">Doces Finos</text>

      <text x="86" y="516" font-family="Helvetica, Arial, sans-serif" font-size="21"
            letter-spacing="3" fill="${CREAM}" fill-opacity="0.72">Bauru · São Paulo</text>
    </svg>`

  await sharp(FOTO_BASE)
    .resize(width, height, { fit: 'cover', position: 'attention' })
    .composite([{ input: Buffer.from(overlay) }])
    .jpeg({ quality: 88 })
    .toFile(join(ROOT, 'public', 'og-image.jpg'))

  console.log('✓ public/og-image.jpg')
}

await mkdir(join(ROOT, 'public'), { recursive: true })
await icon()
await openGraph()
