import { motion, useScroll, useTransform } from 'framer-motion'
import { chapters } from '../data/content.js'

/**
 * The Thread — a gold filament down the edge of the page.
 * A knot of light rides your exact reading position; the seals of the
 * eleven chapters hang along it like beads on a bookmark.
 */
export default function Thread({ active }) {
  const { scrollYProgress } = useScroll()
  const knotTop = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5])

  return (
    <aside
      className="fixed right-8 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
      aria-label="Chapter navigation"
    >
      <div className="relative h-[24rem] w-6">
        {/* The filament */}
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ivory/12" />
        <motion.div
          className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 origin-top bg-gradient-to-b from-aurum-deep/60 via-aurum to-aurum-deep/60"
          style={{ scaleY: scrollYProgress, opacity: glow }}
        />

        {/* The knot of light — your place in the story */}
        <motion.span
          aria-hidden="true"
          style={{ top: knotTop }}
          className="absolute left-1/2 z-10 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aurum-light shadow-[0_0_16px_rgba(212,175,103,0.9)]"
        />

        {/* The seals */}
        <ul className="relative flex h-full flex-col items-center justify-between">
          {chapters.map((chapter) => {
            const isActive = active === chapter.id
            return (
              <li key={chapter.id} className="group relative flex items-center">
                <a
                  href={`#${chapter.id}`}
                  aria-label={`${chapter.num} — ${chapter.label}`}
                  className="relative flex h-5 items-center justify-center"
                >
                  <span
                    className={`block h-px transition-all duration-500 ${
                      isActive
                        ? 'w-4 bg-aurum'
                        : 'w-2 bg-ivory/30 group-hover:w-3.5 group-hover:bg-aurum/70'
                    }`}
                  />
                  <span className="label pointer-events-none absolute right-8 whitespace-nowrap text-ivory-dim opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {chapter.num} · {chapter.label}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}
