import { useState } from 'react'
import { X } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import { facilityGallery } from '../../shared/site.js'
import { useTitle } from '../hooks/useTitle'
import { useBooking } from '../context/BookingContext'

export default function FacilitiesPage() {
  useTitle('Facilities')
  const { openBooking } = useBooking()
  const [active, setActive] = useState(null)

  return (
    <>
      <PageHero
        eyebrow="Our facilities"
        title="Inside Stable Plus"
        intro="Pharmacy, laboratory, ultrasound and the kidney centre share the Madina building. Select a photograph to look more closely, or send an enquiry about that part of the centre."
        image="/assets/building.webp"
        alt="Stable Plus Healthcare building"
        crumbs={[{ label: 'Facilities' }]}
      />
      <section className="wrap" style={{ padding: '72px 0 90px' }}>
        <div className="shots">
          {facilityGallery.map((photo) => (
            <figure key={photo.label}>
              <button type="button" onClick={() => setActive(photo)} style={{ display: 'block', width: '100%' }} aria-label={`Open ${photo.label}`}>
                <img src={photo.image} alt={photo.alt} style={{ borderRadius: 20 }} />
              </button>
              <figcaption>{photo.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      {active ? (
        <dialog open aria-label={active.label} style={{ width: 'min(860px, 94%)' }}>
          <button id="close" type="button" aria-label="Close" onClick={() => setActive(null)}><X /></button>
          <img src={active.image} alt={active.alt} style={{ width: '100%', maxHeight: '70vh', objectFit: 'cover' }} />
          <article>
            <h2>{active.label}</h2>
            <button className="btn" type="button" onClick={() => { setActive(null); openBooking({ serviceId: 'ultrasound' }) }}>Ask about a visit</button>
          </article>
        </dialog>
      ) : null}
    </>
  )
}
