import { Gig, EquipmentItem, ServiceItem, TourDate } from './types';

export const gigsData: Gig[] = [
  {
    id: 'gig-1',
    tag: 'Headline Tour',
    title: 'Echoes Of Neon',
    city: 'Mumbai, IN',
    date: 'Mar 2026',
    crowd: '12,000',
    crowdNum: 12000,
    img: 'https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?q=80&w=800&auto=format&fit=crop',
    venueName: 'D.Y. Patil Stadium Arena',
    description: 'The flagship open-air stadium performance featuring a custom-built 3D hologram laser projection and immersive spatial audio.',
    highlights: ['96-channel live recording', '360° laser array', 'Dolby Atmos Live PAs']
  },
  {
    id: 'gig-2',
    tag: 'Festival Slot',
    title: 'Sunset Frequencies',
    city: 'Goa, IN',
    date: 'Jan 2026',
    crowd: '8,500',
    crowdNum: 8500,
    img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=800&auto=format&fit=crop',
    venueName: 'Vagator Beach Arena',
    description: 'An immersive beachside sunset experience. Fully weather-hardened waterproof acoustic arrays tuned specifically for coastal winds.',
    highlights: ['Coastal wind-compensated delay lines', 'Sunset lighting transition sequence', 'IP65-rated staging rigs']
  },
  {
    id: 'gig-3',
    tag: 'Arena Show',
    title: 'Midnight Circuit',
    city: 'Bengaluru, IN',
    date: 'Nov 2025',
    crowd: '15,200',
    crowdNum: 15200,
    img: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=800&auto=format&fit=crop',
    venueName: 'Kanteerava Indoor Stadium',
    description: 'Our highest capacity indoor gig with severe reverb control. Implemented active bass steering arrays to eliminate muddy low-ends.',
    highlights: ['Cardioid subwoofer arrays', 'Choreographed pixel-mapped LED backdrops', 'Full band in-ear custom stems']
  },
  {
    id: 'gig-4',
    tag: 'Club Residency',
    title: 'Lowlight Sessions',
    city: 'Pune, IN',
    date: 'Sep 2025',
    crowd: '3,400',
    crowdNum: 3400,
    img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop',
    venueName: 'The Warehouse Block',
    description: 'An intimate, high-vibe underground showcase with raw acoustics, direct analog inputs, and deep, warm vintage synthesizer setups.',
    highlights: ['Analog-summed master mixbus', 'Haze-heavy ambient beam pattern', '18-inch analog sub-bass monitors']
  },
  {
    id: 'gig-5',
    tag: 'Co-Headline',
    title: 'Static & Soul',
    city: 'Delhi, IN',
    date: 'Jul 2025',
    crowd: '9,800',
    crowdNum: 9800,
    img: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=800&auto=format&fit=crop',
    venueName: 'Jawaharlal Nehru Arena',
    description: 'A co-headlining electronic-rock integration that loaded in two complete backlines and synced them via a master digital clock.',
    highlights: ['Synchronized Dante network clocks', 'Dual-console redundant backplane', 'Midi-integrated lighting cues']
  },
  {
    id: 'gig-6',
    tag: 'Open Air',
    title: 'Riverline Live',
    city: 'Kolkata, IN',
    date: 'Apr 2025',
    crowd: '6,200',
    crowdNum: 6200,
    img: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=800&auto=format&fit=crop',
    venueName: 'Howrah Waterfront Plaza',
    description: 'A riverside evening showcase. We suspended custom speaker arrays to throw sound over the water surface for optimal acoustic response.',
    highlights: ['Water-surface acoustic reflection design', 'CO2 stage burst effects', 'Multi-camera live broadcast feed']
  }
];

