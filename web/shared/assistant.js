import { getService, services, site } from './site.js'
import { waUrl } from './messages.js'

const CLINICAL = /\b(diagnos\w*|dosage|doses?|mg\b|prescribe|should i take|what (medicine|drug|tablet)|my results?|interpret|am i sick|treatment plan|i have (pain|fever|diabetes|symptoms)|symptoms? of)\b/i
const PRICE = /\b(how much|price|prices|cost|costs|fee|fees|charge|charges|cedis|ghs|ghc)\b/i
const FREE = /\bfree\b/i

const INTENTS = [
  {
    id: 'partnership',
    phrases: ['partner with', 'partnership', 'how can my organisation', 'how can my organization'],
    words: ['partner', 'partnership', 'sponsor'],
  },
  {
    id: 'outreach-see',
    phrases: ['previous outreach', 'outreach programmes', 'outreach programs', 'community impact', 'see your previous'],
    words: ['outreach'],
  },
  {
    id: 'screening',
    phrases: ['health screening', 'free screening', 'corporate screening', 'community screening', 'free screenings'],
    words: ['screening', 'screenings', 'church', 'mosque', 'school', 'employees', 'corporate', 'workplace', 'association'],
  },
  {
    id: 'ultrasound-ob',
    phrases: ['pregnancy scan', 'baby scan', 'obstetric ultrasound'],
    words: ['pregnancy', 'pregnant', 'obstetric', 'antenatal', 'maternity'],
  },
  {
    id: 'ultrasound',
    phrases: ['ultra sound', 'ultrasound', 'thyroid scan', 'thyroid ultrasound'],
    words: ['ultrasound', 'scan', 'sonogram', 'prostate', 'scrotal', 'pelvic', 'breast'],
  },
  {
    id: 'dialysis',
    phrases: ['haemodialysis', 'hemodialysis', 'kidney centre', 'kidney center', 'kidney care'],
    words: ['dialysis', 'haemodialysis', 'hemodialysis'],
  },
  {
    id: 'lab',
    phrases: ['blood test', 'laboratory', 'lab test', 'kidney test', 'renal function', 'thyroid test'],
    words: ['laboratory', 'microbiology', 'haematology', 'hematology', 'immunology', 'endocrinology', 'lab'],
  },
  {
    id: 'pharmacy',
    phrases: ['speak to a pharmacist', 'talk to a pharmacist', 'product availability'],
    words: ['pharmacist', 'pharmacy', 'prescription', 'refill'],
  },
  {
    id: 'consult',
    phrases: ['medical consultation', 'see a doctor'],
    words: ['consultation', 'doctor', 'consult'],
  },
  {
    id: 'nursing',
    phrases: ['nursing service', 'nursing services'],
    words: ['nursing', 'nurse'],
  },
  {
    id: 'hours',
    phrases: ['opening hours', 'open on', 'are you open', 'what time', 'open on saturday', 'open saturdays'],
    words: ['saturday', 'sunday', 'hours', 'open', 'closing'],
  },
  {
    id: 'location',
    phrases: ['where are you', 'where exactly', 'how do i get', 'google maps', 'where are you located'],
    words: ['where', 'located', 'location', 'address', 'madina', 'direction', 'directions', 'map'],
  },
  {
    id: 'services',
    phrases: ['what other services', 'what services', 'what do you', 'what do you guys', 'services do you', 'what can you', 'what else'],
    words: ['services'],
  },
]

export const DEMO_SCENARIOS = [
  { id: 'dialysis', prompt: 'Do you offer haemodialysis at your Madina centre?' },
  { id: 'church', prompt: 'Can a church ask about a community screening visit?' },
  { id: 'corporate', prompt: 'A company with about 100 employees would like to ask about a corporate health screening.' },
  { id: 'partner', prompt: 'How can an organisation partner with Stable Plus on outreach?' },
  { id: 'hours', prompt: 'Where is Stable Plus and are you open on Saturday?' },
  { id: 'scan', prompt: 'What ultrasound scans can I ask about?' },
]

export function containsPersonalData(text) {
  const value = String(text || '')
  if (value.length > 500) return true
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(value)) return true
  if (/(?:\+?\d[\d\s().-]{7,}\d)/.test(value)) return true
  if (/\b(my name is|i am called|date of birth|ghana card|nhis number)\b/i.test(value)) return true
  return false
}

function normalise(value) {
  return value.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
}

