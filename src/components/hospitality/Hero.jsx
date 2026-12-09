import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EASE, Lit, Poetic, scrollToSection } from '../primitives.jsx'
import { hospitality } from '../../data/content.js'

/**
 * The threshold of the guest wing — the penthouse reel under one gold light.
 * The reel is heavy: it plays only while it is on screen and the tab is awake.
 */
export default function Hero() {
  const reduced = useReducedMotion()
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const exitY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const exitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const play = video.play()
          if (play) play.catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(video)
    const onVisibility = () => {
      if (document.hidden) video.pause()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  const scrollTo = (id) => (event) => {
    event.preventDefault()
    scrollToSection(id)
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={hospitality.video}
        poster={hospitality.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/60"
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
            <span className="label text-aurum">05</span>
            <span className="hairline h-px w-14 opacity-70" />
            <span className="label text-ivory-dim">Rest</span>
          </div>

          <motion.h1
            initial={reduced ? undefined : { opacity: 0, filter: 'blur(14px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
            className="display cast mt-7 text-[clamp(2.6rem,8.5vw,6.5rem)] leading-[0.95] text-ivory"
          >
            VENO HOSPITALITY
          </motion.h1>

          <Lit className="mt-6 max-w-2xl" lift={18}>
            <p className="display-quote text-[clamp(1.2rem,2.6vw,1.7rem)] text-aurum">
              <Poetic text={`“${hospitality.line}”`} />
            </p>
          </Lit>

          <Lit className="mt-6 max-w-xl" lift={18}>
            <p className="text-[0.95rem] leading-[1.9] text-ivory-dim">{hospitality.note}</p>
          </Lit>

          <Lit className="mt-10 flex flex-wrap items-center gap-4" lift={14}>
            <a href="#booking" onClick={scrollTo('booking')} className="btn-ghost border-aurum bg-aurum text-ink hover:text-ink">
              Book a Stay
            </a>
            <a href="#stays" onClick={scrollTo('stays')} className="btn-ghost">
              See the Residences
            </a>
          </Lit>
        </div>
      </motion.div>

      <div className="relative z-10 border-t border-ivory/10 bg-ink/55 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-8 gap-y-2 px-6 py-4 sm:px-10 lg:px-16">
          <span className="label text-ivory-faint">{hospitality.address}</span>
          <a
            href={hospitality.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="label text-ivory-faint transition-colors duration-300 hover:text-aurum"
          >
            Instagram — {hospitality.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  )
}
