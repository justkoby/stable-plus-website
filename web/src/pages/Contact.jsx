import { MapPin } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import EnquiryForm from '../components/booking/EnquiryForm'
import { site, visitColumns } from '../../shared/site.js'
import VisitHeading from '../components/common/VisitHeading.jsx'
import { useTitle } from '../hooks/useTitle'
import { useBooking } from '../context/BookingContext'

export default function Contact() {
  useTitle('Contact')
  const { openBooking } = useBooking()
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<VisitHeading as="span" />}
        intro={`${site.address}, ${site.place}. Call, open the map, or prepare a message for WhatsApp.`}
        image="/assets/front.webp"
        alt="Front of Stable Plus Healthcare"
        crumbs={[{ label: 'Contact' }]}
      />
      <section className="wrap contact-grid" style={{ padding: '72px 0 90px' }}>
        <div>
          <h2>Hours and numbers.</h2>
          {visitColumns.filter((column) => column.phone).map((column) => (
            <p key={column.title}>
              <b>{column.title}</b><br />
              {column.lines.map((line) => <span key={line}>{line}<br /></span>)}
              <a href={`tel:${column.phone.tel}`}>{column.phone.display}</a>
            </p>
          ))}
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
