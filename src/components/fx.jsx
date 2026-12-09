import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'

/** True only on devices where hover tricks are honest. */
export function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setFine(window.matchMedia(FINE_POINTER).matches && !reduced)
  }, [])
  return fine
}

/**
 * THE GLASS — Apple's Liquid Glass, in the house's two colors.
 *
 * iOS 26: translucent material, real-time specular highlights that react
 * to movement; a bright top rim line is what makes a panel read as glass.
 * iOS 27 (the readability release): diffuse complex content harder,
 * darken the edge, brighten the specular.
 *
 * Here: heavy frost (readability first), a darkened outer edge, a bright
 * specular rim that ROTATES TOWARD YOUR POINTER (interactive shine at the
 * borders), and the warm gold bounce of the house at the base.
 */
export function Glass({ children, className = '', as = 'div' }) {
  const ref = useRef(null)
  const fine = useFinePointer()

  const onMove = (event) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    // the shine swings toward the hand
    const angle = Math.atan2(y - 0.5, x - 0.5)
    el.style.setProperty('--shine-angle', `${angle}rad`)
    el.style.setProperty('--shine-x', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--shine-y', `${(y * 100).toFixed(1)}%`)
    el.style.setProperty('--shine-strength', '1')
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--shine-strength', '0.35')
  }

  const Tag = as
  return (
    <Tag
      ref={ref}
      onPointerMove={fine ? onMove : undefined}
      onPointerLeave={fine ? onLeave : undefined}
      className={`glass w-full max-w-none self-stretch rounded-none ${className}`}
    >
      {children}
    </Tag>
  )
}

/** The single displacement field all engraved type shares. */
export function WarpDefs() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
      width="0"
      height="0"
    >
      <defs>
        <filter id="ink-warp" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.011 0.021"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            id="ink-warp-map"
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  )
}

/**
 * The motion engine. Reads scroll + pointer velocity into two global
 * values: the displacement `scale` (soft — type must stay readable)
 * and `--breath` (the variable cut). Event-driven rAF: sleeps at rest.
 */
export function WarpEngine() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.matchMedia('(max-width: 767px)').matches
    const map = document.getElementById('ink-warp-map')
    if (reduced || small || !map) return undefined

    const root = document.documentElement
    let scale = 0
    let target = 0
    let raf = 0
    let running = false
    let lastScroll = window.scrollY
    let lastPX = 0
    let lastPY = 0

    const tick = () => {
      target *= 0.85
      scale += (target - scale) * 0.18
      if (scale < 0.03 && target < 0.03) {
        map.setAttribute('scale', '0')
        root.style.setProperty('--breath', '330')
        running = false
        return
      }
      map.setAttribute('scale', scale.toFixed(2))
      root.style.setProperty('--breath', String(Math.round(330 + Math.min(scale, 6) * 10)))
      raf = requestAnimationFrame(tick)
    }

    const ensure = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScroll)
      lastScroll = window.scrollY
      target = Math.min(6.5, target + dy * 0.22)
      ensure()
    }

    const onMove = (event) => {
      const dx = event.clientX - lastPX
      const dy = event.clientY - lastPY
      lastPX = event.clientX
      lastPY = event.clientY
      target = Math.min(6.5, target + Math.min(Math.hypot(dx, dy) * 0.02, 1))
      root.style.setProperty('--mx', `${event.clientX}px`)
      root.style.setProperty('--my', `${event.clientY}px`)
      ensure()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return null
}

/** You bring the light — a soft gold field that follows the hand. */
export function LightMote() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] mix-blend-screen"
      style={{
        background:
          'radial-gradient(560px circle at var(--mx, 50%) var(--my, 42%), rgba(212,175,103,0.055), rgba(212,175,103,0.016) 36%, transparent 62%)',
      }}
    />
  )
}

/** Buttons that lean toward the pointer. Desktop only, reset on leave. */
export function Magnetic({ children, strength = 0.28, className = '' }) {
  const ref = useRef(null)
  const fine = useFinePointer()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 170, damping: 16, mass: 0.2 })
  const sy = useSpring(y, { stiffness: 170, damping: 16, mass: 0.2 })

  const onMove = (event) => {
    if (!fine || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={fine ? { x: sx, y: sy } : undefined}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}

/** Gentle 3D lean on hover — portraits and cards. */
export function Tilt({ children, max = 5, className = '' }) {
  const ref = useRef(null)
  const fine = useFinePointer()
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const srx = useSpring(rotateX, { stiffness: 160, damping: 18 })
  const sry = useSpring(rotateY, { stiffness: 160, damping: 18 })

  const onMove = (event) => {
    if (!fine || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(px * max * 2)
    rotateX.set(-py * max * 2)
  }
  const onLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={className} style={{ perspective: 1000 }}>
      <motion.div style={fine ? { rotateX: srx, rotateY: sry } : undefined}>{children}</motion.div>
    </div>
  )
}
