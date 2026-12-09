import { lazy, Suspense, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EASE } from './primitives.jsx'

const EngravedMetal = lazy(() =>
  import('./ink.jsx').then((m) => ({ default: m.EngravedMetal })),
)

/**
 * The threshold. One word, under one light. Nothing else shares the pool.
 */
export default function Hero() {
  const reduced = useReducedMotion()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const exitY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const exitOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-svh items-center justify-center overflow-hidden"
    >
      <div className="spotlight" aria-hidden="true" />
      <motion.h1
        style={reduced ? undefined : { y: exitY, opacity: exitOpacity }}
        className="relative z-10 w-full px-4 text-center"
        initial={reduced ? undefined : { opacity: 0, filter: 'blur(16px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.8, delay: 0.25, ease: EASE }}
      >
        <Suspense
          fallback={
            <span className="display gilded cast block select-none text-[clamp(5.5rem,20vw,15rem)] leading-[0.82]">
              VENO
            </span>
          }
        >
          <EngravedMetal
            text="VENO"
            className="select-none text-[clamp(5.5rem,20vw,14rem)] leading-[0.82]"
          />
        </Suspense>
      </motion.h1>
    </section>
  )
}
