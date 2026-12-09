import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export const EASE = [0.16, 1, 0.3, 1]

let pendingSection = null

/**
 * Scroll to a section by id — smooth when the browser honours it,
 * instant when it swallows the animation (some Chromium builds drop
 * smooth scrolls raised from inside an input handler).
 */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  pendingSection = id
  const from = window.scrollY
  const margin = parseFloat(window.getComputedStyle(el).scrollMarginTop) || 0
  const target = from + el.getBoundingClientRect().top - margin
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })

  // The animation never started — land now.
  window.setTimeout(() => {
    if (pendingSection !== id) return
    if (Math.abs(window.scrollY - from) < 4) {
      el.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
  }, 150)

  // The animation was swallowed or cut short — land anyway.
  window.setTimeout(() => {
    if (pendingSection !== id) return
    if (Math.abs(window.scrollY - target) > 8) {
      el.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
  }, 900)
}

/**
 * THE reveal of the system — scrubbed illumination.
 * Nothing "plays" when it enters; it is lit by its position on the
 * scroll, and dims again if you travel back. The page is an instrument.
 */
export function Lit({ children, className = '', as = 'div', lift = 30, soften = true }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start center'],
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.12, 1])
  const y = useTransform(scrollYProgress, [0, 1], [lift, 0])
  const filter = useTransform(scrollYProgress, [0, 1], ['blur(3.5px)', 'blur(0px)'])

  const Tag = motion[as] || motion.div
  return (
    <Tag
      ref={ref}
      style={
        reduced
          ? undefined
          : soften
            ? { opacity, y, filter }
            : { opacity, y }
      }
      className={className}
    >
      {children}
    </Tag>
  )
}

/** A gold seam that draws with the scroll — reversible, like everything else. */
export function Seam({ className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start center'],
  })
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])
  return (
    <motion.div
      ref={ref}
      style={reduced ? undefined : { scaleX }}
      className={`hairline h-px origin-left ${className}`}
    />
  )
}

/** The house seal — chapter number and name, stamped in the ledger. */
export function ChapterSeal({ num, label, className = '', delay = 0 }) {
  return (
    <Lit className={`flex items-center gap-5 ${className}`} lift={16}>
      <span className="label text-aurum">{num}</span>
      <span className="hairline h-px w-14 opacity-70" />
      <span className="label text-ivory-faint">{label}</span>
    </Lit>
  )
}

/** Ledger note down the margin of a chapter. */
export function MarginNote({ children, side = 'left', className = '' }) {
  const pos = side === 'left' ? 'left-5' : 'right-5'
  return (
    <Lit
      lift={0}
      soften={false}
      className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 ${pos} lg:block ${className}`}
    >
      <span className="label vnote text-ivory-faint/70">{children}</span>
    </Lit>
  )
}

/**
 * Poetic type — wrap a word in *asterisks* in your copy and it sets
 * in the house italic. One voice, one emphasis, everywhere.
 */
export function Poetic({ text, className = '' }) {
  const parts = String(text).split(/\*([^*]+)\*/)
  return (
    <span className={className}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <em key={i} className="italic">
            {part}
          </em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  )
}

/**
 * Engraved heading — lit by scroll, warped by velocity.
 * (Warp lives on an inner leaf node so Lit's blur composes cleanly.)
 */
export function Engraved({ text, as = 'h2', className = '', lift = 22 }) {
  return (
    <Lit as={as} className={className} lift={lift}>
      <span className="display warp-text inline-block">
        <Poetic text={text} />
      </span>
    </Lit>
  )
}

/**
 * Image with scroll parallax inside an overflow-hidden frame.
 * `scrub` adds the cinematic settle: blooms from 1.14× and darkened
 * to settled and lit as it crosses the viewport.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  strength = 7,
  eager = false,
  scrub = false,
}) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])
  const scale = useTransform(scrollYProgress, [0, 0.55], [1.14, 1])
  const filter = useTransform(
    scrollYProgress,
    [0, 0.55],
    ['brightness(0.45)', 'brightness(1)'],
  )

  const style = reduced ? undefined : scrub ? { y, scale, filter } : { y }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={style}
        className={`absolute left-0 top-[-9%] h-[118%] w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
