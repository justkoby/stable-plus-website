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
    phrases: ['health screening', 'free screening', 'corporate screening', 'community screening'],
    words: ['screening', 'church', 'mosque', 'school', 'employees', 'corporate', 'workplace', 'association'],
  },
  {
    id: 'ultrasound-ob',
    phrases: ['pregnancy scan', 'baby scan', 'obstetric ultrasound'],
    words: ['pregnancy', 'pregnant', 'obstetric', 'antenatal', 'maternity'],
  },
  {
    id: 'ultrasound',
    phrases: ['ultra sound', 'ultrasound'],
    words: ['ultrasound', 'scan', 'sonogram', 'prostate', 'thyroid', 'scrotal', 'pelvic', 'breast'],
  },
  {
    id: 'dialysis',
    phrases: ['haemodialysis', 'hemodialysis', 'kidney centre', 'kidney center', 'kidney test'],
    words: ['dialysis', 'kidney', 'haemodialysis', 'hemodialysis'],
  },
  {
    id: 'lab',
    phrases: ['blood test', 'laboratory', 'lab test'],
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
    phrases: ['opening hours', 'open on', 'are you open', 'what time'],
    words: ['saturday', 'sunday', 'hours', 'open', 'closing'],
  },
  {
    id: 'location',
    phrases: ['where are you', 'how do i get', 'google maps'],
    words: ['where', 'located', 'location', 'address', 'madina', 'direction', 'directions', 'map'],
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
  return `${site.name} is in ${site.place}, ${site.address}.`
}

function serviceActions(service, offeringId) {
  const actions = []
  if (service.slug === 'health-screening') {
    actions.push(route('Start a screening enquiry', '/services/health-screening#screening-form'))
  } else {
    actions.push(book(service.dated ? `Request ${service.name.toLowerCase()}` : 'Speak to the pharmacy', service.slug, offeringId))
  }
  actions.push(route(`View ${service.name.toLowerCase()}`, service.path))
  actions.push(whatsapp('Continue on WhatsApp', `Hello Stable Plus Healthcare,\n\nI would like to ask about ${service.name}.\n\nKindly confirm how to proceed.\n\nThank you.`))
  return actions
}

