import { cn } from '@/lib/utils'
import { Reveal } from '@/components/common/reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  /** Parágrafo curto de apoio. Uma ou duas linhas. */
  lead?: string
  align?: 'left' | 'center'
  className?: string
  as?: 'h2' | 'h3'
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  className,
  as: Tag = 'h2',
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex max-w-2xl flex-col',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <span className="eyebrow">{eyebrow}</span>
      <span
        aria-hidden="true"
        className={cn('mt-5 block h-px w-10 bg-champagne', align === 'center' && 'mx-auto')}
      />
      <Tag className="mt-6 text-display-sm md:text-[3.25rem] md:leading-[1.05] balance">
        {title}
      </Tag>
      {lead && (
        <p className="mt-6 max-w-measure text-[0.9375rem] leading-relaxed text-cocoa/65 pretty md:text-base">
          {lead}
        </p>
      )}
    </Reveal>
  )
}
