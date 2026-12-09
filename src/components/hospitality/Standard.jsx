import { ChapterSeal, Engraved, Lit, MarginNote, ParallaxImage, Seam } from '../primitives.jsx'
import { hospitality } from '../../data/content.js'

/**
 * The standard — what the house holds itself to, and the rooms as they are.
 * The gallery drifts on the same snap-rail the main page uses for names.
 */
export default function Standard() {
  const { standard, gallery } = hospitality

  return (
    <section id="standard" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <MarginNote side="left">DAILY HOUSEKEEPING — DINING ON REQUEST</MarginNote>
      <Seam className="absolute inset-x-6 top-0 sm:inset-x-10 lg:inset-x-16" />

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-0">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <ChapterSeal num={standard.seal} label={standard.label} />

            <Engraved
              text={standard.heading}
              className="mt-8 text-[clamp(2.1rem,5vw,3.6rem)]"
            />

            <Lit className="mt-7 max-w-lg" lift={18}>
              <p className="text-[0.95rem] leading-[1.9] text-ivory-dim">{standard.body}</p>
            </Lit>

            <Lit className="mt-9" lift={14}>
              <ul className="flex flex-wrap gap-x-8 gap-y-3.5">
                {standard.pillars.map((pillar) => (
                  <li key={pillar} className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-aurum/80" />
                    <span className="label text-ivory-dim">{pillar}</span>
                  </li>
                ))}
              </ul>
            </Lit>
          </div>

          <ParallaxImage
            src={standard.image}
            alt={standard.imageAlt}
            className="relative aspect-[4/5] w-full lg:aspect-[3/4]"
            strength={7}
            scrub
          />
        </div>
      </div>

      <div className="strip-snap mt-16 gap-3 px-6 sm:px-10 lg:px-16">
        {gallery.map((shot) => (
          <figure key={shot.src} className="strip-name relative m-0">
            <img
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              decoding="async"
              className="h-56 w-auto max-w-[85vw] object-cover sm:h-72"
            />
          </figure>
        ))}
        <span aria-hidden="true" className="w-2 shrink-0" />
      </div>
    </section>
  )
}
