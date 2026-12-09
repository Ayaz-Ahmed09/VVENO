import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EASE, Lit, ParallaxImage, Poetic, scrollToSection } from '../primitives.jsx'

/**
 * The threshold of a venture's own page — one full-bleed photograph,
 * one line of promise, two doors. The image breathes with the scroll.
 */
export default function Hero({ seal, label, title, line, note, image, imageAlt, actions, strip }) {
  const reduced = useReducedMotion()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const exitY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const exitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  const goTo = (id) => (event) => {
    event.preventDefault()
    scrollToSection(id)
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden"
    >
      <ParallaxImage
        src={image}
        alt={imageAlt}
        className="absolute inset-0"
        strength={8}
        scrub
        eager
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink to-transparent"
      />

      <motion.div
        style={reduced ? undefined : { y: exitY, opacity: exitOpacity }}
        className="relative z-10 w-full px-6 pb-16 pt-32 sm:px-10 sm:pb-20 lg:px-16"
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="flex items-center gap-5">
            <span className="label text-aurum">{seal}</span>
            <span className="hairline h-px w-14 opacity-70" />
            <span className="label text-ivory-dim">{label}</span>
          </div>

          <motion.h1
            initial={reduced ? undefined : { opacity: 0, filter: 'blur(14px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
            className="display cast mt-7 text-[clamp(2.6rem,8.5vw,6.5rem)] leading-[0.95] text-ivory"
          >
            {title}
          </motion.h1>

          <Lit className="mt-6 max-w-2xl" lift={18}>
            <p className="display-quote text-[clamp(1.2rem,2.6vw,1.7rem)] text-aurum">
              <Poetic text={`“${line}”`} />
            </p>
          </Lit>

          <Lit className="mt-6 max-w-xl" lift={18}>
            <p className="text-[0.95rem] leading-[1.9] text-ivory-dim">{note}</p>
          </Lit>

          <Lit className="mt-10 flex flex-wrap items-center gap-4" lift={14}>
            {actions.map((action) => (
              <a
                key={action.id}
                href={`#${action.id}`}
                onClick={goTo(action.id)}
                className={
                  action.primary
                    ? 'btn-ghost border-aurum bg-aurum text-ink hover:text-ink'
                    : 'btn-ghost'
                }
              >
                {action.label}
              </a>
            ))}
          </Lit>
        </div>
      </motion.div>

      <div className="relative z-10 border-t border-ivory/10 bg-ink/55 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-8 gap-y-2 px-6 py-4 sm:px-10 lg:px-16">
          {strip.map((entry) => (
            <span key={entry} className="label text-ivory-faint">
              {entry}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
