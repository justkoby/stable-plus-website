import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { articles, communityGallery, facilitySlides, site } from '../../../shared/site.js'
import { useBooking } from '../../context/BookingContext'
import { InstagramIcon } from '../common/Icons'

export function UltrasoundBand() {
  const { openBooking } = useBooking()
  return (
    <section className="wrap split" id="scan">
      <img src="/assets/scan.webp" alt="Ultrasound examination" />
      <div>
        <small>Ultrasound services</small>
        <h2>Plan your scan.</h2>
        <p>From pregnancy scans to abdominal and pelvic ultrasound, our team can help you plan your visit. Choose a preferred date and we’ll confirm availability on WhatsApp.</p>
        <button className="btn" type="button" onClick={() => openBooking({ serviceId: 'ultrasound' })}>
          <CalendarDays /> Book an ultrasound
        </button>
      </div>
    </section>
  )
}

export function KidneyBand() {
  const { openBooking } = useBooking()
  return (
    <section className="wrap split reverse" id="kidney">
      <img src="/assets/kidney.webp" alt="Clinician using dialysis equipment" style={{ objectPosition: 'center 18%' }} />
      <div>
        <small>Kidney centre</small>
        <h2>Care for every session.</h2>
        <p>Haemodialysis is available at our Madina kidney centre. Tell us a preferred date and the team will confirm scheduling and fees on WhatsApp.</p>
        <button className="btn" type="button" onClick={() => openBooking({ serviceId: 'kidney-centre', offeringId: 'haemodialysis' })}>
          Enquire about dialysis <ArrowRight />
        </button>
      </div>
    </section>
  )
}

export function Facilities() {
  const { openBooking } = useBooking()
  const scroller = useRef(null)

  function move(direction) {
    const gallery = scroller.current
    if (!gallery || gallery.children.length < 2) return
    const step = gallery.children[1].offsetLeft - gallery.children[0].offsetLeft
    let left = gallery.scrollLeft + direction * step
    const max = gallery.scrollWidth - gallery.clientWidth
    if (direction > 0 && gallery.scrollLeft >= max - 1) left = 0
    if (direction < 0 && gallery.scrollLeft < 1) left = max
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gallery.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section id="facilities">
      <div className="wrap">
        <small>Our facilities</small>
        <div className="row">
          <h2>Inside Stable Plus</h2>
          <div>
            <button type="button" aria-label="Previous facility" onClick={() => move(-1)}><ArrowLeft /></button>
            {' '}
            <button type="button" aria-label="Next facility" onClick={() => move(1)}><ArrowRight /></button>
          </div>
        </div>
        <div id="gallery" ref={scroller}>
          {facilitySlides.map((room) => (
            <button key={room.label} type="button" onClick={() => openBooking({ serviceId: room.serviceId, image: room.image })}>
              <img src={room.image} alt={room.alt} />
              <span>{room.label}<b>↗</b></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CommunityBand() {
  const reduce = useReducedMotion()
  const frame = useRef(null)
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [18, -18])
  const reveal = reduce ? {} : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { duration: 0.55 } }

  return (
    <section className="impact wrap" id="community">
      <div className="impact-copy">
        <small>Community impact</small>
        <h2>Healthcare beyond our walls.</h2>
        <p>At Stable Plus Healthcare, our commitment to healthier communities extends beyond our facilities. Through community outreach, free health screenings and health education, we bring care closer to the people who need it.</p>
        <Link className="btn" to="/community-impact">Explore our community impact <ArrowRight /></Link>
      </div>
      <div className="impact-mosaic" ref={frame}>
        <figure className="dominant">
          <motion.img style={{ y }} src={communityGallery[0].image} alt={communityGallery[0].alt} />
        </figure>
        <motion.figure {...reveal}>
          <img src={communityGallery[1].image} alt={communityGallery[1].alt} />
        </motion.figure>
        <motion.figure {...reveal} transition={{ duration: 0.55, delay: 0.08 }}>
          <img src={communityGallery[2].image} alt={communityGallery[2].alt} />
        </motion.figure>
      </div>
    </section>
  )
}

export function ScreeningBand() {
  return (
    <section className="wrap split" id="screening-home">
      <img src="/assets/check.webp" alt="Temperature check during a community activity" />
      <div>
        <small>Health screening</small>
        <h2>Bringing healthcare closer to your community.</h2>
        <p>Ask about screening for yourself, a workplace, church, school or community group. Dates and fees are confirmed with the team. Earlier outreach is not a standing free service.</p>
        <Link className="btn" to="/services/health-screening">Request a screening <ArrowRight /></Link>
      </div>
    </section>
  )
}

export function AboutBand() {
  const { openBooking } = useBooking()
  return (
    <section className="wrap split" id="about">
      <div>
        <small>About us</small>
        <h2>Meet your local team.</h2>
        <p>At Stable Plus Healthcare in Madina, our pharmacy, laboratory and kidney centre share one address. You can speak to a pharmacist, arrange a test or ask about dialysis in one visit.</p>
        <button className="btn" type="button" onClick={() => openBooking({ serviceId: 'medical-consultation' })}>
          Request a consultation <ArrowRight />
        </button>
        <p className="posts">
          <InstagramIcon />
          {site.instagram.map((post) => (
            <a key={post.href} target="_blank" rel="noopener noreferrer" href={post.href}>{post.label} ↗</a>
          ))}
        </p>
      </div>
      <img src="/assets/team.webp" alt="Stable Plus team at the pharmacy counter" />
    </section>
  )
}

export function HealthHubPreview() {
  return (
    <section id="health-hub-preview" style={{ background: '#f1f7fc', padding: '72px 0' }}>
      <div className="wrap">
        <small>Health hub</small>
        <div className="row">
          <h2>Notes from the centre.</h2>
          <Link to="/health-hub">View the hub <ArrowRight /></Link>
        </div>
        <p className="draft">Draft — pending clinical review</p>
        <div className="hub-list">
          {articles.slice(0, 3).map((article) => (
            <Link key={article.slug} to={`/health-hub/${article.slug}`}>
              <img src={article.image} alt={article.alt} />
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
