import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'
import { Button } from '@/components/ui/button'
import { whatsappLink } from '@/lib/whatsapp'

const message = 'Olá Helen!\n\nGostaria de conversar sobre a mesa de doces do meu casamento.'

/**
 * Split sangrado de ponta a ponta, sem faixa central. A imagem ocupa a
 * metade esquerda inteira e o texto respira na direita.
 */
export function WeddingBand() {
  return (
    <section className="bg-olive-night text-cream">
      <div className="grid lg:grid-cols-2">
        <div className="group relative min-h-[24rem] lg:min-h-[38rem]">
          <Photo
            name="categoria-casamentos"
            alt="Mesa de doces montada para casamento"
            ratio="landscape"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="absolute inset-0 h-full w-full"
          />
        </div>

        <div className="flex items-center px-6 py-20 sm:px-12 md:py-28 lg:px-16 xl:px-24">
          <Reveal className="max-w-lg">
            <span className="text-eyebrow font-medium uppercase tracking-widest text-champagne">
              Casamentos
            </span>
            <span aria-hidden="true" className="mt-5 block h-px w-10 bg-champagne/70" />

            <h2 className="mt-7 text-display-sm text-cream balance md:text-[3rem] md:leading-[1.06]">
              A mesa desenhada com os noivos
            </h2>

            <p className="mt-7 text-[0.9375rem] leading-relaxed text-cream/70 pretty md:text-base">
              Curadoria de sabores com os noivos, quantidades calculadas por
              convidado e montagem no local do evento. Trabalhamos com uma
              agenda limitada por mês.
            </p>

            <ul className="mt-10 divide-y divide-cream/12 border-y border-cream/12">
              {[
                'Curadoria de sabores com os noivos',
                'Quantidades calculadas por convidado',
                'Louça e suportes inclusos',
                'Montagem no dia do evento',
              ].map((item) => (
                <li key={item} className="py-3.5 text-sm text-cream/70">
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
