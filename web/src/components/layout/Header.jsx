import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { CalendarDays, ChevronDown, Menu, X } from 'lucide-react'
import { services } from '../../../shared/site.js'
import { useBooking } from '../../context/BookingContext'

export default function Header() {
  const { openBooking } = useBooking()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
  }, [location.pathname])

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        setServicesOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const servicesActive = location.pathname.startsWith('/services')

  return (
    <header>
      <div className="wrap bar">
        <NavLink to="/" aria-label="Stable Plus Healthcare home">
          <img className="logo" src="/assets/logo.webp" alt="Stable Plus Healthcare" />
        </NavLink>
        <nav id="nav" className={open ? 'open' : undefined}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <div className={`sub${servicesOpen ? ' open' : ''}`}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={servicesActive ? 'active' : undefined}
              onClick={() => setServicesOpen((value) => !value)}
            >
              Our Services <ChevronDown />
            </button>
            <div className="sub-panel">
              <NavLink to="/services">All services</NavLink>
              {services.map((service) => (
                <NavLink key={service.slug} to={service.path}>{service.name}</NavLink>
              ))}
            </div>
          </div>
          <NavLink to="/facilities">Facilities</NavLink>
          <NavLink to="/community-impact">Community Impact</NavLink>
          <NavLink to="/health-hub">Health Hub</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <button className="btn" type="button" aria-label="Book an appointment" onClick={() => openBooking({ serviceId: 'ultrasound' })}>
          <CalendarDays />
          <span>Book <u>an appointment</u></span>
        </button>
        <button id="menu" type="button" aria-expanded={open} aria-label="Navigation" onClick={() => setOpen((value) => !value)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
