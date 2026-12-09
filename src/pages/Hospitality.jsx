import { useEffect, useState } from 'react'
import Nav from '../components/hospitality/Nav.jsx'
import Hero from '../components/hospitality/Hero.jsx'
import Stays from '../components/hospitality/Stays.jsx'
import Standard from '../components/hospitality/Standard.jsx'
import Booking from '../components/hospitality/Booking.jsx'
import Footer from '../components/hospitality/Footer.jsx'
import { scrollToSection } from '../components/primitives.jsx'

/**
 * VENO HOSPITALITY — the guest wing, reached at #hospitality.
 * Same ink, same two colors, one extra door: the reel above the register.
 * The ink field and the paper grain are already laid down by the house.
 */
export default function Hospitality() {
  const [room, setRoom] = useState('2bhk')

  useEffect(() => {
    document.title = 'VENO HOSPITALITY — Stays & Residences, Lahore'
    return () => {
      document.title = 'VENO — A House of Ventures'
    }
  }, [])

  const bookStay = (id) => {
    setRoom(id)
    scrollToSection('booking')
  }

  return (
    <div className="relative z-10">
      <Nav />
      <main>
        <Hero />
        <Stays onBook={bookStay} />
        <Standard />
        <Booking room={room} onRoomChange={setRoom} />
      </main>
      <Footer />
    </div>
  )
}
