export const site = {
  name: 'Stable Plus Healthcare',
  legalName: 'Stable Plus Health Care Ltd',
  place: 'Madina, Accra',
  address: 'Star Oil Filling Station, near Ritz Hotel',
  maps: 'https://www.google.com/maps/search/?api=1&query=Stable+Plus+Healthcare+Kidney+Centre+Madina+Accra',
  whatsapp: '233266000538',
  whatsappDisplay: '026 600 0538',
  phones: {
    centre: { display: '059 599 1981', tel: '+233595991981' },
    pharmacy: { display: '059 306 7798', tel: '+233593067798' },
  },
  hours: {
    centre: ['Mon – Fri, 7 am – 7 pm', 'Sat, 7 am – 5 pm'],
    pharmacy: ['Mon – Sat, 7 am – 10:30 pm', 'Sun, 10 am – 10 pm'],
  },
  instagram: [
    { href: 'https://www.instagram.com/p/DfCHy2Huz1k/', label: 'Instagram post 01' },
    { href: 'https://www.instagram.com/p/Der6niWOSx7/', label: 'Post 02' },
  ],
  instagramProfile: 'https://www.instagram.com/stableplushealthcare/',
}

/** Visit block shared by the homepage footer and the contact page. */
export const visitColumns = [
  {
    title: site.place,
    lines: [site.address],
    map: site.maps,
  },
  {
    title: 'Healthcare centre',
    lines: site.hours.centre,
    phone: site.phones.centre,
  },
  {
    title: 'Pharmacy',
    lines: site.hours.pharmacy,
    phone: site.phones.pharmacy,
  },
]

export const timePeriods = ['Morning', 'Afternoon', 'Late afternoon']

export const screeningAudiences = [
  'Individual',
  'Corporate organisation',
  'Church',
  'School',
  'Community group',
  'Association',
]

/** Stay null until management supplies verified figures. The component renders nothing while this is null. */
export const impactStats = null

export const pendingReview = [
  {
    id: 'campaign-prices',
    note: 'Social graphics mention fees and turnaround times. Those figures are not shown until management confirms them.',
  },
  {
    id: 'screening-packages',
    note: 'Health screening is an enquiry path, not a fixed package and not a standing free service.',
  },
]

export const heroSlides = [
  {
    id: 'building',
    image: '/assets/building.webp',
    alt: 'Stable Plus Healthcare building in Madina',
    position: 'center 42%',
    tag: '',
    title: ['Complete care,', 'close to home'],
    intro: 'Pharmacy, ultrasound, laboratory and kidney care under one roof in Madina, Accra.',
    cta: 'Book an ultrasound',
    serviceId: 'ultrasound',
  },
  {
    id: 'customer',
    image: '/assets/customer.webp',
    alt: 'Pharmacy team serving a customer',
    position: 'center 30%',
    tag: 'Pharmacy services',
    title: ['Here for your', 'everyday care'],
    intro: 'Speak to our pharmacy team about prescriptions, refills and your everyday health needs.',
    cta: 'Talk to our team',
    serviceId: 'pharmacy',
  },
  {
    id: 'shelf',
    image: '/assets/shelf.webp',
    alt: 'Pharmacist reaching for supplies',
    position: 'center 45%',
    tag: 'Our pharmacy',
    title: ['Check before', 'you visit'],
    intro: 'Looking for a particular product? Ask our team about availability before you make the trip.',
    cta: 'Ask the pharmacy',
    serviceId: 'pharmacy',
  },
  {
    id: 'scan',
    image: '/assets/scan.webp',
    alt: 'Ultrasound examination',
    position: 'center center',
    tag: 'Ultrasound services',
    title: ['Plan your scan', 'with our team'],
    intro: 'From pregnancy scans to abdominal and pelvic ultrasound, choose a preferred date and the team will confirm availability.',
    cta: 'Book an ultrasound',
    serviceId: 'ultrasound',
  },
  {
    id: 'kidney',
    image: '/assets/kidney.webp',
    alt: 'Kidney centre team with dialysis equipment',
    position: '40% 20%',
    tag: 'Kidney centre',
    title: ['Dialysis care,', 'close to home'],
    intro: 'Haemodialysis is available at the Madina kidney centre. Ask about scheduling, preparation and fees before you visit.',
    cta: 'Enquire about dialysis',
    serviceId: 'kidney-centre',
  },
]

