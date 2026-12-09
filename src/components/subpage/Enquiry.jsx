import { useState } from 'react'
import { FiArrowUpRight, FiCheck, FiMail } from 'react-icons/fi'
import { ChapterSeal, Engraved, Lit, MarginNote, Seam } from '../primitives.jsx'

const Field = ({ label, error, children, htmlFor }) => (
  <div>
    <label htmlFor={htmlFor} className="label mb-2.5 block text-ivory-faint">
      {label}
    </label>
    {children}
    {error ? (
      <p role="alert" className="label mt-2 text-aurum">
        {error}
      </p>
    ) : null}
  </div>
)

function validate(form) {
  const errors = {}
  if (!form.select) errors.select = 'Choose one, so the letter reaches the right desk.'
  if (!form.name.trim()) errors.name = 'Your name, so we know who to reply.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'A valid email, so the reply reaches you.'
  }
  return errors
}

function buildMailto(form, config) {
  const lines = [
    `Enquiry — ${config.pageName}`,
    '',
    `${config.selectLabel}: ${form.select}`,
    `${config.dateLabel}: ${form.date || '—'}`,
    `${config.countLabel}: ${form.count}`,
    '',
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Phone: ${form.phone.trim() || '—'}`,
  ]
  if (form.notes.trim()) lines.push('', `Notes: ${form.notes.trim()}`)
  lines.push('', `— Sent from the ${config.pageName} page`)
  return `mailto:${config.email}?subject=${encodeURIComponent(
    config.subject,
  )}&body=${encodeURIComponent(lines.join('\n'))}`
}

/**
 * The enquiry desk. No backend behind the house door — the form is
 * verified here, then handed to the visitor's own mail client, fully
 * composed. Rates are answered personally, never printed.
 */
export default function Enquiry({ config }) {
  const [form, setForm] = useState({
    select: '',
    date: '',
    count: config.countDefault,
    name: '',
    email: '',
    phone: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (key) => (event) => {
    const value = event.target.value
    setForm((prev) => ({ ...prev, [key]: value }))
    setSent(false)
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const next = validate(form)
    setErrors(next)
    if (Object.keys(next).length > 0) return
    window.location.href = buildMailto(form, config)
    setSent(true)
  }

  return (
    <section id={config.id} className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <MarginNote side="right">{config.margin}</MarginNote>
      <Seam className="absolute inset-x-6 top-0 sm:inset-x-10 lg:inset-x-16" />

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16">
        <ChapterSeal num={config.seal} label={config.label} />

        <Engraved text={config.heading} className="mt-8 text-[clamp(2.1rem,5vw,3.6rem)]" />

        <Lit className="mt-6 max-w-xl" lift={18}>
          <p className="text-[0.95rem] leading-[1.9] text-ivory-dim">{config.body}</p>
        </Lit>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <form onSubmit={onSubmit} noValidate className="w-full">
            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label={config.selectLabel} htmlFor="en-select" error={errors.select}>
                  <select id="en-select" className="field" value={form.select} onChange={set('select')}>
                    <option value="">Choose one…</option>
                    {config.selectOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label={config.dateLabel} htmlFor="en-date">
                <input
                  id="en-date"
                  type="date"
                  className="field"
                  value={form.date}
                  onChange={set('date')}
                />
              </Field>

              <Field label={config.countLabel} htmlFor="en-count">
                <select id="en-count" className="field" value={form.count} onChange={set('count')}>
                  {config.countOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Full name" htmlFor="en-name" error={errors.name}>
                <input
                  id="en-name"
                  type="text"
                  className="field"
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={set('name')}
                />
              </Field>

              <Field label="Email" htmlFor="en-email" error={errors.email}>
                <input
                  id="en-email"
                  type="email"
                  className="field"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={set('email')}
                />
              </Field>

              <Field label="Phone — optional" htmlFor="en-phone">
                <input
                  id="en-phone"
                  type="tel"
                  className="field"
                  autoComplete="tel"
                  placeholder="For a faster reply"
                  value={form.phone}
                  onChange={set('phone')}
                />
              </Field>

              <div className="sm:col-span-2">
                <Field label="Notes — optional" htmlFor="en-notes">
                  <textarea
                    id="en-notes"
                    rows={3}
                    className="field resize-none"
                    placeholder="Dates, numbers, anything else the house should know"
                    value={form.notes}
                    onChange={set('notes')}
                  />
                </Field>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button type="submit" className="btn-ghost border-aurum bg-aurum text-ink">
                <FiMail aria-hidden="true" />
                <span>{config.submitLabel}</span>
                <FiArrowUpRight aria-hidden="true" />
              </button>
              <span className="label text-ivory-faint">
                {form.select ? form.select : 'Choose a journey'} · {form.count}
              </span>
            </div>

            {sent ? (
              <div
                role="status"
                className="mt-8 border border-aurum/40 bg-ink-2/70 px-6 py-5 backdrop-blur-sm"
              >
                <p className="flex items-center gap-3 text-ivory">
                  <FiCheck className="shrink-0 text-aurum" aria-hidden="true" />
                  Your letter is drafted in your mail app — press send there and the house
                  replies with rates.
                </p>
                <p className="label mt-3 text-ivory-faint">
                  Nothing sent yet? Write to {config.email} directly.
                </p>
              </div>
            ) : null}
          </form>

          {/* The ledger — the thing you are writing about */}
          <aside className="relative self-start border border-ivory/10 bg-ink-2/60 p-8 backdrop-blur-sm lg:sticky lg:top-28">
            <span className="hairline absolute inset-x-0 top-0 h-px" aria-hidden="true" />
            <p className="label text-aurum">Your enquiry</p>
            <h3 className="display-med mt-4 text-[clamp(1.5rem,2.4vw,1.9rem)] text-ivory">
              {config.ledger.title}
            </h3>
            <div
              className="mt-6 overflow-hidden border border-ivory/10"
              style={{ aspectRatio: config.ledger.imageRatio }}
            >
              <img
                src={config.ledger.image}
                alt={config.ledger.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <ul className="mt-6 space-y-2.5">
              {config.ledger.lines.map((line) => (
                <li key={line} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-aurum/80" />
                  <span className="label text-ivory-dim">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-ivory/10 pt-5 text-[0.85rem] leading-[1.8] text-ivory-faint">
              {config.ledger.note}
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
