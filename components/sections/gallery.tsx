import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'

/**
 * Mosaico de larguras e alturas desiguais. As três faixas têm divisões
 * diferentes (7/5, 4/4/4, 5/7) para o olho nunca encontrar simetria.
 */
const shots = [
  { name: 'galeria-01', alt: 'Mesa de doces montada para casamento', span: 'lg:col-span-7', ratio: 'landscape' as const },
  { name: 'galeria-02', alt: 'Bem casados embalados em papel seda', span: 'lg:col-span-5', ratio: 'portrait' as const },
  { name: 'galeria-03', alt: 'Bolo com acabamento liso e flores frescas', span: 'lg:col-span-4', ratio: 'square' as const },
  { name: 'galeria-04', alt: 'Brigadeiros de pistache em bandeja de pedra', span: 'lg:col-span-4', ratio: 'square' as const },
  { name: 'galeria-05', alt: 'Caixa assinatura fechada com lacre em cera', span: 'lg:col-span-4', ratio: 'square' as const },
  { name: 'galeria-06', alt: 'Detalhe de camafeu de nozes sobre louça branca', span: 'lg:col-span-12', ratio: 'panorama' as const },
]

export function Gallery() {
  return (
    <section id="galeria" className="scroll-mt-28 py-24 md:py-32">
      <div className="container">
        {/* Cabeçalho enxuto, alinhado à direita. Quebra o padrão das outras seções. */}
        <Reveal className="ml-auto max-w-md text-right">
          <span className="eyebrow">Galeria</span>
          <h2 className="mt-6 text-display-sm balance md:text-[3rem] md:leading-[1.06]">
            Trabalhos recentes
          </h2>
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-cocoa/70 pretty">
            Uma seleção de encomendas entregues nos últimos meses.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {shots.map((shot, index) => (
            <Reveal
              key={shot.name}
              delay={(index % 3) * 0.08}
              className={`group ${shot.span}`}
            >
              <Photo
                name={shot.name}
                alt={shot.alt}
                ratio={shot.ratio}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
