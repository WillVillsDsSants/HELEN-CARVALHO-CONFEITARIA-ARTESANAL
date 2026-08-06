'use client'

import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { Input, Label, Textarea, FieldError } from '@/components/ui/field'
import { QuantityStepper } from '@/components/quote/quantity-stepper'
import { useQuote } from '@/components/quote/use-quote'
import { buildQuoteMessage, whatsappLink } from '@/lib/whatsapp'
import { formatPrice } from '@/lib/utils'

const schema = z.object({
  name: z.string().trim().max(80, 'Nome muito longo').optional(),
  eventDate: z.string().trim().optional(),
  notes: z.string().trim().max(500, 'Use até 500 caracteres').optional(),
})

type FormValues = z.infer<typeof schema>

export function QuoteDrawer() {
  const {
    items,
    isOpen,
    closeQuote,
    estimate,
    hasProjectItem,
    setQuantity,
    setNote,
    removeItem,
    clear,
  } = useQuote()

  const { register, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', eventDate: '', notes: '' },
  })

  const onSubmit = (values: FormValues) => {
    const message = buildQuoteMessage(items, values)
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeQuote()}>
      <SheetContent aria-describedby="orcamento-descricao">
        <header className="shrink-0 border-b border-olive-deep/12 px-7 pb-6 pt-8">
          <SheetTitle>Seu orçamento</SheetTitle>
          <SheetDescription id="orcamento-descricao" className="mt-2">
            Monte a lista e envie para a Helen pelo WhatsApp. Nenhum pagamento
            acontece aqui.
          </SheetDescription>
        </header>

        {items.length === 0 ? (
          <EmptyState onClose={closeQuote} />
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto px-7">
              <ul className="divide-y divide-olive-deep/10">
                {items.map((item) => (
                  <li key={item.id} className="py-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-lg font-light leading-tight text-olive-deep">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs text-cocoa/55">
                          {item.price
                            ? `${formatPrice(item.price)} por ${item.unit}`
                            : 'Valor sob projeto'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remover ${item.name} do orçamento`}
                        className="mt-1 text-cocoa/35 transition-colors duration-300 hover:text-olive-deep"
                      >
                        <Trash2 className="size-4" strokeWidth={1.25} />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <QuantityStepper
                        label={item.name}
                        value={item.quantity}
                        step={item.step}
                        min={item.minQuantity}
                        unit={item.unit}
                        onChange={(value) => setQuantity(item.id, value)}
                      />
                      {item.price && (
                        <span className="text-sm tabular-nums text-olive-deep">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      )}
                    </div>

                    <input
                      type="text"
                      value={item.note ?? ''}
                      onChange={(event) => setNote(item.id, event.target.value)}
                      placeholder="Observação deste item"
                      aria-label={`Observação para ${item.name}`}
                      className="mt-4 w-full border-0 border-b border-olive-deep/15 bg-transparent pb-2 text-sm text-olive-deep transition-colors duration-300 placeholder:text-cocoa/35 focus:border-olive focus:outline-none"
                    />
                  </li>
                ))}
              </ul>

              <div className="space-y-6 border-t border-olive-deep/12 py-7">
                <div>
                  <Label htmlFor="quote-name">Seu nome</Label>
                  <Input id="quote-name" placeholder="Como podemos te chamar" {...register('name')} />
                  <FieldError>{formState.errors.name?.message}</FieldError>
                </div>
                <div>
                  <Label htmlFor="quote-date">Data do evento</Label>
                  <Input id="quote-date" type="date" {...register('eventDate')} />
                </div>
                <div>
                  <Label htmlFor="quote-notes">Observações gerais</Label>
                  <Textarea
                    id="quote-notes"
                    rows={3}
                    placeholder="Entrega, embalagem, restrições alimentares"
                    {...register('notes')}
                  />
                  <FieldError>{formState.errors.notes?.message}</FieldError>
                </div>
              </div>
            </div>

            <footer className="shrink-0 border-t border-olive-deep/12 bg-olive-mist/60 px-7 py-6">
              <div className="flex items-baseline justify-between">
                <span className="text-[0.625rem] uppercase tracking-widest text-cocoa/55">
                  Estimativa
                </span>
                <span className="font-serif text-2xl font-light text-olive-deep">
                  {estimate > 0 ? formatPrice(estimate) : 'Sob projeto'}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-cocoa/55">
                {hasProjectItem && estimate > 0
                  ? 'Há itens sob projeto na lista. O valor final vem no retorno da Helen.'
                  : 'Valor de referência. A confirmação final vem no retorno da Helen.'}
              </p>

              <Button type="submit" size="lg" className="mt-5 w-full">
                Enviar pelo WhatsApp
              </Button>

              <div className="mt-4 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={closeQuote}
                  className="link-underline text-cocoa/60 transition-colors hover:text-olive-deep"
                >
                  Continuar escolhendo
                </button>
                <button
                  type="button"
                  onClick={clear}
                  className="link-underline text-cocoa/45 transition-colors hover:text-olive-deep"
                >
                  Limpar lista
                </button>
              </div>
            </footer>
          </form>
        )}
      </SheetContent>
    </Sheet>
  )
}

function EmptyState({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-10 text-center">
      <span aria-hidden="true" className="h-px w-10 bg-champagne" />
      <p className="mt-7 font-serif text-xl font-light leading-snug text-olive-deep">
        Sua lista está vazia
      </p>
      <p className="mt-3 text-sm leading-relaxed text-cocoa/65">
        Escolha os doces no catálogo e eles aparecem aqui para ajuste de
        quantidade.
      </p>
      <Button variant="outline" size="sm" className="mt-8" onClick={onClose}>
        Ver o catálogo
      </Button>
    </div>
  )
}
