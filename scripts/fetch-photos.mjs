/**
 * Baixa as fotografias de referência do Unsplash para /public/fotos.
 *
 *   npm run fetch:photos
 *
 * As imagens do Unsplash são um ponto de partida para aprovação de layout.
 * A intenção é substituí-las pela fotografia própria da Helen antes de publicar.
 *
 * Redes com limite de requisição: aumente o intervalo entre downloads.
 *   DELAY_MS=120000 npm run fetch:photos
 */

import { mkdir, writeFile, access } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT_DIR = join(__dirname, '..', 'public', 'fotos')

const DELAY_MS = Number(process.env.DELAY_MS ?? 1500)
const RETRIES = Number(process.env.RETRIES ?? 2)

/**
 * Slot  ->  identificador da foto no Unsplash.
 *
 * Esta lista passou por curadoria visual. Cada imagem foi aberta e comparada
 * com a direção de arte da marca: luz natural, fundo neutro, pedra, linho,
 * louça, tons de creme e terra.
 *
 * Foram descartadas as imagens com rosa, vermelho, fundo colorido, arranjo de
 * flores berrante ou cozinha industrial, mesmo quando o assunto batia. Os slots
 * que sobraram sem foto caem na placa verde do <Photo /> de propósito: é melhor
 * um espaço tratado do que uma imagem fora da identidade.
 *
 * O catálogo em si pede a fotografia própria da Helen, produto por produto.
 */
const PHOTOS = {
  // Truffas sobre louça com linho e colher. A mais editorial do conjunto.
  'hero-principal': '1583480241328-87b2795fbb8f',
  // Mãos finalizando bombons sobre pedra. Comunica o feito à mão.
  'sobre-atelie': '1545015451-f05567aa6bcc',
  'sobre-detalhe': '1582493255270-b3844e2a63c8',

  // Bolo naked com figos e ramos de oliveira. Único com verde na composição.
  'categoria-casamentos': '1565661834013-d196ca46e14e',
  'categoria-doces-finos': '1569864358642-9d1684040f43',
  'categoria-brigadeiros': '1549007994-cb92caebd54b',
  'categoria-bem-casados': '1599599810769-bcde5a160d32',
  'categoria-presentes': '1682120501920-7ce18b00237a',

  // Os três produtos da Seleção da Casa.
  'brigadeiro-de-pistache': '1604496803614-b42681ceb74d',
  'bem-casado-tradicional': '1504388092341-f7c0840c7935',
  'caixa-assinatura': '1526823127573-0fda76b6c24f',
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function url(id) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`
}

async function exists(path) {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

async function download(slot, id) {
  const target = join(OUT_DIR, `${slot}.jpg`)

  if (await exists(target)) {
    console.log(`· ${slot} (já existe)`)
    return 'skipped'
  }

  for (let attempt = 0; attempt <= RETRIES; attempt += 1) {
    try {
      const response = await fetch(url(id))
      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const buffer = Buffer.from(await response.arrayBuffer())
      if (buffer.length < 5000) throw new Error('arquivo muito pequeno')

      await writeFile(target, buffer)
      console.log(`✓ ${slot} (${Math.round(buffer.length / 1024)} kB)`)
      return 'ok'
    } catch (error) {
      const last = attempt === RETRIES
      if (last) {
        console.log(`✗ ${slot}: ${error.message}`)
        return 'failed'
      }
      // Backoff progressivo. O CDN limita rajadas de requisição.
      await sleep(DELAY_MS * (attempt + 2))
    }
  }
  return 'failed'
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })

  const entries = Object.entries(PHOTOS)
  const tally = { ok: 0, skipped: 0, failed: 0 }

  console.log(`Baixando ${entries.length} imagens para public/fotos\n`)

  for (const [slot, id] of entries) {
    const result = await download(slot, id)
    tally[result] += 1
    if (result !== 'skipped') await sleep(DELAY_MS)
  }

  console.log(`\nConcluído. ${tally.ok} baixadas, ${tally.skipped} já existiam, ${tally.failed} falharam.`)

  if (tally.failed > 0) {
    console.log('Falhas costumam ser limite de requisição. Rode de novo com DELAY_MS maior.')
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
