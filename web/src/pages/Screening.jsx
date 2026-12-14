import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/common/PageHero'
import EnquiryForm from '../components/booking/EnquiryForm'
import { communityGallery, screeningAudiences } from '../../shared/site.js'
import { useTitle } from '../hooks/useTitle'

export default function Screening() {
  useTitle('Health screening')
  const [audience, setAudience] = useState(screeningAudiences[0])

  return (
    <>
      <PageHero
        eyebrow="Health screening"
        title="Bringing healthcare closer to your community"
        intro="Enquire about screening for an individual, a company, a church, a school or a community group. Stable Plus confirms what can be arranged, and the fee."
        image="/assets/event.webp"
        alt="Outdoor outreach tent in front of Stable Plus"
        crumbs={[{ label: 'Our services', to: '/services' }, { label: 'Health screening' }]}
      />
      <section className="wrap" style={{ paddingTop: 72 }}>
        <small>Who it is for</small>
        <h2>Tell us who you are asking for.</h2>
        <p>These are enquiry options, pending confirmation from Stable Plus. They are not fixed packages, and they are not a promise of a free service.</p>
        <div className="audience">
          {screeningAudiences.map((item) => (
            <button key={item} type="button" className={audience === item ? 'on' : undefined} onClick={() => setAudience(item)}>{item}</button>
          ))}
        </div>
        <div className="contact-grid">
          <div>
            <p>A screening enquiry is for people and organisations who want to plan a session. A community partnership, including any outreach the centre chooses to support, is a separate request.</p>
            <p><Link to="/community-impact">See previous outreach and partnership requests</Link></p>
          </div>
          <EnquiryForm id="screening-form" kind="screening" audience={audience} />
        </div>
      </section>
      <section className="wrap" style={{ padding: '20px 0 90px' }}>
        <small>Earlier activity</small>
        <h2>Photographs from previous outreach.</h2>
        <p>These images show earlier community activity. They are not upcoming events.</p>
        <div className="shots">
          {communityGallery.slice(0, 3).map((photo) => (
            <figure key={photo.image}>
              <img src={photo.image} alt={photo.alt} />
              <figcaption>{photo.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}