export const equipmentData: EquipmentItem[] = [
  {
    id: 'eq-1',
    num: '01 / Line Array',
    title: 'Line-Array PA System',
    description: 'Full-throw line-array speakers tuned precisely per venue using acoustic simulation, delivering crystalline coverage from the front barrier to the back row.',
    category: 'Acoustics'
  },
  {
    id: 'eq-2',
    num: '02 / Lighting',
    title: 'Intelligent Moving Heads',
    description: 'DMX-programmed high-power beam fixtures, pixel bars, and laser arrays, choreographed live to every frequency so the lighting plays the music with us.',
    category: 'Visuals'
  },
  {
    id: 'eq-3',
    num: '03 / Digital Console',
    title: 'Digital Mixing Console',
    description: '96kHz digital mixing desks with remote ipad control and scene recall, ensuring front-of-house and monitors are perfectly balanced.',
    category: 'Acoustics'
  },
  {
    id: 'eq-4',
    num: '04 / In-Ear Monitors',
    title: 'Wireless IEM Monitoring',
    description: 'Ultra-low latency dual-channel wireless in-ear mix lines for every musician on stage, keeping the performance locked with millisecond timing.',
    category: 'Acoustics'
  },
  {
    id: 'eq-5',
    num: '05 / Backline',
    title: 'Pro-Grade Backline',
    description: 'Studio-spec premium drum kits, tube guitar amplifiers, and state-of-the-art keyboard workstations that travel with our dedicated road crew.',
    category: 'Instruments'
  },
  {
    id: 'eq-6',
    num: '06 / Stage FX',
    title: 'Pyro & Atmospheric FX',
    description: 'Coordinated CO2 jets, low-lying heavy fog, and cold spark machines run via fully certified safety systems to accentuate drop highlights safely.',
    category: 'Visuals'
  }
];

export const servicesData: ServiceItem[] = [
  {
    id: 'svc-1',
    idx: 'A',
    title: 'Live Concerts & Festivals',
    description: 'Full-length stadium, arena, or festival main-stage sets with complete high-output sound and lighting coordination.',
    details: ['Up to 150-minute setlist flexibility', 'Integrated stage graphics', 'Acoustic engineer on-site']
  },
  {
    id: 'svc-2',
    idx: 'B',
    title: 'Private & Corporate Galas',
    description: 'Bespoke performances tailored to premium corporate events, high-end weddings, and luxury private gatherings.',
    details: ['Custom genre selection', 'Discrete setup and strike down', 'Full microphone system provided for speakers']
  },
  {
    id: 'svc-3',
    idx: 'C',
    title: 'Complete Rig & Crew Hire',
    description: 'Full PA systems, customized lighting designs, and professional sound/visual road crews for third-party touring productions.',
    details: ['96kHz digital console chains', 'DMX lighting designs included', 'Licensed riggers and operators']
  },
  {
    id: 'svc-4',
    idx: 'D',
    title: 'Live-In-Studio Session Recording',
    description: 'Multi-track live audio capture, multitrack mixing, and broadcast-ready stereo outputs recorded straight from the stage feed.',
    details: ['Up to 96 high-resolution audio stems', 'Timecode-synced video multi-angle feed', 'Professional post-show studio master']
  }
];

export const tourDatesData: TourDate[] = [
  { date: 'Oct 12, 2026', title: 'Cosmos & Chorus', city: 'Pune, IN', capacity: '5,000 CAP', status: 'Upcoming' },
  { date: 'Nov 04, 2026', title: 'Resonance Tour', city: 'Hyderabad, IN', capacity: '12,000 CAP', status: 'Upcoming' },
  { date: 'Dec 25, 2026', title: 'Winter Arena Live', city: 'Bengaluru, IN', capacity: '18,000 CAP', status: 'Upcoming' },
  { date: 'Mar 18, 2026', title: 'Echoes Of Neon', city: 'Mumbai, IN', capacity: '12,000 CAP', status: 'Completed' },
  { date: 'Jan 15, 2026', title: 'Sunset Frequencies', city: 'Goa, IN', capacity: '8,500 CAP', status: 'Completed' },
  { date: 'Nov 20, 2025', title: 'Midnight Circuit', city: 'Bengaluru, IN', capacity: '15,200 CAP', status: 'Completed' },
  { date: 'Sep 05, 2025', title: 'Lowlight Sessions', city: 'Pune, IN', capacity: '3,400 CAP', status: 'Completed' }
];
