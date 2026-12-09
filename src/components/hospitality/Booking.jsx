import { useMemo, useState } from 'react'
import { FiArrowUpRight, FiCheck, FiMail } from 'react-icons/fi'
import { ChapterSeal, Engraved, Lit, MarginNote, Seam } from '../primitives.jsx'
import { hospitality } from '../../data/content.js'

const TODAY = (() => {
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
})()

const EMPTY = {
  room: '2bhk',
  checkIn: '',
  checkOut: '',
  guests: '2',
  name: '',
  email: '',
  phone: '',
  notes: '',
}

function nights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0
  const ms = new Date(checkOut).getTime() - new Date(checkIn).getTime()
  return Math.round(ms / 86400000)
}

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Your name, so we know who hosts.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'A valid email, so the reply reaches you.'
  }
  if (!form.checkIn) errors.checkIn = 'Choose an arrival.'
  if (!form.checkOut) errors.checkOut = 'Choose a departure.'
  if (form.checkIn && form.checkOut && nights(form.checkIn, form.checkOut) < 1) {
    errors.checkOut = 'Departure must be after arrival.'
  }
  return errors
}

function buildMailto(form, room) {
  const stay = nights(form.checkIn, form.checkOut)
  const lines = [
    'Booking request — VENO HOSPITALITY',
    '',
    `Residence: ${room.name} (${room.tag})`,
    `Check-in: ${form.checkIn}`,
    `Check-out: ${form.checkOut}`,
    `Nights: ${stay}`,
    `Guests: ${form.guests}`,
    '',
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Phone: ${form.phone.trim() || '—'}`,
  ]
  if (form.notes.trim()) lines.push('', `Notes: ${form.notes.trim()}`)
  lines.push('', '— Sent from the VENO Hospitality page')
  const subject = `Booking request — ${room.name}, ${form.checkIn} → ${form.checkOut}`
  return `mailto:${hospitality.support}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}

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

/**
 * The guest register. No backend behind the house door — the form is
 * verified here, then handed to the visitor's own mail client, fully
 * composed. Rates are answered personally, never printed.
 */
export default function Booking({ room, onRoomChange }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const selected = useMemo(
    () => hospitality.stays.find((stay) => stay.id === room) || hospitality.stays[0],
    [room],
  )
  const stay = nights(form.checkIn, form.checkOut)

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
    window.location.href = buildMailto(form, selected)
    setSent(true)
  }

  return (
    <section id="booking" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <MarginNote side="right">RATES ANSWERED PERSONALLY — NO CARD REQUIRED</MarginNote>
      <Seam className="absolute inset-x-6 top-0 sm:inset-x-10 lg:inset-x-16" />

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16">
        <ChapterSeal num="03" label="The Register" />

        <Engraved text="Book a *stay*." className="mt-8 text-[clamp(2.1rem,5vw,3.6rem)]" />

        <Lit className="mt-6 max-w-xl" lift={18}>
          <p className="text-[0.95rem] leading-[1.9] text-ivory-dim">
            Tell the house your dates. Your request opens as a ready letter to{' '}
            <span className="text-ivory">{hospitality.support}</span> — we reply personally with
            availability and rates.
          </p>
        </Lit>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <form onSubmit={onSubmit} noValidate className="w-full">
            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Residence" htmlFor="bk-room">
                  <select
                    id="bk-room"
                    className="field"
                    value={room}
                    onChange={(event) => onRoomChange(event.target.value)}
                  >
                    {hospitality.stays.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name} — {option.tag}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Check-in" htmlFor="bk-in" error={errors.checkIn}>
                <input
                  id="bk-in"
                  type="date"
                  className="field"
                  min={TODAY}
                  value={form.checkIn}
                  onChange={set('checkIn')}
                />
              </Field>

              <Field label="Check-out" htmlFor="bk-out" error={errors.checkOut}>
                <input
                  id="bk-out"
                  type="date"
                  className="field"
                  min={form.checkIn || TODAY}
                  value={form.checkOut}
                  onChange={set('checkOut')}
                />
              </Field>

              <Field label="Guests" htmlFor="bk-guests">
                <select id="bk-guests" className="field" value={form.guests} onChange={set('guests')}>
                  {['1', '2', '3', '4', '5', '6'].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === '1' ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Full name" htmlFor="bk-name" error={errors.name}>
                <input
                  id="bk-name"
                  type="text"
                  className="field"
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={set('name')}
                />
              </Field>

              <Field label="Email" htmlFor="bk-email" error={errors.email}>
                <input
                  id="bk-email"
                  type="email"
                  className="field"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={set('email')}
                />
              </Field>

              <Field label="Phone — optional" htmlFor="bk-phone">
                <input
                  id="bk-phone"
                  type="tel"
                  className="field"
                  autoComplete="tel"
                  placeholder="For a faster reply"
                  value={form.phone}
                  onChange={set('phone')}
                />
              </Field>

              <div className="sm:col-span-2">
                <Field label="Notes — optional" htmlFor="bk-notes">
                  <textarea
                    id="bk-notes"
                    rows={3}
                    className="field resize-none"
                    placeholder="Arrival time, occasions, anything the house should know"
                    value={form.notes}
                    onChange={set('notes')}
                  />
                </Field>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button type="submit" className="btn-ghost border-aurum bg-aurum text-ink">
                <FiMail aria-hidden="true" />
                <span>Send Booking Request</span>
                <FiArrowUpRight aria-hidden="true" />
              </button>
              {stay > 0 ? (
                <span className="label text-ivory-faint">
                  {selected.name} · {stay} {stay === 1 ? 'night' : 'nights'} · {form.guests}{' '}
                  guests
                </span>
              ) : null}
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
                  Nothing sent yet? Write to {hospitality.support} directly.
                </p>
              </div>
            ) : null}
          </form>

          {/* The ledger — the room you are writing about */}
          <aside className="relative self-start border border-ivory/10 bg-ink-2/60 p-8 backdrop-blur-sm lg:sticky lg:top-28">
            <span className="hairline absolute inset-x-0 top-0 h-px" aria-hidden="true" />
            <p className="label text-aurum">Your request</p>
            <h3 className="display-med mt-4 text-[clamp(1.5rem,2.4vw,1.9rem)] text-ivory">
              {selected.name}
            </h3>
            <p className="label mt-2 text-ivory-faint">{selected.tag}</p>
            <img
              src={selected.image}
              alt={selected.imageAlt}
              loading="lazy"
              decoding="async"
              className="mt-6 aspect-[4/3] w-full object-cover"
            />
            <ul className="mt-6 space-y-2.5">
              {selected.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-aurum/80" />
                  <span className="label text-ivory-dim">{spec}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-ivory/10 pt-5 text-[0.85rem] leading-[1.8] text-ivory-faint">
              Rates are quoted for your exact dates — nights, guests, and season. Nothing is
              charged from this page.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
