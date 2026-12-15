import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { FiArrowUpRight, FiInstagram, FiMenu, FiX } from 'react-icons/fi'
import { EASE } from './primitives.jsx'
import { contact, ventures } from '../data/content.js'

const links = [
  { href: '#house', label: 'The House' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#ceo', label: 'Leadership' },
]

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
          <a
            href="#hero"
            className="display text-xl tracking-[0.08em] text-ivory transition-colors duration-300 hover:text-aurum"
            aria-label="VENO — back to top"
          >
            VENO
          </a>

          <div className="hidden items-center gap-5 md:flex lg:gap-8 xl:gap-10">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="label text-ivory-dim transition-colors duration-300 hover:text-aurum"
              >
                {link.label}
              </a>
            ))}
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`VENO on Instagram — ${contact.instagramHandle}`}
              className="text-ivory-dim transition-colors duration-300 hover:text-aurum"
            >
              <FiInstagram className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
            <a
              href="#trust"
              className="label border border-aurum bg-aurum px-5 py-2.5 text-ink transition-colors duration-300 hover:bg-aurum-light"
            >
              Investors
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="label border border-aurum/40 px-5 py-2.5 text-ivory transition-colors duration-300 hover:border-aurum hover:bg-aurum hover:text-ink"
            >
              Contact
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
              <span className="display text-xl tracking-[0.08em] text-ivory">VENO</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
                <FiX className="h-6 w-6 text-aurum" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-14 flex flex-col gap-7">
              <a
                href="#trust"
                onClick={() => setOpen(false)}
                className="display text-4xl text-aurum"
              >
                Investors
              </a>
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="display text-4xl text-ivory"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-12 border-t border-ivory/10 pt-8">
              <p className="label mb-5 text-ivory-faint">The register</p>
              <div className="flex flex-col gap-4">
                {ventures.map((venture) => (
                  <a
                    key={venture.id}
                    href={`#${venture.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between text-ivory-dim transition-colors duration-300 hover:text-aurum"
                  >
                    <span className="label">{venture.name}</span>
                    <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between text-ivory-dim transition-colors duration-300 hover:text-aurum"
                >
                  <span className="label">{contact.instagramHandle} — Instagram</span>
                  <FiInstagram className="h-4 w-4 text-aurum" aria-hidden="true" />
                </a>
              </div>
            </div>

            <a
              href={`mailto:${contact.email}`}
              onClick={() => setOpen(false)}
              className="btn-ghost mt-auto justify-center"
            >
              Contact the House
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
