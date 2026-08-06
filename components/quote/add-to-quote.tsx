'use client'

import { Check, Plus } from 'lucide-react'

import { useQuote } from '@/components/quote/use-quote'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

/**
 * Adicionar do cartão de produto. Confirma o estado no próprio botão,
 * sem alerta nem sobreposição.
 */
export function AddToQuote({
  product,
  className,
  tone = 'dark',
}: {
  product: Product
  className?: string
  /** `light` para uso sobre os campos verdes escuros. */
  tone?: 'dark' | 'light'
}) {
  const { addItem, isInQuote } = useQuote()
  const added = isInQuote(product.id)
  const light = tone === 'light'

  return (
    <button
      type="button"
      onClick={() => addItem(product)}
      aria-label={`Adicionar ${product.name} ao orçamento`}
      className={cn(
        'inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300',
        light
          ? added
            ? 'text-champagne'
            : 'text-cream/70 hover:text-champagne'
          : added
            ? 'text-olive'
            : 'text-cocoa/60 hover:text-olive',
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
