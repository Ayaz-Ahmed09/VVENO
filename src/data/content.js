/**
 * Single source of truth for all page copy and outbound links.
 * Swap the `href` values for the live sub-business domains anytime.
 * Wrap a word in *asterisks* to set it in the house italic.
 */

export const chapters = [
  { id: 'hero', num: '00', label: 'Threshold' },
  { id: 'house', num: '01', label: 'The House' },
  { id: 'portfolio', num: '02', label: 'The Portfolio' },
  { id: 'tech', num: '03', label: 'Technology' },
  { id: 'events', num: '04', label: 'Celebration' },
  { id: 'hospitality', num: '05', label: 'Rest' },
  { id: 'shoes', num: '06', label: 'The Road' },
  { id: 'tourist', num: '07', label: 'The Voyage' },
  { id: 'ceo', num: '08', label: 'The Founder' },
  { id: 'cto', num: '09', label: 'The Architect' },
  { id: 'closing', num: '10', label: 'The Long View' },
]

export const manifesto = [
  'VENO is not one story.',
  'It is the quiet architecture beneath five.',
  'We build companies the way masons build cathedrals —',
  'slowly, certainly, and for those who come after.',
  'Technology. Celebration. Rest. The road, and the voyage.',
  'Each stands alone. Together, they are a house.',
]

export const ventures = [
  {
    id: 'tech',
    num: '03',
    name: 'VENO TECH',
    discipline: 'Technology',
    chapter: 'Chapter 03',
    line: 'We write the future in quiet, *resilient* code.',
    body: 'VENO TECH designs and engineers digital products — enterprise platforms, consumer applications, and the invisible plumbing between them — with an obsession for reliability, speed, and the kind of simplicity that only arrives after hard thinking. We partner with founders and institutions who measure software in decades, not sprints.',
    pillars: ['Product Engineering', 'Cloud & Platforms', 'Applied Intelligence'],
    href: 'https://agency-weld-five.vercel.app/',
    image: '/images/tech.jpg',
    imageAlt: 'A software studio at night, amber glow on brushed metal',
  },
  {
    id: 'events',
    num: '04',
    name: 'VENO EVENT MANAGEMENT',
    discipline: 'Celebration',
    chapter: 'Chapter 04',
    line: 'We turn hours into *memory*.',
    body: 'From intimate gatherings to thousand-seat galas, VENO EVENT MANAGEMENT composes experiences with the precision of a production house and the warmth of a good host. We plan, design, and deliver down to the last candle — so the only thing you carry home is the moment itself.',
    pillars: ['Corporate & Brand', 'Weddings & Private', 'Production & Design'],
    href: '#/events',
    image: '/images/events.jpg',
    imageAlt: 'A candlelit gala table in a dark ballroom',
  },
  {
    id: 'hospitality',
    num: '05',
    name: 'VENO HOSPITALITY',
    discipline: 'Rest',
    chapter: 'Chapter 05',
    line: 'Where every arrival feels like a *return*.',
    body: 'VENO HOSPITALITY operates stays and tables built on a single belief — luxury is attention. Rooms that rest the body, kitchens that gather people, and service so considered it feels invisible. We are raising a small family of properties, each with its own soul and the same standard.',
    pillars: ['Stays & Residences', 'Dining', 'Guest Experience'],
    href: '#/hospitality',
    image: '/images/hospitality.jpg',
    imageAlt: 'A boutique hotel lounge at dusk, brass and velvet',
  },
  {
    id: 'shoes',
    num: '06',
    name: 'VENO SHOES',
    discipline: 'The Road',
    chapter: 'Chapter 06',
    line: 'Craft you can *walk* in.',
    body: 'VENO SHOES makes footwear the slow way — honest leather, patient stitching, silhouettes that age with grace. Every pair leaves the bench as an instrument for the long walk: office mornings, wedding nights, and all the roads that matter in between.',
    pillars: ['Leather Footwear', 'Bespoke & Ready-to-Wear', 'Resole for Life'],
    href: 'https://supremesole.vercel.app/',

    image: '/images/shoes.jpg',
    imageAlt: 'Handcrafted leather oxfords under warm rim light',
  },
  {
    id: 'tourist',
    num: '07',
    name: 'VENO TOURIST',
    discipline: 'Voyage',
    chapter: 'Chapter 07',
    line: 'We make far places feel like *yours*.',
    body: 'VENO TOURIST plans journeys the way a good novel is written — with care for every chapter. Private expeditions, family holidays, and corporate retreats, arranged end to end: routes, visas, stays, and the quiet unspoken details that turn a trip into a story you keep telling.',
    pillars: ['Tours & Expeditions', 'Visa & Travel Desk', 'Corporate Retreats'],
    href: '#/tourist',
    image: '/images/tourist.jpg',
    imageAlt: 'A lone vintage car on a coastal cliff road at dusk',
  },
]

