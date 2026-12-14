import { MapPin } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import EnquiryForm from '../components/booking/EnquiryForm'
import { site } from '../../shared/site.js'
import { useTitle } from '../hooks/useTitle'
import { useBooking } from '../context/BookingContext'

export default function Contact() {
  useTitle('Contact')
  const { openBooking } = useBooking()
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Visit Stable Plus"
        intro={`${site.address}, ${site.place}. Call, open the map, or prepare a message for WhatsApp.`}
        image="/assets/front.webp"
        alt="Front of Stable Plus Healthcare"
        crumbs={[{ label: 'Contact' }]}
      />
      <section className="wrap contact-grid" style={{ padding: '72px 0 90px' }}>
        <div>
          <h2>Hours and numbers.</h2>
          <p><b>Healthcare centre</b><br />{site.hours.centre[0]}<br />{site.hours.centre[1]}<br />
            <a href={`tel:${site.phones.centre.tel}`}>{site.phones.centre.display}</a>
          </p>
          <p><b>Pharmacy</b><br />{site.hours.pharmacy[0]}<br />{site.hours.pharmacy[1]}<br />
            <a href={`tel:${site.phones.pharmacy.tel}`}>{site.phones.pharmacy.display}</a>
          </p>
          <p><b>WhatsApp</b><br />{site.whatsappDisplay}</p>
          <p><a className="icon-link" href={site.maps} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /> Open Google Maps</a></p>
          <button className="btn" type="button" onClick={() => openBooking({ serviceId: 'ultrasound' })}>Book an appointment</button>
        </div>
        <div>
          <h2>Send an enquiry.</h2>
          <EnquiryForm kind="contact" />
        </div>
      </section>
    </>
  )
}
