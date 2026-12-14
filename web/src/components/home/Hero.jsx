import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, MapPin, Pause, Play } from 'lucide-react'
import { heroSlides } from '../../../shared/site.js'
import { useBooking } from '../../context/BookingContext'

export default function Hero() {
  const { openBooking } = useBooking()
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(() => document.hidden)
  const [reduce, setReduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const startX = useRef(null)
  const paused = userPaused || hovering || focused || hidden || reduce
  const slide = heroSlides[index]

  function go(next) {
    setIndex((current) => {
      const value = typeof next === 'number' ? current + next : next
      return (value + heroSlides.length) % heroSlides.length
    })
  }

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = () => setReduce(motion.matches)
    const onHide = () => setHidden(document.hidden)
    motion.addEventListener('change', onMotion)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      motion.removeEventListener('change', onMotion)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [])

  useEffect(() => {
    if (paused) return undefined
    const timer = setTimeout(() => go(1), 6000)
    return () => clearTimeout(timer)
  }, [paused, index])

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured services"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') { event.preventDefault(); go(1) }
        if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1) }
      }}
      onTouchStart={(event) => { startX.current = event.touches[0].clientX }}
      onTouchEnd={(event) => {
        if (startX.current == null) return
        const delta = startX.current - event.changedTouches[0].clientX
        if (Math.abs(delta) > 65) go(Math.sign(delta))
        startX.current = null
      }}
    >
      <div id="photos">
        {heroSlides.map((item, itemIndex) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.alt}
            className={`${itemIndex === index ? 'on' : ''} ${item.id === 'kidney' ? 'focal-kidney' : ''} ${item.id === 'scan' ? 'focal-scan' : ''}`}
            aria-hidden={itemIndex !== index}
          />
        ))}
      </div>
      <div className="wrap copy">
        <div key={slide.id} className={reduce ? undefined : 'rise'} aria-live="polite">
          {slide.tag ? <small id="tag">{slide.tag}</small> : null}
          <h1>{slide.title[0]}<br />{slide.title[1]}</h1>
          <p id="intro">{slide.intro}</p>
        </div>
        <div className="actions">
          <button className="btn" id="primary" type="button" onClick={() => openBooking({ serviceId: slide.serviceId, offeringId: slide.id === 'scan' ? 'obstetric' : slide.id === 'kidney' ? 'haemodialysis' : '' })}>
            {slide.cta} <ArrowRight />
          </button>
          <a href="#visit"><MapPin /> Find us</a>
        </div>
        <div className="controls">
          <button type="button" aria-label="Previous slide" onClick={() => go(-1)}><ArrowLeft /></button>
          <button type="button" aria-label="Next slide" onClick={() => go(1)}><ArrowRight /></button>
          <div id="dots">
            {heroSlides.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                className={itemIndex === index ? 'on' : undefined}
                aria-label={`Show slide ${itemIndex + 1}`}
                aria-pressed={itemIndex === index}
                onClick={() => setIndex(itemIndex)}
              />
            ))}
          </div>
          <button
            type="button"
            aria-pressed={userPaused || reduce}
            aria-label={paused ? 'Play slides' : 'Pause slides'}
            onClick={() => setUserPaused((value) => !value)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
      </div>
    </section>
  )
}
