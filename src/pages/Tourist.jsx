import { useEffect } from 'react'
import Nav from '../components/subpage/Nav.jsx'
import Hero from '../components/subpage/Hero.jsx'
import Offerings from '../components/subpage/Offerings.jsx'
import Showcase from '../components/subpage/Showcase.jsx'
import Enquiry from '../components/subpage/Enquiry.jsx'
import Footer from '../components/subpage/Footer.jsx'
import { tourist } from '../data/content.js'

/**
 * VENO TOURIST — the voyage desk, reached at #/tourist.
 * Same ink, same two colors, one route and one letter to write.
 */
export default function Tourist() {
  useEffect(() => {
    document.title = 'VENO TOURIST — Tours & Expeditions, Lahore'
    return () => {
      document.title = 'VENO — A House of Ventures'
    }
  }, [])

  return (
    <div className="relative z-10">
      <Nav
        title={tourist.name}
        links={tourist.nav}
        instagram={tourist.instagram}
        instagramHandle={tourist.instagramHandle}
      />
      <main>
        <Hero
          seal={tourist.hero.seal}
          label={tourist.hero.label}
          title={tourist.hero.title}
          line={tourist.line}
          note={tourist.note}
          image={tourist.hero.image}
          imageAlt={tourist.hero.imageAlt}
          actions={tourist.hero.actions}
          strip={tourist.hero.strip}
        />
        <Offerings section={tourist.journeys} />
        <Showcase section={tourist.shogran} />
        <Enquiry config={tourist.enquiry} />
      </main>
      <Footer page={tourist} />
    </div>
  )
}