export const leaders = [
  {
    id: 'ceo',
    num: '08',
    chapter: 'Chapter 08',
    markLabel: 'The Founder',
    role: 'Chief Executive Officer',
    name: 'ARSLAN',
    title: 'The Founder’s Word',
    portrait: '/images/ceo.png',
    portraitAlt: 'Portrait of Arslan, Chief Executive Officer of VENO',
    message: [
      'VENO began with a refusal — a refusal to choose between ambition and conscience, between speed and patience, between the quarterly and the generational.',
      'We hold five businesses, but we steward one promise: that anything carrying our name will be built honestly, run carefully, and handed on better than we found it.',
      'If you are a partner, a client, or someone still deciding — know that our door opens the same way for everyone. Slowly, and all the way.',
    ],
    signOff: '',
  },
  {
    id: 'cto',
    num: '09',
    chapter: 'Chapter 09',
    markLabel: 'The Architect',
    role: 'Chief Technology Officer',
    name: 'AYAZ',
    title: 'The Architect’s Word',
    portrait: '/images/cto.png',
    portraitAlt: 'Portrait of Ayaz, Chief Technology Officer of VENO',
    message: [
      'Technology, done well, disappears. You feel it as ease — a door that opens, a night that runs without a single seam showing.',
      'My standard for every VENO system is simple: it must be fast on the oldest phone in the room, calm under pressure, and elegant enough that no one thinks to ask how it works.',
      'Craft is just patience with a compiler. We are in no hurry to be careless.',
    ],
    signOff: '',
  },
]

export const contact = {
  email: 'admin@vveno.com',
  support: 'support@vveno.com',
  instagram: 'https://www.instagram.com/vveno.hospitality',
  instagramHandle: '@vveno.hospitality',
  city: 'Lahore, Pakistan',
  // coords: '31.5204° N — 74.3587° E',
}

/**
 * VENO HOSPITALITY — the guest wing of the house (rendered at #hospitality).
 * Every word, link, and media path of the hospitality page lives here.
 * Swap `instagram` or `email` anytime; imagery lives in /images/hospitality/.
 * `email` is the house address; `support` receives every booking request.
 */
