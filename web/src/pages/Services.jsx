import { Link } from 'react-router-dom'
import PageHero from '../components/common/PageHero'
import { services } from '../../shared/site.js'
import { useTitle } from '../hooks/useTitle'

export default function Services() {
  useTitle('Our services')
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="What you can ask about"
        intro="Choose a service to see what the team can help with, then send an enquiry. Availability and fees are confirmed on WhatsApp."
        image="/assets/building.webp"
        alt="Stable Plus Healthcare building"
        crumbs={[{ label: 'Our services' }]}
      />
      <section className="wrap" style={{ padding: '72px 0 90px' }}>
        <div className="hub-list">
          {services.map((service) => (
            <Link key={service.slug} to={service.path}>
              <img src={service.image} alt={service.imageAlt} style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined} />
              <h3>{service.name}</h3>
              <p>{service.intro}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
