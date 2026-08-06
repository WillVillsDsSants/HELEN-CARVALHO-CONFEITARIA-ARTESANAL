'use client'

import { useMemo, useSyncExternalStore } from 'react'

import * as store from '@/lib/quote-store'

/**
 * Acesso ao orçamento. Não exige provider: o estado vive em um store externo
 * compartilhado, então header, catálogo e drawer leem sempre a mesma fonte.
 */
export function useQuote() {
  const state = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  )

  return useMemo(() => {
    const estimate = state.items.reduce(
      (total, item) => total + (item.price ? item.price * item.quantity : 0),
      0,
    )

    return {
      items: state.items,
      isOpen: state.isOpen,
      count: state.items.length,
      estimate,
      hasProjectItem: state.items.some((item) => item.price === undefined),
      isInQuote: (id: string) => state.items.some((item) => item.id === id),
      addItem: store.addItem,
      setQuantity: store.setQuantity,
      setNote: store.setNote,
      removeItem: store.removeItem,
      clear: store.clear,
      openQuote: store.openQuote,
      closeQuote: store.closeQuote,
    }
  }, [state])
}
