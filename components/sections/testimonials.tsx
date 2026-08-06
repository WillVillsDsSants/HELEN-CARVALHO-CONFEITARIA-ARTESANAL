import { Reveal } from '@/components/common/reveal'
import { SectionHeading } from '@/components/common/section-heading'
import { testimonials } from '@/data/content'

export function Testimonials() {
  return (
    <section className="section-y bg-white paper">
      <div className="container">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Quem já recebeu"
          align="center"
        />

        <ul className="mt-16 grid gap-x-10 gap-y-14 lg:mt-20 lg:grid-cols-2">
          {testimonials.map((item, index) => (
            <Reveal as="li" key={item.author} delay={(index % 2) * 0.08}>
              <figure className="flex h-full flex-col">
                <span aria-hidden="true" className="font-serif text-4xl leading-none text-champagne">
                  &ldquo;
                </span>
                <blockquote className="mt-4 flex-1 font-serif text-xl font-light leading-relaxed text-cocoa pretty md:text-[1.375rem]">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-6 bg-champagne" />
                  <span className="text-sm text-cocoa">{item.author}</span>
                  <span className="text-[0.6875rem] uppercase tracking-wider text-cocoa/40">
                    {item.context}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
