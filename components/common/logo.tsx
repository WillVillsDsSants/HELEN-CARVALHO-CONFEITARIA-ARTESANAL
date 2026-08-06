import { cn } from '@/lib/utils'

/**
 * Assinatura tipográfica. Nome em serifada e descritor em caixa alta
 * espaçada, separados por um filete curto.
 */
export function Logo({
  className,
  tone = 'dark',
}: {
  className?: string
  tone?: 'dark' | 'light'
}) {
  const light = tone === 'light'

  return (
    <span className={cn('flex flex-col leading-none', className)}>
      <span
        className={cn(
          'font-serif text-[1.375rem] font-light tracking-[0.01em] md:text-[1.5rem]',
          light ? 'text-cream' : 'text-olive-deep',
        )}
      >
        Helen Carvalho
      </span>
      <span className="mt-1.5 flex items-center gap-2">
        <span
          aria-hidden="true"
          className={cn('h-px w-4', light ? 'bg-champagne' : 'bg-champagne')}
        />
        <span
          className={cn(
            'text-[0.5625rem] font-medium uppercase tracking-widest',
            light ? 'text-cream/75' : 'text-olive',
          )}
        >
          Doces Finos
        </span>
      </span>
    </span>
  )
}
