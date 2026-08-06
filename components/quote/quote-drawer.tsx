'use client'

import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { z } from 'zod'
import { X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { Input, Label, Textarea, FieldError } from '@/components/ui/field'
import { QuantityStepper } from '@/components/quote/quantity-stepper'
import { useQuote } from '@/components/quote/use-quote'
import { buildQuoteMessage, whatsappLink } from '@/lib/whatsapp'
import { formatPrice } from '@/lib/utils'
import type { QuoteItem } from '@/lib/types'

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

  const { register, control, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', eventDate: '', notes: '' },
  })

  /**
   * O envio é um link de verdade, não window.open.
   *
   * A validação do react-hook-form é assíncrona, então abrir a janela dentro do
   * onSubmit acontecia fora do gesto do usuário e o navegador bloqueava como
   * popup. Com o href pronto, o clique navega direto e funciona também no
   * celular, onde o wa.me abre o aplicativo.
   */
  const values = useWatch({ control })
  const href = whatsappLink(buildQuoteMessage(items, values))

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeQuote()}>
      <SheetContent
        aria-describedby="orcamento-descricao"
        className="sm:max-w-[30rem] lg:max-w-[34rem]"
      >
        <header className="shrink-0 border-b border-olive-deep/12 px-8 pb-7 pt-9">
          <SheetTitle>Seu orçamento</SheetTitle>
          <SheetDescription id="orcamento-descricao" className="mt-2 pr-8">
            Ajuste as quantidades e envie para a Helen. Nenhum pagamento acontece
            aqui.
          </SheetDescription>
        </header>

        {items.length === 0 ? (
          <EmptyState onClose={closeQuote} />
        ) : (
          <form
            onSubmit={(event) => event.preventDefault()}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="min-h-0 flex-1 overflow-y-auto">
              {/* Contagem e limpeza, fora da lista para não competir com os itens. */}
              <div className="flex items-center justify-between px-8 pt-7">
                <span className="text-[0.625rem] uppercase tracking-widest text-cocoa/45">
                  {items.length} {items.length === 1 ? 'item' : 'itens'}
                </span>
                <button
                  type="button"
                  onClick={clear}
                  className="link-underline text-[0.6875rem] text-cocoa/45 transition-colors hover:text-olive-deep"
                >
                  Limpar lista
                </button>
              </div>

              <ul className="divide-y divide-olive-deep/10 px-8">
                {items.map((item) => (
                  <QuoteRow
                    key={item.id}
                    item={item}
                    onQuantity={(value) => setQuantity(item.id, value)}
                    onNote={(value) => setNote(item.id, value)}
                    onRemove={() => removeItem(item.id)}
                  />
                ))}
              </ul>

              {/* Bloco de dados, separado do inventário por superfície própria. */}
              <div className="mt-4 bg-olive-mist/50 px-8 py-8">
                <h3 className="text-[0.625rem] uppercase tracking-widest text-olive">
                  Seus dados
                </h3>

                <div className="mt-7 space-y-7">
                  <div>
                    <Label htmlFor="quote-name">Nome</Label>
                    <Input
                      id="quote-name"
                      placeholder="Como podemos te chamar"
                      {...register('name')}
                    />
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
            </div>

            <footer className="shrink-0 border-t border-olive-deep/12 bg-cream px-8 py-6">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[0.625rem] uppercase tracking-widest text-cocoa/55">
                  {hasProjectItem && estimate > 0 ? 'Parcial' : 'Estimativa'}
                </span>
                <span className="font-serif text-[1.75rem] font-light leading-none text-olive-deep">
                  {estimate > 0 ? formatPrice(estimate) : 'Sob projeto'}
                </span>
              </div>

              <p className="mt-2.5 text-[0.6875rem] leading-relaxed text-cocoa/55">
                {hasProjectItem && estimate > 0
                  ? 'Há itens sob projeto. O valor final vem no retorno da Helen.'
                  : 'Valor de referência. A confirmação final vem no retorno da Helen.'}
              </p>

              <Button asChild size="lg" className="mt-5 w-full">
                <a href={href} target="_blank" rel="noopener noreferrer">
                  Enviar pelo WhatsApp
                </a>
              </Button>

              <button
                type="button"
                onClick={closeQuote}
                className="link-underline mt-4 text-[0.6875rem] text-cocoa/55 transition-colors hover:text-olive-deep"
              >
                Continuar escolhendo
              </button>
            </footer>
          </form>
        )}
      </SheetContent>
    </Sheet>
  )
}

/**
 * Linha de item. O campo de observação fica recolhido até ser pedido,
 * porque era ele que deixava a lista impossível de varrer com o olho.
 */
function QuoteRow({
  item,
  onQuantity,
  onNote,
  onRemove,
}: {
  item: QuoteItem
  onQuantity: (value: number) => void
  onNote: (value: string) => void
  onRemove: () => void
}) {
  const [noteOpen, setNoteOpen] = React.useState(Boolean(item.note))
  const noteId = `nota-${item.id}`

  return (
    <li className="py-7">
      <div className="flex items-start justify-between gap-5">
        <div className="min-w-0">
          <h3 className="font-serif text-[1.0625rem] font-light leading-snug text-olive-deep">
            {item.name}
          </h3>
          <p className="mt-1.5 text-[0.6875rem] text-cocoa/55">
            {item.price ? `${formatPrice(item.price)} por ${item.unit}` : 'Valor sob projeto'}
          </p>
        </div>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remover ${item.name} do orçamento`}
          className="-mr-1 -mt-1 shrink-0 p-1 text-cocoa/30 transition-colors duration-300 hover:text-olive-deep"
        >
          <X className="size-4" strokeWidth={1.5} />
        </button>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <QuantityStepper
          label={item.name}
          value={item.quantity}
          step={item.step}
          min={item.minQuantity}
          unit={item.unit}
          onChange={onQuantity}
        />
        {item.price && (
          <span className="text-[0.9375rem] tabular-nums text-olive-deep">
            {formatPrice(item.price * item.quantity)}
          </span>
        )}
      </div>

      {noteOpen ? (
        <div className="mt-5">
          <label htmlFor={noteId} className="sr-only">
            Observação para {item.name}
          </label>
          <input
            id={noteId}
            type="text"
            autoFocus={!item.note}
            value={item.note ?? ''}
            onChange={(event) => onNote(event.target.value)}
            placeholder="Ex.: fita verde, sem lactose"
            className="w-full border-0 border-b border-olive-deep/15 bg-transparent pb-2 text-sm text-olive-deep transition-colors duration-300 placeholder:text-cocoa/35 focus:border-olive focus:outline-none"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setNoteOpen(true)}
          className="mt-4 text-[0.6875rem] text-cocoa/45 transition-colors duration-300 hover:text-olive"
        >
          + Observação
        </button>
      )}
    </li>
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
