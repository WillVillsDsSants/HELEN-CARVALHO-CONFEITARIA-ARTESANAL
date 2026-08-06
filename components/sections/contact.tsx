'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { z } from 'zod'

import { Reveal } from '@/components/common/reveal'
import { Button } from '@/components/ui/button'
import { FieldError, Input, Label, Textarea } from '@/components/ui/field'
import { site } from '@/lib/site'
import { whatsappLink } from '@/lib/whatsapp'

const schema = z.object({
  name: z.string().trim().min(2, 'Informe seu nome'),
  phone: z.string().trim().min(8, 'Informe um telefone para retorno'),
  occasion: z.string().trim().optional(),
  message: z.string().trim().min(10, 'Conte um pouco sobre o pedido'),
})

type FormValues = z.infer<typeof schema>

/**
 * Painel verde com os dados à esquerda e o formulário sobre o creme à
 * direita. O contraste fecha a página no verde, antes do rodapé.
 */
export function Contact() {
  const { register, control, trigger, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', occasion: '', message: '' },
  })

  /** Sem servidor de e-mail: a mensagem vai para o canal que a Helen acompanha. */
  function buildMessage(values: FormValues) {
    return [
      `Olá ${site.name.split(' ')[0]}!`,
      '',
      values.message,
      '',
      values.occasion ? `Ocasião: ${values.occasion}` : '',
      `Meu nome é ${values.name}.`,
      `Telefone: ${values.phone}`,
    ]
      .filter(Boolean)
      .join('\n')
  }

  /**
   * Botão de envio é âncora, pelo mesmo motivo do drawer: a validação do
   * react-hook-form é assíncrona e o window.open caía fora do gesto do usuário.
   * Aqui os campos são obrigatórios, então o Zod roda de forma síncrona no
   * clique. Se falhar, o link não navega e os erros aparecem.
   */
  const values = useWatch({ control })
  const parsed = schema.safeParse(values)
  const href = parsed.success ? whatsappLink(buildMessage(parsed.data)) : undefined

  return (
    <section id="contato" className="scroll-mt-28 py-24 md:py-32">
      <div className="container">
        <div className="grid overflow-hidden lg:grid-cols-12">
          {/* Painel verde */}
          <div className="bg-olive-deep px-8 py-14 text-cream sm:px-12 lg:col-span-5 lg:py-16">
            <Reveal>
              <span className="text-eyebrow font-medium uppercase tracking-widest text-champagne">
                Contato
              </span>
              <h2 className="mt-6 text-[2rem] leading-[1.1] text-cream balance md:text-[2.5rem]">
                Vamos falar sobre o seu pedido
              </h2>
              <p className="mt-6 max-w-prose text-sm leading-relaxed text-cream/70 pretty">
                Conte a data, a ocasião e o número de convidados. Respondemos em
                até um dia útil.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-12 space-y-7 border-t border-cream/15 pt-10">
                <Detail label="WhatsApp">
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline transition-colors duration-300 hover:text-champagne"
                  >
                    {site.phoneDisplay}
                  </a>
                </Detail>
                <Detail label="E-mail">
                  <a
                    href={`mailto:${site.email}`}
                    className="link-underline transition-colors duration-300 hover:text-champagne"
                  >
                    {site.email}
                  </a>
                </Detail>
                <Detail label="Ateliê">{site.address}</Detail>
                <Detail label="Atendimento">
                  <span className="block space-y-1">
                    {site.hours.map((entry) => (
                      <span key={entry.days} className="block text-sm text-cream/65">
                        {entry.days}, {entry.time}
                      </span>
                    ))}
                  </span>
                </Detail>
              </dl>
            </Reveal>
          </div>

          {/* Formulário */}
          <Reveal
            delay={0.1}
            className="bg-white px-8 py-14 sm:px-12 lg:col-span-6 lg:col-start-7 lg:py-16"
          >
            <form
              onSubmit={(event) => event.preventDefault()}
              className="space-y-8"
              noValidate
            >
              <div>
                <Label htmlFor="contact-name">Nome</Label>
                <Input id="contact-name" placeholder="Seu nome completo" {...register('name')} />
                <FieldError>{formState.errors.name?.message}</FieldError>
              </div>

              <div>
                <Label htmlFor="contact-phone">Telefone</Label>
                <Input
                  id="contact-phone"
                  type="tel"
                  placeholder="(14) 90000-0000"
                  {...register('phone')}
                />
                <FieldError>{formState.errors.phone?.message}</FieldError>
              </div>

              <div>
                <Label htmlFor="contact-occasion">Ocasião</Label>
                <Input
                  id="contact-occasion"
                  placeholder="Casamento, aniversário, presente"
                  {...register('occasion')}
                />
              </div>

              <div>
                <Label htmlFor="contact-message">Mensagem</Label>
                <Textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Data do evento, número de convidados e o que você tem em mente"
                  {...register('message')}
                />
                <FieldError>{formState.errors.message?.message}</FieldError>
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
                <Button asChild size="lg">
                  <a
                    href={href ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={!href}
                    onClick={(event) => {
                      if (!href) {
                        event.preventDefault()
                        void trigger()
                      }
                    }}
                  >
                    Enviar pelo WhatsApp
                  </a>
                </Button>
                <p className="text-xs leading-relaxed text-cocoa/50">
                  Sua mensagem abre direto na conversa. Nenhum dado fica salvo aqui.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="text-[0.625rem] uppercase tracking-widest text-cream/45">{label}</dt>
      <dd className="text-[0.9375rem] text-cream/85">{children}</dd>
    </div>
  )
}