export const hospitality = {
  name: 'VENO HOSPITALITY',
  line: 'Where every arrival feels like a *return*.',
  note: 'Serviced residences for a night, a month, or a season — attended like a hotel, lived in like a home. Every stay carries the house standard: quiet rooms, honest kitchens, and service that is felt but never seen.',
  address: '41A Commercial · Bahria, Lahore',
  email: 'admin@vveno.com',
  support: 'support@vveno.com',
  instagram: 'https://www.instagram.com/vveno.hospitality',
  instagramHandle: '@vveno.hospitality',
  video: '/images/vveno-penthouse-1080p.mp4',
  poster: '/images/hospitality/penthouse-view.jpeg',
  stays: [
    {
      id: '1bhk',
      name: 'The 1BHK',
      tag: 'One-Bedroom Residence',
      image: '/images/hospitality/1bhk-sitting.jpeg',
      imageAlt: 'The 1BHK lounge — a deep blue sofa beneath a slatted timber television wall',
      line: 'A quiet, *complete* one — a lounge to settle into, a kitchen that works, and a bedroom that rests you well.',
      specs: ['1 Bedroom', 'Living Lounge', 'Kitchenette', 'Sleeps 2'],
    },
    {
      id: '2bhk',
      name: 'The 2BHK',
      tag: 'Two-Bedroom Residence',
      image: '/images/hospitality/2bhk-sitting.jpeg',
      imageAlt: 'The 2BHK lounge — gold armchairs and emerald velvet under striped walls',
      line: 'Room to *gather* — two bedrooms, a proper lounge, and the extra breath a family or a working visit needs.',
      specs: ['2 Bedrooms', 'Grand Lounge', 'Full Kitchen', 'Sleeps 4'],
    },
    {
      id: 'penthouse',
      name: 'The Penthouse',
      tag: 'Penthouse Suite',
      image: '/images/hospitality/penthouse-sitting.jpeg',
      imageAlt: 'The Penthouse sitting room in gold and cream, the skyline beyond',
      line: 'The whole sky, *kept* — top-floor living with the Bahria skyline at your feet and the house standard throughout.',
      specs: ['Top-Floor Suite', 'Skyline View', 'Full Kitchen', 'Sleeps 6'],
    },
  ],
  standard: {
    seal: '02',
    label: 'The Standard',
    heading: 'Luxury is *attention*.',
    body: 'We keep a small family of residences under one standard. Beds made with hotel linen. Kitchens stocked before you ask. A caretaker who answers on the first ring. Nothing performs here — everything is simply taken care of.',
    pillars: ['Stays & Residences', 'Dining', 'Guest Experience'],
    image: '/images/hospitality.jpg',
    imageAlt: 'A boutique hotel lounge at dusk, brass and velvet',
  },
  gallery: [
    { src: '/images/hospitality/penthouse-view.jpeg', alt: 'Lahore at night, seen from the Penthouse' },
    { src: '/images/hospitality/2bhk-view.jpeg', alt: 'The 2BHK lounge in gold and emerald' },
    { src: '/images/hospitality/property.jpg', alt: 'A VENO table laid for guests' },
    { src: '/images/hospitality/veno-sept29.jpg', alt: 'The Bahria skyline view by night' },
    { src: '/images/hospitality/1bhk-bed.jpeg', alt: 'The 1BHK bedroom' },
    { src: '/images/hospitality/2bhk-bedroom.jpeg', alt: 'The 2BHK bedroom' },
    { src: '/images/hospitality/2bhk-2nd-room.jpeg', alt: 'The 2BHK second bedroom' },
    { src: '/images/hospitality/penthouse-sitting-2.jpeg', alt: 'The Penthouse sitting room in evening light' },
    { src: '/images/hospitality/veno-living.jpg', alt: 'A VENO living room at night' },
    { src: '/images/hospitality/veno-bed.jpg', alt: 'A VENO bedroom prepared for guests' },
    { src: '/images/hospitality/veno-bedroom.jpg', alt: 'A VENO bedroom in warm light' },
    { src: '/images/hospitality/veno-sept27.jpg', alt: 'Wingback chairs in the Penthouse sitting room' },
  ],
}

/**
 * VENO TOURIST — the voyage desk (rendered at #/tourist).
 * Every word, link, and media path of the tourist page lives here.
 * Rates are never printed: the enquiry is answered by email.
 * `email` is the house address; `support` receives every enquiry.
 */
