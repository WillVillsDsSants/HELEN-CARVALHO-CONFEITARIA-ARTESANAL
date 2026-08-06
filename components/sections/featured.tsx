import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'
import { AddToQuote } from '@/components/quote/add-to-quote'
import { products } from '@/data/products'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/lib/types'

/**
 * Campo verde escuro logo depois das categorias. É o bloco que fixa a
 * identidade cromática antes do catálogo. Uma peça grande à esquerda e
 * duas menores empilhadas à direita, sem simetria.
 */
const selection = ['brigadeiro-de-pistache', 'bem-casado-tradicional', 'caixa-assinatura']

export function Featured() {
  const [lead, ...rest] = selection
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product))

  if (!lead) return null

  return (
    <section className="bg-olive-deep py-24 text-cream md:py-32">
      <div className="container">
        <Reveal className="flex flex-col gap-6 pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-eyebrow font-medium uppercase tracking-widest text-champagne">
              Seleção da Casa
            </span>
            <h2 className="mt-6 text-display-sm text-cream balance md:text-[3rem] md:leading-[1.06]">
              Os mais pedidos
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-cream/60 pretty md:text-right">
            Três peças que saem do ateliê toda semana.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Peça principal */}
          <Reveal className="group lg:col-span-7">
            <Photo
              name={lead.image}
              alt={lead.name}
              ratio="classic"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            <div className="mt-7 flex items-end justify-between gap-6 border-t border-cream/15 pt-6">
              <div>
                <h3 className="font-serif text-2xl font-light text-cream md:text-3xl">
                  {lead.name}
                </h3>
                <p className="mt-3 max-w-measure text-sm leading-relaxed text-cream/60 pretty">
                  {lead.description}
                </p>
              </div>
              <div className="shrink-0 text-right">
                {lead.price && (
                  <span className="block text-sm tabular-nums text-cream/80">
                    {formatPrice(lead.price)}
                    <span className="text-cream/45"> / {lead.unit}</span>
                  </span>
                )}
                <AddToQuote product={lead} tone="light" className="mt-3" />
              </div>
            </div>
          </Reveal>

          {/* Duas peças menores, empilhadas */}
          <div className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9 lg:gap-12">
            {rest.map((product, index) => (
              <Reveal key={product.id} delay={0.1 + index * 0.1} className="group flex gap-6">
                <Photo
                  name={product.image}
                  alt={product.name}
                  ratio="square"
                  sizes="9rem"
                  className="w-28 shrink-0 sm:w-36"
                />
                <div className="flex flex-col">
                  <h3 className="font-serif text-lg font-light leading-tight text-cream">
                    {product.name}
                  </h3>
                  <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-cream/55 pretty">
                    {product.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    {product.price && (
                      <span className="text-[0.8125rem] tabular-nums text-cream/75">
                        {formatPrice(product.price)}
                      </span>
                    )}
                    <AddToQuote product={product} tone="light" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
