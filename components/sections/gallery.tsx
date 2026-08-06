import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'
import { SectionHeading } from '@/components/common/section-heading'

/** Mosaico editorial. Alturas alternadas evitam a grade rígida. */
const shots = [
  { name: 'galeria-01', alt: 'Mesa de doces montada para casamento', span: 'lg:col-span-5', ratio: 'landscape' as const },
  { name: 'galeria-02', alt: 'Bem casados embalados em papel seda', span: 'lg:col-span-3', ratio: 'portrait' as const },
  { name: 'galeria-03', alt: 'Bolo com acabamento liso e flores frescas', span: 'lg:col-span-4', ratio: 'portrait' as const },
  { name: 'galeria-04', alt: 'Brigadeiros de pistache em bandeja de pedra', span: 'lg:col-span-4', ratio: 'square' as const },
  { name: 'galeria-05', alt: 'Caixa assinatura fechada com lacre em cera', span: 'lg:col-span-4', ratio: 'square' as const },
  { name: 'galeria-06', alt: 'Detalhe de camafeu de nozes sobre louça branca', span: 'lg:col-span-4', ratio: 'square' as const },
]

export function Gallery() {
  return (
    <section id="galeria" className="section-y scroll-mt-24 bg-cream-deep/45">
      <div className="container">
        <SectionHeading
          eyebrow="Galeria"
          title="Trabalhos recentes"
          lead="Uma seleção de encomendas entregues nos últimos meses."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-8">
          {shots.map((shot, index) => (
            <Reveal key={shot.name} delay={(index % 3) * 0.08} className={`group ${shot.span}`}>
              <Photo
                name={shot.name}
                alt={shot.alt}
                ratio={shot.ratio}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
