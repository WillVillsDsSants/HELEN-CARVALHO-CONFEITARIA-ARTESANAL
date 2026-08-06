import { cn } from '@/lib/utils'
import { Reveal } from '@/components/common/reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: React.ReactNode
  lead?: string
  align?: 'left' | 'center'
  /** Sobre campo verde escuro. */
  tone?: 'dark' | 'light'
  className?: string
  as?: 'h2' | 'h3'
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  tone = 'dark',
  className,
  as: Tag = 'h2',
}: SectionHeadingProps) {
  const light = tone === 'light'

  return (
    <Reveal
      className={cn(
        'flex max-w-2xl flex-col',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <span
        className={cn(
          'text-eyebrow font-medium uppercase tracking-widest',
          light ? 'text-champagne' : 'text-olive',
        )}
      >
        {eyebrow}
      </span>

      <span
        aria-hidden="true"
        className={cn(
          'mt-5 block h-px w-10',
          light ? 'bg-champagne/70' : 'bg-champagne',
          align === 'center' && 'mx-auto',
        )}
      />

      <Tag
        className={cn(
          'mt-7 text-display-sm balance md:text-[3.25rem] md:leading-[1.05]',
          light && 'text-cream',
        )}
      >
        {title}
      </Tag>

      {lead && (
        <p
          className={cn(
            'mt-6 max-w-measure text-[0.9375rem] leading-relaxed pretty md:text-base',
            light ? 'text-cream/70' : 'text-cocoa/75',
          )}
        >
          {lead}
        </p>
      )}
    </Reveal>
  )
}
