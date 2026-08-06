import Link from 'next/link'

import { Photo } from '@/components/common/photo'
import { Button } from '@/components/ui/button'
import { categories } from '@/data/categories'
import { whatsappLink } from '@/lib/whatsapp'

/**
 * A fotografia sobe até o topo da tela e corre por trás do cabeçalho.
 * Um véu lateral na cor do fundo dissolve a borda esquerda da imagem, para
 * que ela se funda ao creme em vez de terminar num corte reto. Um segundo
 * véu, no topo, mantém o menu legível sobre a foto.
 */
export function Hero() {
  return (
    <section className="relative min-h-[38rem] overflow-hidden lg:min-h-[100svh]">
      {/* Fotografia. Mobile: tela inteira. Desktop: dois terços da direita. */}
      <div className="absolute inset-0 lg:left-auto lg:w-[68%]">
        <Photo
          name="hero-principal"
          alt="Bolo artesanal finalizado com figos e ramos de oliveira"
          ratio="classic"
          priority
          zoom={false}
          sizes="100vw"
          className="h-full w-full"
        />

        {/* Véu lateral, só no desktop: creme sólido à esquerda, some à direita. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{
            backgroundImage:
              'linear-gradient(to right, #F6F2EA 0%, rgba(246,242,234,0.97) 16%, rgba(246,242,234,0.72) 34%, rgba(246,242,234,0.22) 56%, rgba(246,242,234,0) 74%)',
          }}
        />

        {/* Véu vertical no mobile, onde o texto fica sobre a imagem. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 lg:hidden"
          style={{
            backgroundImage:
              'linear-gradient(to top, #F6F2EA 26%, rgba(246,242,234,0.92) 46%, rgba(246,242,234,0.45) 68%, rgba(246,242,234,0.15) 100%)',
          }}
        />
      </div>

      {/* Véu do cabeçalho. Sustenta a leitura do menu sobre a foto. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-44 lg:h-52"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, rgba(246,242,234,0.92) 0%, rgba(246,242,234,0.6) 45%, rgba(246,242,234,0) 100%)',
        }}
      />

      {/* Conteúdo */}
      <div className="container relative flex min-h-[38rem] flex-col justify-end pb-10 pt-[var(--header-height)] lg:min-h-[100svh] lg:justify-center lg:pb-0">
        {/* Folio vertical na margem, como em revista impressa. */}
        <span
          aria-hidden="true"
          className="absolute left-0 top-1/2 hidden origin-left -translate-y-1/2 -rotate-90 text-[0.625rem] uppercase tracking-widest text-olive/60 xl:block"
        >
          Bauru · São Paulo · Ateliê desde 2013
        </span>

        <div className="max-w-xl animate-fade-up lg:max-w-[34rem] xl:pl-10">
          <p className="eyebrow">Confeitaria artesanal</p>

          <h1 className="mt-7 text-[2.75rem] leading-[1.04] balance sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem] xl:leading-[1.02]">
            Doces finos
            <span className="mt-1 block italic text-olive">feitos peça a peça</span>
          </h1>

          <p className="mt-7 max-w-prose text-[0.9375rem] leading-relaxed text-cocoa/80 pretty lg:text-base">
            Casamentos, celebrações e presentes. Produção em pequenas
            quantidades, sempre sob encomenda.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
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

      {/* Índice das especialidades, encostado na base da tela. */}
      <nav
        aria-label="Especialidades"
        className="relative border-t border-olive/20 bg-cream/80 backdrop-blur-[2px] lg:absolute lg:inset-x-0 lg:bottom-0 lg:border-olive/15"
      >
        <div className="container">
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((category, index) => (
              <li key={category.slug} className="border-b border-olive/10 lg:border-b-0">
                <Link
                  href="#catalogo"
                  className="group flex items-baseline gap-3 py-5 pr-4 lg:border-r lg:border-olive/10 lg:last:border-r-0"
                >
                  <span className="font-serif text-[0.6875rem] text-champagne">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[0.8125rem] text-olive-deep/85 transition-colors duration-300 group-hover:text-olive">
                    {category.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  )
}
