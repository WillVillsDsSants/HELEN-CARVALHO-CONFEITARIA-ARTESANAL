'use client'

import * as React from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { Photo } from '@/components/common/photo'
import { SectionHeading } from '@/components/common/section-heading'
import { AddToQuote } from '@/components/quote/add-to-quote'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import type { CategorySlug, Product } from '@/lib/types'
import { cn, formatPrice } from '@/lib/utils'

type Filter = CategorySlug | 'todos'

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
    <section id="catalogo" className="section-y scroll-mt-24 bg-white paper">
      <div className="container">
        <SectionHeading
          eyebrow="Catálogo"
          title="Monte seu orçamento"
          lead="Escolha os itens e ajuste as quantidades. Ao final, sua lista vira uma mensagem pronta no WhatsApp."
        />

        {/* Filtros */}
        <div className="mt-12 border-b border-champagne/30 lg:mt-14">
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
                    'relative whitespace-nowrap border-b py-4 text-[0.8125rem] transition-colors duration-300',
                    active
                      ? 'border-olive text-cocoa'
                      : 'border-transparent text-cocoa/45 hover:text-cocoa/80',
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Grade */}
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

        <p className="mt-16 max-w-measure text-xs leading-relaxed text-cocoa/45">
          Os valores são referência inicial e podem variar conforme sabor, embalagem e quantidade. O
          orçamento final é confirmado pela Helen.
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
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      <div className="mt-6 flex flex-1 flex-col">
        <h3 className="font-serif text-xl font-light leading-tight text-cocoa">{product.name}</h3>

        <p className="mt-2.5 max-w-[34ch] flex-1 text-sm leading-relaxed text-cocoa/55 pretty">
          {product.description}
        </p>

        <div className="mt-5 flex items-end justify-between gap-4 border-t border-champagne/30 pt-4">
          <div>
            {product.price ? (
              <>
                <span className="block text-[0.625rem] uppercase tracking-wider text-cocoa/40">
                  A partir de
                </span>
                <span className="mt-1 block text-sm tabular-nums text-cocoa">
                  {formatPrice(product.price)}
                  <span className="text-cocoa/45"> / {product.unit}</span>
                </span>
              </>
            ) : (
              <>
                <span className="block text-[0.625rem] uppercase tracking-wider text-cocoa/40">
                  Valor
                </span>
                <span className="mt-1 block text-sm text-cocoa">Sob projeto</span>
              </>
            )}
            {product.minQuantity > 1 && (
              <span className="mt-1.5 block text-[0.6875rem] text-cocoa/40">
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
