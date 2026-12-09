import { FiInstagram } from 'react-icons/fi'
import { Seam } from '../primitives.jsx'

/**
 * The colophon of a venture's own page. One social door — Instagram —
 * the house address, and the way back to the rest of the house.
 */
export default function Footer({ page }) {
  return (
    <footer className="relative overflow-hidden">
      <Seam className="absolute inset-x-6 top-0 sm:inset-x-10 lg:inset-x-16" />

      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="display text-[clamp(2rem,5vw,3.2rem)] leading-none text-ivory">
              VENO <span className="gilded">{page.gilded}</span>
            </p>
            <p className="label mt-4 text-ivory-faint">{page.address}</p>
          </div>

          <div className="flex flex-col gap-4">
            <a
              href={page.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-ivory-dim transition-colors duration-300 hover:text-aurum"
            >
              <FiInstagram className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="label">{page.instagramHandle}</span>
            </a>
            <a
              href={`mailto:${page.email}`}
              className="label text-ivory-dim transition-colors duration-300 hover:text-aurum"
            >
              {page.email}
            </a>
            <a
              href={`mailto:${page.support}`}
              className="label text-ivory-dim transition-colors duration-300 hover:text-aurum"
            >
              {page.support}
            </a>
            <a
              href="/"
              className="label text-ivory-dim transition-colors duration-300 hover:text-aurum"
            >
              ← The House of Ventures
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-ivory-faint">© {new Date().getFullYear()} VENO — A House of Ventures</p>
          <p className="label text-ivory-faint">{page.colophon}</p>
        </div>
      </div>
    </footer>
  )
}
