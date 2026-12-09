import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  FiArrowUpRight,
  FiCoffee,
  FiCompass,
  FiCpu,
  FiMap,
  FiMusic,
} from 'react-icons/fi'
import { ChapterSeal, Engraved, Lit, MarginNote, ParallaxImage, Poetic, Seam } from './primitives.jsx'
import { Magnetic } from './fx.jsx'

const ICONS = {
  tech: FiCpu,
  events: FiMusic,
  hospitality: FiCoffee,
  shoes: FiCompass,
  tourist: FiMap,
}

function VoyageRoute({ progress }) {
  const pathLength = useTransform(progress, [0.06, 0.65], [0, 1])
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M 4 82 Q 30 18 52 52 T 96 22"
        fill="none"
        stroke="rgba(212,175,103,0.35)"
        strokeWidth="1.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        style={{ pathLength }}
      />
    </svg>
  )
}

/**
 * Chapters 03–07 — one venture per screen. The story sits on glass,
 * centered and clear; the plate and the drifting engraving keep the art.
 */
export default function Venture({ venture, index }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const contentOpacity = useTransform(scrollYProgress, [0, 0.12, 0.85, 1], [0.35, 1, 1, 0.3])
  const driftY = useTransform(scrollYProgress, [0, 1], ['10%', '-14%'])

  const Icon = ICONS[venture.id] || FiCompass
  const imageFirst = index % 2 === 1

  return (
    <section id={venture.id} ref={ref} className="relative flex min-h-svh flex-col overflow-hidden">
      {venture.id === 'tourist' && <VoyageRoute progress={scrollYProgress} />}

      <Seam className="absolute inset-x-0 top-0 z-20" />

      {/* The engraved word — bleeding off the edge like a stamped cover */}
      <motion.span
        aria-hidden="true"
        style={reduced ? undefined : { y: driftY }}
        className="display pointer-events-none absolute select-none text-[clamp(5rem,20vw,17rem)] leading-none text-ivory/[0.045]"
      >
        <span
          className={`absolute ${
            imageFirst ? 'right-[-0.06em] top-[6%]' : 'left-[-0.06em] top-[6%]'
          }`}
        >
          {venture.discipline}
        </span>
      </motion.span>

      <MarginNote side={imageFirst ? 'right' : 'left'}>
        CH.&nbsp;{venture.num} — {venture.name}
      </MarginNote>

      {/* Plate — full bleed, no side gutter */}
      <div className="relative min-h-[38svh] w-full flex-1">
        <ParallaxImage
          src={venture.image}
          alt={venture.imageAlt}
          className="absolute inset-0"
          strength={8}
          scrub
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink via-ink/50 to-transparent"
        />
      </div>

      {/* The chapter, on a slab that touches both screen edges */}
      <motion.div
        style={reduced ? undefined : { opacity: contentOpacity }}
        className="relative z-10 w-full"
      >
        <div className="cast w-full bg-ink/88 px-6 py-12 text-center sm:px-12 sm:py-14 lg:px-16">
          <div className="mx-auto w-full max-w-3xl">
            <ChapterSeal num={venture.num} label={venture.discipline} className="justify-center" />

            <Engraved
              text={venture.name}
              className="mt-8 text-[clamp(2rem,5vw,3.4rem)] [&>span]:text-center"
            />

            <Lit className="mt-6" lift={16}>
              <p className="display-quote text-[clamp(1.25rem,2.6vw,1.7rem)] text-aurum">
                <Poetic text={`“${venture.line}”`} />
              </p>
            </Lit>

            <Lit className="mt-8" lift={18}>
              <p className="mx-auto max-w-lg text-[0.95rem] leading-[1.95] text-ivory-dim">
                {venture.body}
              </p>
            </Lit>

            <Lit className="mt-10" lift={16}>
              <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3.5">
                {venture.pillars.map((pillar) => (
                  <li key={pillar} className="group/pillar flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-aurum/80 transition-transform duration-500 group-hover/pillar:scale-150"
                    />
                    <span className="label text-ivory-dim transition-colors duration-400 group-hover/pillar:text-ivory">
                      {pillar}
                    </span>
                  </li>
                ))}
              </ul>
            </Lit>

            <Lit className="mt-11 flex justify-center" lift={14}>
              <Magnetic>
                <a
                  href={venture.href}
                  {...(venture.href.startsWith('#')
                    ? {}
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="btn-ghost"
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Visit {venture.name}</span>
                  <FiArrowUpRight className="shrink-0" aria-hidden="true" />
                </a>
              </Magnetic>
            </Lit>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