function levenshtein(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9
  const rows = Array.from({ length: b.length + 1 }, (_, i) => [i])
  for (let j = 0; j <= a.length; j += 1) rows[0][j] = j
  for (let i = 1; i <= b.length; i += 1) {
    for (let j = 1; j <= a.length; j += 1) {
      const cost = b[i - 1] === a[j - 1] ? 0 : 1
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost)
    }
  }
  return rows[b.length][a.length]
}

function fuzzy(token, word) {
  if (word.length < 5 || token.length < 5) return false
  const limit = word.length >= 8 ? 2 : 1
  return levenshtein(token, word) <= limit
}

function scoreIntent(intent, text, tokens) {
  let score = 0
  for (const phrase of intent.phrases) {
    if (text.includes(phrase)) score += 5
  }
  for (const word of intent.words) {
    if (tokens.includes(word)) score += 3
    else if (tokens.some((token) => fuzzy(token, word))) score += 2
  }
  return score
}

function book(label, serviceId, offeringId) {
  return { label, kind: 'book', serviceId, offeringId }
}

function route(label, to) {
  return { label, kind: 'route', to }
}

function link(label, href) {
  return { label, kind: 'link', href }
}

function whatsapp(label, text) {
  return link(label, waUrl(text))
}

const suggestions = [
  'Book an ultrasound',
  'Enquire about dialysis',
  'Find a laboratory service',
  'Speak to a pharmacist',
  'Request a health screening',
  'Find our location',
  'Check opening hours',
]

export function suggestionPrompts() {
  return suggestions
}

function hoursText() {
  return `Healthcare centre: ${site.hours.centre.join('; ')}. Pharmacy: ${site.hours.pharmacy.join('; ')}. The centre is not open on Sunday. The pharmacy is.`
}

function locationText() {
  return `${site.name} is at ${site.address}, ${site.place}.`
}

function cardFor(service) {
  if (!service) return null
  return {
    name: service.name,
    image: service.image,
    alt: service.imageAlt,
    path: service.path,
    line: service.offerings.slice(0, 3).map((item) => item.name).join(' · '),
  }
}

function serviceActions(service, offeringId) {
  if (!service) return []
  if (service.slug === 'health-screening') {
    return [
      route('Start a screening enquiry', '/services/health-screening#screening-form'),
      route('Screening page', service.path),
      whatsapp('Continue on WhatsApp', `Hello Stable Plus Healthcare,\n\nI would like to ask about ${service.name}.\n\nKindly confirm how to proceed.\n\nThank you.`),
    ]
  }
  const bookLabel = service.slug === 'pharmacy' ? 'Speak to the pharmacy' : 'Request an appointment'
  return [
    book(bookLabel, service.slug, offeringId),
    route(service.name, service.path),
    whatsapp('Continue on WhatsApp', `Hello Stable Plus Healthcare,\n\nI would like to ask about ${service.name}.\n\nKindly confirm how to proceed.\n\nThank you.`),
  ]
}

function pack(result) {
  const service = result.serviceId ? getService(result.serviceId) : null
  return {
    ...result,
    actions: (result.actions || []).slice(0, 3),
    card: result.clarify ? null : cardFor(service),
    offeringId: result.offeringId || '',
  }
}

function topicFrom(context) {
  const service = getService(context?.serviceId)
  if (!service) return { service: null, offeringId: '' }
  const offering = service.offerings.find((item) => item.id === context.offeringId)
  return { service, offeringId: offering ? offering.id : '' }
}

function scanOffering(text) {
  if (/\b(pregnancy|pregnant|obstetric|antenatal|maternity|baby)\b/.test(text)) return 'obstetric'
  if (/\bthyroid\b/.test(text)) return 'thyroid'
  if (/\bprostate\b/.test(text)) return 'prostate'
  if (/\bbreast\b/.test(text)) return 'breast'
  if (/\bscrotal\b/.test(text)) return 'scrotal'
  if (/\b(abdominal|pelvic|pelvis)\b/.test(text)) return 'abdominal'
  return ''
}

function labOffering(text) {
  if (/\bthyroid\b/.test(text) || /\bendocrin/.test(text)) return 'endocrinology'
  if (/\b(kidney|renal)\b/.test(text) || /\bchemistry\b/.test(text)) return 'chemistry'
  if (/\bmicrobio/.test(text)) return 'microbiology'
  if (/\b(haemat|hemat)/.test(text)) return 'haematology'
  if (/\bimmuno/.test(text)) return 'immunology'
  return ''
}

function offeringName(service, offeringId) {
  return service?.offerings.find((item) => item.id === offeringId)?.name || service?.name || 'that service'
}

