'use client'

import * as React from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { Photo } from '@/components/common/photo'
import { AddToQuote } from '@/components/quote/add-to-quote'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import type { CategorySlug, Product } from '@/lib/types'
import { cn, formatPrice } from '@/lib/utils'

type Filter = CategorySlug | 'todos'

/**
 * O catálogo é a parte funcional da página. A grade permanece regular de
 * propósito, porque aqui o visitante compara itens. A variação fica no
 * cabeçalho e no tratamento dos cartões, sem moldura nem sombra.
 */
export function Catalog() {
  const [filter, setFilter] = React.useState<Filter>('todos')
  const reduced = useReducedMotion()

  const visible = React.useMemo(
    () => (filter === 'todos' ? products : products.filter((p) => p.category === filter)),
    [filter],
  )

  const filters: { value: Filter; label: string }[] = [
    { value: 'todos', label: 'Todos' },
    ...categories.map((c) => ({ value: c.slug as Filter, label: c.name })),
  ]

  return (
    <section id="catalogo" className="scroll-mt-28 bg-white py-24 paper md:py-36">
      <div className="container">
        {/* Título largo à esquerda, contagem alinhada à direita. */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Catálogo</span>
            <h2 className="mt-6 text-display-sm balance md:text-[3.5rem] md:leading-[1.02]">
              Monte seu orçamento
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-cocoa/70 pretty md:text-right">
            Escolha os itens e ajuste as quantidades. Sua lista vira uma mensagem
            pronta no WhatsApp.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-b border-olive/15 md:flex-row md:items-end md:justify-between">
          <div className="-mb-px flex gap-7 overflow-x-auto pb-px [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filters.map((item) => {
              const active = filter === item.value
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  aria-pressed={active}
                  className={cn(
                    'whitespace-nowrap border-b-2 py-4 text-[0.8125rem] transition-colors duration-300',
                    active
                      ? 'border-olive text-olive-deep'
                      : 'border-transparent text-cocoa/50 hover:text-olive-deep',
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <span className="pb-4 text-[0.6875rem] uppercase tracking-wider text-cocoa/40">
            {visible.length} {visible.length === 1 ? 'item' : 'itens'}
          </span>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((product) => (
              <motion.li
                key={product.id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={product} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <p className="mt-16 max-w-measure text-xs leading-relaxed text-cocoa/50">
          Os valores são referência inicial e podem variar conforme sabor,
          embalagem e quantidade. O orçamento final é confirmado pela Helen.
        </p>
      </div>
    </section>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col">
      <Photo
        name={product.image}
        alt={product.name}
        ratio="portrait"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
      />

      <div className="mt-6 flex flex-1 flex-col">
        <h3 className="font-serif text-xl font-light leading-tight text-olive-deep">
          {product.name}
        </h3>

        <p className="mt-2.5 max-w-[34ch] flex-1 text-sm leading-relaxed text-cocoa/65 pretty">
          {product.description}
        </p>

        <div className="mt-5 flex items-end justify-between gap-4 border-t border-olive/15 pt-4">
          <div>
            {product.price ? (
              <>
                <span className="block text-[0.625rem] uppercase tracking-wider text-cocoa/45">
                  A partir de
                </span>
                <span className="mt-1 block text-sm tabular-nums text-olive-deep">
                  {formatPrice(product.price)}
                  <span className="text-cocoa/50"> / {product.unit}</span>
                </span>
              </>
            ) : (
              <>
                <span className="block text-[0.625rem] uppercase tracking-wider text-cocoa/45">
                  Valor
                </span>
                <span className="mt-1 block text-sm text-olive-deep">Sob projeto</span>
              </>
            )}
            {product.minQuantity > 1 && (
              <span className="mt-1.5 block text-[0.6875rem] text-cocoa/45">
                Mínimo {product.minQuantity} {product.unit === 'unidade' ? 'un.' : product.unit}
              </span>
            )}
          </div>

          <AddToQuote product={product} className="pb-1" />
        </div>
      </div>
    </article>
  )
}
