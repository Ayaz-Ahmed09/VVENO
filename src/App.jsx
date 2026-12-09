import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { chapters, leaders, ventures } from './data/content.js'
import useActiveChapter from './hooks/useActiveChapter.js'
import Nav from './components/Nav.jsx'
import Thread from './components/Thread.jsx'
import Hero from './components/Hero.jsx'
import Strip from './components/Strip.jsx'
import Manifesto from './components/Manifesto.jsx'
import Portfolio from './components/Portfolio.jsx'
import Venture from './components/Venture.jsx'
import Leader from './components/Leader.jsx'
import Closing from './components/Closing.jsx'
import Trust from './components/Trust.jsx'
import { LightMote, WarpDefs, WarpEngine } from './components/fx.jsx'

// The ink medium arrives after first paint, with the metal chunk.
const InkField = lazy(() => import('./components/ink.jsx').then((m) => ({ default: m.InkField })))

// The guest wing — a whole page behind one hash, like #trust.
const Hospitality = lazy(() => import('./pages/Hospitality.jsx'))

// The voyage desk and the celebration desk — same house, other doors.
const Tourist = lazy(() => import('./pages/Tourist.jsx'))
const EventManagement = lazy(() => import('./pages/EventManagement.jsx'))

const CHAPTER_IDS = chapters.map((chapter) => chapter.id)
const NO_CHAPTERS = []

/** Fine film grain — the paper of the page. */
function Grain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] opacity-[0.055] mix-blend-overlay"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  )
}

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  const trust = hash === '#trust'
  const hosp = hash === '#hospitality' || hash === '#/hospitality'
  const tourist = hash === '#/tourist'
  const events = hash === '#/events'
  const away = trust || hosp || tourist || events
  const active = useActiveChapter(away ? NO_CHAPTERS : CHAPTER_IDS)
  const leftTrust = useRef(false)

  useEffect(() => {
    if (away) {
      leftTrust.current = true
      window.scrollTo(0, 0)
      return
    }
    if (!leftTrust.current || !hash) return
    leftTrust.current = false
    const el = document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView()
  }, [hash, away])

  return (
    <div className="relative bg-ink text-ivory">
      <WarpDefs />
      <WarpEngine />
      <Grain />

      {/* THE INK — one gold substance, behind everything */}
      <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden="true">
        <Suspense fallback={null}>
          <InkField />
        </Suspense>
      </div>

      <LightMote />

      {hosp ? (
        <Suspense fallback={null}>
          <Hospitality />
        </Suspense>
      ) : tourist ? (
        <Suspense fallback={null}>
          <Tourist />
        </Suspense>
      ) : events ? (
        <Suspense fallback={null}>
          <EventManagement />
        </Suspense>
      ) : (
        <>
          <Nav />
          {!trust && <Thread active={active} />}

          {trust ? (
            <Trust />
          ) : (
          <main className="relative z-10">
            <Hero />
            <Strip />
            <Manifesto />
            <Portfolio />
            {ventures.map((venture, i) => (
              <Venture key={venture.id} venture={venture} index={i} />
            ))}
            {leaders.map((leader) => (
              <Leader key={leader.id} leader={leader} />
            ))}
            <Closing />
          </main>
          )}
        </>
      )}
    </div>
  )
}
