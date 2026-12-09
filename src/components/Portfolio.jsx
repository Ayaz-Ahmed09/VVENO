import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { ChapterSeal, Engraved, Lit, Seam } from './primitives.jsx'
import { useFinePointer } from './fx.jsx'
import { ventures } from '../data/content.js'

/**
 * Chapter 02 — the index of the house, kept on glass so every name
 * stays razor clear above the ink. A hovered row summons its plate.
 */
export default function Portfolio() {
  const fine = useFinePointer()
  const [hovered, setHovered] = useState(null)
  const x = useMotionValue(-999)
  const y = useMotionValue(-999)
  const sx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 260, damping: 26, mass: 0.35 })

  return (
    <section id="portfolio" className="relative flex min-h-svh items-center bg-ink/80">
      <div className="cast w-full px-6 py-20 text-center sm:px-12 sm:py-24 lg:px-20">
          <ChapterSeal num="02" label="The Portfolio" className="justify-center" />

          <Engraved
            text="Five doors. *One house.*"
            className="mt-10 text-[clamp(2.6rem,7.5vw,5.4rem)] [&>span]:text-center"
          />

          <Lit className="mx-auto mt-8 max-w-lg" lift={18}>
            <p className="text-[0.95rem] leading-[1.9] text-ivory-dim">
              Every venture answers to the same standard, and to no one else's
              calendar. Step through whichever door you came for.
            </p>
          </Lit>

          <ul
            className="mt-14 text-left"
            onMouseMove={(event) => {
              if (!fine) return
              x.set(event.clientX)
              y.set(event.clientY)
            }}
            onMouseLeave={() => setHovered(null)}
          >
            {ventures.map((venture) => (
              <li key={venture.id} onMouseEnter={() => setHovered(venture)}>
                <Lit lift={14}>
                  <a
                    href={`#${venture.id}`}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-5 gap-y-1 border-t border-ivory/15 py-6 transition-colors duration-500 hover:border-aurum/60"
                  >
                    <span className="label text-ivory-faint transition-colors duration-400 group-hover:text-aurum">
                      {venture.num}
                    </span>
                    <h3 className="display text-center text-[clamp(1.5rem,3.6vw,2.3rem)] text-ivory transition-colors duration-500 group-hover:text-aurum">
                      {venture.name}
                    </h3>
                    <span className="label col-start-2 row-start-2 text-center text-ivory-faint/80 sm:col-start-3 sm:row-start-1 sm:pr-2 sm:text-right">
                      {venture.discipline}
                    </span>
                    <FiArrowUpRight
                      className="col-start-3 row-start-1 h-5 w-5 translate-y-1 text-aurum opacity-50 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </Lit>
              </li>
            ))}
            <li aria-hidden="true" className="border-t border-ivory/15" />
          </ul>
          <Seam className="mt-16 w-full opacity-50" />
        </div>

      {/* The plate that follows the hand */}
      <AnimatePresence>
        {fine && hovered && (
          <motion.div
            className="pointer-events-none fixed left-0 top-0 z-30"
            style={{ x: sx, y: sy }}
            aria-hidden="true"
          >
            <motion.div
              className="-translate-x-1/2 -translate-y-1/2"
              initial={{ opacity: 0, scale: 0.82, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: -4 }}
              exit={{ opacity: 0, scale: 0.82, rotate: -4 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="h-44 w-64 overflow-hidden border border-aurum/40 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                <img
                  src={hovered.image}
                  alt=""
                  className="h-full w-full object-cover"
                  decoding="async"
                />
              </div>
              <p className="label mt-3 text-center text-aurum">{hovered.discipline}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