function ultrasoundReply(text, offeringId, price) {
  const service = getService('ultrasound')
  const offering = offeringId || scanOffering(text)
  const name = offering ? offeringName(service, offering) : 'prostate, thyroid, obstetric, abdominal and pelvic, breast, and scrotal ultrasound'
  return pack({
    intent: offering === 'obstetric' ? 'ultrasound-ob' : 'ultrasound',
    serviceId: 'ultrasound',
    offeringId: offering,
    text: price
      ? `${offering ? name : 'Scan'} fees are not listed here. You can request ${name}. The team confirms the fee and a time on WhatsApp. Sending a request does not reserve the scan.`
      : `Ultrasound at Stable Plus includes ${name}. Choose a preferred date and the team will confirm availability and the fee. Nothing is reserved until they reply.`,
    actions: serviceActions(service, offering),
  })
}

function labReply(text, price, offeringId = '') {
  const service = getService('laboratory')
  const offering = offeringId || labOffering(text)
  const focus = offering ? offeringName(service, offering) : 'microbiology, haematology, clinical chemistry, immunology and endocrinology'
  return pack({
    intent: 'lab',
    serviceId: 'laboratory',
    offeringId: offering,
    text: price
      ? `Laboratory fees are confirmed by the team. You can ask about ${focus}. Results are not shown or interpreted here, and no charge is listed on this website.`
      : `The laboratory can be asked about ${focus}. The team confirms which test, when to come in, and the fee.`,
    actions: serviceActions(service, offering),
  })
}

function dialysisReply(price) {
  const service = getService('kidney-centre')
  return pack({
    intent: 'dialysis',
    serviceId: 'kidney-centre',
    offeringId: 'haemodialysis',
    text: price
      ? 'Kidney centre and dialysis fees are not listed on this website. The team can confirm the charge and whether a session can be scheduled. A request is not a confirmed session.'
      : 'Yes. The kidney centre in Madina provides haemodialysis. Share a preferred date and the team will confirm scheduling and the fee. A website request is not a confirmed session.',
    actions: serviceActions(service, 'haemodialysis'),
  })
}

function serviceReply(id, price) {
  if (id === 'pharmacy') {
    const service = getService('pharmacy')
    return pack({
      intent: id,
      serviceId: service.slug,
      offeringId: 'pharmacist',
      text: 'You can speak to the pharmacy team about product availability, a prescription question, or a call with a pharmacist. The website cannot see stock or recommend a medicine.',
      actions: serviceActions(service, 'pharmacist'),
    })
  }
  if (id === 'consult') {
    const service = getService('medical-consultation')
    return pack({
      intent: id,
      serviceId: service.slug,
      offeringId: 'consultation',
      text: 'You can request a consultation with the healthcare team in Madina. Clinician names and fees are not published here. The team confirms the visit.',
      actions: serviceActions(service),
    })
  }
  if (id === 'nursing') {
    const service = getService('nursing')
    return pack({
      intent: id,
      serviceId: service.slug,
      offeringId: 'nursing',
      text: price
        ? 'Nursing fees are not listed on this site. Send an enquiry and the team will explain what they can arrange.'
        : 'Nursing services are part of the Madina centre. Send an enquiry and the team will explain what they can arrange. Procedures and fees are not listed on this site.',
      actions: serviceActions(service, 'nursing'),
    })
  }
  return null
}

function screeningReply(free) {
  const screening = getService('health-screening')
  return pack({
    intent: 'screening',
    serviceId: screening.slug,
    text: free
      ? 'Stable Plus has taken part in community outreach, including health checks. Free screening is not a standing service. A church, school, company or individual can send an enquiry and the team will say what is possible, including any fee.'
      : 'You can enquire about screening for an individual, company, church, school, community group or association. The team confirms the arrangement and the fee. Past outreach photographs are not a list of upcoming events.',
    actions: serviceActions(screening),
  })
}

function visitReply(service, offeringId) {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  const weekday = date.toLocaleDateString('en-GB', { weekday: 'long' })
  const sunday = date.getDay() === 0
  const focus = service ? ` For ${offeringName(service, offeringId)}, send a preferred date and the team will say if that visit is possible.` : ''
  const dayNote = sunday
    ? ` Tomorrow is ${weekday} on this device. The healthcare centre is closed on Sunday. The pharmacy is open Sunday, 10 am – 10 pm.`
    : ` Tomorrow is ${weekday} on this device. That is not a confirmed visit.`
  return pack({
    intent: 'visit',
    serviceId: service?.slug || '',
    offeringId: offeringId || '',
    text: `${hoursText()}${dayNote}${focus} A message on this website is a request. The team confirms it on WhatsApp.`,
    actions: service
      ? serviceActions(service, offeringId).slice(0, 2).concat([route('Hours and contact', '/contact')]).slice(0, 3)
      : [route('Hours and contact', '/contact'), link('Directions', site.maps)],
  })
}

