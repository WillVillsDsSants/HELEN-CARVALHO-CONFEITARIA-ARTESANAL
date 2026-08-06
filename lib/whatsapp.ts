import { site } from '@/lib/site'
import type { QuoteItem } from '@/lib/types'

const BASE = `https://wa.me/${site.whatsappNumber}`

/** Abre uma conversa simples, sem itens. Usado nos CTAs institucionais. */
export function whatsappLink(message?: string) {
  if (!message) return BASE
  return `${BASE}?text=${encodeURIComponent(message)}`
}

interface QuoteDetails {
  name?: string
  eventDate?: string
  notes?: string
}

/**
 * Monta a mensagem do orçamento.
 * O texto é lido por uma pessoa no celular, então a formatação precisa
 * permanecer curta, com quebras claras e sem símbolos decorativos.
 */
export function buildQuoteMessage(items: QuoteItem[], details: QuoteDetails = {}) {
  const lines: string[] = []
  const firstName = site.name.split(' ')[0]

  lines.push(`Olá ${firstName}!`, '')
  lines.push('Gostaria de solicitar um orçamento.', '')

  if (items.length > 0) {
    lines.push('Itens escolhidos:', '')
    for (const item of items) {
      // Quantidade e nome bastam. O nome do produto já carrega a unidade
      // ("Bolo Red Velvet", "Caixa Assinatura"), e repetir soaria estranho.
      lines.push(`• ${item.quantity} ${item.name}`)
      if (item.note?.trim()) {
        lines.push(`   ${item.note.trim()}`)
      }
    }
    lines.push('')
  }

  const observations: string[] = []
  if (details.eventDate?.trim()) observations.push(`Data do evento: ${formatDate(details.eventDate)}`)
  if (details.notes?.trim()) observations.push(details.notes.trim())

  if (observations.length > 0) {
    lines.push('Observações:', '')
    lines.push(...observations)
    lines.push('')
  }

  if (details.name?.trim()) {
    lines.push(`Meu nome é ${details.name.trim()}.`, '')
  }

  lines.push('Obrigado!')

  return lines.join('\n')
}

/** Converte o valor do input date (AAAA-MM-DD) para o formato brasileiro. */
function formatDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
  if (!match) return value.trim()
  const [, year, month, day] = match
  return `${day}/${month}/${year}`
}
