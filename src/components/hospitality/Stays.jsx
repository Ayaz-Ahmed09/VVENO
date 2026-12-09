import { FiArrowUpRight } from 'react-icons/fi'
import { ChapterSeal, Engraved, Lit, MarginNote, Poetic, Seam } from '../primitives.jsx'
import { hospitality } from '../../data/content.js'

function StayCard({ stay, onBook }) {
  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden">
        <img
          src={stay.image}
          alt={stay.imageAlt}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="label pointer-events-none absolute left-4 top-4 bg-ink/75 px-3 py-2 text-aurum backdrop-blur-sm">
          {stay.tag}
        </span>
      </div>

      <h3 className="display-med mt-7 text-[clamp(1.7rem,2.6vw,2.2rem)] text-ivory">
        {stay.name}
      </h3>

      <Lit className="mt-3" lift={12}>
        <p className="display-quote text-[1.05rem] leading-[1.5] text-aurum">
          <Poetic text={stay.line} />
        </p>
      </Lit>

      <Lit className="mt-5" lift={10}>
        <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
          {stay.specs.map((spec) => (
            <li key={spec} className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-aurum/80" />
              <span className="label text-ivory-dim">{spec}</span>
            </li>
          ))}
        </ul>
      </Lit>

      <Lit className="mt-8" lift={10}>
        <button type="button" onClick={() => onBook(stay.id)} className="btn-ghost self-start">
          <span>Book this Stay</span>
          <FiArrowUpRight aria-hidden="true" />
        </button>
      </Lit>
    </article>
  )
}

/**
 * The residences — one card per key of the house. Real rooms, real light;
 * a photograph leads, the ledger keeps the facts.
 */
export default function Stays({ onBook }) {
  return (
    <section id="stays" className="relative scroll-mt-20 px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
      <MarginNote side="right">THE RESIDENCES — NIGHTS, MONTHS, SEASONS</MarginNote>
      <Seam className="absolute inset-x-6 top-0 sm:inset-x-10 lg:inset-x-16" />

      <div className="mx-auto w-full max-w-6xl">
        <ChapterSeal num="01" label="The Stays" />

        <Engraved text="Three ways to *stay*." className="mt-8 text-[clamp(2.1rem,5vw,3.6rem)]" />

        <Lit className="mt-6 max-w-xl" lift={18}>
          <p className="text-[0.95rem] leading-[1.9] text-ivory-dim">
            Two residences and one suite above them — each kept to the same standard, each
            priced on request. Choose the shape of your visit; the house does the rest.
          </p>
        </Lit>

        <div className="mt-14 grid gap-14 sm:gap-12 lg:grid-cols-3 lg:gap-8">
          {hospitality.stays.map((stay) => (
            <StayCard key={stay.id} stay={stay} onBook={onBook} />
          ))}
        </div>
      </div>
    </section>
  )
}
