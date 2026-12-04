// All website text lives here, so it can be edited without touching the layout.

export const COMPANY = {
  brand: 'K V ENGINEERING',
  name: 'K.V. Engineering Solution',
  phone: '+91 8838056407', phoneHref: 'tel:+918838056407',
  whatsapp: 'https://wa.me/918838056407?text=Hello%20K.V.%20Engineering%20Solution%2C%20I%20would%20like%20to%20discuss%20a%20jig%20or%20fixture%20requirement.',
  email: 'kvengineeringsolution20@gmail.com',
  address: 'Thirumalai Nagar, Vellanur, Thirumullaivoyil, Thiruvallur, Tamil Nadu – 600062.',
  mapSrc: 'https://www.google.com/maps?q=Vellanur%2C+Thirumullaivoyil%2C+Thiruvallur%2C+Tamil+Nadu+600062&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Vellanur+Thirumullaivoyil+Thiruvallur+Tamil+Nadu+600062',
}

// Drop your own files at these paths (inside /public). The site works without them.
export const ASSETS = {
  logo: '/assets/images/kv-engineering-logo.png',
  heroVideo: '/assets/videos/hero-manufacturing.mp4',
}

export const HERO = {
  tag: ['Precision Engineering.', 'Built for Performance.'],
  sub: 'Delivering customized jigs, fixtures, and tooling solutions for modern manufacturing industries.',
  cta: 'Explore Our Solutions',
}

export const INTRO = [
  'K.V. Engineering Solution is a precision engineering company specializing in jigs, fixtures, and customized tooling solutions for industrial manufacturing applications.',
  'We transform engineering requirements into practical tooling solutions that support accuracy, consistency, and production efficiency.',
]

// DEMONSTRATION VALUES – placeholders, not verified company facts. Replace with real figures,
// then set STATS_ARE_PLACEHOLDER to false to remove the note under the list.
export const STATS_ARE_PLACEHOLDER = true
export const STATS = [
  { label: 'Experience', num: '10+', text: 'Years' },
  { label: 'Clients', num: '50+', text: 'Clients' },
  { label: 'Projects', num: '120+', text: 'Projects' },
  { label: 'Precision', num: '', text: 'High Accuracy' },
  { label: 'Commitment', num: '', text: 'Quality First' },
]

export const VISION = 'To become a trusted engineering partner in precision tooling and fixture manufacturing by delivering innovative, reliable, and high-quality engineering solutions.'
export const MISSION = 'To provide dependable jig and fixture solutions that improve production efficiency, product quality, and manufacturing consistency through precision engineering and quality workmanship.'

// DEMO CLIENTS – six dummy names, NOT real customers. Each has its own circular logo (public/assets/images/clients/*.svg).
// To use real clients: replace name / sector / logo, then set CLIENTS_ARE_PLACEHOLDER to false to remove the "demo" labels.
export const CLIENTS_ARE_PLACEHOLDER = true
const DEMO_NOTE = 'Demo name for layout only. Replace with a real client name and logo.'
export const CLIENTS = [
  { id: 'c1', name: 'PrecisionMax', sector: 'Engineering Solutions', logo: '/assets/images/clients/precisionmax.svg', note: DEMO_NOTE },
  { id: 'c2', name: 'Apex Industries', sector: 'Building Tomorrow', logo: '/assets/images/clients/apex.svg', note: DEMO_NOTE },
  { id: 'c3', name: 'TechForge', sector: 'Manufacturing Pvt. Ltd.', logo: '/assets/images/clients/techforge.svg', note: DEMO_NOTE },
  { id: 'c4', name: 'NovaDrive', sector: 'Engineering', logo: '/assets/images/clients/novadrive.svg', note: DEMO_NOTE },
  { id: 'c5', name: 'UltraTech', sector: 'Solutions', logo: '/assets/images/clients/ultratech.svg', note: DEMO_NOTE },
  { id: 'c6', name: 'InfinityWorks', sector: 'Innovation for Industry', logo: '/assets/images/clients/infinityworks.svg', note: DEMO_NOTE },
]

// `models` holds the one 3D scene of each service: an index into JIGS below, or 'industrial' for the assembly scene.
export const SERVICES = [
  { id: 'jigs', n: 'Jigs Manufacturing', short: 'Jigs', d: 'Custom-designed jigs that support accurate positioning and consistent production.', tags: ['Industrial jigs', 'Drill & plate jigs'], models: [0] },
  { id: 'fixtures', n: 'Fixtures Manufacturing', short: 'Fixtures', d: 'Reliable fixtures engineered for component holding, machining, and assembly operations.', tags: ['Manufacturing fixtures', 'Milling · welding · assembly'], models: [2] },
  { id: 'tooling', n: 'Customized Tooling', short: 'Tooling', d: 'Application-specific tooling solutions developed around customer drawings and production needs.', tags: ['Precision tooling', 'Built to drawing'], models: [5] },
  { id: 'industrial', n: 'Industrial Engineering Solutions', short: 'Engineering', d: 'Practical engineering support for improving manufacturing processes and productivity.', tags: ['Manufacturing support', 'Process improvement'], models: ['industrial'] },
]

// Illustrative descriptions of generic tooling – not claims about specific production capacity.
export const JIGS = [
  { n: 'Drill Jig', hot: [{ p: [0.4, 1.35, 0.3], t: 'Drill bushing', d: 'Guides the drill so every hole lands where the drawing says.' }, { p: [1.45, 0.4, 0], t: 'Clamp', d: 'Holds the workpiece against the locators during drilling.' }] },
  { n: 'Plate Jig', hot: [{ p: [0.7, 0.55, 0.4], t: 'Locating pin', d: 'Positions the plate in the same place every cycle.' }, { p: [0, 0.4, 0], t: 'Template plate', d: 'Carries the hole pattern the part is located from.' }] },
  { n: 'Milling Fixture', hot: [{ p: [1.5, 0.45, 0], t: 'Lead screw', d: 'Moves the jaw to clamp the part.' }, { p: [-0.9, 0.75, 0], t: 'Fixed jaw', d: 'Gives a fixed reference face for the part.' }] },
  { n: 'Welding Fixture', hot: [{ p: [0.6, 1.0, 0.7], t: 'Pneumatic clamp', d: 'Keeps the parts aligned while they are welded.' }, { p: [0, 0.8, -0.15], t: 'Datum plate', d: 'Sets the angle between the parts being joined.' }] },
  { n: 'Assembly Fixture', hot: [{ p: [0, 0.9, 0], t: 'Component nest', d: 'Locates the component and its mating part.' }, { p: [1.2, 0.8, 0], t: 'Quick clamp', d: 'Secures the part without separate tools.' }] },
  { n: 'Customized Tooling', hot: [{ p: [0, 1.7, 0], t: 'Indexing disc', d: 'Rotates the part to the next position.' }, { p: [1.0, 0.5, 0], t: 'Lead screw', d: 'Adjusts the position of the probe or stop.' }] },
]

export const INDUSTRIAL_HOT = [
  { p: [0, 1.5, 0], t: 'Cylinder head', d: 'The head seals the cylinders and carries the valve train.' },
  { p: [-1.5, 0.1, 0.4], t: 'Geared drive', d: 'Transfers motion between the shafts of the assembly.' },
]

