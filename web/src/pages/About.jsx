import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import { useTitle } from '../hooks/useTitle'
import { useBooking } from '../context/BookingContext'

export default function About() {
  useTitle('About us')
  const { openBooking } = useBooking()
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Meet your local team"
        intro="Pharmacy, laboratory and kidney care share one address in Madina. You can speak to a pharmacist, arrange a test or ask about dialysis in one visit."
        image="/assets/team.webp"
        alt="Stable Plus team at the pharmacy counter"
        crumbs={[{ label: 'About us' }]}
      />
      <section className="wrap split">
        <img src="/assets/building.webp" alt="Stable Plus Healthcare building in Madina" />
        <div>
          <small>One address</small>
          <h2>Care under one roof.</h2>
          <p>Stable Plus Healthcare brings the pharmacy, ultrasound, laboratory, kidney centre, medical consultation and nursing enquiries together in Madina, near the Star Oil Filling Station and Ritz Hotel.</p>
          <p>The website helps you ask a question and plan a visit. It does not reserve an appointment or keep clinical records.</p>
          <button className="btn" type="button" onClick={() => openBooking({ serviceId: 'medical-consultation' })}>
            Request a consultation <ArrowRight />
          </button>
        </div>
      </section>
      <section className="wrap page-cta">
        <small>Next</small>
        <h2>See the centre, or get in touch.</h2>
        <p>Photographs of the building are on the facilities page. The address, hours and a message for the team are on the contact page.</p>
        <div className="related">
          <Link className="btn" to="/facilities">Our facilities <ArrowRight /></Link>
          <Link className="btn" to="/contact">Contact <ArrowRight /></Link>
        </div>
      </section>
    </>
  )
}
