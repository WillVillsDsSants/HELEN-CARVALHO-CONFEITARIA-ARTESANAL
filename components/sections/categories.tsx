import Link from 'next/link'

import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'
import { categories } from '@/data/categories'
import { cn } from '@/lib/utils'

/** Deslocamento vertical por coluna. Cria onda em vez de grade rígida. */
const offset = ['lg:mt-0', 'lg:mt-24', 'lg:mt-12']
/** Alterna o enquadramento para o olho não encontrar repetição. */
const ratios = ['tall', 'portrait', 'tall', 'portrait', 'tall', 'portrait'] as const

export function Categories() {
  return (
    <section id="categorias" className="scroll-mt-28 py-20 md:py-28">
      <div className="container">
        {/* Cabeçalho em duas colunas desiguais. */}
        <Reveal className="grid gap-8 border-b border-olive/15 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="eyebrow">Especialidades</span>
            <h2 className="mt-6 text-display-sm balance md:text-[3.25rem] md:leading-[1.05]">
              O que sai do ateliê
            </h2>
          </div>
          <p className="max-w-measure text-[0.9375rem] leading-relaxed text-cocoa/75 pretty lg:col-span-4 lg:col-start-9 lg:pb-2">
            Seis linhas de produção, cada uma com seu próprio ritmo e prazo de
            encomenda.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal
              as="li"
              key={category.slug}
              delay={(index % 3) * 0.08}
              className={cn(offset[index % 3])}
            >
              <Link
                href="#catalogo"
                className="group block"
                aria-label={`Ver produtos de ${category.name}`}
              >
                <Photo
                  name={category.image}
                  alt={category.name}
                  ratio={ratios[index]}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                />

                <div className="mt-6 flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="font-serif text-sm text-champagne"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-light text-olive-deep transition-colors duration-500 group-hover:text-olive md:text-2xl">
                      {category.name}
                    </h3>
                    <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-cocoa/65 pretty">
                      {category.blurb}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
