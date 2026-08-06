import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'

/**
 * Duas imagens em profundidades diferentes à esquerda, texto à direita
 * começando mais abaixo. O desalinhamento é proposital.
 */
export function About() {
  return (
    <section id="sobre" className="scroll-mt-28 bg-white py-24 paper md:py-36">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-6">
            <Reveal className="group relative z-10 lg:max-w-[26rem]">
              <Photo
                name="sobre-atelie"
                alt="Helen Carvalho finalizando um doce no ateliê"
                ratio="tall"
                sizes="(max-width: 1024px) 100vw, 34vw"
              />
            </Reveal>

            {/* Segunda peça, sobreposta e deslocada. */}
            <Reveal
              delay={0.15}
              className="group absolute -bottom-10 right-0 z-20 hidden w-44 border-[10px] border-white lg:block xl:w-52"
            >
              <Photo
                name="sobre-detalhe"
                alt="Detalhe da textura de um doce finalizado à mão"
                ratio="square"
                sizes="13rem"
              />
            </Reveal>
          </div>

          {/* Coluna de texto rebaixada em relação à imagem. */}
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-20">
            <Reveal>
              <span className="eyebrow">A Casa</span>
              <span aria-hidden="true" className="mt-5 block h-px w-10 bg-champagne" />
              <h2 className="mt-7 text-display-sm balance md:text-[3.25rem] md:leading-[1.05]">
                O tempo certo de cada doce
              </h2>
            </Reveal>

            <Reveal
              delay={0.1}
              className="mt-9 space-y-5 text-[0.9375rem] leading-relaxed text-cocoa/75 pretty md:text-base"
            >
              <p>
                Helen começou na cozinha de casa, atendendo encomendas de amigas.
                A regra era simples e continua a mesma: nada sai antes da hora.
              </p>
              <p>
                Hoje o ateliê atende casamentos e celebrações em Bauru e região.
                As quantidades seguem pequenas de propósito, porque é assim que o
                acabamento se mantém.
              </p>
              <p>
                Chocolate belga, frutas da estação, doce de leite cozido no tacho.
                Cada peça é moldada, finalizada e embalada à mão.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <figure className="mt-12 border-l-2 border-olive pl-7">
                <blockquote className="font-serif text-xl font-light italic leading-snug text-olive-deep md:text-[1.625rem]">
                  Prefiro entregar menos e entregar impecável.
                </blockquote>
                <figcaption className="mt-4 text-[0.6875rem] uppercase tracking-wider text-cocoa/50">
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
