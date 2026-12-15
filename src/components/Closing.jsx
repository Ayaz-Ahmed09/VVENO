import { lazy, Suspense, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { FiArrowUp, FiArrowUpRight, FiInstagram, FiMail, FiMapPin } from 'react-icons/fi'
import { ChapterSeal, Engraved, Lit, Poetic, Seam } from './primitives.jsx'
import { Magnetic } from './fx.jsx'
import { contact, ventures } from '../data/content.js'

const EngravedMetal = lazy(() =>
  import('./ink.jsx').then((m) => ({ default: m.EngravedMetal })),
)

export default function Closing() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  })
  const tracking = useTransform(scrollYProgress, [0, 1], [1.6, 1])
  const markOpacity = useTransform(scrollYProgress, [0, 0.55], [0.15, 1])

  return (
    <section id="closing" ref={ref} className="relative flex min-h-svh flex-col">
      <div className="cast flex flex-1 flex-col items-center justify-center bg-ink/86 px-6 py-24 text-center sm:px-12 sm:py-28 lg:px-16">
        <div className="mx-auto w-full max-w-3xl">
            <ChapterSeal num="10" label="The Long View" className="justify-center" />

            <Engraved
              text="We are still *building*."
              as="h2"
              className="mx-auto mt-10 max-w-3xl text-[clamp(2.6rem,7.5vw,5rem)] [&>span]:text-center"
            />

            <Lit className="mx-auto mt-9 max-w-xl" lift={18}>
              <p className="text-[0.95rem] leading-[1.95] text-ivory-dim">
                VENO remains deliberately small at the centre and ambitious at the
                edges. If you build with the same patience — as a partner, a client,
                or a future colleague — we would like to hear from you.
              </p>
            </Lit>

            <Lit className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row" lift={14}>
              <Magnetic>
                <a href="#trust" className="btn-ghost">
                  Investors — build with us
                </a>
              </Magnetic>
              <Magnetic>
                <a href={`mailto:${contact.email}`} className="btn-ghost">
                  <FiMail className="h-4 w-4" aria-hidden="true" />
                  {contact.email}
                </a>
              </Magnetic>
            </Lit>

            <div className="mx-auto mt-16 max-w-2xl">
              <Seam className="w-full opacity-60" />
            </div>

            <ul className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2">
              {ventures.map((venture) => (
                <li key={venture.id}>
                  <Lit lift={14}>
                    <a
                      href={venture.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-ivory/15 px-5 py-4 transition-colors duration-500 hover:border-aurum/60 hover:bg-ink-3/60"
                    >
                      <span className="label text-ivory transition-colors duration-400 group-hover:text-aurum">
                        {venture.name}
                      </span>
                      <FiArrowUpRight
                        className="h-4 w-4 text-aurum transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </Lit>
                </li>
              ))}
            </ul>
        </div>

          {/* The last engraving — the same metal, gathering */}
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scaleX: tracking, opacity: markOpacity }}
            className="mx-auto mt-20 max-w-3xl origin-center"
          >
            <Suspense
              fallback={
                <span className="display gilded block select-none text-[clamp(3.4rem,14vw,9rem)] leading-none">
                  VENO
                </span>
              }
            >
              <EngravedMetal
                text="VENO"
                className="select-none text-[clamp(3.4rem,14vw,9rem)] leading-none"
              />
            </Suspense>
          </motion.div>

          <Lit className="mt-10 text-center" lift={10} soften={false}>
            <p className="display-quote text-lg text-ivory-faint">
              <Poetic text={'We are in no hurry to be *careless*.'} />
            </p>
          </Lit>
      </div>

      <footer className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-[100rem] flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8 lg:px-12">
          <p className="label text-ivory-faint">
            © {new Date().getFullYear()} VENO — A House of Ventures
          </p>
          <p className="flex items-center gap-2.5 text-ivory-faint">
            <FiMapPin className="h-3.5 w-3.5 text-aurum/80" aria-hidden="true" />
            <span className="label">{contact.city}</span>
          </p>
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`VENO on Instagram — ${contact.instagramHandle}`}
            className="label group flex items-center gap-2.5 text-ivory-dim transition-colors duration-300 hover:text-aurum"
          >
            <FiInstagram className="h-3.5 w-3.5 text-aurum/80" aria-hidden="true" />
            {contact.instagramHandle}
          </a>
          <a
            href="#hero"
            className="label group flex items-center gap-2.5 text-ivory-dim transition-colors duration-300 hover:text-aurum"
          >
            Back to top
            <FiArrowUp
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </footer>
    </section>
  )
}
