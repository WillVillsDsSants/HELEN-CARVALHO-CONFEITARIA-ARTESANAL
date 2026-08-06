import type { Product, QuoteItem } from '@/lib/types'

const STORAGE_KEY = 'hc-orcamento'

export interface QuoteState {
  items: QuoteItem[]
  isOpen: boolean
}

/**
 * Store externo do orçamento.
 *
 * Fica fora do React de propósito: a seleção precisa sobreviver entre visitas
 * (localStorage) e o servidor sempre renderiza uma lista vazia. Os componentes
 * leem daqui com useSyncExternalStore, o que evita efeito de hidratação e
 * mantém o HTML do servidor igual ao primeiro render do cliente.
 */

/** Snapshot do servidor. Referência fixa, exigida pelo useSyncExternalStore. */
const SERVER_STATE: QuoteState = { items: [], isOpen: false }

let state: QuoteState = SERVER_STATE
let loaded = false

const listeners = new Set<() => void>()

function emit() {
  for (const listener of listeners) listener()
}

function commit(next: Partial<QuoteState>) {
  state = { ...state, ...next }
  emit()
}

function persist(items: QuoteItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Armazenamento indisponível. A seleção segue apenas em memória.
  }
}

function setItems(items: QuoteItem[]) {
  commit({ items })
  persist(items)
}

/**
 * Valida um item vindo do armazenamento.
 *
 * O que está salvo pode ser de uma versão anterior do catálogo ou ter sido
 * editado à mão. Sem esta checagem, um `quantity` ausente virava NaN e
 * contaminava o total e a mensagem do WhatsApp.
 */
function reviveItem(value: unknown): QuoteItem | null {
  if (typeof value !== 'object' || value === null) return null
  const raw = value as Record<string, unknown>

  if (typeof raw.id !== 'string' || raw.id === '') return null
  if (typeof raw.name !== 'string' || raw.name === '') return null

  const toPositiveInt = (input: unknown, fallback: number) => {
    const parsed = Math.trunc(Number(input))
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
  }

  const minQuantity = toPositiveInt(raw.minQuantity, 1)
  const price = Number(raw.price)

  return {
    id: raw.id,
    name: raw.name,
    unit: typeof raw.unit === 'string' && raw.unit ? raw.unit : 'unidade',
    step: toPositiveInt(raw.step, 1),
    minQuantity,
    quantity: Math.max(minQuantity, toPositiveInt(raw.quantity, minQuantity)),
    price: Number.isFinite(price) && price >= 0 ? price : undefined,
    note: typeof raw.note === 'string' ? raw.note : undefined,
  }
}

/** Lê a seleção salva. Executa uma única vez, apenas no navegador. */
function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return

    const items = parsed
      .map(reviveItem)
      .filter((item): item is QuoteItem => item !== null)

    if (items.length > 0) state = { ...state, items }
  } catch {
    // JSON corrompido. Começa do zero.
  }
}

export function subscribe(listener: () => void) {
  load()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getSnapshot(): QuoteState {
  load()
  return state
}

export function getServerSnapshot(): QuoteState {
  return SERVER_STATE
}

// Ações

export function addItem(product: Product) {
  const existing = state.items.find((item) => item.id === product.id)

  const items = existing
    ? state.items.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + item.step } : item,
      )
    : [
        ...state.items,
        {
          id: product.id,
          name: product.name,
          unit: product.unit,
          quantity: product.minQuantity,
          step: product.step,
          minQuantity: product.minQuantity,
          price: product.price,
        },
      ]

  commit({ items, isOpen: true })
  persist(items)
}

export function setQuantity(id: string, quantity: number) {
  setItems(
    state.items.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(item.minQuantity, quantity) } : item,
    ),
  )
}

export function setNote(id: string, note: string) {
  setItems(state.items.map((item) => (item.id === id ? { ...item, note } : item)))
}

export function removeItem(id: string) {
  setItems(state.items.filter((item) => item.id !== id))
}

export function clear() {
  setItems([])
}

export function openQuote() {
  commit({ isOpen: true })
}

export function closeQuote() {
  commit({ isOpen: false })
}
