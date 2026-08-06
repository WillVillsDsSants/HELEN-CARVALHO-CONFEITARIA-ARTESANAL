import Link from 'next/link'

import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center pt-[var(--header-height)]">
      <div className="container text-center">
        <span className="eyebrow">Página não encontrada</span>
        <h1 className="mt-6 text-display-sm md:text-display-md">Esta página não existe</h1>
        <p className="mx-auto mt-6 max-w-prose text-[0.9375rem] leading-relaxed text-cocoa/75">
          O endereço pode ter mudado. Volte ao início para ver o catálogo completo.
        </p>
        <Button asChild size="lg" className="mt-10">
          <Link href="/">Voltar ao início</Link>
        </Button>
      </div>
    </section>
  )
}
