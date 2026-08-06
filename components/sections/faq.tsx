import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Reveal } from '@/components/common/reveal'
import { faq } from '@/data/content'

export function Faq() {
  return (
    <section className="section-y bg-cream-deep/45">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-4">
            <span className="eyebrow">Dúvidas</span>
            <span aria-hidden="true" className="mt-5 block h-px w-10 bg-champagne" />
            <h2 className="mt-6 text-display-sm balance md:text-[3rem] md:leading-[1.06]">
              Perguntas frequentes
            </h2>
            <p className="mt-6 max-w-prose text-sm leading-relaxed text-cocoa/60 pretty">
              Se a sua dúvida não estiver aqui, chame no WhatsApp. A Helen responde pessoalmente.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <Accordion type="single" collapsible className="border-t border-champagne/30">
              {faq.map((item, index) => (
                <AccordionItem key={item.question} value={`item-${index}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
