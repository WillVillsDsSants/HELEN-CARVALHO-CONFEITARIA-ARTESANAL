import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'

export function About() {
  return (
    <section id="sobre" className="section-y scroll-mt-24 bg-white paper">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
          <Reveal className="group lg:col-span-5">
            <Photo
              name="sobre-atelie"
              alt="Helen Carvalho finalizando um doce no ateliê"
              ratio="tall"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <span className="eyebrow">A Casa</span>
              <span aria-hidden="true" className="mt-5 block h-px w-10 bg-champagne" />
              <h2 className="mt-6 text-display-sm balance md:text-[3.25rem] md:leading-[1.05]">
                O tempo certo de cada doce
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="mt-8 space-y-5 text-[0.9375rem] leading-relaxed text-cocoa/70 pretty md:text-base">
              <p>
                Helen começou na cozinha de casa, atendendo encomendas de amigas. A regra era simples
                e continua a mesma: nada sai antes da hora.
              </p>
              <p>
                Hoje o ateliê atende casamentos e celebrações em Bauru e região. As quantidades
                seguem pequenas de propósito, porque é assim que o acabamento se mantém.
              </p>
              <p>
                Chocolate belga, frutas da estação, doce de leite cozido no tacho. Cada peça é
                moldada, finalizada e embalada à mão.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <figure className="mt-12 border-l border-champagne pl-7">
                <blockquote className="font-serif text-xl font-light italic leading-snug text-cocoa md:text-2xl">
                  Prefiro entregar menos e entregar impecável.
                </blockquote>
                <figcaption className="mt-4 text-[0.6875rem] uppercase tracking-wider text-cocoa/45">
                  Helen Carvalho
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
