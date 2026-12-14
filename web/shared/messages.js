import { site } from './site.js'

export function waUrl(text) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}

export function formatDate(iso) {
  if (!iso) return ''
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function isSunday(iso) {
  if (!iso) return false
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day).getDay() === 0
}

export function todayIso() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function appointmentMessage({ service, offering, date, time }) {
  if (!service.dated) {
    const about = offering ? ` about ${offering.name.toLowerCase()}` : ''
    return [
      'Hello Stable Plus Healthcare,',
      '',
      `I have a pharmacy enquiry${about}.`,
      '',
      'Could I speak with your team?',
      '',
      'Thank you.',
    ].join('\n')
  }

  const lines = [
    'Hello Stable Plus Healthcare,',
    '',
    'I would like to request an appointment.',
    '',
    `Service: ${service.name}`,
  ]
  if (offering) lines.push(`${service.subLabel}: ${offering.name}`)
  if (date) lines.push(`Preferred date: ${formatDate(date)}`)
  if (time) lines.push(`Preferred time: ${time}`)
  lines.push('', 'Kindly confirm availability and the applicable fee.', '', 'Thank you.')
  return lines.join('\n')
}

export function screeningMessage(fields) {
  return [
    'Hello Stable Plus Healthcare,',
    '',
    'I would like to enquire about a health screening.',
    '',
    `Name: ${fields.name}`,
    `Type: ${fields.type}`,
    `Estimated participants: ${fields.participants}`,
    `Preferred location: ${fields.location}`,
    `Preferred date: ${fields.date ? formatDate(fields.date) : 'To be discussed'}`,
    `Contact person: ${fields.contact}`,
    `Telephone: ${fields.phone}`,
    '',
    'Kindly confirm whether this can be arranged and the applicable fee. This message is an enquiry, not a confirmed booking.',
    '',
    'Thank you.',
  ].join('\n')
}

export function outreachMessage(fields) {
  return [
    'Hello Stable Plus Healthcare,',
    '',
    'I would like to ask about a community outreach partnership.',
    '',
    `Organisation: ${fields.name}`,
    `Type: ${fields.type}`,
    `Estimated participants: ${fields.participants}`,
    `Preferred location: ${fields.location}`,
    `Preferred date: ${fields.date ? formatDate(fields.date) : 'To be discussed'}`,
    `Contact person: ${fields.contact}`,
    `Telephone: ${fields.phone}`,
    '',
    'This is a partnership enquiry. It is not a request to treat free screening as a standing service.',
    '',
    'Thank you.',
  ].join('\n')
}

export function contactMessage(fields) {
  return [
    'Hello Stable Plus Healthcare,',
    '',
    'I would like to make an enquiry.',
    '',
    `Name: ${fields.name}`,
    `Telephone: ${fields.phone}`,
    '',
    fields.message,
    '',
    'Thank you.',
  ].join('\n')
}
