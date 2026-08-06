'use client'

import * as React from 'react'

import { WhatsAppIcon } from '@/components/common/icons'
import { whatsappLink } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

/**
 * Atalho fixo de contato. Aparece só depois do herói,
 * para não competir com a primeira imagem.
 */
export function WhatsAppFloat() {
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Helen no WhatsApp"
      className={cn(
        'fixed bottom-6 right-6 z-30 flex size-12 items-center justify-center rounded-full bg-olive text-cream shadow-card transition-all duration-700 ease-editorial hover:bg-olive-dark md:bottom-8 md:right-8',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <WhatsAppIcon className="size-5" />
    </a>
  )
}