export const services = [
  {
    slug: 'pharmacy',
    path: '/services/pharmacy',
    name: 'Pharmacy',
    icon: 'pill',
    dated: false,
    closedSunday: false,
    subLabel: 'Enquiry',
    image: '/assets/staff.webp',
    imageAlt: 'Pharmacist at the Stable Plus counter',
    imagePosition: 'center 20%',
    gallery: [
      { src: '/assets/shelf.webp', alt: 'Pharmacist reaching for supplies' },
      { src: '/assets/customer.webp', alt: 'Pharmacy team serving a customer' },
      { src: '/assets/team.webp', alt: 'Stable Plus team at the pharmacy counter' },
    ],
    eyebrow: 'Pharmacy',
    headline: 'Speak to our pharmacy team',
    intro: 'Ask about a product, a prescription or a call with a pharmacist before you travel to Madina.',
    dialogText: 'Contact our pharmacy about product availability or request a call from a pharmacist.',
    offerings: [
      { id: 'availability', name: 'Product availability' },
      { id: 'prescription', name: 'Prescription enquiries' },
      { id: 'pharmacist', name: 'Speak to a pharmacist' },
    ],
    faqs: [
      ['How do I ask if a product is in stock?', 'Send a pharmacy enquiry on WhatsApp and name the product. The team will tell you whether to come in. The website cannot see live stock.'],
      ['Can the website confirm a prescription?', 'No. Prescription questions are handled by the pharmacy team. Do not send photographs of prescriptions through this website.'],
      ['Which hours apply?', 'The pharmacy is open Monday to Saturday, 7 am – 10:30 pm, and Sunday, 10 am – 10 pm.'],
    ],
    related: ['laboratory', 'medical-consultation'],
  },
  {
    slug: 'ultrasound',
    path: '/services/ultrasound',
    name: 'Ultrasound',
    icon: 'scan',
    dated: true,
    closedSunday: true,
    subLabel: 'Scan type',
    image: '/assets/scan.webp',
    imageAlt: 'Ultrasound examination',
    gallery: [
      { src: '/assets/scan.webp', alt: 'Ultrasound examination' },
      { src: '/assets/reception.webp', alt: 'Reception desk at Stable Plus' },
      { src: '/assets/building.webp', alt: 'Stable Plus Healthcare building' },
    ],
    eyebrow: 'Ultrasound services',
    headline: 'Plan your scan',
    intro: 'From pregnancy scans to abdominal and pelvic ultrasound, our team can help you plan your visit. Choose a preferred date and we’ll confirm availability on WhatsApp.',
    dialogText: 'Choose a date to request a scan. Ask the team about fees and preparation before visiting.',
    offerings: [
      { id: 'prostate', name: 'Prostate ultrasound' },
      { id: 'thyroid', name: 'Thyroid ultrasound' },
      { id: 'obstetric', name: 'Obstetric ultrasound' },
      { id: 'abdominal', name: 'Abdominal and pelvic ultrasound' },
      { id: 'breast', name: 'Breast ultrasound' },
      { id: 'scrotal', name: 'Scrotal ultrasound' },
    ],
    faqs: [
      ['How do I request a scan?', 'Choose the scan type, a preferred date and a time of day. Review the WhatsApp message, then send it yourself. The team confirms whether that visit is possible.'],
      ['Is the appointment confirmed when I send the message?', 'No. Please wait for Stable Plus to confirm availability and the fee.'],
      ['What should I do to prepare?', 'Preparation depends on the scan. Ask the team before you travel. This website does not give preparation instructions.'],
      ['Do you list fees?', 'No. Fees are confirmed by the team for the scan you need.'],
    ],
    related: ['laboratory', 'medical-consultation'],
  },
  {
    slug: 'laboratory',
    path: '/services/laboratory',
    name: 'Laboratory',
    icon: 'lab',
    dated: true,
    closedSunday: true,
    subLabel: 'Test area',
    image: '/assets/lab.webp',
    imageAlt: 'Laboratory microscope and haematology analyser',
    gallery: [
      { src: '/assets/lab.webp', alt: 'Laboratory equipment' },
      { src: '/assets/reception.webp', alt: 'Reception desk at Stable Plus' },
      { src: '/assets/front.webp', alt: 'Front of the Stable Plus building' },
    ],
    eyebrow: 'Laboratory',
    headline: 'Ask about a test',
    intro: 'Our laboratory covers microbiology, haematology, clinical chemistry, immunology and endocrinology. Ask which tests are available, what they cost and when to come in.',
    dialogText: 'Ask about available tests, fees and when to come in for sample collection.',
    offerings: [
      { id: 'microbiology', name: 'Microbiology' },
      { id: 'haematology', name: 'Haematology' },
      { id: 'chemistry', name: 'Clinical chemistry' },
      { id: 'immunology', name: 'Immunology' },
      { id: 'endocrinology', name: 'Endocrinology' },
    ],
    faqs: [
      ['Can I see my results on this website?', 'No. The site does not collect samples, store results or interpret them. Ask the laboratory team how results are returned.'],
      ['How do I request a test?', 'Choose the test area and a preferred date, review the message, and send it on WhatsApp. The team confirms availability and the fee.'],
      ['Which hours apply?', 'Healthcare centre hours are Monday to Friday, 7 am – 7 pm, and Saturday, 7 am – 5 pm.'],
    ],
    related: ['ultrasound', 'pharmacy'],
  },
  {
    slug: 'kidney-centre',
    path: '/services/kidney-centre',
    name: 'Kidney centre',
    icon: 'kidney',
    dated: true,
    closedSunday: true,
    subLabel: 'Enquiry',
    image: '/assets/kidney.webp',
    imageAlt: 'Clinician using dialysis equipment',
    imagePosition: 'center 15%',
    gallery: [
      { src: '/assets/kidney.webp', alt: 'Dialysis equipment at the kidney centre' },
      { src: '/assets/ward.webp', alt: 'Dialysis unit at Stable Plus' },
      { src: '/assets/building.webp', alt: 'Kidney centre signage on the building' },
    ],
    eyebrow: 'Kidney centre',
    headline: 'Haemodialysis in Madina',
    intro: 'The kidney centre provides haemodialysis. Contact the team about scheduling, preparation and fees before you visit. A message on this website is a request, not a confirmed session.',
    dialogText: 'Contact the kidney centre for dialysis scheduling, availability and fees.',
    offerings: [
      { id: 'haemodialysis', name: 'Haemodialysis' },
      { id: 'scheduling', name: 'Dialysis appointment request' },
      { id: 'facility', name: 'Facility information' },
    ],
    faqs: [
      ['Do you confirm a dialysis session online?', 'No. Share a preferred date and the kidney centre will confirm whether it can be scheduled, and the fee.'],
      ['Can StableCare interpret kidney results?', 'No. Questions about your own results need a qualified clinician. The assistant only shares public information about the centre.'],
      ['Where is the unit?', 'It is in the same Madina building as the pharmacy and laboratory, at the Star Oil Filling Station near Ritz Hotel.'],
    ],
    related: ['laboratory', 'nursing'],
  },
  {
    slug: 'health-screening',
    path: '/services/health-screening',
    name: 'Health screening',
    icon: 'screening',
    dated: true,
    closedSunday: false,
    subLabel: 'Enquiry',
    image: '/assets/event.webp',
    imageAlt: 'Outdoor outreach tent in front of Stable Plus',
    gallery: [
      { src: '/assets/check.webp', alt: 'Temperature check during a community activity' },
      { src: '/assets/screening-bp.webp', alt: 'Blood pressure check during outreach' },
      { src: '/assets/community.webp', alt: 'Team members with health education materials' },
    ],
    eyebrow: 'Health screening',
    headline: 'Bringing healthcare closer to your community',
    intro: 'Enquire about screening for yourself, your workplace, church, school or community group. Packages, fees and dates are confirmed with the team. Past outreach is not a promise of a free service.',
    dialogText: 'Tell us who the screening is for. The team will confirm what is possible and the applicable fee.',
    offerings: [
      { id: 'individual', name: 'Individual screening enquiry' },
      { id: 'corporate', name: 'Corporate screening enquiry' },
      { id: 'group', name: 'Group and institutional enquiry' },
    ],
    faqs: [
      ['Is screening free?', 'Not as a standing service. Some past outreach activities included screening. A new request is priced and scheduled with the team, unless they confirm otherwise.'],
      ['Who can enquire?', 'Individuals, companies, churches, schools, community groups and associations. Choose the group that fits and send the enquiry for review.'],
      ['Will you store health information?', 'No. The form asks for contact and planning details only. Do not include symptoms, results or diagnoses.'],
    ],
    related: ['laboratory', 'medical-consultation'],
  },
  {
    slug: 'medical-consultation',
    path: '/services/medical-consultation',
    name: 'Medical consultation',
    icon: 'consult',
    dated: true,
    closedSunday: true,
    subLabel: 'Enquiry',
    image: '/assets/reception-smile.webp',
    imageAlt: 'Stable Plus team member at reception',
    gallery: [
      { src: '/assets/reception.webp', alt: 'Reception desk at Stable Plus' },
      { src: '/assets/reception-smile.webp', alt: 'Team member at reception' },
      { src: '/assets/building.webp', alt: 'Stable Plus Healthcare building' },
    ],
    eyebrow: 'Medical consultation',
    headline: 'Request a consultation',
    intro: 'Ask our healthcare team in Madina about a consultation. This page does not list clinicians, specialties or fees. The team confirms what they can offer.',
    dialogText: 'Request a consultation with our healthcare team in Madina.',
    offerings: [
      { id: 'consultation', name: 'Consultation request' },
      { id: 'general', name: 'General enquiry' },
    ],
    faqs: [
      ['Can I book a named specialist here?', 'Specialist names are not published on this site. Send a consultation request and the team will tell you how they can help.'],
      ['Is a request the same as an appointment?', 'No. Wait for confirmation of the time and the fee.'],
    ],
    related: ['ultrasound', 'laboratory'],
  },
  {
    slug: 'nursing',
    path: '/services/nursing',
    name: 'Nursing',
    icon: 'nursing',
    dated: true,
    closedSunday: true,
    subLabel: 'Enquiry',
    image: '/assets/reception.webp',
    imageAlt: 'Reception at Stable Plus Healthcare',
    gallery: [
      { src: '/assets/reception.webp', alt: 'Reception desk' },
      { src: '/assets/team.webp', alt: 'Stable Plus team' },
      { src: '/assets/front.webp', alt: 'Front of the building, where nursing services are listed' },
    ],
    eyebrow: 'Nursing services',
    headline: 'Ask about nursing services',
    intro: 'Nursing services are listed at our Madina centre. Tell the team what you need to ask about. Details, availability and fees are confirmed by Stable Plus, not by this website.',
    dialogText: 'Send a nursing enquiry. The team will explain what they can arrange and the fee.',
    offerings: [
      { id: 'nursing', name: 'Nursing service enquiry' },
    ],
    faqs: [
      ['Which nursing procedures do you list?', 'The building lists nursing services. Individual procedures are not published here. Ask the team what they currently provide.'],
      ['Can I request a visit?', 'Yes. Send an enquiry with a preferred date. It is not confirmed until the team replies.'],
    ],
    related: ['kidney-centre', 'medical-consultation'],
  },
]

