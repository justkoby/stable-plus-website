import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import { getService } from '../../shared/site.js'
import { useTitle } from '../hooks/useTitle'
import { useBooking } from '../context/BookingContext'
import NotFound from './NotFound'

export default function ServicePage() {
  const { slug } = useParams()
  const service = getService(slug)
  const { openBooking } = useBooking()
  useTitle(service ? service.name : 'Page not found')
  if (!service || service.slug === 'health-screening') return <NotFound />

  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.headline}
        intro={service.intro}
        image={service.image}
        alt={service.imageAlt}
        position={service.imagePosition}
        crumbs={[{ label: 'Our services', to: '/services' }, { label: service.name }]}
      />
      <section className="wrap split">
        <div>
          <small>Available to enquire about</small>
          <h2>Talk to the team first.</h2>
          <ul className="offerings">
            {service.offerings.map((item) => <li key={item.id}>{item.name}</li>)}
          </ul>
          <button className="btn" type="button" onClick={() => openBooking({ serviceId: service.slug })}>
            {service.dated ? 'Request an appointment' : 'Send a pharmacy enquiry'} <ArrowRight />
          </button>
        </div>
        <img src={service.gallery[0].src} alt={service.gallery[0].alt} />
      </section>
      <section className="wrap" style={{ paddingBottom: 40 }}>
        <div className="shots">
          {service.gallery.map((photo) => (
            <figure key={photo.src}>
              <img src={photo.src} alt={photo.alt} />
            </figure>
          ))}
        </div>
      </section>
      <section className="wrap faqs" style={{ padding: '20px 0 80px' }}>
        <small>Questions</small>
        <h2>Before you visit.</h2>
        {service.faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <h2 style={{ marginTop: 48 }}>Related services</h2>
        <div className="related">
          {service.related.map((slug) => {
            const related = getService(slug)
            return <Link key={slug} className="icon-link" to={related.path}>{related.name} <ChevronRight aria-hidden="true" /></Link>
          })}
        </div>
      </section>
    </>
  )
}