function servicesReply() {
  const names = services.map((service) => service.name).join(', ')
  return pack({
    intent: 'services',
    text: `Stable Plus in Madina offers ${names}. Health screening is by enquiry, not a standing free service. Fees and appointment times are confirmed by the team, not by this website.`,
    actions: [
      route('Our services', '/services'),
      book('Book an ultrasound', 'ultrasound'),
      route('Contact', '/contact'),
    ],
  })
}

function priceClarify() {
  return pack({
    intent: 'price',
    clarify: true,
    text: 'Fees are not listed on this website. Which service should I ask the team about?',
    actions: [
      book('Ultrasound', 'ultrasound'),
      book('Laboratory', 'laboratory'),
      route('All services', '/services'),
    ],
  })
}

function replyForService(service, offeringId, text, price) {
  if (!service) return null
  if (service.slug === 'ultrasound') return ultrasoundReply(text, offeringId, price)
  if (service.slug === 'laboratory') return labReply(text, price, offeringId)
  if (service.slug === 'kidney-centre') return dialysisReply(price)
  if (service.slug === 'health-screening') return screeningReply(FREE.test(text))
  return serviceReply(service.slug === 'pharmacy' ? 'pharmacy' : service.slug === 'medical-consultation' ? 'consult' : service.slug === 'nursing' ? 'nursing' : '', price)
}

