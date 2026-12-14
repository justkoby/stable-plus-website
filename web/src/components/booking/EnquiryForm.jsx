import { useEffect, useMemo, useState } from 'react'
import { screeningAudiences } from '../../../shared/site.js'
import { contactMessage, outreachMessage, screeningMessage, todayIso, waUrl } from '../../../shared/messages.js'
import { WhatsAppIcon } from '../common/Icons'

const empty = {
  name: '',
  type: screeningAudiences[0],
  participants: '',
  location: '',
  date: '',
  contact: '',
  phone: '',
  message: '',
}

function digits(value) {
  return (value.match(/\d/g) || []).length
}

export default function EnquiryForm({ kind = 'screening', id, audience }) {
  const [fields, setFields] = useState(empty)
  const [error, setError] = useState('')

  useEffect(() => {
    if (audience) setFields((current) => ({ ...current, type: audience }))
  }, [audience])

  function set(key, value) {
    setFields((current) => ({ ...current, [key]: value }))
    setError('')
  }

  const message = useMemo(() => {
    if (kind === 'outreach') return outreachMessage(fields)
    if (kind === 'contact') return contactMessage(fields)
    return screeningMessage(fields)
  }, [fields, kind])

  function submit(event) {
    event.preventDefault()
    if (kind === 'contact') {
      if (!fields.name.trim() || digits(fields.phone) < 9 || fields.message.trim().length < 8) {
        setError('Add your name, a telephone number and a short message. Please leave out symptoms, results and prescriptions.')
        return
      }
    } else if (!fields.name.trim() || !fields.contact.trim() || digits(fields.phone) < 9 || !fields.location.trim() || !fields.participants.trim()) {
      setError('Add the organisation or individual, a contact person, a telephone number, a location and an estimated number of participants.')
      return
    }
    window.open(waUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <form id={id} onSubmit={submit}>
      {kind === 'contact' ? (
        <>
          <label>Name<input value={fields.name} onChange={(event) => set('name', event.target.value)} autoComplete="name" required /></label>
          <label>Telephone<input value={fields.phone} onChange={(event) => set('phone', event.target.value)} autoComplete="tel" inputMode="tel" required /></label>
          <label>Enquiry<textarea value={fields.message} onChange={(event) => set('message', event.target.value)} required maxLength={500} /></label>
          <p>Please don’t include symptoms, test results or prescriptions. This form only prepares a WhatsApp message.</p>
        </>
      ) : (
        <div className="form-grid">
          <label className="wide">{kind === 'outreach' ? 'Organisation' : 'Organisation or individual name'}
            <input value={fields.name} onChange={(event) => set('name', event.target.value)} required />
          </label>
          <label>Type of organisation
            <select value={fields.type} onChange={(event) => set('type', event.target.value)}>
              {screeningAudiences.map((audience) => <option key={audience}>{audience}</option>)}
            </select>
          </label>
          <label>Estimated number of participants
            <input value={fields.participants} onChange={(event) => set('participants', event.target.value)} inputMode="numeric" required />
          </label>
          <label>Preferred location<input value={fields.location} onChange={(event) => set('location', event.target.value)} required /></label>
          <label>Preferred date<input type="date" value={fields.date} min={todayIso()} onChange={(event) => set('date', event.target.value)} /></label>
          <label>Contact person<input value={fields.contact} onChange={(event) => set('contact', event.target.value)} required /></label>
          <label>Telephone<input value={fields.phone} onChange={(event) => set('phone', event.target.value)} autoComplete="tel" inputMode="tel" required /></label>
        </div>
      )}
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <p style={{ fontWeight: 650, marginBottom: 8 }}>Review your message</p>
      <div className="preview">{message}</div>
      <button className="btn" type="submit"><WhatsAppIcon /> Continue to WhatsApp</button>
      <p>Nothing is sent until you review it in WhatsApp. The team confirms the next step.</p>
    </form>
  )
}
