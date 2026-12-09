import { FiArrowLeft, FiArrowUpRight, FiMail } from 'react-icons/fi'
import SignatureFrame from './SignatureFrame.jsx'
import { contact, leaders, ventures } from '../data/content.js'

const refusals = [
  'We will not quote a return we have not earned.',
  'We will not borrow another house’s credibility and call it ours.',
  'We will not take a business we are unwilling to steward.',
  'We will not hurry a yes. A clear no is also a form of trust.',
]

const steps = [
  {
    num: '01',
    title: 'Write, don’t perform.',
    body: 'Send a plain letter: what you are building, why it should carry this name, and what you need from the house. No theatre.',
  },
  {
    num: '02',
    title: 'We read it as stewards.',
    body: 'Arslan holds the decision. Ayaz holds the systems. If the work meets the standard, we meet — slowly, and in person when distance allows.',
  },
  {
    num: '03',
    title: 'The name is the collateral.',
    body: 'Capital, a company, or a new business is taken in only if we will still be proud of it when the founders are gone. That is the whole test.',
  },
]

/**
 * The trust page — for anyone who would invest, or build a new business, beside the name.
 * No borrowed numbers. The proof is the standard, the people, and the five doors already standing.
 */
export default function Trust() {
  return (
    <article className="relative min-h-svh bg-ink/94 text-ivory">
      <div className="mx-auto max-w-5xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-10">
        <a
          href="#hero"
          className="label inline-flex min-h-11 items-center gap-2.5 text-ivory-dim transition-colors duration-300 hover:text-aurum"
        >
          <FiArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Return to the house
        </a>

        <p className="label cast mt-12 text-aurum">For those who would build with us</p>
        <h1 className="display cast mt-6 max-w-3xl text-[clamp(2.8rem,7vw,5.4rem)] text-ivory">
          The trust of the house.
        </h1>
        <p className="cast mt-8 max-w-2xl text-[1.05rem] leading-[1.9] text-ivory-dim">
          VENO is a holding company in Lahore. We keep five businesses under one name —
          technology, celebration, rest, the road, and the voyage. If you would put
          capital beside that name, or bring a new business into the house, read this
          before you write.
        </p>

        <div className="mt-16 grid gap-10 border-t border-aurum/30 pt-12 md:grid-cols-2">
          {leaders.map((leader) => (
            <div key={leader.id} className="text-center">
              <SignatureFrame src={leader.portrait} alt={leader.portraitAlt} sign={leader.signOff} />
              <p className="label cast mt-8 text-ivory">{leader.name}</p>
              <p className="label cast mt-2 text-aurum">{leader.role}</p>
            </div>
          ))}
        </div>

        <section className="mt-20" aria-labelledby="refusals">
          <h2 id="refusals" className="display cast text-[clamp(2rem,4vw,3rem)]">
            What we will not pretend.
          </h2>
          <ul className="mt-8 space-y-5">
            {refusals.map((line) => (
              <li key={line} className="flex gap-4 border-t border-ivory/15 pt-5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-aurum" />
                <p className="cast text-[1.02rem] leading-[1.85] text-ivory-dim">{line}</p>
              </li>
            ))}
          </ul>
          <p className="cast mt-8 max-w-2xl text-sm leading-[1.9] text-ivory-faint">
            This page carries no assets under management, no promised yield, and no
            registration number we would have to invent. Trust here is a practice, not a
            badge.
          </p>
        </section>

        <section className="mt-20" aria-labelledby="taken">
          <h2 id="taken" className="display cast text-[clamp(2rem,4vw,3rem)]">
            How a new business is taken in.
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.num}>
                <p className="label text-aurum">{step.num}</p>
                <h3 className="display cast mt-4 text-2xl text-ivory">{step.title}</h3>
                <p className="cast mt-3 text-[0.95rem] leading-[1.85] text-ivory-dim">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20" aria-labelledby="doors">
          <h2 id="doors" className="display cast text-[clamp(2rem,4vw,3rem)]">
            The five doors already standing.
          </h2>
          <ul className="mt-8">
            {ventures.map((venture) => (
              <li key={venture.id} className="border-t border-ivory/15">
                <a
                  href={venture.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-16 items-center justify-between gap-4 py-4"
                >
                  <span className="display cast text-[clamp(1.3rem,2.5vw,1.8rem)] text-ivory transition-colors duration-300 group-hover:text-aurum">
                    {venture.name}
                  </span>
                  <span className="label hidden text-ivory-faint sm:inline">{venture.discipline}</span>
                  <FiArrowUpRight className="h-4 w-4 shrink-0 text-aurum" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20 border-t border-aurum/35 pt-12 text-center">
          <p className="display-quote cast text-[clamp(1.4rem,3vw,2rem)] text-ivory">
            If the standard is yours, the door is open.
          </p>
          <a
            href={`mailto:${contact.email}?subject=Building%20with%20VENO`}
            className="btn-ghost mx-auto mt-10"
          >
            <FiMail className="h-4 w-4" aria-hidden="true" />
            {contact.email}
          </a>
          <p className="label cast mt-6 text-ivory-faint">{contact.city}</p>
        </section>
      </div>
    </article>
  )
}
