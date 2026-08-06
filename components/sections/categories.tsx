import Link from 'next/link'

import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'
import { SectionHeading } from '@/components/common/section-heading'
import { categories } from '@/data/categories'

export function Categories() {
  return (
    <section id="categorias" className="section-y scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="Especialidades"
          title="O que sai do ateliê"
          lead="Seis linhas de produção, cada uma com seu próprio ritmo e prazo."
        />

        <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal as="li" key={category.slug} delay={(index % 3) * 0.08}>
              <Link
                href={`#catalogo`}
                className="group block"
                aria-label={`Ver produtos de ${category.name}`}
              >
                <Photo
                  name={category.image}
                  alt={category.name}
                  ratio="portrait"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-light text-cocoa transition-colors duration-500 group-hover:text-olive md:text-2xl">
                      {category.name}
                    </h3>
                    <p className="mt-2 max-w-[24ch] text-sm leading-relaxed text-cocoa/55 pretty">
                      {category.blurb}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-2 text-[0.625rem] uppercase tracking-widest text-champagne"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
