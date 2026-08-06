'use client'

import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { useQuote } from '@/components/quote/use-quote'
import { formatPrice } from '@/lib/utils'

/**
 * Faixa viva do orçamento, logo abaixo do catálogo.
 * Mostra o que já foi escolhido e abre o drawer. Quando a lista está vazia,
 * explica o que acontece ao adicionar o primeiro item.
 */
export function QuoteBand() {
  const { items, count, estimate, hasProjectItem, openQuote } = useQuote()

  return (
    <section id="orcamento" className="scroll-mt-28 bg-olive py-16 text-cream md:py-20">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <span className="text-eyebrow font-medium uppercase tracking-widest text-cream/60">
              Seu orçamento
            </span>
            <h2 className="mt-5 text-[2rem] leading-[1.1] text-cream balance md:text-[2.5rem]">
              {count === 0 ? 'Nenhum item escolhido ainda' : `${count} ${count === 1 ? 'item na lista' : 'itens na lista'}`}
            </h2>
          </div>

          <div className="lg:col-span-4">
            {count === 0 ? (
              <p className="max-w-measure text-sm leading-relaxed text-cream/70 pretty">
                Adicione doces pelo catálogo. Nada é cobrado aqui: a lista vira
                uma mensagem que você envia para a Helen quando quiser.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {items.slice(0, 4).map((item) => (
                  <li
                    key={item.id}
                    className="flex items-baseline justify-between gap-4 border-b border-cream/15 pb-2.5 text-sm"
                  >
                    <span className="text-cream/85">{item.name}</span>
                    <span className="shrink-0 tabular-nums text-cream/55">{item.quantity}</span>
                  </li>
                ))}
                {items.length > 4 && (
                  <li className="text-xs text-cream/50">
                    e mais {items.length - 4} {items.length - 4 === 1 ? 'item' : 'itens'}
                  </li>
                )}
              </ul>
            )}
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-3 lg:items-end">
            {count > 0 && (
              <div className="lg:text-right">
                <span className="block text-[0.625rem] uppercase tracking-wider text-cream/50">
                  {hasProjectItem ? 'Parcial, há itens sob projeto' : 'Estimativa'}
                </span>
                <span className="mt-1 block font-serif text-3xl font-light text-cream">
                  {estimate > 0 ? formatPrice(estimate) : 'Sob projeto'}
                </span>
              </div>
            )}

            {count === 0 ? (
              <Button asChild variant="light" size="lg">
                <Link href="#catalogo">Ver o catálogo</Link>
              </Button>
            ) : (
              <Button variant="light" size="lg" onClick={openQuote}>
                Abrir meu orçamento
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