export function answerLocally(input) {
  const raw = String(input || '').trim()
  const text = normalise(raw)
  const tokens = text.split(' ').filter(Boolean)

  if (!text) {
    return {
      intent: 'welcome',
      text: 'Hello! Welcome to Stable Plus Healthcare. How can I help you today?',
      actions: [],
    }
  }

  if (CLINICAL.test(raw)) {
    return {
      intent: 'clinical',
      text: 'StableCare cannot diagnose a condition, recommend a medicine or dose, or interpret results. Please speak with a qualified clinician. The pharmacy and consultation teams at Stable Plus can take it from here.',
      actions: [
        book('Speak to a pharmacist', 'pharmacy'),
        book('Request a consultation', 'medical-consultation'),
        whatsapp('Talk to the team on WhatsApp', 'Hello Stable Plus Healthcare,\n\nI would like to speak with a member of the team.\n\nThank you.'),
      ],
    }
  }

  const ranked = INTENTS.map((intent) => ({ intent, score: scoreIntent(intent, text, tokens) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  const best = ranked[0]
  const price = PRICE.test(raw)
  const free = FREE.test(raw)

  if (!best || best.score < 3) {
    return {
      intent: 'unknown',
      text: price
        ? 'Fees are not listed on this website. The team confirms the charge before you travel.'
        : 'I can help with pharmacy, ultrasound, laboratory, kidney care, screening, opening hours and how to find the centre.',
      actions: [
        route('Our services', '/services'),
        route('Contact', '/contact'),
      ],
    }
  }

  const id = best.intent.id

  if (id === 'hours') {
    return { intent: id, text: hoursText(), actions: [route('Contact and hours', '/contact'), link('Open Google Maps', site.maps)] }
  }

  if (id === 'location') {
    const alsoHours = ranked.some((item) => item.intent.id === 'hours' && item.score >= 3)
    return {
      intent: id,
      text: alsoHours ? `${locationText()} ${hoursText()}` : locationText(),
      actions: [link('Open Google Maps', site.maps), route('Contact', '/contact')],
    }
  }

  if (id === 'partnership') {
    return {
      intent: id,
      text: 'Organisations can ask about an outreach partnership. That is separate from a paid screening enquiry, and it does not guarantee a free service or a date.',
      actions: [
        route('Request an outreach programme', '/community-impact#outreach-form'),
        route('See previous outreach', '/community-impact'),
      ],
    }
  }

  if (id === 'outreach-see') {
    return {
      intent: id,
      text: 'Previous outreach photographs are on the community impact page. They show earlier activity. They are not upcoming events, and they are not a promise that screening is free.',
      actions: [route('Community impact', '/community-impact')],
    }
  }

  if (id === 'screening' || free) {
    const screening = getService('health-screening')
    return {
      intent: 'screening',
      text: free
        ? 'Stable Plus has taken part in community outreach, including health checks. Free screening is not a standing service. A church, school, company or individual can send an enquiry and the team will say what is possible, including any fee.'
        : 'You can enquire about screening for an individual, company, church, school, community group or association. The team confirms the arrangement and the fee. Past outreach photographs are not a list of upcoming events.',
      actions: serviceActions(screening),
    }
  }

  if (id === 'ultrasound-ob' || id === 'ultrasound') {
    const service = getService('ultrasound')
    const offeringId = id === 'ultrasound-ob' ? 'obstetric' : undefined
    const offering = offeringId ? 'obstetric ultrasound' : 'prostate, thyroid, obstetric, abdominal and pelvic, breast, and scrotal ultrasound'
    return {
      intent: id,
      text: price
        ? `Scan fees are not listed here. You can request ${offering}. The team confirms the fee and a time on WhatsApp. Sending a request does not reserve the scan.`
        : `Ultrasound at Stable Plus includes ${offering}. Choose a preferred date and the team will confirm availability and the fee. Nothing is reserved until they reply.`,
      actions: serviceActions(service, offeringId),
    }
  }

  if (id === 'dialysis') {
    const service = getService('kidney-centre')
    return {
      intent: id,
      text: price
        ? 'Kidney and dialysis fees are not listed on this website. The kidney centre can confirm the charge and whether a session can be scheduled.'
        : 'Yes. The kidney centre in Madina provides haemodialysis. Share a preferred date and the team will confirm scheduling and the fee. A website request is not a confirmed session.',
      actions: serviceActions(service, 'haemodialysis'),
    }
  }

  if (id === 'lab') {
    const service = getService('laboratory')
    return {
      intent: id,
      text: price
        ? 'Laboratory fees are confirmed by the team. The areas you can ask about are microbiology, haematology, clinical chemistry, immunology and endocrinology. Results are not shown or interpreted here.'
        : 'The laboratory can be asked about microbiology, haematology, clinical chemistry, immunology and endocrinology. The team confirms which test, when to come in, and the fee.',
      actions: serviceActions(service),
    }
  }

  if (id === 'pharmacy') {
    const service = getService('pharmacy')
    return {
      intent: id,
      text: 'You can speak to the pharmacy team about product availability, a prescription question, or a call with a pharmacist. The website cannot see stock or recommend a medicine.',
      actions: serviceActions(service, 'pharmacist'),
    }
  }

  if (id === 'consult') {
    return {
      intent: id,
      text: 'You can request a consultation with the healthcare team in Madina. Clinician names and fees are not published here. The team confirms the visit.',
      actions: serviceActions(getService('medical-consultation')),
    }
  }

  if (id === 'nursing') {
    return {
      intent: id,
      text: 'Nursing services are part of the Madina centre. Send an enquiry and the team will explain what they can arrange. Procedures and fees are not listed on this site.',
      actions: serviceActions(getService('nursing')),
    }
  }

  return {
    intent: 'unknown',
    text: 'I can help with the services, hours and location published for Stable Plus.',
    actions: [route('Our services', '/services')],
  }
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
    'Do not diagnose, recommend medicines or doses, interpret results, or give personalised treatment advice.',
  ]
  for (const service of services) {
    lines.push(`${service.name}: ${service.intro} Offerings: ${service.offerings.map((item) => item.name).join(', ')}. Page: ${service.path}.`)
  }
  return lines.join('\n')
}
