import { ChapterSeal, Engraved, Lit, MarginNote, Seam } from '../primitives.jsx'

/**
 * A signature block — one photograph from the house's own archive, and
 * the ledger of what it contains. Optional columns of facts below.
 */
export default function Showcase({ section }) {
  return (
    <section id={section.id} className="relative scroll-mt-20 py-24 sm:py-32">
      <MarginNote side="left">{section.margin}</MarginNote>
      <Seam className="absolute inset-x-6 top-0 sm:inset-x-10 lg:inset-x-16" />

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1fr] lg:items-center lg:gap-16">
          <Lit className="mx-auto w-full max-w-sm" lift={18}>
            <figure>
              <div
                className="relative overflow-hidden border border-ivory/10 bg-ink-2/40"
                style={{ aspectRatio: section.imageRatio }}
              >
                <img
                  src={section.image}
                  alt={section.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              {section.caption ? (
                <figcaption className="label mt-4 text-ivory-faint">{section.caption}</figcaption>
              ) : null}
            </figure>
          </Lit>

          <div>
            <ChapterSeal num={section.seal} label={section.label} />

            <Engraved text={section.heading} className="mt-8 text-[clamp(2.1rem,5vw,3.6rem)]" />

            <Lit className="mt-6" lift={18}>
              <p className="max-w-xl text-[0.95rem] leading-[1.9] text-ivory-dim">{section.body}</p>
            </Lit>

            {section.columns ? (
              <div className="mt-10 grid gap-10 sm:grid-cols-2">
                {section.columns.map((column) => (
                  <div key={column.title}>
                    <p className="label text-aurum">{column.title}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-ivory/10 pt-5">
                      {column.items.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-aurum/80" />
                          <span className="label text-ivory-dim">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}

            {section.note ? (
              <Lit className="mt-10 border-l border-aurum/40 pl-5" lift={12}>
                <p className="text-[0.9rem] leading-[1.9] text-ivory-faint">{section.note}</p>
              </Lit>
            ) : null}
          </div>
        </div>

        {section.images ? (
          <div className="mt-16 grid gap-8 sm:grid-cols-2">
            {section.images.map((image) => (
              <figure key={image.src} className="group">
                <div className="relative overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                {image.caption ? (
                  <figcaption className="label mt-4 text-ivory-faint">{image.caption}</figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
