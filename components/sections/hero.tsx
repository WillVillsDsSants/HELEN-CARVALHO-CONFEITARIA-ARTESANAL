import Link from 'next/link'

import { Photo } from '@/components/common/photo'
import { Button } from '@/components/ui/button'
import { categories } from '@/data/categories'
import { whatsappLink } from '@/lib/whatsapp'

/**
 * Capa de revista, não herói de landing page.
 *
 * A fotografia ocupa o bloco maior e corre para fora da faixa pela direita.
 * O título vive numa placa de creme que invade a imagem: a sobreposição é o
 * gesto editorial que tira a página do padrão de duas colunas lado a lado.
 * Abaixo, um índice numerado das especialidades no lugar da fileira de números
 * que toda página de agência repete.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[var(--header-height)]">
      <div className="container">
        <div className="relative pt-8 lg:pt-16">
          {/* Marcação vertical na margem, como folio de revista. */}
          <span
            aria-hidden="true"
            className="absolute -left-4 top-24 hidden origin-top-left rotate-90 text-[0.625rem] uppercase tracking-widest text-olive/60 xl:block"
          >
            Bauru · São Paulo · Ateliê desde 2013
          </span>

          {/* Bloco tipográfico. No desktop flutua sobre a fotografia. */}
          <div className="relative z-20 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[54%] lg:items-center xl:w-[52%]">
            <div className="animate-fade-up bg-cream lg:py-16 lg:pr-16">
              <p className="eyebrow">Confeitaria artesanal</p>

              <h1 className="mt-7 text-[2.75rem] leading-[1.04] balance sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.75rem] xl:leading-[1.01]">
                Doces finos
                <span className="mt-1 block italic text-olive">feitos peça a peça</span>
              </h1>

              <p className="mt-8 max-w-prose text-[0.9375rem] leading-relaxed text-cocoa/75 pretty lg:text-base">
                Casamentos, celebrações e presentes. Produção em pequenas
                quantidades, sempre sob encomenda.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button asChild size="lg">
                  <Link href="#catalogo">Montar orçamento</Link>
                </Button>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[0.8125rem] text-olive-deep/80 transition-colors duration-300 hover:text-olive-deep"
                >
                  ou fale com a Helen
                </a>
              </div>
            </div>
          </div>

          {/* Fotografia. Sangra para fora da faixa central pela direita. */}
          <div className="group relative mt-10 lg:ml-[42%] lg:mt-0 lg:-mr-10 xl:-mr-24">
            <Photo
              name="hero-principal"
              alt="Doces finos sobre louça de cerâmica e linho, em luz natural"
              ratio="classic"
              priority
              sizes="(max-width: 1024px) 100vw, 62vw"
              className="lg:aspect-[4/5] xl:aspect-[9/10]"
            />
          </div>
        </div>
      </div>

      {/* Índice das especialidades. Serve de sumário e de atalho. */}
      <div className="container">
        <nav aria-label="Especialidades" className="mt-14 border-t border-olive/20 lg:mt-20">
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((category, index) => (
              <li key={category.slug} className="border-b border-olive/10 lg:border-b-0">
                <Link
                  href="#catalogo"
                  className="group flex items-baseline gap-3 py-5 pr-4 transition-colors duration-300 lg:border-r lg:border-olive/10 lg:last:border-r-0"
                >
                  <span className="font-serif text-[0.6875rem] text-champagne">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[0.8125rem] text-olive-deep/80 transition-colors duration-300 group-hover:text-olive">
                    {category.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
