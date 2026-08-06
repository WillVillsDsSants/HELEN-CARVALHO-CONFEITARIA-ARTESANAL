import Link from 'next/link'

import { Photo } from '@/components/common/photo'
import { Button } from '@/components/ui/button'
import { whatsappLink } from '@/lib/whatsapp'
import { site } from '@/lib/site'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[var(--header-height)]">
      <div className="container">
        <div className="grid items-center gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          {/* Coluna editorial */}
          <div className="lg:col-span-5 lg:pr-4">
            <p className="eyebrow animate-fade-up">
              {site.city}, {site.state}
            </p>

            <h1
              className="mt-7 text-display-sm animate-fade-up balance md:text-display-md lg:text-[4.25rem] lg:leading-[1.03]"
              style={{ animationDelay: '80ms' }}
            >
              Doces finos feitos
              <span className="block italic text-olive">peça a peça</span>
            </h1>

            <p
              className="mt-8 max-w-prose animate-fade-up text-[0.9375rem] leading-relaxed text-cocoa/70 pretty md:text-base"
              style={{ animationDelay: '160ms' }}
            >
              Confeitaria artesanal para casamentos, celebrações e presentes. Produção em pequenas
              quantidades, sempre sob encomenda.
            </p>

            <div
              className="mt-10 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: '240ms' }}
            >
              <Button asChild size="lg">
                <Link href="#catalogo">Ver o catálogo</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Falar com a Helen
                </a>
              </Button>
            </div>

            <dl
              className="mt-14 grid animate-fade-up grid-cols-3 gap-6 border-t border-champagne/30 pt-8"
              style={{ animationDelay: '320ms' }}
            >
              <Stat value="12 anos" label="de ateliê" />
              <Stat value="+400" label="casamentos" />
              <Stat value="100%" label="sob encomenda" />
            </dl>
          </div>

          {/* Composição fotográfica */}
          <div className="relative lg:col-span-7">
            <div className="group relative">
              <Photo
                name="hero-principal"
                alt="Bandeja de doces finos sobre linho, iluminada por luz natural"
                ratio="classic"
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="w-full"
              />
            </div>

            {/* Segunda imagem, deslocada. Quebra a simetria sem desorganizar. */}
            <div className="group absolute -bottom-10 -left-6 hidden w-40 border-8 border-cream lg:block xl:w-48">
              <Photo
                name="sobre-detalhe"
                alt="Detalhe da textura de um brigadeiro finalizado à mão"
                ratio="square"
                sizes="12rem"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd>
        <span className="block font-serif text-2xl font-light text-cocoa md:text-3xl">{value}</span>
        <span className="mt-1.5 block text-[0.6875rem] uppercase tracking-wider text-cocoa/45">
          {label}
        </span>
      </dd>
    </div>
  )
}