export const quickServices = ['pharmacy', 'ultrasound', 'laboratory', 'kidney-centre']

export const facilitySlides = [
  { label: 'Pharmacy', image: '/assets/shelf.webp', alt: 'Pharmacist reaching for supplies', serviceId: 'pharmacy' },
  { label: 'Kidney centre', image: '/assets/kidney.webp', alt: 'Clinician using dialysis equipment', serviceId: 'kidney-centre' },
  { label: 'Laboratory', image: '/assets/lab.webp', alt: 'Laboratory microscope and analyser', serviceId: 'laboratory' },
  { label: 'Dialysis unit', image: '/assets/ward.webp', alt: 'Dialysis unit at Stable Plus', serviceId: 'kidney-centre' },
  { label: 'Patient care', image: '/assets/check.webp', alt: 'Temperature check during outreach', serviceId: 'medical-consultation' },
  { label: 'Pharmacy counter', image: '/assets/team.webp', alt: 'Stable Plus team at the pharmacy counter', serviceId: 'pharmacy' },
]

export const facilityGallery = [
  { label: 'Building', image: '/assets/building.webp', alt: 'Stable Plus Healthcare building in Madina' },
  { label: 'Exterior', image: '/assets/front.webp', alt: 'Front of the pharmacy and kidney centre' },
  { label: 'Pharmacy shelves', image: '/assets/shelf.webp', alt: 'Pharmacist reaching for supplies' },
  { label: 'Pharmacy counter', image: '/assets/team.webp', alt: 'Team at the pharmacy counter' },
  { label: 'Pharmacist', image: '/assets/staff.webp', alt: 'Pharmacist at the counter' },
  { label: 'Customer service', image: '/assets/customer.webp', alt: 'Pharmacy team serving a customer' },
  { label: 'Reception', image: '/assets/reception.webp', alt: 'Reception desk' },
  { label: 'Laboratory', image: '/assets/lab.webp', alt: 'Laboratory equipment' },
  { label: 'Kidney centre', image: '/assets/kidney.webp', alt: 'Dialysis equipment' },
  { label: 'Dialysis unit', image: '/assets/ward.webp', alt: 'Dialysis unit' },
  { label: 'Ultrasound', image: '/assets/scan.webp', alt: 'Ultrasound examination' },
]

