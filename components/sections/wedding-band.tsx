import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'
import { Button } from '@/components/ui/button'
import { whatsappLink } from '@/lib/whatsapp'

const message =
  'Olá Helen!\n\nGostaria de conversar sobre a mesa de doces do meu casamento.'

/** Faixa dedicada a casamentos. Dá respiro entre o catálogo e a galeria. */
export function WeddingBand() {
  return (
    <section className="relative bg-olive-dark text-cream">
      <div className="grid lg:grid-cols-2">
        <Reveal className="group relative min-h-[22rem] lg:min-h-[34rem]">
          <Photo
            name="categoria-casamentos"
            alt="Mesa de doces montada para casamento"
            ratio="landscape"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="absolute inset-0 h-full w-full"
          />
        </Reveal>

        <div className="flex items-center px-6 py-20 sm:px-10 md:py-24 lg:px-16 xl:px-24">
          <Reveal className="max-w-lg">
            <span className="text-eyebrow font-medium uppercase tracking-widest text-champagne">
              Casamentos
            </span>
            <span aria-hidden="true" className="mt-5 block h-px w-10 bg-champagne/60" />

            <h2 className="mt-6 text-display-sm text-cream balance md:text-[3rem] md:leading-[1.06]">
              A mesa desenhada com os noivos
            </h2>

            <p className="mt-7 text-[0.9375rem] leading-relaxed text-cream/70 pretty md:text-base">
              Degustação com hora marcada, curadoria de sabores e montagem no local do evento.
              Trabalhamos com uma agenda limitada por mês.
            </p>

            <ul className="mt-9 space-y-3 border-t border-cream/15 pt-8">
              {[
                'Degustação no ateliê',
                'Quantidades calculadas por convidado',
                'Louça e suportes inclusos',
                'Montagem no dia do evento',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-cream/70">
                  <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-champagne" />
                  {item}
                </li>
              ))}
            </ul>

            <Button asChild variant="light" size="lg" className="mt-10">
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                Consultar agenda
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
