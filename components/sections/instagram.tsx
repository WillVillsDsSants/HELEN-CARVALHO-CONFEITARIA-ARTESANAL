import { InstagramIcon } from '@/components/common/icons'
import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'
import { site } from '@/lib/site'

const posts = ['instagram-01', 'instagram-02', 'instagram-03', 'instagram-04']

/**
 * Faixa estreita, sangrada até a borda da tela, sem faixa central.
 * Funciona como respiro entre dois blocos densos.
 */
export function Instagram() {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <span className="eyebrow">Instagram</span>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-2.5 font-serif text-2xl font-light text-olive-deep transition-colors duration-300 hover:text-olive md:text-3xl"
          >
            <InstagramIcon className="size-5" />
            {site.instagram.handle}
          </a>
        </Reveal>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-1 px-1 lg:grid-cols-4">
        {posts.map((post, index) => (
          <Reveal as="li" key={post} delay={index * 0.06}>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
              aria-label={`Ver publicações no Instagram ${site.instagram.handle}`}
            >
              <Photo name={post} alt="" ratio="square" sizes="(max-width: 1024px) 50vw, 25vw" />
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