export const communityGallery = [
  { label: 'Outdoor outreach', image: '/assets/event.webp', alt: 'Visitors seated at an outdoor tent in front of Stable Plus' },
  { label: 'Health education', image: '/assets/community.webp', alt: 'Team members holding Stable Plus health education materials' },
  { label: 'Temperature check', image: '/assets/check.webp', alt: 'A team member checking temperature during outreach' },
  { label: 'Blood pressure check', image: '/assets/screening-bp.webp', alt: 'A team member checking blood pressure during outreach. The visitor’s face is not shown.' },
]

export const articles = [
  {
    slug: 'harmattan-at-the-pharmacy',
    series: 'harmattan',
    category: 'Harmattan health tips',
    title: 'Harmattan season and the pharmacy',
    image: '/assets/shelf.webp',
    alt: 'Pharmacist reaching for supplies',
    summary: 'A draft space for seasonal pharmacy notes the team already produces. It is not medical advice.',
    body: [
      'This article is a draft for management review. It does not recommend medicines, doses or a shopping list for the Harmattan.',
      'When the pharmacy team approves a seasonal note, it can replace this text. Until then, ask the pharmacy about anything you need.',
    ],
  },
  {
    slug: 'kidney-health-conversations',
    category: 'Kidney health',
    title: 'Questions to ask the kidney centre',
    image: '/assets/kidney.webp',
    alt: 'Clinician with dialysis equipment',
    summary: 'A draft prompt for kidney education. It does not explain how to read a test.',
    body: [
      'This draft does not interpret kidney tests or describe treatment.',
      'Useful questions for the team include how haemodialysis is scheduled, what to ask before a first visit, and how fees are confirmed. Those answers should be written by Stable Plus before this page is treated as public education.',
    ],
  },
  {
    slug: 'health-awareness-draft',
    category: 'Health awareness',
    title: 'Health awareness drafts',
    image: '/assets/community.webp',
    alt: 'Team with health education materials',
    summary: 'Campaign education will live here after clinical review. Nothing on this page is advice to act on.',
    body: [
      'Stable Plus already produces awareness material. This website will hold the reviewed versions.',
      'Do not use this draft in place of a conversation with a clinician or the pharmacy team.',
    ],
  },
  {
    slug: 'pharmacy-education',
    category: 'Pharmacy education',
    title: 'Talking to the pharmacy team',
    image: '/assets/staff.webp',
    alt: 'Pharmacist at the Stable Plus counter',
    summary: 'A draft on how to ask the pharmacy a question. It does not name products to take.',
    body: [
      'Bring the name of the product or the prescription question with you, or send it on WhatsApp for the team to check.',
      'The website cannot confirm stock, substitutes or doses. That conversation belongs with the pharmacist.',
    ],
  },
  {
    slug: 'community-outreach-notes',
    category: 'Community outreach',
    title: 'What past outreach shows',
    image: '/assets/event.webp',
    alt: 'Outdoor outreach in front of the kidney centre',
    summary: 'Photographs of earlier outreach. They are not a calendar of upcoming free clinics.',
    body: [
      'The photographs on the community impact page show earlier activity: education materials, checks at an outdoor tent, and the team outside the pharmacy.',
      'They do not announce the next date, a partner, or a number of people reached. Those details stay unpublished until Stable Plus confirms them.',
    ],
  },
  {
    slug: 'outreach-films',
    category: 'Videos',
    title: 'Films and social video',
    image: '/assets/team.webp',
    alt: 'Stable Plus team at the pharmacy counter',
    summary: 'A slot for reviewed YouTube, Instagram or centre-filmed video. No film is published yet.',
    youtubeId: null,
    video: null,
    poster: '/assets/team.webp',
    body: [
      'Reviewed films can be added here as a YouTube or Instagram link, or as a file hosted with the site.',
      'The clip supplied with the project photographs is a handheld recording of a pull-up banner. It is not published.',
    ],
  },
]

export function getService(slug) {
  return services.find((service) => service.slug === slug)
}

export function publishedArticles() {
  return articles.filter((article) => article.published === true)
}

export function harmattanEpisodes() {
  return publishedArticles().filter((article) => article.series === 'harmattan')
}

export function getArticle(slug) {
  const article = articles.find((item) => item.slug === slug)
  if (!article || article.published !== true) return undefined
  return article
}
