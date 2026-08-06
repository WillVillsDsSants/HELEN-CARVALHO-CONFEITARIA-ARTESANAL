import { cn } from '@/lib/utils'

/**
 * Assinatura tipográfica da marca.
 * Nome em serifada e descritor em caixa alta espaçada, separados por um filete.
 */
export function Logo({
  className,
  tone = 'dark',
}: {
  className?: string
  tone?: 'dark' | 'light'
}) {
  return (
    <span className={cn('flex flex-col leading-none', className)}>
      <span
        className={cn(
          'font-serif text-[1.375rem] font-light tracking-[0.01em] md:text-[1.5rem]',
          tone === 'light' ? 'text-cream' : 'text-cocoa',
        )}
      >
        Helen Carvalho
      </span>
      <span className="mt-1.5 flex items-center gap-2">
        <span
          aria-hidden="true"
          className={cn('h-px w-4', tone === 'light' ? 'bg-cream/45' : 'bg-champagne')}
        />
        <span
          className={cn(
            'text-[0.5625rem] font-medium uppercase tracking-widest',
            tone === 'light' ? 'text-cream/70' : 'text-olive',
          )}
        >
          Doces Finos
        </span>
      </span>
    </span>
  )
}
