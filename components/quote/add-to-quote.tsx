'use client'

import { Check, Plus } from 'lucide-react'

import { useQuote } from '@/components/quote/use-quote'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

/**
 * Botão de adicionar do cartão de produto.
 * Confirma o estado sem alertas nem sobreposições.
 */
export function AddToQuote({ product, className }: { product: Product; className?: string }) {
  const { addItem, isInQuote } = useQuote()
  const added = isInQuote(product.id)

  return (
    <button
      type="button"
      onClick={() => addItem(product)}
      aria-label={`Adicionar ${product.name} ao orçamento`}
      className={cn(
        'inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-wider transition-colors duration-300',
        added ? 'text-olive' : 'text-cocoa/60 hover:text-olive',
        className,
      )}
    >
      {added ? (
        <Check className="size-3.5" strokeWidth={1.75} />
      ) : (
        <Plus className="size-3.5" strokeWidth={1.75} />
      )}
      {added ? 'Na lista' : 'Adicionar'}
    </button>
  )
}
