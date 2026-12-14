import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import { InstagramIcon } from '../components/common/Icons'
import { site } from '../../shared/site.js'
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
      <section className="wrap" style={{ paddingBottom: 80 }}>
        <small>Find us</small>
        <h2>Visit, call or write.</h2>
        <div className="foot" style={{ color: 'inherit' }}>
          <div>
            <b>{site.place}</b>
            <p>{site.address}</p>
            <a href={site.maps} target="_blank" rel="noopener noreferrer">Open Google Maps ↗</a>
          </div>
          <div>
            <b>Healthcare centre</b>
            <p>{site.hours.centre.join(' · ')}</p>
            <a href={`tel:${site.phones.centre.tel}`}>{site.phones.centre.display}</a>
          </div>
          <div>
            <b>Pharmacy</b>
            <p>{site.hours.pharmacy.join(' · ')}</p>
            <a href={`tel:${site.phones.pharmacy.tel}`}>{site.phones.pharmacy.display}</a>
          </div>
        </div>
        <p className="posts">
          <InstagramIcon />
          <a href={site.instagramProfile} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
          {site.instagram.map((post) => (
            <a key={post.href} href={post.href} target="_blank" rel="noopener noreferrer">{post.label} ↗</a>
          ))}
        </p>
        <p><Link to="/facilities">See the facilities <ArrowRight /></Link></p>
      </section>
    </>
  )
}
