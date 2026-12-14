import { useEffect, useId, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { getService, services, timePeriods } from '../../../shared/site.js'
import { appointmentMessage, isSunday, todayIso, waUrl } from '../../../shared/messages.js'
import { useBooking } from '../../context/BookingContext'
import { WhatsAppIcon } from '../common/Icons'

export default function BookingDialog() {
  const { request, closeBooking } = useBooking()
  const dialogRef = useRef(null)
  const titleId = useId()
  const [serviceId, setServiceId] = useState('ultrasound')
  const [offeringId, setOfferingId] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState(timePeriods[0])
  const [error, setError] = useState('')

  useEffect(() => {
    if (!request) return
    setServiceId(request.serviceId || 'ultrasound')
    setOfferingId(request.offeringId || '')
    setDate('')
    setTime(timePeriods[0])
    setError('')
  }, [request])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (request && !dialog.open) dialog.showModal()
    if (!request && dialog.open) dialog.close()
  }, [request])

  const service = getService(serviceId) || services[0]
  const offering = service.offerings.find((item) => item.id === offeringId) || service.offerings[0]
  const image = request?.image || service.image
  const message = appointmentMessage({
    service,
    offering,
    date: service.dated ? date : '',
    time: service.dated ? time : '',
  })

  function onService(nextId) {
    const next = getService(nextId)
    setServiceId(nextId)
    setOfferingId(next?.offerings[0]?.id || '')
    setError('')
  }

  function submit(event) {
    event.preventDefault()
    if (service.dated && !date) {
      setError('Choose a preferred date.')
      return
    }
    if (service.dated && service.closedSunday && isSunday(date)) {
      setError('Please choose Monday through Saturday.')
      return
    }
    setError('')
    window.open(waUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={closeBooking}
      onCancel={(event) => {
        event.preventDefault()
        closeBooking()
      }}
    >
      <button id="close" type="button" aria-label="Close" onClick={closeBooking}><X /></button>
      <img id="detail" src={image} alt="" style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined} />
      <article>
        <h2 id={titleId}>{service.name}</h2>
        <p id="desc">{service.dialogText}</p>
        <form onSubmit={submit}>
          <label>
            Service
            <select value={service.slug} onChange={(event) => onService(event.target.value)}>
              {services.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
          </label>
          {service.offerings.length > 1 ? (
            <label>
              {service.subLabel}
              <select value={offering?.id || ''} onChange={(event) => setOfferingId(event.target.value)}>
                {service.offerings.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
          ) : null}
          {service.dated ? (
            <>
              <label>
                Preferred date
                <input type="date" value={date} min={todayIso()} required onChange={(event) => { setDate(event.target.value); setError('') }} />
              </label>
              <label>
                Preferred time
                <select value={time} onChange={(event) => setTime(event.target.value)}>
                  {timePeriods.map((period) => <option key={period}>{period}</option>)}
                </select>
              </label>
            </>
          ) : null}
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          <p style={{ fontWeight: 650, marginBottom: 8 }}>Review your message</p>
          <div className="preview">{message}</div>
          <button className="btn" type="submit"><WhatsAppIcon /> Continue to WhatsApp</button>
          <p>Review and send your request in WhatsApp. Please wait for the team to confirm your visit.</p>
        </form>
      </article>
    </dialog>
  )
}
