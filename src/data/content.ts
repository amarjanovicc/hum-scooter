/** All page copy in one place. Hum is an invented brand; every line here is original. */

export const SEO = {
  title: 'Hum One: the fat-tyre electric scooter with a seat',
  description:
    'Hum One is a concept electric scooter: fat tyres, a two-up seat, a swappable battery and a 2 kW hub motor you hear only as a low hum.',
};

export const NAV = [
  { href: '#specs', label: 'Specs' },
  { href: '#motor', label: 'Motor' },
  { href: '#extras', label: 'Extras' },
  { href: '#colours', label: 'Colours' },
  { href: '#riders', label: 'Riders' },
];

export const HERO = {
  eyebrow: 'Hum One, model year 2027',
  lineLight: 'Ride the city',
  lineBold: 'on a hum.',
  body: 'A fat-tyre electric scooter with a real seat, a battery you carry upstairs and a motor so quiet you notice the birds.',
  primary: 'Reserve yours',
  secondary: 'See the specs',
};

export const STATS = [
  { value: 70, unit: 'km', label: 'Range per charge' },
  { value: 45, unit: 'km/h', label: 'Top speed' },
  { value: 2, unit: 'kW', label: 'Hub motor' },
  { value: 54, unit: 'kg', label: 'Ride weight' },
  { value: 18, unit: '%', label: 'Hill it climbs' },
  { value: 5, unit: 'h', label: 'Wall to full' },
];

export const FEATURES = {
  title: 'Built for the short trip',
  body: 'Most rides are under ten kilometres: work, the market, the beach. Hum One is made for exactly that, every day.',
  items: [
    'Aluminium frame, welded and powder-coated',
    'Swappable 60 V battery that lifts out in seconds',
    'Hydraulic disc brakes on both wheels',
    'Suspension front and rear for cobbles and kerbs',
    'LED headlamp and brake light, always on',
    'Phone app with lock, ride log and finder',
  ],
};

export const MOTOR = {
  title: 'A 2 kW hub motor, taken apart',
  body: 'No chain, no belt, nothing to oil. The motor lives inside the rear wheel and pulls from a standstill without a sound.',
  parts: [
    { name: 'Disc brake', note: '203 mm rotor, hydraulic caliper' },
    { name: 'Stator', note: 'Copper windings, sealed against rain' },
    { name: 'Magnet ring', note: '46 neodymium magnets' },
    { name: 'Tyre and rim', note: '12-inch rim, 22 cm tubeless tyre' },
    { name: 'Hub cap', note: 'Painted to match the frame' },
  ],
};

export const EXTRAS = {
  title: 'Extras that click on',
  body: 'Every add-on uses the same rear mount. One hand, no tools.',
  items: [
    {
      name: 'Market basket',
      specs: ['Powder-coated steel', '28 litres', 'Holds 12 kg', 'Folds flat when empty'],
      art: 'basket',
    },
    {
      name: 'Top case',
      specs: [
        'Fits a full-face helmet',
        '42 litres',
        'Locks with the scooter key',
        'Paint to match',
      ],
      art: 'case',
    },
  ],
  note: 'A child seat and a rain cover arrive in spring.',
};

export const DETAILS = {
  title: 'Up close',
  body: 'The parts you touch every day, drawn at full size.',
  items: [
    { label: 'Two-up seat', viewBox: '90 150 290 150' },
    { label: 'Fat tyres', viewBox: '96 252 210 210' },
    { label: 'Headlamp', viewBox: '450 40 190 190' },
    { label: 'Brake light', viewBox: '30 160 190 190' },
  ],
};

export const COLOURS = {
  title: 'Four finishes',
  body: 'Each one is baked on, then sealed with a matt clear coat.',
  options: [
    { id: 'graphite', name: 'Graphite', note: 'Goes with everything, shows nothing.' },
    { id: 'fjord', name: 'Fjord', note: 'Deep sea teal, greener in the shade.' },
    { id: 'moss', name: 'Moss', note: 'The green of an old stone wall.' },
    { id: 'brick', name: 'Brick', note: 'Warm red, like roof tiles at six.' },
  ],
};

export const RIDERS = {
  title: 'From the pilot riders',
  body: 'Thirty people rode pre-series scooters for a summer. Three of them, in their words.',
  quotes: [
    {
      text: 'I stopped looking for parking. I roll it into the hallway and take the battery up with the shopping.',
      name: 'Marta',
      place: 'Zagreb',
    },
    {
      text: 'My kid calls it the quiet bike. We ride to kindergarten and nobody on the street turns around.',
      name: 'Ivo',
      place: 'Split',
    },
    {
      text: 'The fat tyres are the point. Tram tracks, cobbles, a gravel path to the lake: it does not care.',
      name: 'Lena',
      place: 'Ljubljana',
    },
  ],
};

export const SIGNUP = {
  title: 'Get first dibs',
  body: 'The first batch is small. Leave an email and hear when reservations open.',
  label: 'Email address',
  placeholder: 'you@example.com',
  button: 'Notify me',
  done: 'Thanks, you are on the list. (This is a concept site, so your address went nowhere.)',
};

export const FOOTER = {
  columns: [
    { title: 'Ride', links: ['Hum One', 'Extras', 'Test rides', 'Financing'] },
    { title: 'Support', links: ['Charging', 'Service points', 'Warranty', 'Manuals'] },
    { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
  ],
  disclaimer:
    'Hum is a concept brand and Hum One is not a real product. Design and build by Adam Marjanović.',
  credit: 'Layout inspired by the E-Scooter Landing Page community file on Figma.',
};
