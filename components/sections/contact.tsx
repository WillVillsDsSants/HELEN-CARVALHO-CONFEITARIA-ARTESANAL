'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { Photo } from '@/components/common/photo'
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

export function Contact() {
  const { register, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', occasion: '', message: '' },
  })

  /**
   * O site não tem servidor de e-mail. A mensagem é montada e entregue
   * no canal que a Helen realmente acompanha.
   */
  const onSubmit = (values: FormValues) => {
    const lines = [
      `Olá ${site.name.split(' ')[0]}!`,
      '',
      values.message,
      '',
      values.occasion ? `Ocasião: ${values.occasion}` : '',
      `Meu nome é ${values.name}.`,
      `Telefone: ${values.phone}`,
    ].filter(Boolean)

    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contato" className="section-y scroll-mt-24 bg-white paper">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Informações */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">Contato</span>
              <span aria-hidden="true" className="mt-5 block h-px w-10 bg-champagne" />
              <h2 className="mt-6 text-display-sm balance md:text-[3rem] md:leading-[1.06]">
                Vamos falar sobre o seu pedido
              </h2>
              <p className="mt-6 max-w-prose text-[0.9375rem] leading-relaxed text-cocoa/65 pretty">
                Conte a data, a ocasião e o número de convidados. Respondemos em até um dia útil.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <dl className="space-y-6 border-t border-champagne/30 pt-8">
                <Detail label="WhatsApp">
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline transition-colors duration-300 hover:text-olive"
                  >
                    {site.phoneDisplay}
                  </a>
                </Detail>
                <Detail label="E-mail">
                  <a
                    href={`mailto:${site.email}`}
                    className="link-underline transition-colors duration-300 hover:text-olive"
                  >
                    {site.email}
                  </a>
                </Detail>
                <Detail label="Ateliê">{site.address}</Detail>
                <Detail label="Atendimento">
                  <span className="space-y-1">
                    {site.hours.map((entry) => (
                      <span key={entry.days} className="block text-sm text-cocoa/65">
                        {entry.days}, {entry.time}
                      </span>
                    ))}
                  </span>
                </Detail>
              </dl>
            </Reveal>

            <Reveal delay={0.15} className="group mt-12 hidden lg:block">
              <Photo
                name="contato-ambiente"
                alt="Bancada do ateliê com louça branca e utensílios"
                ratio="landscape"
                sizes="40vw"
              />
            </Reveal>
          </div>

          {/* Formulário */}
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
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
                <Button type="submit" size="lg">
                  Enviar pelo WhatsApp
                </Button>
                <p className="text-xs leading-relaxed text-cocoa/45">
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
    <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-6">
      <dt className="w-32 shrink-0 pt-0.5 text-[0.6875rem] uppercase tracking-wider text-cocoa/40">
        {label}
      </dt>
      <dd className="text-[0.9375rem] text-cocoa/75">{children}</dd>
    </div>
  )
}
