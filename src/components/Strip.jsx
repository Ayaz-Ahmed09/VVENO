import useFinePointer from '../hooks/useFinePointer.js'
import { ventures } from '../data/content.js'

function Name({ venture, hidden = false }) {
  return (
    <a
      href={`#${venture.id}`}
      className="strip-name group inline-flex min-h-14 items-center gap-8 px-5 sm:gap-12 sm:px-8"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <span className="display gilded cast whitespace-nowrap text-[clamp(1.65rem,3.6vw,2.8rem)] leading-none transition-[opacity,filter] duration-500 [filter:drop-shadow(0_0_14px_rgba(212,175,103,0.4))] group-hover:opacity-70 group-hover:[filter:drop-shadow(0_0_22px_rgba(212,175,103,0.65))]">
        {venture.name}
      </span>
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-aurum/80" />
    </a>
  )
}

/**
 * The gold strip — every business, written in the house metal.
 * A name takes you to that door. On a fine pointer it glides;
 * on a finger it is a strip you can hold and slide.
 */
export default function Strip() {
  const fine = useFinePointer()

  if (!fine) {
    return (
      <section aria-label="The businesses" className="strip-band relative border-y border-aurum/35">
        <div className="strip-snap py-6 sm:py-8">
          {ventures.map((venture) => (
            <Name key={venture.id} venture={venture} />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section aria-label="The businesses" className="strip-band relative border-y border-aurum/35">
      <div className="strip-viewport py-7 sm:py-9">
        <div className="strip-track">
          <div className="flex">
            {ventures.map((venture) => (
              <Name key={venture.id} venture={venture} />
            ))}
          </div>
          <div className="flex" aria-hidden="true">
            {ventures.map((venture) => (
              <Name key={`${venture.id}-loop`} venture={venture} hidden />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