export const tourist = {
  name: 'VENO TOURIST',
  gilded: 'TOURIST',
  colophon: 'Tours · Expeditions · Travel Desk',
  line: 'We make far places feel like *yours*.',
  note: 'Journeys arranged end to end — routes, transport, stays, and the quiet details that turn a trip into a story you keep telling. Domestic escapes, international passages, and itineraries written for one party only.',
  address: '41A Commercial · Bahria, Lahore',
  email: 'admin@vveno.com',
  support: 'support@vveno.com',
  instagram: 'https://www.instagram.com/vveno.hospitality',
  instagramHandle: '@vveno.hospitality',
  status: 'Launching Soon',
  hero: {
    image: '/images/tourist.jpg',
    imageAlt: 'A lone vintage car on a coastal cliff road at dusk',
    seal: '07',
    label: 'The Voyage',
    title: 'VENO TOURIST',
    strip: [
      'Launching Soon',
      'DOM · INTL · CUST',
      'Tours & Expeditions',
      'Visa & Travel Desk',
      'Corporate Retreats',
    ],
    actions: [
      { id: 'journeys', label: 'See the Journeys', primary: true },
      { id: 'enquiry', label: 'Make an Enquiry' },
    ],
  },
  nav: [
    { id: 'journeys', label: 'Journeys' },
    { id: 'shogran', label: 'Shogran' },
    { id: 'enquiry', label: 'Enquiry' },
  ],
  journeys: {
    id: 'journeys',
    seal: '01',
    label: 'The Journeys',
    margin: 'THE JOURNEYS — DOM, INTL, CUST',
    heading: 'Three ways to *travel*.',
    body: 'We keep the house short on routes and long on care. Choose the horizon — domestic, international, or built from scratch — and we arrange the rest.',
    items: [
      {
        id: 'domestic',
        num: 'I',
        name: 'Domestic',
        tag: 'Within Pakistan',
        line: 'The mountains and the old cities, *close enough* to leave on a Friday.',
        specs: ['Mountain & valley escapes', 'Heritage city routes', 'Pick-up across Lahore'],
      },
      {
        id: 'international',
        num: 'II',
        name: 'International',
        tag: 'Beyond the border',
        line: 'Passages arranged with the same *precision* as the stay at the end of them.',
        specs: ['Flights & stays arranged', 'Visa & travel desk', 'Guides on the ground'],
      },
      {
        id: 'custom',
        num: 'III',
        name: 'Custom',
        tag: 'Made to order',
        line: 'Your dates, your route, your company — *written* for one party only.',
        specs: ['Private itineraries', 'Family & group travel', 'Corporate retreats'],
      },
    ],
  },
  shogran: {
    id: 'shogran',
    seal: '02',
    label: 'The Signature Route',
    margin: 'SHOGRAN — THE FIRST ROUTE ON THE BOARD',
    heading: 'Two days in *Shogran*.',
    body: 'The first route on our board: two days into the Kaghan valley — the tunnels, the Kunhar, the waterfall, Siri Paye, and a bonfire the house lights for you.',
    image: '/images/tourist/shogran-flyer.jpg',
    imageAlt: 'The VENO package card for the two-day Shogran route, listing places, services, and rates',
    imageRatio: '9 / 16',
    caption: 'The published package card',
    columns: [
      {
        title: 'Places of attraction',
        items: ['Tunnels', 'Balakot', 'Kiwai', 'Waterfall', 'Kunhar River', 'Shogran Valley', 'Siri Paye'],
      },
      {
        title: 'Services included',
        items: ['Transport', 'Accommodation', '2 breakfasts', '1 dinner', 'Bonfire', 'Tour guide'],
      },
    ],
    note: 'Every route is quoted personally — write to us and we will reply the prices accordingly.',
  },
  enquiry: {
    id: 'enquiry',
    pageName: 'VENO TOURIST',
    seal: '03',
    label: 'The Enquiry',
    margin: 'RATES ANSWERED PERSONALLY — NO PAYMENT HERE',
    heading: 'Tell us the *journey*.',
    body: 'Give us the shape of the trip — where you want to go, when, and who is coming. Your enquiry opens as a ready letter to support@vveno.com, and we reply the prices accordingly.',
    email: 'support@vveno.com',
    subject: 'Travel enquiry — VENO TOURIST',
    submitLabel: 'Send Enquiry',
    selectLabel: 'Journey',
    selectOptions: [
      'Domestic — within Pakistan',
      'International — beyond the border',
      'Custom — built to order',
      'Shogran — the two-day route',
    ],
    dateLabel: 'Preferred departure',
    countLabel: 'Travellers',
    countOptions: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    countDefault: '2',
    ledger: {
      title: 'The signature route',
      image: '/images/tourist/shogran-flyer.jpg',
      imageAlt: 'The VENO package card for the two-day Shogran route',
      imageRatio: '9 / 16',
      lines: ['2 Days', '7 Places', 'Transport · Stay · Meals', 'Bonfire & tour guide'],
      note: 'Nothing is charged from this page — every rate is quoted by email.',
    },
  },
}

/**
 * VENO EVENT MANAGEMENT — the celebration desk (rendered at #/events).
 * Every word, link, and media path of the events page lives here.
 * The Instagram feed is the only social door the house opens.
 * `email` is the house address; `support` receives every enquiry.
 */
