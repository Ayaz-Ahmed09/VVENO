import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { FiInstagram, FiMenu, FiX } from 'react-icons/fi'
import { EASE, scrollToSection } from '../primitives.jsx'
import { hospitality } from '../../data/content.js'

/**
 * The guest wing's own ledger — the house wordmark, three anchors,
 * and the one outward door: Instagram.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 48)
  })

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const goTo = (id) => (event) => {
    event.preventDefault()
    setOpen(false)
    scrollToSection(id)
  }

  const links = [
    { id: 'stays', label: 'The Stays' },
    { id: 'standard', label: 'The Standard' },
    { id: 'booking', label: 'Book a Stay' },
  ]

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled
            ? 'border-b border-ivory/10 bg-ink/80 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-[100rem] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          <div className="flex items-baseline gap-4 sm:gap-5">
            <a
              href="/"
              className="label text-ivory-dim transition-colors duration-300 hover:text-aurum"
            >
              ← VENO
            </a>
            <span aria-hidden="true" className="hidden h-3 w-px bg-ivory/25 sm:block" />
            <span className="display text-lg tracking-[0.14em] text-ivory sm:text-xl">
              HOSPITALITY
            </span>
          </div>

          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={goTo(link.id)}
                className="label text-ivory-dim transition-colors duration-300 hover:text-aurum"
              >
                {link.label}
              </a>
            ))}
            <a
              href={hospitality.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`VENO Hospitality on Instagram — ${hospitality.instagramHandle}`}
              className="text-ivory-dim transition-colors duration-300 hover:text-aurum"
            >
              <FiInstagram className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2.5 md:hidden"
            aria-label="Open menu"
          >
            <span className="label text-ivory-dim">Menu</span>
            <FiMenu className="h-5 w-5 text-aurum" aria-hidden="true" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink/98 px-6 py-6 backdrop-blur-lg md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="flex h-10 items-center justify-between">
              <span className="display text-lg tracking-[0.14em] text-ivory">HOSPITALITY</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
                <FiX className="h-6 w-6 text-aurum" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-14 flex flex-col gap-7">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={goTo(link.id)}
                  className="display text-4xl text-ivory"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href={hospitality.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="label mt-12 flex items-center gap-3 border-t border-ivory/10 pt-8 text-ivory-dim"
            >
              <FiInstagram className="h-4 w-4 text-aurum" aria-hidden="true" />
              {hospitality.instagramHandle} — Instagram
            </a>

            <a href="/" className="btn-ghost mt-auto justify-center">
              Back to the House
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
