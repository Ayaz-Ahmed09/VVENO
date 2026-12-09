import { ChapterSeal, Engraved, Lit, MarginNote, Poetic } from './primitives.jsx'
import SignatureFrame from './SignatureFrame.jsx'

/**
 * Chapters 08–09 — the word from the helm.
 * The portrait is signed. The letter sits in the open, shadowed, not behind glass.
 */
export default function Leader({ leader }) {
  const portraitFirst = leader.id === 'ceo'

  return (
    <section id={leader.id} className="relative min-h-svh overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink/78" />
      <MarginNote side={portraitFirst ? 'left' : 'right'}>
        CH.&nbsp;{leader.num} — {leader.name}
      </MarginNote>

      <div className="relative z-10 mx-auto grid min-h-svh w-full max-w-6xl items-center gap-14 px-5 py-28 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-10">
        <Lit
          className={`mx-auto w-full max-w-sm ${portraitFirst ? 'lg:order-1' : 'lg:order-2'}`}
          lift={28}
        >
          <SignatureFrame
            src={leader.portrait}
            alt={leader.portraitAlt}
            sign={leader.signOff}
            tilt
          />
          <div className="mt-8 flex items-baseline justify-between gap-4 px-1">
            <p className="label cast text-ivory-faint">{leader.role}</p>
            <p className="label cast text-aurum">{leader.num}</p>
          </div>
        </Lit>

        <div className={`cast text-center ${portraitFirst ? 'lg:order-2' : 'lg:order-1'}`}>
          <ChapterSeal num={leader.num} label={leader.markLabel} className="justify-center" />
          <Engraved
            text={leader.title}
            className="mt-8 text-[clamp(2rem,5vw,3.3rem)] [&>span]:text-center"
          />
          <Lit className="mt-6" lift={14}>
            <p className="label text-aurum">
              {leader.name} — {leader.role}
            </p>
          </Lit>
          <Lit className="mt-6 flex justify-center" lift={12}>
            <div className="hairline h-px w-28 opacity-80" />
          </Lit>
          <div className="mt-8 space-y-6">
            {leader.message.map((paragraph, i) => (
              <Lit key={paragraph} lift={18} soften={false}>
                <p
                  className={
                    i === 0
                      ? 'display-quote text-[clamp(1.2rem,2.5vw,1.6rem)] text-ivory'
                      : 'mx-auto max-w-xl text-[0.98rem] leading-[1.95] text-ivory-dim'
                  }
                >
                  <Poetic text={paragraph} />
                </p>
              </Lit>
            ))}
          </div>
          <Lit className="mt-12" lift={14}>
            <p className="display-quote text-4xl text-aurum-light">{leader.signOff}</p>
            <p className="label mt-4 text-ivory-faint">
              {leader.name} · {leader.role}, VENO
            </p>
          </Lit>
        </div>
      </div>
    </section>
  )
}