export const events = {
  name: 'VENO EVENT MANAGEMENT',
  gilded: 'EVENT MANAGEMENT',
  colophon: 'Weddings · Parties · MICE',
  line: 'We turn hours into *memory*.',
  note: 'Weddings, parties, and corporate gatherings — planned, designed, and run end to end in Lahore. The house opens its doors shortly; enquiries are already being taken.',
  address: '41A Commercial · Bahria, Lahore',
  email: 'admin@vveno.com',
  support: 'support@vveno.com',
  instagram: 'https://www.instagram.com/vveno.hospitality',
  instagramHandle: '@vveno.hospitality',
  status: 'Launching Soon',
  hero: {
    image: '/images/events.jpg',
    imageAlt: 'A candlelit gala table in a dark ballroom',
    seal: '04',
    label: 'The Celebration',
    title: 'VENO EVENT MANAGEMENT',
    strip: [
      'Launching Soon',
      'Weddings · Parties · MICE',
      'Corporate & Brand',
      'Weddings & Private',
      'Production & Design',
    ],
    actions: [
      { id: 'services', label: 'See the Services', primary: true },
      { id: 'enquiry', label: 'Make an Enquiry' },
    ],
  },
  nav: [
    { id: 'services', label: 'Services' },
    { id: 'launch', label: 'The Launch' },
    { id: 'enquiry', label: 'Enquiry' },
  ],
  services: {
    id: 'services',
    seal: '01',
    label: 'The Services',
    margin: 'THE SERVICES — WEDDINGS, PARTIES, MICE',
    heading: 'Three rooms to *fill*.',
    body: 'We compose occasions rather than decorate them — one room for the wedding, one for the party, one for the company.',
    items: [
      {
        id: 'weddings',
        num: 'I',
        name: 'Weddings',
        tag: 'Weddings & private',
        line: 'The whole day, *composed* — from the first arrival to the last farewell.',
        specs: ['Full décor & styling', 'Guest management', 'Catering & service'],
      },
      {
        id: 'parties',
        num: 'II',
        name: 'Parties',
        tag: 'Birthdays & milestones',
        line: 'A night that belongs to one name, *handled* down to the last candle.',
        specs: ['Theme & styling', 'Sound & lighting', 'Catering & service'],
      },
      {
        id: 'mice',
        num: 'III',
        name: 'Corporate & MICE',
        tag: 'Meetings & offsites',
        line: 'Room for the agenda and the *after* — run with production discipline.',
        specs: ['Conferences & offsites', 'Brand activations', 'Technical production'],
      },
    ],
  },
  launch: {
    id: 'launch',
    seal: '02',
    label: 'The Launch',
    margin: 'THE LAUNCH — LAHORE, SHORTLY',
    heading: 'The doors *open* shortly.',
    body: 'This is the card we posted when we announced the house. We are setting the table now — the dates, the venues, and the packages will be published here first.',
    image: '/images/events/brandcard.jpg',
    imageAlt: 'The VENO announcement card — Launching Event Management in Lahore',
    imageRatio: '3 / 4',
    caption: 'VENO — Launching Event Management in Lahore',
    note: 'Every package is quoted personally — write to us and we will reply the prices accordingly.',
    images: [
      {
        src: '/images/events/buffet.jpg',
        alt: 'A VENO catering spread laid out for guests',
        caption: 'Catering, laid by the house',
      },
      {
        src: '/images/events/penthouse-lounge.jpg',
        alt: 'The VENO lounge — striped walls and gold armchairs',
        caption: 'The lounge, before the guests',
      },
    ],
  },
  enquiry: {
    id: 'enquiry',
    pageName: 'VENO EVENT MANAGEMENT',
    seal: '03',
    label: 'The Enquiry',
    margin: 'RATES ANSWERED PERSONALLY — NO PAYMENT HERE',
    heading: 'Tell us the *occasion*.',
    body: 'The date, the place, the number of people — give us what you know, and what you do not. Your enquiry opens as a ready letter to support@vveno.com, and we reply the prices accordingly.',
    email: 'support@vveno.com',
    subject: 'Event enquiry — VENO EVENT MANAGEMENT',
    submitLabel: 'Send Enquiry',
    selectLabel: 'Occasion',
    selectOptions: [
      'Wedding or private occasion',
      'Party or milestone',
      'Corporate, conference, or activation',
      'Something else',
    ],
    dateLabel: 'Event date',
    countLabel: 'Guests',
    countOptions: ['10', '25', '50', '100', '200', '300', '500', '1000'],
    countDefault: '100',
    ledger: {
      title: 'The house',
      image: '/images/events/brandcard.jpg',
      imageAlt: 'The VENO announcement card — Launching Event Management in Lahore',
      imageRatio: '3 / 4',
      lines: ['Weddings · Parties · MICE', 'Catering & service', 'Décor & production', 'Lahore — launching soon'],
      note: 'Nothing is charged from this page — every package is quoted by email.',
    },
  },
}
