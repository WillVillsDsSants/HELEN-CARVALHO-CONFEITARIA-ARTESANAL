/**
 * Lê /public/fotos e escreve lib/photo-manifest.json.
 *
 * O manifesto existe porque componentes de cliente também renderizam <Photo />,
 * e nada que dependa de `node:fs` pode entrar no bundle do navegador.
 * Roda sozinho antes de `npm run dev` e `npm run build`.
 */

import { readdir, writeFile, mkdir } from 'node:fs/promises'
import { dirname, extname, basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const FOTOS_DIR = join(__dirname, '..', 'public', 'fotos')
const OUTPUT = join(__dirname, '..', 'lib', 'photo-manifest.json')

const ALLOWED = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif'])

async function main() {
  await mkdir(FOTOS_DIR, { recursive: true })

  let files = []
  try {
    files = await readdir(FOTOS_DIR)
  } catch {
    files = []
  }

  const slots = {}
  for (const file of files.sort()) {
    const extension = extname(file).toLowerCase()
    if (!ALLOWED.has(extension)) continue
    const slot = basename(file, extension)
    // Primeira extensão encontrada vence, seguindo a ordem alfabética.
    if (!slots[slot]) slots[slot] = `/fotos/${file}`
  }

  await writeFile(OUTPUT, `${JSON.stringify(slots, null, 2)}\n`, 'utf8')

  const total = Object.keys(slots).length
  console.log(`photo-manifest: ${total} ${total === 1 ? 'foto' : 'fotos'} em public/fotos`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
