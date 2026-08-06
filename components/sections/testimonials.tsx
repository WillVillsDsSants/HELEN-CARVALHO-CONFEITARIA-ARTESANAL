import { Reveal } from '@/components/common/reveal'
import { testimonials } from '@/data/content'

/**
 * Um depoimento em corpo grande à esquerda e os demais reduzidos em coluna
 * estreita à direita. Nada de quatro cartões iguais.
 */
export function Testimonials() {
  const [lead, ...rest] = testimonials

  return (
    <section className="bg-white py-28 paper md:py-40">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Depoimentos</span>

            <figure className="mt-10">
              <blockquote className="font-serif text-[1.75rem] font-light leading-[1.35] text-olive-deep balance md:text-[2.25rem]">
                <span aria-hidden="true" className="text-champagne">
                  &ldquo;
                </span>
                {lead.quote}
                <span aria-hidden="true" className="text-champagne">
                  &rdquo;
                </span>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-8 bg-olive" />
                <span className="text-sm text-olive-deep">{lead.author}</span>
                <span className="text-[0.6875rem] uppercase tracking-wider text-cocoa/45">
                  {lead.context}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-24">
            <ul className="divide-y divide-olive/15 border-y border-olive/15">
              {rest.map((item, index) => (
                <Reveal as="li" key={item.author} delay={index * 0.08} className="py-7">
                  <figure>
                    <blockquote className="text-sm leading-relaxed text-cocoa/75 pretty">
                      {item.quote}
                    </blockquote>
                    <figcaption className="mt-4 flex items-baseline gap-3">
                      <span className="text-[0.8125rem] text-olive-deep">{item.author}</span>
                      <span className="text-[0.625rem] uppercase tracking-wider text-cocoa/40">
                        {item.context}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
