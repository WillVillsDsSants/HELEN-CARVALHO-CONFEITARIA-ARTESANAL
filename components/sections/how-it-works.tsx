import { Reveal } from '@/components/common/reveal'
import { steps } from '@/data/content'

/**
 * Sequência horizontal atravessada por um único filete contínuo.
 * Não são cartões: são marcos sobre uma linha.
 */
export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-28 py-20 md:py-24">
      <div className="container">
        <Reveal className="max-w-xl">
          <span className="eyebrow">Como Funciona</span>
          <h2 className="mt-6 text-display-sm balance md:text-[3rem] md:leading-[1.06]">
            Do catálogo à entrega
          </h2>
        </Reveal>

        <div className="relative mt-16">
          {/* A linha que costura as quatro etapas. */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[0.6875rem] hidden h-px bg-olive/25 lg:block"
          />

          <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal as="li" key={step.number} delay={index * 0.08} className="relative">
                <span
                  aria-hidden="true"
                  className="mb-7 block size-[1.375rem] rounded-full border border-olive bg-cream"
                />
                <span className="font-serif text-sm text-champagne">{step.number}</span>
                <h3 className="mt-3 font-serif text-xl font-light text-olive-deep">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-cocoa/70 pretty">
                  {step.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
