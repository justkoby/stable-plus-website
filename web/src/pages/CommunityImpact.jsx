import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, X } from 'lucide-react'
import PageHero from '../components/common/PageHero'
import EnquiryForm from '../components/booking/EnquiryForm'
import { InstagramIcon } from '../components/common/Icons'
import { communityGallery, impactStats, site } from '../../shared/site.js'
import { useTitle } from '../hooks/useTitle'

export default function CommunityImpact() {
  useTitle('Community impact')
  const [active, setActive] = useState(null)

  return (
    <>
      <PageHero
        eyebrow="Community impact"
        title="Healthcare beyond our walls"
        intro="Outreach, health education and earlier screening activity sit alongside the care people receive inside the centre."
        image="/assets/event.webp"
        alt="Outdoor outreach in front of Stable Plus"
        crumbs={[{ label: 'Community impact' }]}
      />
      <section className="wrap split">
        <div>
          <small>Our commitment</small>
          <h2>Care that leaves the building.</h2>
          <p>At Stable Plus Healthcare, community work has included outdoor health checks and sharing education materials outside the pharmacy. That work is arranged with the team. It is not a permanent free service, and the photographs below are not a list of upcoming dates.</p>
          <p>A company, church, school or association that wants a screening quote should use the screening enquiry. A group that wants to discuss outreach or a partnership should use the form on this page.</p>
          <p><Link to="/services/health-screening">Go to the screening enquiry</Link></p>
        </div>
        <img src="/assets/community.webp" alt="Team members with health education materials outside the pharmacy" />
      </section>
      {impactStats ? (
        <section className="wrap">
          <h2>Impact in numbers.</h2>
        </section>
      ) : null}
      <section className="wrap" style={{ paddingBottom: 20 }}>
        <small>Previous outreach</small>
        <h2>What the photographs show.</h2>
        <p>Education materials, checks at an outdoor tent, and the team in front of the pharmacy. Locations, dates, partners and numbers of people reached are not published until Stable Plus confirms them.</p>
        <div className="shots">
          {communityGallery.map((photo) => (
            <figure key={photo.label}>
              <button type="button" onClick={() => setActive(photo)} style={{ display: 'block', width: '100%' }} aria-label={`Open ${photo.label}`}>
                <img src={photo.image} alt={photo.alt} />
              </button>
              <figcaption>{photo.label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="media-links">
          <a className="icon-link" href={site.instagramProfile} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> Stable Plus on Instagram <ArrowUpRight aria-hidden="true" />
          </a>
          {site.instagram.map((post, index) => (
            <a key={post.href} className="icon-link" href={post.href} target="_blank" rel="noopener noreferrer" aria-label={`Open Instagram post ${index + 1}`}>
              Open on Instagram <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <section className="wrap" style={{ padding: '40px 0 90px' }}>
        <div className="contact-grid">
          <div>
            <small>Partnerships</small>
            <h2>Request an outreach programme.</h2>
            <p>Tell us about your organisation and the kind of visit you want to discuss. The team will say whether a partnership is possible. Do not include anyone’s medical information.</p>
          </div>
          <EnquiryForm id="outreach-form" kind="outreach" />
        </div>
      </section>
      {active ? (
        <dialog open aria-label={active.label}>
          <button id="close" type="button" aria-label="Close" onClick={() => setActive(null)}><X /></button>
          <img src={active.image} alt={active.alt} style={{ width: '100%', height: 320, objectFit: 'cover' }} />
          <article><h2>{active.label}</h2><p>Previous outreach photograph.</p></article>
        </dialog>
      ) : null}
    </>
  )
}
