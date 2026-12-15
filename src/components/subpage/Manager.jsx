import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiArrowUpRight, FiFileText, FiMail, FiPhone, FiX } from 'react-icons/fi'
import {
  ChapterSeal,
  EASE,
  Engraved,
  Lit,
  MarginNote,
  Seam,
  scrollToSection,
} from '../primitives.jsx'

function ResumeSection({ title, children }) {
  return (
    <section className="mt-12 border-t border-ivory/10 pt-7">
      <h3 className="label text-aurum">{title}</h3>
      {children}
    </section>
  )
}

function ResumeDialog({ manager, onClose, onEnquire }) {
  const dialogRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <motion.dialog
      ref={dialogRef}
      aria-labelledby="manager-resume-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.25 }}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-ivory [&::backdrop]:bg-transparent"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-ink/85 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={reduced ? { opacity: 0 } : { x: '100%' }}
        animate={reduced ? { opacity: 1 } : { x: 0 }}
        exit={reduced ? { opacity: 0 } : { x: '100%' }}
        transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
        className="absolute inset-y-0 right-0 flex w-full max-w-3xl flex-col border-l border-aurum/20 bg-ink shadow-2xl"
      >
        <header className="flex items-center justify-between gap-5 border-b border-ivory/10 px-6 py-5 sm:px-10 lg:px-14">
          <div className="min-w-0">
            <p className="label truncate text-aurum">Professional résumé</p>
            <h2 id="manager-resume-title" className="display-med mt-1.5 text-2xl text-ivory">
              {manager.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close résumé"
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/15 text-ivory-dim transition-colors duration-300 hover:border-aurum hover:text-aurum"
          >
            <FiX className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-14 pt-9 sm:px-10 lg:px-14">
          <p className="label leading-relaxed text-ivory-faint">{manager.role}</p>

          <div className="mt-7 flex flex-col gap-3 border-y border-ivory/10 py-5 sm:flex-row sm:flex-wrap sm:gap-x-7">
            <a
              href={`mailto:${manager.email}`}
              className="flex min-w-0 items-center gap-2.5 text-sm text-ivory-dim transition-colors duration-300 hover:text-aurum"
            >
              <FiMail className="shrink-0 text-aurum" aria-hidden="true" />
              <span className="break-all">{manager.email}</span>
            </a>
            <a
              href={`tel:${manager.phoneHref}`}
              className="flex items-center gap-2.5 text-sm text-ivory-dim transition-colors duration-300 hover:text-aurum"
            >
              <FiPhone className="shrink-0 text-aurum" aria-hidden="true" />
              {manager.phone}
            </a>
          </div>

          <p className="mt-8 text-[0.98rem] leading-[1.9] text-ivory-dim">{manager.summary}</p>

          <ResumeSection title="Work experience">
            <ol className="mt-8 space-y-10">
              {manager.experience.map((job) => (
                <li
                  key={`${job.organization}-${job.role}`}
                  className="relative border-l border-aurum/25 pl-6 sm:pl-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[4px] top-2 h-[7px] w-[7px] rotate-45 bg-aurum"
                  />
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h4 className="display-med text-[1.45rem] text-ivory">{job.role}</h4>
                    <p className="shrink-0 font-mono text-[0.67rem] uppercase tracking-[0.1em] text-aurum">
                      {job.period}
                    </p>
                  </div>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-ivory-dim">
                    {job.organization} · {job.location}
                  </p>
                  {job.details.length ? (
                    <ul className="mt-5 space-y-2.5">
                      {job.details.map((detail) => (
                        <li key={detail} className="flex gap-3 text-sm leading-[1.75] text-ivory-dim">
                          <span
                            aria-hidden="true"
                            className="mt-[0.68rem] h-1 w-1 shrink-0 rotate-45 bg-aurum/70"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ol>
          </ResumeSection>

          <ResumeSection title="Education & training">
            <div className="mt-7 space-y-7">
              {manager.education.map((entry) => (
                <article key={entry.qualification}>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h4 className="display-med text-[1.25rem] leading-snug text-ivory">
                      {entry.qualification}
                    </h4>
                    <p className="shrink-0 font-mono text-[0.67rem] uppercase tracking-[0.1em] text-aurum">
                      {entry.period}
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-ivory-dim">
                    {entry.school}
                    {entry.location ? ` · ${entry.location}` : ''}
                  </p>
                </article>
              ))}
            </div>
          </ResumeSection>

          <ResumeSection title="Language skills">
            <dl className="mt-7 grid gap-6 sm:grid-cols-2">
              {manager.languages.map((language) => (
                <div key={language.name} className="border-t border-ivory/10 pt-4">
                  <dt className="display-med text-xl text-ivory">{language.name}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ivory-dim">{language.detail}</dd>
                </div>
              ))}
            </dl>
          </ResumeSection>

          <ResumeSection title="Skills">
            <ul className="mt-6 flex flex-wrap gap-3">
              {manager.skills.map((skill) => (
                <li key={skill} className="border border-ivory/10 px-4 py-2.5 text-sm text-ivory-dim">
                  {skill}
                </li>
              ))}
            </ul>
          </ResumeSection>

          <ResumeSection title="Hobbies & interests">
            <p className="mt-5 text-sm text-ivory-dim">{manager.interests.join(' · ')}</p>
          </ResumeSection>

          <div className="mt-12 border-t border-aurum/25 pt-8">
            <button
              type="button"
              onClick={onEnquire}
              className="btn-ghost border-aurum bg-aurum text-ink hover:text-ink"
            >
              <span>{manager.enquiryLabel}</span>
              <FiArrowUpRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.dialog>
  )
}

/** The manager's introduction, with the full résumé kept one deliberate click away. */
export default function Manager({ manager }) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef(null)
  const restoreFocus = useRef(true)
  const reduced = useReducedMotion()

  const closeResume = () => {
    restoreFocus.current = true
    setOpen(false)
  }

  const openEnquiry = () => {
    restoreFocus.current = false
    setOpen(false)
    window.setTimeout(() => scrollToSection('enquiry'), reduced ? 0 : 500)
  }

  return (
    <section id={manager.id} className="relative scroll-mt-20 py-24 sm:py-32">
      <MarginNote side="left">{manager.margin}</MarginNote>
      <Seam className="absolute inset-x-6 top-0 sm:inset-x-10 lg:inset-x-16" />

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20">
          <div>
            <ChapterSeal num={manager.seal} label={manager.label} />
            <Engraved text={manager.heading} className="mt-8 text-[clamp(2.1rem,5vw,3.6rem)]" />
            <Lit className="mt-6" lift={18}>
              <p className="max-w-xl text-[0.95rem] leading-[1.9] text-ivory-dim">{manager.body}</p>
            </Lit>

            <Lit className="mt-10 max-w-xl" lift={14}>
              <dl className="border-t border-ivory/10">
                {manager.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-1.5 border-b border-ivory/10 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-5"
                  >
                    <dt className="label text-ivory-faint">{fact.label}</dt>
                    <dd className="text-sm text-ivory-dim sm:text-right">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Lit>
          </div>

          <Lit className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none" lift={22}>
            <article className="relative border border-ivory/10 bg-ink-2/60 p-6 backdrop-blur-sm sm:p-8">
              <span className="hairline absolute inset-x-0 top-0 h-px" aria-hidden="true" />
              <div className="flex items-center justify-between gap-4">
                <p className="label text-aurum">{manager.folio}</p>
                <p className="label text-ivory-faint">{manager.reference}</p>
              </div>

              <div className="mt-8 grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-6">
                <div className="border border-aurum/35 bg-ink p-1.5">
                  <img
                    src={manager.portrait}
                    alt={manager.portraitAlt}
                    width="250"
                    height="250"
                    loading="lazy"
                    decoding="async"
                    className="aspect-square h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="display-med text-[clamp(1.8rem,4vw,2.65rem)] text-ivory">
                    {manager.name}
                  </h3>
                  <p className="label mt-3 leading-[1.8] text-ivory-faint">{manager.role}</p>
                </div>
              </div>

              <button
                ref={triggerRef}
                type="button"
                onClick={() => {
                  restoreFocus.current = true
                  setOpen(true)
                }}
                className="btn-ghost mt-8 w-full justify-center gap-2 px-3 text-[0.6rem] tracking-[0.14em] sm:gap-3 sm:px-5 sm:text-[0.65rem] sm:tracking-[0.2em]"
                aria-haspopup="dialog"
              >
                <FiFileText aria-hidden="true" />
                <span>{manager.resumeLabel}</span>
                <FiArrowUpRight aria-hidden="true" />
              </button>

              <div className="mt-7 space-y-3 border-t border-ivory/10 pt-6">
                <a
                  href={`mailto:${manager.email}`}
                  className="flex min-w-0 items-center gap-2.5 text-sm text-ivory-dim transition-colors duration-300 hover:text-aurum"
                >
                  <FiMail className="shrink-0 text-aurum" aria-hidden="true" />
                  <span className="break-all">{manager.email}</span>
                </a>
                <a
                  href={`tel:${manager.phoneHref}`}
                  className="flex items-center gap-2.5 text-sm text-ivory-dim transition-colors duration-300 hover:text-aurum"
                >
                  <FiPhone className="shrink-0 text-aurum" aria-hidden="true" />
                  {manager.phone}
                </a>
              </div>
            </article>
          </Lit>
        </div>
      </div>

      <AnimatePresence
        onExitComplete={() => {
          if (restoreFocus.current) triggerRef.current?.focus({ preventScroll: true })
        }}
      >
        {open ? (
          <ResumeDialog
            key="manager-resume"
            manager={manager}
            onClose={closeResume}
            onEnquire={openEnquiry}
          />
        ) : null}
      </AnimatePresence>
    </section>
  )
}
