import Link from 'next/link'

import { Logo } from '@/components/common/logo'
import { InstagramIcon, WhatsAppIcon } from '@/components/common/icons'
import { categories } from '@/data/categories'
import { nav, site } from '@/lib/site'
import { whatsappLink } from '@/lib/whatsapp'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-cocoa text-cream/70">
      <div className="container py-20 md:py-24">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Logo tone="light" />
            <p className="mt-7 max-w-xs text-sm leading-relaxed text-cream/55 pretty">
              Confeitaria artesanal em {site.city}. Cada peça é feita sob encomenda, em pequenas
              quantidades.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <SocialLink href={whatsappLink()} label="WhatsApp">
                <WhatsAppIcon className="size-4" />
              </SocialLink>
              <SocialLink href={site.instagram.url} label="Instagram">
                <InstagramIcon className="size-4" />
              </SocialLink>
            </div>
          </div>

          <nav className="md:col-span-3" aria-label="Navegação do rodapé">
            <FooterTitle>Navegação</FooterTitle>
            <ul className="mt-6 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-cream/60 transition-colors duration-300 hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <FooterTitle>Especialidades</FooterTitle>
            <ul className="mt-6 space-y-3">
              {categories.map((category) => (
                <li key={category.slug} className="text-sm text-cream/60">
                  {category.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <FooterTitle>Contato</FooterTitle>
            <ul className="mt-6 space-y-3 text-sm text-cream/60">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline transition-colors duration-300 hover:text-cream"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline transition-colors duration-300 hover:text-cream"
                >
                  {site.email}
                </a>
              </li>
              <li className="pt-2 text-cream/45">{site.address}</li>
            </ul>

            <ul className="mt-7 space-y-2 text-xs text-cream/40">
              {site.hours.map((entry) => (
                <li key={entry.days} className="flex justify-between gap-4">
                  <span>{entry.days}</span>
                  <span>{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 h-px w-full bg-cream/10" />

        <div className="mt-7 flex flex-col gap-3 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.fullName}
          </p>
          <p>Feito à mão em {site.city}, {site.state}</p>
        </div>
      </div>
    </footer>
  )
}

function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-eyebrow font-medium uppercase tracking-widest text-champagne">
      {children}
    </h2>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-10 items-center justify-center border border-cream/20 text-cream/70 transition-all duration-500 ease-editorial hover:border-cream/50 hover:text-cream"
    >
      {children}
    </a>
  )
}
