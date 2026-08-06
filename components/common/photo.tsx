import Image from 'next/image'

import { getPhoto } from '@/lib/images'
import { cn } from '@/lib/utils'

type Ratio = 'portrait' | 'tall' | 'square' | 'landscape' | 'wide' | 'classic'

const ratioClass: Record<Ratio, string> = {
  tall: 'aspect-[3/4]',
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  classic: 'aspect-[5/4]',
  landscape: 'aspect-[3/2]',
  wide: 'aspect-[16/9]',
}

interface PhotoProps {
  /** Chave em lib/images.ts. */
  name: string
  alt: string
  ratio?: Ratio
  sizes?: string
  priority?: boolean
  className?: string
  /** Aplica leve aproximação quando o elemento pai tiver a classe `group`. */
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
      className={cn('relative overflow-hidden bg-cream-deep', ratioClass[ratio], className)}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(
            'object-cover transition-transform duration-[1200ms] ease-editorial',
            zoom && 'group-hover:scale-[1.04]',
          )}
        />
      ) : (
        <PhotoPlate
          name={name}
          className={cn(
            'transition-transform duration-[1200ms] ease-editorial',
            zoom && 'group-hover:scale-[1.04]',
          )}
        />
      )}
    </div>
  )
}

/**
 * Placa tonal usada enquanto a fotografia definitiva não foi enviada.
 * Mantém a página coerente e nunca exibe imagem quebrada.
 */
function PhotoPlate({ name, className }: { name: string; className?: string }) {
  const variant = hash(name) % PLATES.length
  const plate = PLATES[variant]
  const uid = `p${hash(name).toString(36)}`

  return (
    <svg
      aria-hidden="true"
      className={cn('absolute inset-0 h-full w-full', className)}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`${uid}a`} cx="32%" cy="26%" r="78%">
          <stop offset="0%" stopColor={plate.light} />
          <stop offset="100%" stopColor={plate.base} />
        </radialGradient>
        <radialGradient id={`${uid}b`} cx="76%" cy="82%" r="55%">
          <stop offset="0%" stopColor={plate.accent} stopOpacity="0.5" />
          <stop offset="100%" stopColor={plate.accent} stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}g`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="400" height="500" fill={`url(#${uid}a)`} />
      <rect width="400" height="500" fill={`url(#${uid}b)`} />

      {/* Grão fino. Evita o aspecto chapado do vetor. */}
      <rect width="400" height="500" filter={`url(#${uid}g)`} opacity="0.05" />

      {/* Monograma em traço fino, centralizado. */}
      <g
        fill="none"
        stroke={plate.mark}
        strokeOpacity="0.42"
        strokeWidth="0.9"
        transform="translate(200 250)"
      >
        <circle r="46" />
        <circle r="60" strokeOpacity="0.16" />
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
  { base: '#EDE6D6', light: '#F7F3EB', accent: '#C5A46A', mark: '#5B4030' },
  { base: '#E7E4D4', light: '#F4F1E7', accent: '#7E8F55', mark: '#59663E' },
  { base: '#EFE7DA', light: '#F8F4EC', accent: '#8A6B57', mark: '#5B4030' },
  { base: '#E9E5D9', light: '#F5F2E9', accent: '#C5A46A', mark: '#59663E' },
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
