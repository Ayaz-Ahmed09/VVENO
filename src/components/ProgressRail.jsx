import { motion, useScroll } from 'framer-motion'
import { chapters } from '../data/content.js'

/**
 * Fixed chapter rail (wide screens): a gilded progress line with
 * one marker per chapter. Click to travel; the active chapter blooms.
 */
export default function ProgressRail({ active }) {
  const { scrollYProgress } = useScroll()

  return (
    <aside
      className="fixed right-8 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
      aria-label="Chapter navigation"
    >
      <div className="relative flex h-[26rem] w-6 items-center justify-center">
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ivory/10" />
        <motion.div
          className="absolute inset-y-0 left-1/2 w-px origin-top -translate-x-1/2 bg-aurum/70"
          style={{ scaleY: scrollYProgress }}
        />
        <ul className="relative flex h-full flex-col items-center justify-between">
          {chapters.map((chapter) => {
            const isActive = active === chapter.id
            return (
              <li key={chapter.id} className="group relative flex items-center">
                <a
                  href={`#${chapter.id}`}
                  aria-label={`${chapter.num} — ${chapter.label}`}
                  className="relative flex h-5 w-5 items-center justify-center"
                >
                  <span
                    className={`block rounded-full transition-all duration-500 ${
                      isActive
                        ? 'h-2 w-2 scale-125 bg-aurum shadow-[0_0_12px_rgba(212,175,103,0.55)]'
                        : 'h-1.5 w-1.5 bg-ivory/30 group-hover:bg-aurum/70'
                    }`}
                  />
                  <span className="label pointer-events-none absolute right-8 whitespace-nowrap text-ivory-dim opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {chapter.label}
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
