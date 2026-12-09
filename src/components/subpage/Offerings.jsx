import { ChapterSeal, Engraved, Lit, MarginNote, Poetic, Seam } from '../primitives.jsx'

function OfferingCard({ item }) {
  return (
    <article className="group relative flex flex-col border-t border-ivory/10 pt-8">
      <div className="flex items-baseline gap-5">
        <span className="display text-[clamp(2.6rem,5vw,3.6rem)] leading-none text-ivory/10 transition-colors duration-500 group-hover:text-aurum/25">
          {item.num}
        </span>
        <div>
          <h3 className="display-med text-[clamp(1.7rem,2.6vw,2.2rem)] text-ivory">{item.name}</h3>
          <p className="label mt-2.5 text-ivory-faint">{item.tag}</p>
        </div>
      </div>

      <Lit className="mt-6" lift={12}>
        <p className="display-quote text-[1.05rem] leading-[1.5] text-aurum">
          <Poetic text={item.line} />
        </p>
      </Lit>

      <Lit className="mt-6" lift={10}>
        <ul className="space-y-2.5">
          {item.specs.map((spec) => (
            <li key={spec} className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-aurum/80" />
              <span className="label text-ivory-dim">{spec}</span>
            </li>
          ))}
        </ul>
      </Lit>
    </article>
  )
}

/**
 * The ledger of offerings — three cards, engraved, no stock pictures.
 * A number, a name, a line of promise, and the facts of the service.
 */
export default function Offerings({ section }) {
  return (
    <section id={section.id} className="relative scroll-mt-20 px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
      <MarginNote side="right">{section.margin}</MarginNote>
      <Seam className="absolute inset-x-6 top-0 sm:inset-x-10 lg:inset-x-16" />

      <div className="mx-auto w-full max-w-6xl">
        <ChapterSeal num={section.seal} label={section.label} />

        <Engraved text={section.heading} className="mt-8 text-[clamp(2.1rem,5vw,3.6rem)]" />

        <Lit className="mt-6 max-w-xl" lift={18}>
          <p className="text-[0.95rem] leading-[1.9] text-ivory-dim">{section.body}</p>
        </Lit>

        <div className="mt-14 grid gap-14 sm:gap-12 lg:grid-cols-3 lg:gap-8">
          {section.items.map((item) => (
            <OfferingCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
