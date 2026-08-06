import Link from 'next/link'

import { Photo } from '@/components/common/photo'
import { Button } from '@/components/ui/button'
import { whatsappLink } from '@/lib/whatsapp'
import { site } from '@/lib/site'

/**
 * Composição assimétrica: texto em cinco colunas à esquerda, fotografia
 * em sete colunas sangrando para fora da faixa à direita. Nada centralizado.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[var(--header-height)]">
      <div className="container">
        <div className="grid items-end gap-12 pb-16 pt-10 md:pb-20 md:pt-16 lg:grid-cols-12 lg:gap-14 lg:pb-28">
          <div className="lg:col-span-5 lg:pb-6">
            <p className="eyebrow animate-fade-up">
              {site.city} · {site.state}
            </p>

            <h1
              className="mt-8 animate-fade-up text-display-sm balance md:text-display-md lg:text-[4.5rem] lg:leading-[1.02]"
              style={{ animationDelay: '90ms' }}
            >
              Doces finos
              <span className="mt-1 block italic text-olive">feitos peça a peça</span>
            </h1>

            <p
              className="mt-9 max-w-prose animate-fade-up text-[0.9375rem] leading-relaxed text-cocoa/75 pretty md:text-base"
              style={{ animationDelay: '180ms' }}
            >
              Confeitaria artesanal para casamentos, celebrações e presentes.
              Produção em pequenas quantidades, sempre sob encomenda.
            </p>

            <div
              className="mt-11 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: '270ms' }}
            >
              <Button asChild size="lg">
                <Link href="#catalogo">Montar orçamento</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Falar com a Helen
                </a>
              </Button>
            </div>
          </div>

          {/* A imagem ultrapassa a faixa central pela direita. */}
          <div className="group relative lg:col-span-7 lg:-mr-10 xl:-mr-20">
            <Photo
              name="hero-principal"
              alt="Bandeja de doces finos sobre linho, iluminada por luz natural"
              ratio="classic"
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
            />

            {/* Legenda vertical, como em revista impressa. */}
            <span
              aria-hidden="true"
              className="absolute -left-14 bottom-0 hidden origin-bottom-left -rotate-90 text-[0.625rem] uppercase tracking-widest text-olive/70 xl:block"
            >
              Ateliê Helen Carvalho
            </span>
          </div>
        </div>
      </div>

      {/* Régua de números, encostada na base da seção. */}
      <div className="container">
        <dl className="grid grid-cols-3 border-t border-olive/20 pb-2">
          <Stat value="12" unit="anos" label="de ateliê" />
          <Stat value="+400" unit="" label="casamentos atendidos" />
          <Stat value="100%" unit="" label="sob encomenda" />
        </dl>
      </div>
    </section>
  )
}

function Stat({ value, unit, label }: { value: string; unit: string; label: string }) {
  return (
    <div className="border-r border-olive/12 py-7 pr-6 last:border-r-0">
      <dt className="sr-only">{label}</dt>
      <dd>
        <span className="font-serif text-3xl font-light text-olive-deep md:text-4xl">
          {value}
          {unit && <span className="ml-1.5 text-lg text-olive">{unit}</span>}
        </span>
        <span className="mt-2 block text-[0.6875rem] uppercase tracking-wider text-cocoa/50">
          {label}
        </span>
      </dd>
    </div>
  )
}
