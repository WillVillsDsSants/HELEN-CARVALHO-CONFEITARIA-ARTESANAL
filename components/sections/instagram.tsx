import { InstagramIcon } from '@/components/common/icons'
import { Photo } from '@/components/common/photo'
import { Reveal } from '@/components/common/reveal'
import { site } from '@/lib/site'

const posts = ['instagram-01', 'instagram-02', 'instagram-03', 'instagram-04']

export function Instagram() {
  return (
    <section className="section-y">
      <div className="container">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Instagram</span>
            <h2 className="mt-5 text-display-sm md:text-[2.75rem] md:leading-[1.08]">
              O dia a dia do ateliê
            </h2>
          </div>

          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-2.5 text-sm text-cocoa/70 transition-colors duration-300 hover:text-cocoa"
          >
            <InstagramIcon className="size-4" />
            {site.instagram.handle}
          </a>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {posts.map((post, index) => (
            <Reveal as="li" key={post} delay={index * 0.06}>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                aria-label={`Ver publicações no Instagram ${site.instagram.handle}`}
              >
                <Photo
                  name={post}
                  alt=""
                  ratio="square"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
