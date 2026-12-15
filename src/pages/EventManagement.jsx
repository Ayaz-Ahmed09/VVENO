import { useEffect } from 'react'
import Nav from '../components/subpage/Nav.jsx'
import Hero from '../components/subpage/Hero.jsx'
import Offerings from '../components/subpage/Offerings.jsx'
import Showcase from '../components/subpage/Showcase.jsx'
import Manager from '../components/subpage/Manager.jsx'
import Enquiry from '../components/subpage/Enquiry.jsx'
import Footer from '../components/subpage/Footer.jsx'
import { events } from '../data/content.js'

/**
 * VENO EVENT MANAGEMENT — the celebration desk, reached at #/events.
 * Same ink, same two colors, one card, one table, one letter to write.
 */
export default function EventManagement() {
  useEffect(() => {
    document.title = 'VENO EVENT MANAGEMENT — Weddings, Parties & MICE, Lahore'
    return () => {
      document.title = 'VENO — A House of Ventures'
    }
  }, [])

  return (
    <div className="relative z-10">
      <Nav
        title={events.name}
        links={events.nav}
        instagram={events.instagram}
        instagramHandle={events.instagramHandle}
      />
      <main>
        <Hero
          seal={events.hero.seal}
          label={events.hero.label}
          title={events.hero.title}
          line={events.line}
          note={events.note}
          image={events.hero.image}
          imageAlt={events.hero.imageAlt}
          actions={events.hero.actions}
          strip={events.hero.strip}
        />
        <Offerings section={events.services} />
        <Showcase section={events.launch} />
        <Manager manager={events.manager} />
        <Enquiry config={events.enquiry} />
      </main>
      <Footer page={events} />
    </div>
  )
}