export function answerLocally(input, context = {}) {
  const raw = String(input || '').trim()
  const text = normalise(raw)
  const tokens = text.split(' ').filter(Boolean)
  const { service: prior, offeringId: priorOffering } = topicFrom(context)
  const price = PRICE.test(raw)
  const free = FREE.test(raw)

  if (!text) {
    return pack({
      intent: 'welcome',
      text: 'Hello! Welcome to Stable Plus Healthcare. How can I help you today?',
      actions: [],
    })
  }

  if (CLINICAL.test(raw)) {
    return pack({
      intent: 'clinical',
      text: 'StableCare cannot diagnose a condition, recommend a medicine or dose, or interpret results. Please speak with a qualified clinician. The pharmacy and consultation teams at Stable Plus can take it from here.',
      actions: [
        book('Speak to a pharmacist', 'pharmacy'),
        book('Request a consultation', 'medical-consultation'),
        whatsapp('Talk to the team on WhatsApp', 'Hello Stable Plus Healthcare,\n\nI would like to speak with a member of the team.\n\nThank you.'),
      ],
    })
  }

  const thyroid = /\bthyroid\b/.test(text)
  const scanWord = /\b(scan|scans|ultrasound|sonogram)\b/.test(text)
  const testWord = /\b(test|tests|blood|lab|laboratory)\b/.test(text)
  if (thyroid && scanWord && !testWord) return ultrasoundReply(text, 'thyroid', price)
  if (thyroid && testWord && !scanWord) return labReply(text, price)
  if (thyroid && !scanWord && !testWord) {
    return pack({
      intent: 'clarify-thyroid',
      clarify: true,
      text: 'Thyroid can mean a thyroid ultrasound or a laboratory endocrinology test. Which one do you want to ask about?',
      actions: [
        book('Thyroid ultrasound', 'ultrasound', 'thyroid'),
        book('Laboratory test', 'laboratory', 'endocrinology'),
      ],
    })
  }

  const kidney = /\b(kidney|renal)\b/.test(text)
  const dialysisWord = /\b(dialysis|haemodialysis|hemodialysis|kidney centre|kidney center|kidney care)\b/.test(text)
  if (kidney && testWord && !dialysisWord) return labReply(text, price)
  if (dialysisWord) return dialysisReply(price)
  if (kidney && !testWord) {
    return pack({
      intent: 'clarify-kidney',
      clarify: true,
      text: 'The kidney centre provides haemodialysis. A kidney blood test is a laboratory enquiry. Which one should I open?',
      actions: [
        book('Dialysis', 'kidney-centre', 'haemodialysis'),
        book('Laboratory test', 'laboratory', 'chemistry'),
      ],
    })
  }

  if (/\b(tomorrow|today|can i come|come in|walk in)\b/.test(text) && !scanWord) {
    return visitReply(prior, priorOffering)
  }

  if (price && prior && !/\b(ultrasound|scan|dialysis|kidney|renal|laboratory|lab|pharmacy|pharmacist|screening|consultation|nursing|thyroid)\b/.test(text)) {
    return replyForService(prior, priorOffering, text, true)
  }

  if (prior && /^(yes|yeah|yep|ok|okay|please|that|that one|book it|book that|the same|same|go ahead)$/.test(text)) {
    const follow = replyForService(prior, priorOffering, text, false)
    if (follow) {
      return pack({
        ...follow,
        text: `I can open a ${offeringName(prior, priorOffering)} request. It is not confirmed until the team replies on WhatsApp. ${follow.text}`,
      })
    }
  }

  if (/\b(what (else|other)|what do you|what services|services do you|what can you|who are you|what do you guys)\b/.test(text)
    && !/\b(ultrasound|scan|dialysis|kidney|laboratory|pharmacy|screening|hours|where)\b/.test(text)) {
    return servicesReply()
  }

  const ranked = INTENTS.map((intent) => ({ intent, score: scoreIntent(intent, text, tokens) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  const best = ranked[0]
  if (!best || best.score < 3) {
    if (price) return priceClarify()
    return pack({
      intent: 'unknown',
      text: 'I can help with pharmacy, ultrasound, laboratory, kidney care, screening, opening hours and how to find the centre.',
      actions: [route('Our services', '/services'), route('Contact', '/contact')],
    })
  }

  const id = best.intent.id

  if (id === 'services') return servicesReply()

  if (id === 'hours') {
    return pack({
      intent: id,
      text: hoursText(),
      actions: [route('Contact and hours', '/contact'), link('Directions', site.maps)],
    })
  }

  if (id === 'location') {
    const alsoHours = ranked.some((item) => item.intent.id === 'hours' && item.score >= 3)
    return pack({
      intent: id,
      text: alsoHours ? `${locationText()} ${hoursText()}` : locationText(),
      actions: [link('Directions', site.maps), route('Contact', '/contact')],
    })
  }

  if (id === 'partnership') {
    return pack({
      intent: id,
      text: 'Organisations can ask about an outreach partnership. That is separate from a paid screening enquiry, and it does not guarantee a free service or a date.',
      actions: [
        route('Request an outreach programme', '/community-impact#outreach-form'),
        route('See previous outreach', '/community-impact'),
      ],
    })
  }

  if (id === 'outreach-see') {
    return pack({
      intent: id,
      text: 'Previous outreach photographs are on the community impact page. They show earlier activity. They are not upcoming events, and they are not a promise that screening is free.',
      actions: [route('Community impact', '/community-impact')],
    })
  }

  if (id === 'screening' || (free && /screen|outreach|community/.test(text))) return screeningReply(free)

  if (id === 'ultrasound-ob' || id === 'ultrasound') return ultrasoundReply(text, scanOffering(text), price)
  if (id === 'dialysis') return dialysisReply(price)
  if (id === 'lab') return labReply(text, price)

  const direct = serviceReply(id, price)
  if (direct) return direct

  return pack({
    intent: 'unknown',
    text: 'I can help with the services, hours and location published for Stable Plus.',
    actions: [route('Our services', '/services')],
  })
}

export function knowledgeBrief() {
  const lines = [
    `${site.name}, ${site.place}.`,
    `Address: ${site.address}.`,
    `Healthcare centre phone: ${site.phones.centre.display}. Pharmacy phone: ${site.phones.pharmacy.display}. WhatsApp: ${site.whatsappDisplay}.`,
    `Healthcare centre hours: ${site.hours.centre.join('; ')}.`,
    `Pharmacy hours: ${site.hours.pharmacy.join('; ')}.`,
    'The healthcare centre is closed on Sunday. The pharmacy is open on Sunday.',
    'Appointments on this website are requests. The team confirms availability and fees on WhatsApp.',
    'Fees, statistics, qualifications and certifications are not published here. Do not invent them.',
    'Free health screening is not a standing service. Past outreach is not an upcoming event.',
    'Corporate screening enquiries and community outreach partnerships are different requests.',
    'Thyroid ultrasound is a scan. A thyroid blood test is laboratory endocrinology. Ask which one if the visitor only says thyroid.',
    'A kidney test or renal function test is a laboratory clinical chemistry enquiry. Dialysis and the kidney centre are haemodialysis, not a blood test.',
    'Do not diagnose, recommend medicines or doses, interpret results, or give personalised treatment advice.',
  ]
  for (const service of services) {
    lines.push(`${service.name}: ${service.intro} Offerings: ${service.offerings.map((item) => item.name).join(', ')}. Page: ${service.path}.`)
  }
  return lines.join('\n')
}
