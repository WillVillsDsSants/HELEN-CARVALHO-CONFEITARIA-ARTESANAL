import Image from 'next/image'

import { getPhoto } from '@/lib/images'
import { cn } from '@/lib/utils'

type Ratio = 'portrait' | 'tall' | 'square' | 'landscape' | 'wide' | 'classic' | 'panorama'

const ratioClass: Record<Ratio, string> = {
  tall: 'aspect-[3/4]',
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  classic: 'aspect-[5/4]',
  landscape: 'aspect-[3/2]',
  wide: 'aspect-[16/9]',
  panorama: 'aspect-[21/9]',
}

interface PhotoProps {
  /** Nome do arquivo em /public/fotos, sem extensão. */
  name: string
  alt: string
  ratio?: Ratio
  sizes?: string
  priority?: boolean
  className?: string
  /** Aproximação leve quando o elemento pai tiver a classe `group`. */
  zoom?: boolean
}

export function Photo({
  name,
  alt,
  ratio = 'portrait',
  sizes = '(max-width: 768px) 100vw, 33vw',
  priority = false,
  className,
  zoom = true,
}: PhotoProps) {
  const src = getPhoto(name)

  return (
    <div
      data-photo-slot={name}
      className={cn('relative overflow-hidden bg-olive-mist', ratioClass[ratio], className)}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(
            'object-cover transition-transform duration-[1400ms] ease-editorial',
            zoom && 'group-hover:scale-[1.04]',
          )}
        />
      ) : (
        <PhotoPlate
          name={name}
          className={cn(
            'transition-transform duration-[1400ms] ease-editorial',
            zoom && 'group-hover:scale-[1.04]',
          )}
        />
      )}
    </div>
  )
}

/**
 * Placa tonal para o slot ainda sem fotografia.
 * Fica na família do verde para não abrir uma ilha bege no layout.
 */
function PhotoPlate({ name, className }: { name: string; className?: string }) {
  const plate = PLATES[hash(name) % PLATES.length]
  const uid = `p${hash(name).toString(36)}`

  return (
    <svg
      aria-hidden="true"
      className={cn('absolute inset-0 h-full w-full', className)}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`${uid}a`} cx="34%" cy="24%" r="82%">
          <stop offset="0%" stopColor={plate.light} />
          <stop offset="100%" stopColor={plate.base} />
        </radialGradient>
        <radialGradient id={`${uid}b`} cx="78%" cy="84%" r="58%">
          <stop offset="0%" stopColor={plate.accent} stopOpacity="0.42" />
          <stop offset="100%" stopColor={plate.accent} stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}g`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="400" height="500" fill={`url(#${uid}a)`} />
      <rect width="400" height="500" fill={`url(#${uid}b)`} />
      <rect width="400" height="500" filter={`url(#${uid}g)`} opacity="0.045" />

      <g fill="none" stroke={plate.mark} strokeOpacity="0.4" strokeWidth="0.9" transform="translate(200 250)">
        <circle r="46" />
        <circle r="60" strokeOpacity="0.15" />
      </g>
      <text
        x="200"
        y="250"
        textAnchor="middle"
        dominantBaseline="central"
        fill={plate.mark}
        fillOpacity="0.5"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="30"
        letterSpacing="3"
      >
        HC
      </text>
    </svg>
  )
}

const PLATES = [
  { base: '#E4E8D8', light: '#F2F4EA', accent: '#7E8F55', mark: '#59663E' },
  { base: '#DFE4D2', light: '#EFF2E6', accent: '#59663E', mark: '#59663E' },
  { base: '#E9EADD', light: '#F5F6EE', accent: '#C5A46A', mark: '#59663E' },
  { base: '#DDE3D3', light: '#EEF1E5', accent: '#7E8F55', mark: '#39422A' },
]

/** Hash estável para escolher a variação da placa. */
function hash(value: string) {
  let h = 0
  for (let i = 0; i < value.length; i += 1) {
    h = (h << 5) - h + value.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}
