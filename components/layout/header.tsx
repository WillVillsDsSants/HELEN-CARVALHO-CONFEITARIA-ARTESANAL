'use client'

import * as React from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'

import { Logo } from '@/components/common/logo'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { useQuote } from '@/components/quote/use-quote'
import { nav, site } from '@/lib/site'
import { whatsappLink } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

export function Header() {
  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const { count, openQuote } = useQuote()

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-700 ease-editorial',
        scrolled ? 'bg-cream/94 backdrop-blur-md' : 'bg-transparent',
      )}
      style={{ height: 'var(--header-height)' }}
    >
      <div className="container flex h-full items-center justify-between gap-8">
        <Link href="/" aria-label={`${site.fullName}, ir para o início`}>
          <Logo />
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-underline text-[0.8125rem] text-olive-deep/75 transition-colors duration-300 hover:text-olive-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4 md:gap-6">
          <QuoteButton count={count} onClick={openQuote} />

          <Button asChild size="sm" className="hidden md:inline-flex">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            className="text-olive-deep transition-opacity duration-300 hover:opacity-60 lg:hidden"
          >
            <Menu className="size-6" strokeWidth={1.25} />
          </button>
        </div>
      </div>

      {/* Filete que aparece junto com o fundo, ao rolar. */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 bottom-0 h-px origin-left bg-olive/20 transition-transform duration-700 ease-editorial',
          scrolled ? 'scale-x-100' : 'scale-x-0',
        )}
      />

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="max-w-[20rem]">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <div className="px-8 pb-10 pt-9">
            <Logo />
          </div>
          <nav aria-label="Navegação mobile" className="px-8">
            <ul className="flex flex-col">
              {nav.map((item, index) => (
                <li key={item.href} className="border-b border-olive-deep/12">
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 py-4 font-serif text-xl font-light text-olive-deep transition-colors duration-300 hover:text-olive"
                  >
                    <span className="text-[0.625rem] tracking-widest text-champagne">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto px-8 pb-10">
            <Button asChild className="w-full">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp
              </a>
            </Button>
            <p className="mt-5 text-xs text-cocoa/60">{site.phoneDisplay}</p>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}

function QuoteButton({ count, onClick }: { count: number; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-2.5 text-[0.8125rem] text-olive-deep/75 transition-colors duration-300 hover:text-olive-deep"
    >
      <span className="hidden sm:inline">Orçamento</span>
      <span
        aria-hidden="true"
        className={cn(
          'flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[0.6875rem] tabular-nums transition-colors duration-300',
          count > 0 ? 'bg-olive text-cream' : 'border border-olive-deep/25 text-olive-deep/55',
        )}
      >
        {count}
      </span>
      <span className="sr-only">
        {count === 0 ? 'Abrir orçamento, nenhum item' : `Abrir orçamento, ${count} itens`}
      </span>
    </button>
  )
}
