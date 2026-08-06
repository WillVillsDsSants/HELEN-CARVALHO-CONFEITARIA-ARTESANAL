import { Reveal } from '@/components/common/reveal'
import { SectionHeading } from '@/components/common/section-heading'
import { steps } from '@/data/content'

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section-y scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="Como Funciona"
          title="Do catálogo à entrega"
          lead="Quatro etapas, sem cadastro e sem pagamento pelo site."
        />

        <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.number} delay={index * 0.08}>
              <div className="flex items-center gap-4">
                <span className="font-serif text-3xl font-light text-champagne">{step.number}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-champagne/35" />
              </div>
              <h3 className="mt-6 font-serif text-xl font-light text-cocoa">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cocoa/60 pretty">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
